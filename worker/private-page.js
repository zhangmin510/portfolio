// No user records or keys belong in this file.
export const privatePage = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#0d1117">
<meta name="robots" content="noindex,nofollow,noarchive,nosnippet">
<meta name="referrer" content="no-referrer">
<title>私人空间 · zhangmin.name</title>
<style>
:root{color-scheme:dark;--bg:#0d1117;--fg:#edf3fa;--sub:#a3b2c3;--line:#2b3945;--mint:#75edbc;--mono:ui-monospace,"SFMono-Regular",Consolas,"Liberation Mono",monospace;font:16px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:var(--fg);background:var(--bg)}
*{box-sizing:border-box}[hidden]{display:none!important}body,h1,h2,p,form{margin:0}
button,input,textarea,select{font:inherit;color:inherit}button,select,input[type=file],input::file-selector-button{cursor:pointer}
button,a,input,select,textarea{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button,a,input,select{transition:background .18s,border-color .18s,color .18s}
button{border:1px solid var(--line);border-radius:.6rem;background:#18212c;font-weight:600;line-height:1.35}
button:hover{border-color:#507365;background:#1b312d}button:disabled{cursor:wait;opacity:.6}
a{text-decoration:none;color:var(--sub)}a:hover{color:var(--mint)}
:focus-visible{outline:2px solid var(--mint);outline-offset:3px}
#login{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;align-items:center;isolation:isolate;position:relative;background:radial-gradient(ellipse 490px 450px at 50% 36%,#122b29,transparent),linear-gradient(#0d1117,#0a1016)}
#login:before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background-image:linear-gradient(#8daea50d 1px,transparent 1px),linear-gradient(90deg,#8daea50d 1px,transparent 1px);background-size:42px 42px;background-position:center;mask-image:radial-gradient(ellipse 570px 500px at 50% 40%,#000,transparent)}
.mast{width:min(1140px,91%);display:flex;align-items:center;justify-content:space-between;min-height:76px;border-bottom:1px solid #26323d;padding-top:env(safe-area-inset-top)}
.brand{font:700 18px/1.2 var(--mono);letter-spacing:-.7px;color:var(--fg);white-space:nowrap}
.brand b{color:var(--mint);margin-right:9px;font-weight:700}.brand span{color:var(--sub);font-weight:500}
.back{display:inline-flex;gap:8px;align-items:center;font-size:14px;min-height:44px}
.shell{margin:auto;width:min(408px,calc(100% - 40px));padding:18px 0 max(42px,env(safe-area-inset-bottom))}
.seal{display:block;width:185px;max-width:100%;height:auto;margin:0 auto;overflow:visible;color:var(--mint)}
.rotor{transform-origin:100px 79px;animation:turn 36s linear infinite}.secondary{animation-duration:24s;animation-direction:reverse}
@keyframes turn{to{transform:rotate(360deg)}}
h1{font-size:32px;font-weight:670;text-align:center;letter-spacing:.095em;text-indent:.095em;line-height:1.25}
.hint{text-align:center;color:var(--sub);font-size:15px;margin:10px 0 26px}
input,select,textarea{display:block;border:1px solid #34434f;background:#0b131c;width:100%;min-width:0;border-radius:10px;padding:12px 14px}
input:focus,textarea:focus,select:focus{border-color:#68d2a6}
#keyText{height:51px;font-family:var(--mono);letter-spacing:.12em;padding-left:44px}
#keyText::placeholder{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:#899bae;letter-spacing:.035em;font-size:15px}
.filelabel{display:block;color:#c7d6df;margin-bottom:9px;font-size:14px;font-weight:550}
input[type=file]{height:60px;line-height:38px;color:var(--sub);font-size:14px;padding:10px 12px;background:#122420;border:1px dashed #457665;overflow:hidden;text-overflow:ellipsis}
input[type=file]:hover{background:#163127;border-color:var(--mint)}
input::file-selector-button{height:38px;margin:0 14px 0 0;line-height:1.2;color:#abf6d7;background:#204538;border:1px solid #31604f;border-radius:7px;padding:0 14px;font-size:14px;font-weight:600}
.divider{display:flex;gap:14px;align-items:center;font-size:13px;color:#93a9b9;margin:19px 0 14px}
.divider:before,.divider:after{content:"";background:var(--line);height:1px;flex:1}
.code{display:block;position:relative}.code svg{position:absolute;left:15px;top:15px;color:#8b9dad;pointer-events:none}.code:focus-within svg{color:var(--mint)}
.primary{display:flex;align-items:center;justify-content:center;gap:9px;font-size:16px;min-height:49px;width:100%;background:#75edbc;color:#09201a;border:1px solid #8df6cc;font-weight:680;box-shadow:0 8px 34px #45e9aa12}
.primary:hover{background:#96f6ce;border-color:#a9ffdc}
#keyForm .primary,#send{margin-top:17px}
#msg,#result,#notice{font-size:14px;line-height:1.5;color:#ffbb9a;overflow-wrap:anywhere}
#msg{min-height:21px;text-align:center;margin-top:12px}#notice,#result{color:#b8e7d4;margin-top:10px}
#install{border-top:1px solid var(--line);padding-top:19px;margin-top:8px}
#desk{position:fixed;inset:0;display:grid;grid-template-rows:calc(36px + env(safe-area-inset-top)) minmax(0,1fr);background:#040d1c}
.bar{padding:env(safe-area-inset-top) max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left));display:flex;gap:10px;align-items:center;background:#0a131f;border-bottom:1px solid #1b3242;white-space:nowrap}
.bar .brand{font-size:14px;flex-shrink:0}.bar .brand b{margin-right:6px}#role{color:#9fbbca;font-size:13px;overflow:hidden;text-overflow:ellipsis;margin-right:auto}
.bar button{height:32px;line-height:1.2;font-size:14px;border:0;background:none;color:#abd3e4;padding:0 6px;flex-shrink:0}
.bar #lock{display:inline-flex;align-items:center;gap:5px;color:var(--mint)}
.bar button:hover{background:#163342}
#frame{min-height:0;overflow:hidden}#frame iframe{display:block;width:100%;height:100%;border:0}
dialog{width:min(460px,calc(100% - 28px));max-height:90svh;background:#111b26;border:1px solid #314352;border-radius:18px;padding:24px;color:var(--fg);box-shadow:0 30px 120px #0009}
dialog::backdrop{background:#020910c9;backdrop-filter:blur(6px)}
.dhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}.dhead h2{font-size:21px}
#closePanel{display:grid;place-items:center;width:36px;height:36px;border-radius:50%}
#ttl{margin:7px 0 12px}#issued{margin-top:14px;color:var(--mint);font:15px/1.4 var(--mono);resize:vertical;height:82px}
#grants>div{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid #2a3945;font-size:14px}
#grants span{overflow-wrap:anywhere}#grants button{min-width:60px;min-height:36px;flex-shrink:0;color:#ffc5b1}
.disclaimer{font-size:14px;color:var(--sub);margin-top:14px}
@media(max-width:520px){.mast{min-height:calc(60px + env(safe-area-inset-top));width:calc(100% - 36px)}.mast .brand{font-size:16px}.back{font-size:13px;gap:6px}.shell{padding-top:8px}.bar{gap:4px}.bar .brand{font-size:12px}.bar button{font-size:13px;padding:0 4px}.bar .brand b{display:none}.seal{width:163px}h1{font-size:28px}.hint{font-size:14px;margin-bottom:22px}dialog{padding:18px}}
@media(max-width:355px){.bar .brand span{display:none}.back svg{display:none}}@media(max-height:670px){.seal{width:119px}.shell{padding:6px 0 14px}.mast{min-height:56px}.hint{margin:7px 0 14px}.divider{margin:12px 0}.shell h1{font-size:26px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<main id="login">
<header class="mast">
<a class="brand" href="/"><b>&gt;_</b>zhangmin<span>.name</span></a>
<a class="back" href="/panoramas/"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="1.5" y="1.5" width="5" height="5" rx="1"/><rect x="9.5" y="1.5" width="5" height="5" rx="1"/><rect x="1.5" y="9.5" width="5" height="5" rx="1"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/></svg>全景图目录</a>
</header>
<div class="shell">
<svg class="seal" aria-hidden="true" viewBox="0 0 200 158" fill="none">
<defs>
<radialGradient id="halo"><stop stop-color="#75edbc" stop-opacity=".21"/><stop offset="1" stop-color="#75edbc" stop-opacity="0"/></radialGradient>
<linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c4ffdf"/><stop offset=".56" stop-color="#47dbaa"/><stop offset="1" stop-color="#17403e"/></linearGradient>
</defs>
<circle cx="100" cy="79" r="92" fill="url(#halo)"/>
<path d="M4 79H50M150 79H196M100 5V25M100 133V153" stroke="#488676" stroke-width=".7"/>
<g stroke="#73eabd" stroke-opacity=".32"><circle cx="100" cy="79" r="63" stroke-dasharray=".9 4.05" stroke-width="5"/><circle cx="100" cy="79" r="53" stroke-width=".7"/><circle cx="100" cy="79" r="42" stroke-width=".8"/></g>
<g class="rotor"><circle cx="100" cy="79" r="71" stroke="#8ee8cd" stroke-opacity=".3" stroke-dasharray="62 33 19 54 92 42 88 88"/><circle cx="171" cy="79" r="2.6" fill="#99ffd8"/><path d="M91 8L100 5L109 8" stroke="#a5ffda" stroke-width="1.4"/></g>
<g class="rotor secondary"><circle cx="100" cy="79" r="53" stroke="url(#ring)" stroke-width="1.5" stroke-dasharray="54 63 24 45 50 97"/><circle cx="153" cy="79" r="2.3" fill="#a4ffdf"/></g>
<path d="M89 74V65A11 11 0 1 1 111 65V74" stroke="#a5ffdb" stroke-width="3.3" stroke-linecap="round"/>
<rect x="81" y="73" width="38" height="30" rx="7" stroke="#8af6c9" stroke-width="2" fill="#10372d"/>
<circle cx="100" cy="85" r="3.3" fill="#9affce"/><path d="M100 86V92" stroke="#9affce" stroke-width="3" stroke-linecap="round"/>
</svg>
<h1>私人空间</h1>
<p class="hint">仅限授权访问。请选择钥匙文件或输入访问码。</p>
<form id="keyForm" autocomplete="off">
<label class="filelabel" for="keyFile">钥匙文件</label>
<input id="keyFile" type="file" accept=".txt" aria-describedby="msg">
<label for="keyText" class="divider">或输入访问码</label>
<div class="code">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="15" r="5"/><path d="M11.5 11.5L21 2M17 6L20 9M14 9L16 11"/></svg>
<input type="password" id="keyText" placeholder="粘贴访问码" autocomplete="off" autocapitalize="none" spellcheck="false" autocorrect="off" aria-describedby="msg">
</div>
<button type="submit" class="primary">解锁</button>
<p id="msg" role="status" aria-live="polite"></p>
</form>
<noscript>请启用 JavaScript 后再解锁。</noscript>
<section id="install" hidden>
<label for="parcel" class="filelabel">选择加密包</label>
<input type="file" id="parcel">
<button class="primary" type="button" id="send">导入加密包</button>
<p id="result" role="status"></p>
</section>
</div>
</main>
<div id="desk" hidden>
<header class="bar">
<a class="brand" href="/panoramas/"><b>&gt;_</b>zhangmin<span>.name</span></a>
<span id="role"></span>
<button type="button" id="grantBtn">权限管理</button>
<button type="button" id="lock"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="7" width="10" height="8" rx="2"/><path d="M5 7V4a3 3 0 0 1 6 0v3"/></svg>锁定</button>
</header>
<div id="frame"></div>
</div>
<dialog id="manage" aria-labelledby="manageTitle">
<div class="dhead"><h2 id="manageTitle">权限管理</h2><button id="closePanel" type="button" aria-label="关闭"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M2 2L14 14M2 14L14 2"/></svg></button></div>
<label for="ttl" class="filelabel">临时访问码有效期</label>
<select id="ttl"><option value="1">一小时</option><option value="24">一天</option><option value="168">一周</option></select>
<button id="grant" type="button" class="primary">生成临时访问码</button>
<textarea id="issued" readonly hidden aria-label="新生成的临时访问码" spellcheck="false"></textarea>
<p id="notice" role="status"></p>
<div id="grants"></div>
<p class="disclaimer">请只把临时访问码交给信任的人。撤销后无法再次访问，已下载的副本无法收回。</p>
</dialog>
<script>(() => {
  'use strict'
  const $ = id => document.getElementById(id)
  const enc = new TextEncoder(), dec = new TextDecoder()
  const prefix='zhangmin.name/private/v1', salt = enc.encode(prefix)
  const hex = data => Array.from(new Uint8Array(data),v=>v.toString(16).padStart(2,'0')).join('')
  const unhex = str => Uint8Array.from(str.match(/../g)||[],h=>parseInt(h,16))
  const makeCode = raw => 'ZM1-'+btoa(String.fromCharCode(...raw)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
  const rawKey = s => {
    if(!/^ZM1-[a-zA-Z\\d_-]{43}$/.test(s))throw Error('invalid')
    const k = Uint8Array.from(atob(s.slice(4).replaceAll('-','+').replaceAll('_','/')+'='),v=>v.charCodeAt(0))
    if(makeCode(k)!==s)throw Error('invalid')
    return k
  }
  async function derive(raw,label){
    const seed=await crypto.subtle.importKey('raw',raw,'HKDF',false,['deriveBits'])
    return new Uint8Array(await crypto.subtle.deriveBits(
      {name:'HKDF',salt,hash:'SHA-256',info:enc.encode(label)},seed,256))
  }
  async function aes(key,bytes,label,seal=false){
    const mode=seal?'encrypt':'decrypt'
    const iv=seal?crypto.getRandomValues(new Uint8Array(12)):bytes.slice(0,12)
    const imported=await crypto.subtle.importKey('raw',key,'AES-GCM',false,[mode])
    const out=new Uint8Array(await crypto.subtle[mode](
      {name:'AES-GCM',iv,additionalData:enc.encode(label),tagLength:128},imported,seal?bytes:bytes.slice(12)))
    if(!seal)return out
    const combined=new Uint8Array(12+out.length);combined.set(iv);combined.set(out,12);return combined
  }
  const api=(op,proof,body={})=>fetch('/private/'+op,{
    method:'POST',cache:'no-store',credentials:'omit',referrerPolicy:'strict-origin',redirect:'error',
    headers:{Authorization:'Bearer '+proof,'Content-Type':'application/json'},body:JSON.stringify(body)
  })
  const stamp = ms => new Date(ms).toLocaleString('zh-CN',{hour12:false})
  let session=null,pending=false,attempt=0,verifying=false
  const error=t=>{$('msg').textContent=t}
  function lock(text='已锁定'){
    attempt++;pending=false
    $('frame').replaceChildren()
    if(session){session.content.fill(0);session.proof='';session=null}
    if($('manage').open)$('manage').close()
    $('keyForm').reset();$('desk').hidden=true;$('login').hidden=false
    $('issued').value='';$('issued').hidden=true;$('grants').replaceChildren()
    error(text)
  }
  async function readNote(s){
    try{
      const value=localStorage.getItem(s.noteId)
      return {ok:true,value:value?dec.decode(await aes(s.notes,unhex(value),'notes/v1')):'{}'}
    }catch{return {ok:false,value:'{}'}}
  }
  addEventListener('message',async ev=>{
    const s=session
    if(!s||ev.source!==s.frame.contentWindow||ev.origin!=='null')return
    const type=ev.data?.type
    if(type==='active'){s.active=Date.now();return}
    if(type==='ready'&&!s.ready){
      s.ready=true
      const note=await readNote(s)
      if(s===session)s.frame.contentWindow.postMessage({type:'start',...note},'*')
    }
    if(type==='persist'&&s.ready&&typeof ev.data.value==='string'){
      const seq=++s.seq
      let ok=false
      try{
        const value=hex(await aes(s.notes,enc.encode(ev.data.value),'notes/v1',true))
        if(seq!==s.seq)return
        localStorage.setItem(s.noteId,value);ok=true
      }catch{}
      if(session===s)s.frame.contentWindow.postMessage({type:'saved',ok},'*')
    }
  })
  async function unlock(code){
    if(pending||session)return
    pending=true
    const id=++attempt
    $('keyForm').reset();error('正在验证访问权限…')
    try{
      const raw=rawKey(code.trim()), proof=hex(await derive(raw,'access'))
      const resp=await api('open',proof)
      if(!resp.ok)throw Error(resp.status===503?'service':'invalid')
      const owner=resp.headers.get('X-Room-Role')==='owner'
      const content=owner?await derive(raw,'content'):await aes(await derive(raw,'wrap'),unhex(resp.headers.get('X-Room-Wrap')),'wrap/v1')
      const bytes=await aes(content,new Uint8Array(await resp.arrayBuffer()),prefix)
      if(!('DecompressionStream' in window))throw Error('browser')
      const html=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
      const notes=await derive(raw,'notes'),noteId='pwp.v1.'+hex(await derive(raw,'index')).slice(0,32)
      if(id!==attempt)return
      const frame=document.createElement('iframe')
      frame.title='私人空间内容'
      frame.setAttribute('sandbox','allow-scripts allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox')
      frame.referrerPolicy='no-referrer'
      frame.style.cssText='width:100%;height:100%;border:0;display:block'
      session={frame,owner,proof,content,notes,noteId,active:Date.now(),checked:Date.now(),until:+resp.headers.get('X-Room-Until'),seq:0}
      $('grantBtn').hidden=!owner;$('role').textContent=owner?'所有者':'临时访问'
      $('login').hidden=true;$('desk').hidden=false
      frame.srcdoc=html
      $('frame').replaceChildren(frame)
      error('')
    }catch(err){
      if(id===attempt)lock(({service:'内容暂未就绪，请稍后重试。',browser:'请使用新版 Safari、Chrome 或 Edge。',invalid:'访问钥匙无效、已过期或已被撤销。'})[err.message]||'未能解锁，请检查网络、钥匙及浏览器版本。')
    }finally{if(id===attempt)pending=false}
  }
  $('keyForm').addEventListener('submit',e=>{e.preventDefault();unlock($('keyText').value)})
  $('keyFile').addEventListener('change',async e=>{
    const f=e.target.files[0]
    if(!f)return
    if(f.size>256){e.target.value='';error('请选择访问钥匙文本文件。');return}
    try{await unlock(await f.text())}catch{error('无法读取钥匙文件。')}
  })
  $('lock').onclick=()=>lock()
  for(const k of ['pointerdown','keydown','wheel'])addEventListener(k,()=>{if(session)session.active=Date.now()},{passive:true})
  addEventListener('pagehide',()=>lock())
  async function check(){
    const s=session
    if(!s)return
    const now=Date.now()
    if(now-s.active>=900000){lock('15 分钟未操作，已自动锁定。');return}
    if(s.owner)return
    if(s.until<=now){lock('临时访问已到期。');return}
    if(verifying||now-s.checked<15000)return
    verifying=true
    try{
      const r=await api('check',s.proof)
      if(!r.ok)throw Error()
      s.checked=Date.now()
    }catch{if(s===session)lock('临时权限已失效或无法验证。')}
    finally{verifying=false}
  }
  setInterval(check,3000)
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})
  function renderGrants(list){
    $('grants').replaceChildren()
    if(!list.length){$('grants').textContent='仅所有者可访问，暂无临时授权。';return}
    for(const item of list){
      const row=document.createElement('div'),title=document.createElement('span'),b=document.createElement('button')
      title.textContent=item.handle.slice(0,6)+' · '+stamp(item.until)+' 到期'
      b.textContent='撤销';b.type='button'
      b.onclick=async()=>{
        if(!session?.owner)return
        const s=session
        try{
          const r=await api('remove',s.proof,{handle:item.handle})
          if(!r.ok)throw Error()
          const values=await r.json()
          if(s!==session)return
          renderGrants(values);$('issued').value='';$('issued').hidden=true
          $('notice').textContent='已撤销，下次权限校验时锁定。'
        }catch{$('notice').textContent='撤销未完成，请刷新列表。'}
      }
      row.append(title,b);$('grants').append(row)
    }
  }
  $('grantBtn').onclick=async()=>{
    const s=session;if(!s?.owner)return
    $('grants').replaceChildren();$('notice').textContent='';$('manage').showModal()
    try{
      const r=await api('list',s.proof);if(!r.ok)throw Error()
      const values=await r.json();if(s===session)renderGrants(values)
    }catch{$('notice').textContent='无法获取授权清单。'}
  }
  $('closePanel').onclick=()=>$('manage').close()
  $('manage').onclose=()=>{$('issued').value='';$('issued').hidden=true}
  $('grant').onclick=async()=>{
    const s=session;if(!s?.owner)return
    $('grant').disabled=true
    try{
      const raw=crypto.getRandomValues(new Uint8Array(32))
      const verifier=hex(await crypto.subtle.digest('SHA-256',await derive(raw,'access')))
      const wrapped=hex(await aes(await derive(raw,'wrap'),s.content,'wrap/v1',true))
      if(s!==session)return
      const r=await api('add',s.proof,{verifier,wrapped,hours:Number($('ttl').value)})
      if(!r.ok)throw Error(r.status===409?'full':'failed')
      const list=await r.json()
      if(s!==session)return
      renderGrants(list)
      $('notice').textContent='临时访问码 '+list.at(-1).handle.slice(0,6)+' 只显示一次，请妥善保管。'
      $('issued').value=makeCode(raw);$('issued').hidden=false;$('issued').select()
    }catch(e){$('notice').textContent=e.message==='full'?'临时授权最多 10 个。':'未能生成，请刷新清单。'}
    finally{$('grant').disabled=false}
  }
  if(location.hash==='#import'){
    $('install').hidden=false
    $('send').onclick=async()=>{
      const file=$('parcel').files[0],msg=$('result')
      if(!file||file.size!==1219899){msg.textContent='请选择当前版本的加密包。';return}
      $('send').disabled=true
      try{
        const data=await file.arrayBuffer()
        if(hex(await crypto.subtle.digest('SHA-256',data))!=='c0f13741ef442bafa29d0c051234264051367bf8396c0e62e8a34aac28e22019')throw Error('digest')
        msg.textContent='正在校验并导入…'
        const r=await fetch('/private/install',{method:'POST',body:data,headers:{'Content-Type':'application/octet-stream'},cache:'no-store',redirect:'error',credentials:'omit',referrerPolicy:'strict-origin'})
        if(!r.ok)throw Error(String(r.status))
        const result=await r.json()
        if(!result.verified||result.bytes!==file.size)throw Error('verify')
        msg.textContent='已导入，存储回读校验通过。';$('parcel').value=''
      }catch(e){msg.textContent='未能完成导入（'+e.message+'）。'}
      finally{$('send').disabled=false}
    }
  }
})()

</script>
</body>
</html>
`
