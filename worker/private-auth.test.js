import { createHash, generateKeyPairSync, randomBytes, sign } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { authAction } from './private-auth.js'

const wrapped = 'a'.repeat(120)
const mailbox = { email: 'owner@example.com', device: '0'.repeat(64) }
const rejected = promise => expect(promise).rejects.toMatchObject({ code: expect.any(String), status: expect.any(Number) })

function room(sendFailure) {
  let state = new Map()
  const storage = {
    async get(k) { return structuredClone(state.get(k)) },
    async put(k, v) { state.set(k, structuredClone(v)) },
    async transaction(fn) {
      const before = structuredClone(state)
      try { return await fn(storage) } catch (error) { state = before; throw error }
    }
  }
  const outbox = []
  const env = { EMAIL: { async send({ text }) {
    if (sendFailure) throw Object.assign(new Error('private provider message'),{code:sendFailure})
    outbox.push(text)
  } } }
  const run = (op, body = {}) => authAction(op, body, storage, env)
  async function send(op) {
    const n = outbox.length
    await run(op, mailbox)
    expect(outbox).toHaveLength(n + 1)
    return outbox[n].match(/\b\d{8}\b/)[0]
  }
  return { run, send, outbox }
}

// Synthetic platform authenticator. Each test uses a fresh P-256 key and credential ID.
function authenticator() {
  const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' })
  const hash = value => createHash('sha256').update(value).digest()
  const encode = value => value.toString('base64url')
  const rawId = randomBytes(32), id = encode(rawId)
  const { x, y } = publicKey.export({ format: 'jwk' })
  const attested = Buffer.concat([
    Buffer.alloc(16), Buffer.from([0, rawId.length]), rawId,
    // CBOR COSE_Key for ES256 on P-256.
    Buffer.from('a5010203262001215820', 'hex'), Buffer.from(x, 'base64url'),
    Buffer.from('225820', 'hex'), Buffer.from(y, 'base64url')
  ])
  let userHandle
  function response(create, challenge, { origin = 'https://zhangmin.name', uv = true, counter = 0 } = {}) {
    const type = create ? 'webauthn.create' : 'webauthn.get'
    const client = Buffer.from(JSON.stringify({ type, challenge, origin, crossOrigin: false }))
    const flags = Buffer.alloc(5)
    flags[0] = 1 | (uv ? 4 : 0) | (create ? 64 : 0)
    flags.writeUInt32BE(counter, 1)
    const data = Buffer.concat([hash('zhangmin.name'), flags, ...(create ? [attested] : [])])
    const json = { id, rawId: id, type: 'public-key', authenticatorAttachment: 'platform',
      clientExtensionResults: {}, response: { clientDataJSON: encode(client), authenticatorData: encode(data) } }
    if (create) {
      json.user = { id: userHandle, name: 'fixture', displayName: 'Fixture' }
      const prefix = Buffer.from('\xa3\x63fmt\x64none\x67attStmt\xa0\x68authData\x58', 'latin1')
      Object.assign(json.response, {
        attestationObject: encode(Buffer.concat([prefix, Buffer.from([data.length]), data])),
        publicKey: encode(publicKey.export({ format: 'der', type: 'spki' })),
        publicKeyAlgorithm: -7, transports: ['internal']
      })
    } else {
      json.response.userHandle = userHandle
      json.response.signature = encode(sign('sha256', Buffer.concat([data, hash(client)]), privateKey))
    }
    return json
  }
  return {
    id,
    create(challenge, userId, options) { userHandle = userId; return response(true, challenge, options) },
    get(challenge, options) { return response(false, challenge, options) }
  }
}

async function enroll(run, dev, options) {
  const { challenge, userId, confirm } = await run('pass-options')
  const body = { challenge, registration: dev.create(challenge, userId, options),
    assertion: dev.get(confirm), mode: 'prf', wrapped }
  await run('pass-bind', body)
  return body
}

describe('private passkeys', () => {
  it('binds with proof of possession, consumes challenges and revokes access', async () => {
    const { run } = room(), dev = authenticator()
    const binding = await enroll(run, dev)
    await rejected(run('pass-bind', binding))
    const { challenge } = await run('pass-start')
    const body = { challenge, assertion: dev.get(challenge) }
    expect(await run('pass-finish', body)).toMatchObject({ mode: 'prf', wrapped })
    await rejected(run('pass-finish', body))
    const pending = await run('pass-start')
    await run('pass-remove', { id: dev.id })
    await rejected(run('pass-finish', { challenge: pending.challenge, assertion: dev.get(pending.challenge) }))
  })

  it.each([{ uv: false }, { origin: 'https://example.org' }])('rejects registration and sign-in with %j', async options => {
    const { run } = room(), dev = authenticator()
    await expect(enroll(run, dev, options)).rejects.toThrow()
    await enroll(run, dev)
    const { challenge } = await run('pass-start')
    await expect(run('pass-finish', { challenge, assertion: dev.get(challenge, options) })).rejects.toThrow()
    await rejected(run('pass-finish', { challenge, assertion: dev.get(challenge) }))
  })
})

describe('private email recovery', () => {
  it.each([
    ['E_RECIPIENT_PLAN_RESTRICTED','verifyDestination'],
    ['E_RECIPIENT_NOT_ALLOWED','recipient'],
    ['E_RECIPIENT_SUPPRESSED','suppressed'],
    ['E_EMAIL_SENDING_NOT_READY','onboarding'],
    ['E_SENDER_DOMAIN_NOT_CONFIGURED','sender'],
    ['E_OTHER','delivery']
  ])('handles %s without authorizing recovery', async (failure,code) => {
    const {run,outbox}=room(failure)
    await expect(run('mail-bind', mailbox)).rejects.toMatchObject({status:503,code,message:code})
    expect(outbox).toHaveLength(0)
    await rejected(run('mail-confirm',{...mailbox,code:'00000000',wrapped}))
    expect(await run('security')).toMatchObject({devices:0,email:''})
  })

  it('separates binding from login and consumes each code once', async () => {
    const { run, send } = room()
    const bind = { ...mailbox, code: await send('mail-bind'), wrapped }
    await run('mail-confirm', bind)
    await rejected(run('mail-confirm', bind))
    const login = { ...mailbox, code: await send('mail-start') }
    expect(await run('mail-finish', login)).toMatchObject({ wrapped })
    await rejected(run('mail-finish', login))
  })

  it('limits access to paired devices and invalidates pending codes on disable', async () => {
    const { run, send } = room()
    await run('mail-confirm', { ...mailbox, code: await send('mail-bind'), wrapped })
    await rejected(run('mail-start', { ...mailbox, device: '1'.repeat(64) }))
    const code = await send('mail-start')
    await run('mail-disable')
    await rejected(run('mail-finish', { ...mailbox, code }))
  })

  it('limits repeat sends and rejects incorrect codes', async () => {
    const { run, send, outbox } = room()
    const code = await send('mail-bind')
    await rejected(run('mail-bind', mailbox))
    expect(outbox).toHaveLength(1)
    const wrong = value => (value[0] === '0' ? '1' : '0') + value.slice(1)
    await rejected(run('mail-confirm', { ...mailbox, code: wrong(code), wrapped }))
    await run('mail-confirm', { ...mailbox, code, wrapped })
    const login = await send('mail-start')
    await rejected(run('mail-start', mailbox))
    expect(outbox).toHaveLength(2)
    for (let i = 0; i < 5; i++) await rejected(run('mail-finish', { ...mailbox, code: wrong(login) }))
    await rejected(run('mail-finish', { ...mailbox, code: login }))
  })
})
