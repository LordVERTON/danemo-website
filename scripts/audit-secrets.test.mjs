import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import { auditRepository, isSensitivePath, scanText } from './audit-secrets.mjs'

const auditScript = fileURLToPath(new URL('./audit-secrets.mjs', import.meta.url))
// Assemble fictional fixtures so the scanner doesn't flag its own test source.
const fakeToken = ['sb', 'secret', 'a'.repeat(32)].join('_')
const fakePassword = ['fictional', 'password', '123'].join('-')

test('detects service-role JWTs while allowing public anon JWTs', () => {
  const jwt = (role) => [
    Buffer.from(JSON.stringify({ alg: 'HS256' })).toString('base64url'),
    Buffer.from(JSON.stringify({ role })).toString('base64url'),
    'fakeSignature',
  ].join('.')
  assert.deepEqual(scanText(jwt('anon')), [])
  assert.deepEqual(scanText(jwt('service_role')), [{ rule: 'supabase-service-role', line: 1 }])
})

test('recognizes private key headers, provider tokens and credential URLs', () => {
  const key = ['-----BEGIN', 'RSA', 'PRIVATE', 'KEY-----'].join(' ')
  const fixtures = [
    [key, 'private-key'],
    [fakeToken, 'supabase-secret'],
    [['ghp', 'a'.repeat(36)].join('_'), 'github-token'],
    [['re', 'a'.repeat(32)].join('_'), 'resend-key'],
    [['SK', 'a'.repeat(32)].join(''), 'twilio-api-key'],
    [['AKIA', 'A'.repeat(16)].join(''), 'aws-access-key'],
    [['AIza', 'a'.repeat(35)].join(''), 'google-api-key'],
    [['sk', 'live', 'a'.repeat(32)].join('_'), 'stripe-secret'],
    [`postgresql://user:${fakePassword}@localhost/db`, 'credential-url'],
  ]
  for (const [content, rule] of fixtures) {
    assert.deepEqual(scanText(`\n${content}`), [{ rule, line: 2 }])
  }
})

test('detects hardcoded credentials without including their values', () => {
  for (const name of ['password', 'TEST_ADMIN_PASSWORD', 'apiSecret', 'TWILIO_AUTH_TOKEN', 'NEXTAUTH_SECRET', 'SMTP_PASS']) {
    const report = scanText(`${name} = '${fakePassword}'`)
    assert.deepEqual(report, [{ rule: 'literal-credential', line: 1 }])
    assert.ok(!JSON.stringify(report).includes(fakePassword))
  }
  assert.deepEqual(scanText('password: process.env.TEST_ADMIN_PASSWORD'), [])
  assert.deepEqual(scanText('secret = "env(SUPABASE_AUTH_EXTERNAL_APPLE_SECRET)"'), [])
  assert.deepEqual(scanText('TEST_ADMIN_PASSWORD = "<mot-de-passe-admin>"'), [])
  assert.deepEqual(scanText('NEXTAUTH_SECRET = "${NEXTAUTH_SECRET}"'), [])
  assert.deepEqual(scanText('"audit:secrets": "node scripts/audit-secrets.mjs"'), [])
  assert.deepEqual(scanText('"tokenizer": "https://example.test/fixture"'), [])
  assert.deepEqual(scanText(['password', ': ', JSON.stringify('123')].join('')), [{ rule: 'literal-credential', line: 1 }])
  assert.deepEqual(scanText('"@aws-sdk/token-providers": "^3.0.0"'), [])
  assert.deepEqual(scanText('"oidc-token-hash": "^5.0.0"'), [])
})

test('classifies ignored credentials separately from safe templates', () => {
  for (const path of ['.env', '.env.local', 'nested/.env.production', 'key.pem', 'key.p12', 'certificates/local.crt', '.security-local/credential.clixml', '.security-local/rotation-receipt.json']) {
    assert.equal(isSensitivePath(path), true, path)
  }
  for (const path of ['.env.example', '.env.sample', '.env.template', 'README.md']) {
    assert.equal(isSensitivePath(path), false, path)
  }
})

