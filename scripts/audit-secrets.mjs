/** Local, read-only checks. Reports locations and rule names, never matched values. */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const rules = [
  ['private-key', /-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY-----/g],
  ['supabase-secret', /\bsb_secret_[A-Za-z0-9_-]{20,}\b/g],
  ['github-token', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b/g],
  ['aws-access-key', /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/g],
  ['resend-key', /\bre_[A-Za-z0-9_-]{20,}\b/g],
  ['twilio-api-key', /\bSK[0-9a-fA-F]{32}\b/g],
  ['stripe-secret', /\b(?:sk|rk)_live_[A-Za-z0-9]{20,}\b/g],
  ['google-api-key', /\bAIza[A-Za-z0-9_-]{35}\b/g],
]

function isReference(value) {
  return /^(?:<[^>]+>|env\([A-Z0-9_]+\)|\$\{[A-Z0-9_]+\})$/i.test(value)
}

/** No value or snippet may be added to a finding, including in error paths. */
export function scanText(content) {
  const findings = []
  const add = (rule, index) => {
    const line = content.slice(0, index).split('\n').length
    if (!findings.some((item) => item.rule === rule && item.line === line)) {
      findings.push({ rule, line })
    }
  }

  for (const [rule, pattern] of rules) {
    for (const match of content.matchAll(pattern)) add(rule, match.index)
  }

  // Decoding a JWT payload here only classifies the public anon vs privileged role.
  for (const match of content.matchAll(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g)) {
    try {
      const payload = JSON.parse(Buffer.from(match[0].split('.')[1], 'base64url').toString('utf8'))
      if (payload.role === 'service_role') add('supabase-service-role', match.index)
    } catch { /* Not a valid JWT payload. */ }
  }

  const assignment = /\b([A-Za-z_][\w-]*)["']?\s*[:=]\s*(["'])([^"'\r\n]+)\2/g
  for (const match of content.matchAll(assignment)) {
    const name = match[1].replace(/([a-z0-9])([A-Z])/g, '$1_$2').replaceAll('-', '_').toLowerCase()
    if (!/(?:^|_)(?:password|passwd|secret|token|api_key|api_secret|service_role_key|smtp_pass)$/.test(name)) continue
    const value = match[3].trim()
    if (value.length > 0 && !isReference(value)) add('literal-credential', match.index)
  }

  for (const match of content.matchAll(/\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|rediss?):\/\/[^\s:/]+:([^\s@]+)@/gi)) {
    if (!isReference(match[1])) add('credential-url', match.index)
  }
  return findings.sort((a, b) => a.line - b.line || a.rule.localeCompare(b.rule))
}

export function isSensitivePath(path) {
  const normalized = path.replaceAll('\\', '/')
  const name = normalized.split('/').at(-1)
  return (/^\.env(?:\.|$)/i.test(name) && !/^\.env\.(?:example|sample|template)$/i.test(name)) ||
    /\.(?:pem|key|p12|pfx|jks|keystore)$/i.test(name) ||
    /(?:^|\/)certificates\//i.test(normalized) ||
    /(?:^|\/)\.security-local\//i.test(normalized)
}

function git(root, args, input) {
  try {
    return execFileSync('git', args, {
      cwd: root,
      input,
      maxBuffer: 256 * 1024 * 1024,
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
    })
  } catch {
    // Git stderr can contain a filename or content from an untrusted repository.
    throw new Error('Lecture Git impossible. Audit incomplet ; aucun résultat positif ne peut être conclu.')
  }
}

function fileNames(root, args) {
  return git(root, args).toString('utf8').split('\0').filter(Boolean)
}

function scanBuffer(buffer) {
  return buffer.includes(0) ? [] : scanText(buffer.toString('utf8'))
}

