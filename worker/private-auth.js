import { server, parsers } from '@passwordless-id/webauthn'
import { OWNER_DIGEST } from './private-config.js'

// Only signed-in owners may enroll. The Worker never receives the recovery key,
// the PRF output or the browser's non-exportable AES key.
const scope = 'private-auth-v6:' + OWNER_DIGEST
const stateKey = scope + ':owner'
const domain = 'zhangmin.name'
const expected = {origin: 'https://' + domain, domain, userVerified: true}
const encoded = bytes => btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
const nonce = () => encoded(crypto.getRandomValues(new Uint8Array(32)))
const check = (condition, code='denied', status=403) => {
  if (!condition) throw Object.assign(new Error(code), {code, status})
}
const envelope = s => typeof s === 'string' && /^[a-f0-9]{120}$/.test(s)
const token = s => typeof s === 'string' && /^[a-f0-9]{64}$/.test(s)
const idOK = s => typeof s === 'string' && /^[\w-]{1,1364}$/.test(s)
const defaults = () => ({keys:[], events:[], mail:null, cooldown:{}})
const read = async store => await store.get(stateKey) || defaults()
const log = (state, action) => {
  state.events = [{action, at:Date.now()}, ...state.events].slice(0,12)
}
const update = (store, fn) => store.transaction(async tx => {
  const state = await read(tx)
  const result = await fn(state)
  await tx.put(stateKey, state)
  return result
})
export const publicAuth = new Set(['pass-start','pass-finish','mail-start','mail-finish'])
export const ownerAuth = new Set(['security','pass-options','pass-bind','pass-remove','mail-bind','mail-confirm','mail-disable'])

// Public requests and authenticated registrations have separate bounded queues.
async function challenge(store, bind, take) {
  const slot = scope + (bind ? ':registration' : ':login')
  return store.transaction(async tx => {
    const now = Date.now()
    const list = (await tx.get(slot) || []).filter(x=>x.until>now)
    if (take !== undefined) {
      const found = list.find(x=>x.challenge===take)
      check(found,'expired')
      await tx.put(slot, list.filter(x=>x!==found))
      return found
    }
    check(list.length < (bind ? 8 : 96),'slow',429)
    const item = {challenge:nonce(), until:now+180000}
    if (bind) Object.assign(item,{userId:nonce(), confirm:nonce()})
    await tx.put(slot, [...list,item])
    return item
  })
}
async function verify(assertion, key, challenge, allowEmpty=false) {
  const result = await server.verifyAuthentication(assertion,key.credential,{
    ...expected,challenge,counter:key.counter
  })
  check(result.userId===key.userId || (allowEmpty && !result.userId))
  return result.counter
}
async function passkey(op, input, store) {
  if (op==='pass-start') return challenge(store,false)
  if (op==='pass-options') return challenge(store,true)
  if (op==='pass-remove') return update(store,state=>{
    check(state.keys.some(k=>k.credential.id===input.id))
    state.keys=state.keys.filter(k=>k.credential.id!==input.id)
    log(state,'removed')
    return {ok:true}
  })
  const bind = op==='pass-bind'
  const {assertion, registration, mode, wrapped} = input
  check(idOK(assertion?.id) && idOK(input.challenge))
  const pending = await challenge(store,bind,input.challenge)
  if (bind) {
    check(['prf','local'].includes(mode) && envelope(wrapped))
    check(registration?.id===assertion.id && [-7,-257].includes(registration.response?.publicKeyAlgorithm))
    const {flags} = parsers.parseAuthenticator(registration.response.authenticatorData)
    check(flags.userPresent && flags.attestedData)
    const data = await server.verifyRegistration(registration,{...expected,challenge:pending.challenge})
    const {id,publicKey,algorithm} = data.credential
    check(idOK(publicKey))
    const key = {credential:{id,publicKey,algorithm},userId:pending.userId,counter:data.authenticator.counter}
    // Verify possession with a second challenge before making the key usable.
    key.counter = await verify(assertion,key,pending.confirm,true)
    return update(store,state=>{
      check(state.keys.length<8,'capacity',409)
      check(!state.keys.some(k=>k.credential.id===id),'duplicate',409)
      state.keys.push({...key,mode,wrapped,created:Date.now(),last:0})
      log(state,'bound')
      return {ok:true}
    })
  }
  const key = (await read(store)).keys.find(k=>k.credential.id===assertion.id)
  check(key)
  const counter = await verify(assertion,key,pending.challenge)
  return update(store,state=>{
    const current = state.keys.find(k=>k.userId===key.userId && k.credential.id===assertion.id)
    check(current && (!current.counter || counter>current.counter))
    current.counter = counter
    current.last = Date.now()
    log(state,'passkey')
    return {mode:current.mode,wrapped:current.wrapped}
  })
}