function withRepository(run) {
  const root = mkdtempSync(join(tmpdir(), 'danemo-secret-audit-'))
  const git = (...args) => execFileSync('git', args, { cwd: root, stdio: 'pipe', windowsHide: true })
  try {
    git('init', '--quiet')
    git('config', 'user.name', 'Secret Audit Test')
    git('config', 'user.email', 'secret-audit@example.test')
    git('config', 'commit.gpgsign', 'false')
    run(root, git)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

test('checks new files and ignores local credentials, but flags forcibly tracked files', () => {
  withRepository((root, git) => {
    writeFileSync(join(root, '.gitignore'), '.env*\n*.pem\n')
    writeFileSync(join(root, '.env.local'), `NEXTAUTH_SECRET='${fakePassword}'`)
    writeFileSync(join(root, 'new.js'), `const password = '${fakePassword}'`)
    mkdirSync(join(root, 'nested'))
    writeFileSync(join(root, 'nested', 'key.pem'), 'ignored material')
    let report = auditRepository(root)
    assert.equal(report.findings.length, 1)
    assert.deepEqual(report.localFiles.sort(), ['.env.local', 'nested/key.pem'])
    assert.ok(!JSON.stringify(report).includes(fakePassword))
    git('add', '--force', '.env.local')
    report = auditRepository(root)
    assert.ok(report.findings.some((finding) => finding.path === '.env.local' && finding.rule === 'sensitive-file'))
  })
})

test('finds credentials removed from the working tree and retained on another branch', () => {
  withRepository((root, git) => {
    writeFileSync(join(root, 'seed.js'), `const password = '${fakePassword}'\n`)
    git('add', '.')
    git('commit', '--quiet', '-m', `fixture ${fakeToken}`)
    const branch = git('symbolic-ref', '--short', 'HEAD').toString('utf8').trim()
    git('branch', 'legacy-fixture')
    writeFileSync(join(root, 'seed.js'), 'const password = process.env.PASSWORD\n')
    git('add', '.')
    git('commit', '--quiet', '-m', 'remove fixture')
    git('checkout', '--quiet', 'legacy-fixture')
    writeFileSync(join(root, 'branch-only.js'), `// ${fakeToken}\n`)
    git('add', '.')
    git('commit', '--quiet', '-m', 'divergent branch fixture')
    git('checkout', '--quiet', branch)
    assert.deepEqual(auditRepository(root).findings, [])
    const current = spawnSync(process.execPath, [auditScript], { cwd: root, encoding: 'utf8' })
    assert.equal(current.status, 0)
    const report = auditRepository(root, { history: true })
    assert.ok(report.blobs >= 2)
    assert.ok(report.findings.some((finding) => finding.scope === 'history' && finding.path === 'seed.js'))
    assert.ok(report.findings.some((finding) => finding.path === 'branch-only.js'))
    assert.ok(report.findings.some((finding) => finding.path === '(commit metadata)'))
    assert.ok(!JSON.stringify(report).includes(fakePassword))
    const result = spawnSync(process.execPath, [auditScript, '--history', '--json'], { cwd: root, encoding: 'utf8' })
    assert.equal(result.status, 1)
    assert.ok(!`${result.stdout}${result.stderr}`.includes(fakePassword))
  })
})

test('fails closed outside a Git repository without printing command errors', () => {
  const root = mkdtempSync(join(tmpdir(), 'danemo-secret-audit-error-'))
  try {
    const result = spawnSync(process.execPath, [auditScript], { cwd: root, encoding: 'utf8' })
    assert.equal(result.status, 2)
    assert.match(result.stderr, /Audit incomplet/)
    assert.ok(!result.stderr.includes(root))
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})