export function auditRepository(root, { history = false } = {}) {
  const findings = []
  // Include new, non-ignored files so the check also works before git add.
  const files = fileNames(root, ['ls-files', '-z', '--cached', '--others', '--exclude-standard'])
  for (const path of new Set(files)) {
    if (isSensitivePath(path)) findings.push({ scope: 'working-tree', path, rule: 'sensitive-file', line: 1 })
    const absolute = resolve(root, path)
    if (!existsSync(absolute)) continue // A tracked file can have been deleted locally.
    for (const finding of scanBuffer(readFileSync(absolute))) {
      findings.push({ scope: 'working-tree', path, ...finding })
    }
  }

  // Inventory ignored local material without reading .env values or private keys.
  const localFiles = fileNames(root, ['ls-files', '-z', '--others', '--ignored', '--exclude-standard'])
    .filter((path) => !/^(?:node_modules|\.next|\.git)\//.test(path) && isSensitivePath(path))

  let blobs = 0
  let metadataObjects = 0
  if (history) {
    // All locally available branches, tags and remote-tracking refs; no fetch/mutation.
    const objects = git(root, ['rev-list', '--objects', '--all']).toString('utf8').trim().split('\n').filter(Boolean)
    const paths = new Map(objects.map((row) => {
      const separator = row.indexOf(' ')
      return separator < 0 ? [row, '(metadata)'] : [row.slice(0, separator), row.slice(separator + 1)]
    }))
    const metadata = git(root, ['cat-file', '--batch-check=%(objectname) %(objecttype)'], `${[...paths.keys()].join('\n')}\n`)
      .toString('utf8').trim().split('\n')
    const textObjects = metadata.filter((row) => / (?:blob|commit|tag)$/.test(row))
    const types = new Map(textObjects.map((row) => row.split(' ')))
    const ids = [...types.keys()]
    blobs = textObjects.filter((row) => row.endsWith(' blob')).length
    metadataObjects = ids.length - blobs
    if (ids.length > 0) {
      const batch = git(root, ['cat-file', '--batch'], `${ids.join('\n')}\n`)
      let offset = 0
      for (const oid of ids) {
        const end = batch.indexOf(10, offset)
        const header = batch.subarray(offset, end).toString('utf8').split(' ')
        const size = Number(header[2])
        if (end < 0 || header[0] !== oid || header[1] !== types.get(oid) || !Number.isSafeInteger(size) || size < 0 || end + size + 2 > batch.length) {
          throw new Error('Flux Git incomplet. Audit interrompu.')
        }
        const path = header[1] === 'blob' ? paths.get(oid) : `(${header[1]} metadata)`
        if (isSensitivePath(path)) findings.push({ scope: 'history', path, object: oid, rule: 'sensitive-file', line: 1 })
        const buffer = batch.subarray(end + 1, end + 1 + size)
        for (const finding of scanBuffer(buffer)) findings.push({ scope: 'history', path, object: oid, ...finding })
        offset = end + size + 2
      }
    }
  }
  return { files: new Set(files).size, blobs, metadataObjects, localFiles, findings }
}

function main() {
  const options = process.argv.slice(2)
  if (options.some((arg) => !['--history', '--json'].includes(arg))) {
    throw new Error('Options autorisées : --history, --json.')
  }
  const report = auditRepository(process.cwd(), { history: options.includes('--history') })
  if (options.includes('--json')) {
    console.log(JSON.stringify(report, null, 2))
  } else {
    console.log(`Audit ciblé : ${report.files} fichiers ; ${report.blobs} blobs et ${report.metadataObjects} métadonnées historiques.`)
    for (const finding of report.findings) {
      const object = finding.object ? ` object=${finding.object.slice(0, 12)}` : ''
      console.log(`[${finding.scope}] ${JSON.stringify(finding.path)}:${finding.line} ${finding.rule}${object}`)
    }
    console.log(`Matériel sensible local ignoré : ${report.localFiles.length} fichier(s).`)
    console.log(`${report.findings.length} détection(s). Aucune valeur sensible affichée.`)
  }
  process.exitCode = report.findings.length > 0 ? 1 : 0
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main()
  } catch {
    console.error('Échec du contrôle des secrets. Audit incomplet ; vérifier le dépôt et les options localement.')
    process.exitCode = 2
  }
}