const encode = text => new TextEncoder().encode(text)
async function codeDigest(ticket,code) {
  return encoded(new Uint8Array(await crypto.subtle.digest('SHA-256',encode(ticket+'|'+code))))
}
function newCode() {
  let value
  do { value = crypto.getRandomValues(new Uint32Array(1))[0] } while(value>=4200000000)
  return String(value%100000000).padStart(8,'0')
}
async function sendCode(env,email,code,bind) {
  try {
    await env.EMAIL.send({
      from:'noreply@zhangmin.name',to:email,
      subject:bind?'私人空间 · 绑定备用邮箱':'私人空间 · 登录验证码',
      text:'你正在 zhangmin.name '+(bind?'绑定备用邮箱':'登录私人空间')+'。验证码为 '+code+'，5 分钟内有效，仅可使用一次。请勿转发。如非本人操作，请忽略此邮件。'
    })
  } catch (err) {
    // Report only fixed categories. Provider messages may include private addresses.
    if (err?.code==='E_RECIPIENT_PLAN_RESTRICTED') return 'verifyDestination'
    if (err?.code==='E_RECIPIENT_SUPPRESSED') return 'suppressed'
    if (err?.code==='E_EMAIL_SENDING_NOT_READY') return 'onboarding'
    if (err?.code?.startsWith('E_RECIPIENT')) return 'recipient'
    if (err?.code?.startsWith('E_SENDER')) return 'sender'
    if (err?.code==='E_RATE_LIMIT_EXCEEDED') return 'slow'
    return 'delivery'
  }
}
async function mail(op, input, store, env) {
  if (op==='mail-disable') return update(store,state=>{
    state.mail=null
    delete state.pair
    delete state.login
    log(state,'disabled')
    return {ok:true}
  })
  const {device,code,wrapped} = input
  const email = typeof input.email==='string' ? input.email.trim().toLowerCase() : ''
  check(token(device) && email.length<=254 && /^[a-z0-9._%+-]{1,64}@[a-z0-9.-]+\.[a-z]{2,63}$/.test(email),'address',400)
  const bind = op==='mail-bind' || op==='mail-confirm'
  const purpose = bind?'pair':'login'
  if (op==='mail-bind' || op==='mail-start') {
    const value = newCode(), ticket = nonce()
    const hash = await codeDigest(ticket,value)
    await update(store,state=>{
      if (!bind) check(state.mail?.email===email && state.mail.devices.some(d=>d.device===device),'unpaired')
      const now=Date.now()
      const recent=(state.cooldown[purpose]||[]).filter(t=>t>now-3600000)
      check(recent.length<8 && (!recent.length || recent.at(-1)<=now-60000),'slow',429)
      state.cooldown[purpose]=[...recent,now]
      state[purpose]={ticket,hash,email,device,expires:now+300000,tries:5,ready:false}
    })
    // Sending is outside the transaction. A failed send cannot authorize a session.
    const failure = await sendCode(env,email,value,bind)
    const ready = await update(store,state=>{
      if (state[purpose]?.ticket!==ticket) return false
      if (failure) delete state[purpose]
      else state[purpose].ready=true
      return !failure
    })
    check(ready,failure||'expired',503)
    return {sent:true}
  }
  check(typeof code==='string' && /^\d{8}$/.test(code) && (!bind || envelope(wrapped)),'invalid',400)
  const pending = (await read(store))[purpose]
  check(pending?.ready && pending.device===device && pending.email===email,'invalid')
  const hash = await codeDigest(pending.ticket,code)
  const result = await update(store,state=>{
    const saved=state[purpose]
    if (!saved?.ready || saved.ticket!==pending.ticket || saved.expires<=Date.now()) return null
    if (hash!==saved.hash) {
      if (--saved.tries<=0) delete state[purpose]
      return null
    }
    delete state[purpose]
    if (bind) {
      const list = state.mail?.email===email ? state.mail.devices : []
      const devices=list.filter(d=>d.device!==device)
      check(devices.length<8,'capacity',409)
      devices.push({device,wrapped})
      state.mail={email,devices}
      delete state.login
      log(state,'paired')
      return {ok:true}
    }
    const match=state.mail?.email===email && state.mail.devices.find(d=>d.device===device)
    if (!match) return null
    log(state,'email')
    return {wrapped:match.wrapped}
  })
  check(result,'invalid')
  return result
}
export async function authAction(op, input, store, env) {
  if (op==='security') {
    const {keys,events,mail}=await read(store)
    const address = mail?.email
    return {
      keys:keys.map(({credential,created,last,mode})=>({id:credential.id,created,last,mode})),
      events,
      email:address ? address[0]+'•••@'+address.split('@')[1] : '',
      devices:mail?.devices.length||0,
      paired:!!mail?.devices.some(d=>d.device===input.device)
    }
  }
  check(publicAuth.has(op)||ownerAuth.has(op))
  return op.startsWith('pass-') ? passkey(op,input,store) : mail(op,input,store,env)
}
