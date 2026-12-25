/** Exercise the real TypeScript middleware with isolated token/DB boundaries. */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import test from 'node:test'
import ts from 'typescript'

const source = readFileSync(new URL('../lib/auth-middleware.ts', import.meta.url), 'utf8')
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
})

function middleware({ token = null, staff = null, failure = null } = {}) {
  const resolvedIds = []
  const logs = []
  const exports = {}
  const dependencies = {
    'server-only': {},
    'next-auth/jwt': { getToken: async () => token },
    '@/lib/staff-authorization': {
      getActiveStaffUser: async (id) => {
        resolvedIds.push(id)
        if (failure) throw failure
        return staff
      },
    },
  }
  runInNewContext(outputText, {
    exports,
    require: (name) => {
      assert.ok(Object.hasOwn(dependencies, name), `Unexpected dependency: ${name}`)
      return dependencies[name]
    },
    process: { env: {} },
    Response,
    console: { error: (...args) => logs.push(args) },
  })
  return { ...exports, resolvedIds, logs }
}

const validToken = { sub: 'staff-id', role: 'admin', email: 'old@example.test', name: 'Test' }
const activeOperator = { email: 'current@example.test', role: 'operator' }

test('rejects unauthenticated and malformed sessions without querying staff', async () => {
  for (const token of [null, {}, { sub: '' }, { sub: 42 }]) {
    const auth = middleware({ token, staff: activeOperator })
    assert.equal(await auth.authenticateRequest({}), null)
    assert.deepEqual(auth.resolvedIds, [])
  }
})

test('an existing valid cookie is denied when the current staff authorization is revoked', async () => {
  const auth = middleware({ token: validToken, staff: null })
  assert.equal(await auth.authenticateRequest({}), null)
  assert.deepEqual(auth.resolvedIds, ['staff-id'])
})

test('uses the current role and email rather than stale token claims', async () => {
  const auth = middleware({ token: validToken, staff: activeOperator })
  const user = await auth.authenticateRequest({})
  assert.equal(user.id, validToken.sub)
  assert.equal(user.role, 'operator')
  assert.equal(user.email, activeOperator.email)
  assert.equal(user.name, validToken.name)
})

test('role-protected handlers cannot execute using an old admin claim after a downgrade', async () => {
  const auth = middleware({ token: validToken, staff: activeOperator })
  let executions = 0
  const handler = auth.requireRole(['admin'])(async () => {
    executions++
    return new Response('ok')
  })
  assert.equal((await handler({})).status, 403)
  assert.equal(executions, 0)
})

test('revoked sessions cannot execute authenticated handlers', async () => {
  const auth = middleware({ token: validToken, staff: null })
  let executions = 0
  const handler = auth.requireAuth(async () => {
    executions++
    return new Response('ok')
  })
  assert.equal((await handler({})).status, 401)
  assert.equal(executions, 0)
})

test('active authorized staff can still execute the handler with its context', async () => {
  const auth = middleware({ token: validToken, staff: activeOperator })
  const context = { params: { id: 'resource' } }
  const handler = auth.requireRole(['operator'])(async (_request, user, received) => {
    assert.equal(user.role, 'operator')
    assert.equal(received, context)
    return new Response('ok', { status: 201 })
  })
  assert.equal((await handler({}, context)).status, 201)
})

test('a verification outage fails closed and never logs provider error details', async () => {
  const privateDetail = 'PRIVATE_PROVIDER_ERROR_DETAIL'
  const auth = middleware({ token: validToken, failure: new Error(privateDetail) })
  assert.equal(await auth.authenticateRequest({}), null)
  assert.equal(auth.logs.length, 1)
  assert.ok(!JSON.stringify(auth.logs).includes(privateDetail))
})
