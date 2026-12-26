import { authAction, publicAuth, ownerAuth } from './private-auth.js'
import { OWNER_DIGEST, SEALED_DIGEST, SEALED_SIZE } from './private-config.js'

const KEY = 'blob:' + SEALED_DIGEST
const LIST = 'passes:' + SEALED_DIGEST
const ORIGIN = 'https://zhangmin.name'
const policy = {
  'Cache-Control': 'private, no-store, max-age=0',
  'CDN-Cache-Control': 'no-store',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), publickey-credentials-create=(self), publickey-credentials-get=(self)',
  'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; frame-src 'self' about:; connect-src 'self'; img-src data: blob:; frame-ancestors 'none'; form-action 'none'; base-uri 'none'; object-src 'none'"
}
const blank = status => new Response(null, {status,headers:policy})
const json = data => Response.json(data, {headers:policy})
export const digest = async bytes => Array.from(
  new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),
  n=>n.toString(16).padStart(2,'0')
).join('')
const path = '/private/'
const commands = new Set([...publicAuth,...ownerAuth,'install','open','check','list','add','remove'])

export async function serveRoom(request, env, html) {
  const u = new URL(request.url)
  if (u.origin !== ORIGIN) return blank(404)
  if (u.pathname === '/private') return new Response(null,{status:308,headers:{...policy,Location:path}})
  if (u.pathname === path) {
    if (!['GET','HEAD'].includes(request.method)) return blank(405)
    return new Response(request.method === 'HEAD' ? null : html, {
      headers:{...policy,'Content-Type':'text/html; charset=utf-8'}
    })
  }
  const op = u.pathname.slice(path.length)
  if (!commands.has(op)) return blank(404)
  if (request.method !== 'POST') return blank(405)
  if (request.headers.get('Origin') !== ORIGIN || u.search) return blank(403)
  const length = Number(request.headers.get('Content-Length') || 0)
  const type = request.headers.get('Content-Type')?.split(';')[0]
  if (op === 'install') {
    // Upload is immutable, digest-pinned and idempotent. Nothing can choose or replace the owner here.
    if (type !== 'application/octet-stream' || length !== SEALED_SIZE) return blank(400)
  } else {
    if (length > (op==='pass-bind' || op==='pass-finish' ? 16384 : 2048) || type !== 'application/json') return blank(400)
    if (!publicAuth.has(op) && !/^Bearer [0-9a-f]{64}$/.test(request.headers.get('Authorization') || '')) return blank(401)
  }
  try {
    const room = env.PRIVATE_ROOM
    const stub = room.get(room.idFromName('private-room-v1'))
    return await stub.fetch(request)
  } catch {
    return blank(503)
  }
}

// This handler is only reachable through the internal Durable Object binding.
export async function dispatchRoom(request, store, env) {
  const op = new URL(request.url).pathname.slice(path.length)
  if (op === 'install') {
    const body = await request.arrayBuffer()
    if (body.byteLength !== SEALED_SIZE || await digest(body) !== SEALED_DIGEST) return blank(403)
    const current = await store.get(KEY)
    if (!current) await store.put(KEY, body)
    const stored = await store.get(KEY)
    if (!stored || await digest(stored) !== SEALED_DIGEST) return blank(503)
    return json({verified:true,bytes:stored.byteLength})
  }
  const proof = request.headers.get('Authorization')?.slice(7)
  let id
  if (!publicAuth.has(op)) {
    if (!proof || !/^[0-9a-f]{64}$/.test(proof)) return blank(401)
    id = await digest(Uint8Array.from(proof.match(/../g),x=>parseInt(x,16)))
  }
  const owner = id === OWNER_DIGEST
  if (ownerAuth.has(op) || publicAuth.has(op)) {
    if (ownerAuth.has(op) && !owner) return blank(403)
    try {
      const bytes=await request.arrayBuffer()
      if (bytes.byteLength>16384) return blank(400)
      const input=JSON.parse(new TextDecoder().decode(bytes))
      if (!input || typeof input!=='object' || Array.isArray(input)) return blank(400)
      return json(await authAction(op,input,store,env))
    } catch (err) {
      const known=[400,403,409,429,503].includes(err?.status) && typeof err?.code==='string'
      return Response.json({error:known ? err.code : 'denied'}, {headers:policy,status:known ? err.status : 403})
    }
  }
  if (op === 'open' || op === 'check') {
    const pass = owner ? null : (await store.get(LIST) || []).find(g=>g.id===id && g.until>Date.now())
    if (!owner && !pass) return blank(403)
    if (op === 'check') return json({owner,until:pass?.until ?? null})
    const body = await store.get(KEY)
    if (!body) return blank(503)
    return new Response(body,{headers:{
      ...policy,'Content-Type':'application/octet-stream','X-Room-Role':owner?'owner':'guest',
      'X-Room-Wrap':pass?.wrapped || '', 'X-Room-Until':String(pass?.until || 0)
    }})
  }
  if (!owner) return blank(403)
  const view = a => a.filter(g=>g.until>Date.now()).map(({handle,until,created})=>({handle,until,created}))
  if (op === 'list') return json(view(await store.get(LIST) || []))
  if (op !== 'add' && op !== 'remove') return blank(404)
  const input = await request.json().catch(()=>null)
  if (!input) return blank(400)
  const { verifier, wrapped, hours, handle } = input
  if (op === 'add') {
    if (![1,24,168].includes(hours) || !/^[0-9a-f]{64}$/.test(verifier) ||
        typeof wrapped!=='string' || !/^[0-9a-f]{120}$/.test(wrapped) || verifier===OWNER_DIGEST) return blank(400)
  } else if (typeof handle !== 'string' || handle.length!==36) return blank(400)
  const now=Date.now()
  const changes=await store.transaction(async txn=>{
    let items=(await txn.get(LIST) || []).filter(g=>g.until>now)
    if (op==='add') {
      if(items.length>=10 || items.some(g=>g.id===verifier)) return null
      items.push({id:verifier,wrapped,handle:crypto.randomUUID(),created:now,until:now+hours*3600000})
    } else {
      items=items.filter(g=>g.handle!==handle)
    }
    await txn.put(LIST,items)
    return items
  })
  return changes ? json(view(changes)) : blank(409)
}

