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
.scan{animation:scan 3.8s ease-in-out infinite;filter:drop-shadow(0 0 3px #78ffce)}
@keyframes scan{0%,100%{transform:translateY(-24px);opacity:0}14%,80%{opacity:.85}45%{transform:translateY(24px);opacity:0}52%{transform:translateY(24px);opacity:0}}
h1{font-size:32px;font-weight:670;text-align:center;letter-spacing:.095em;text-indent:.095em;line-height:1.25}
h1 span{position:relative}
h1 small{position:absolute;left:calc(100% + 7px);top:3px;letter-spacing:.05em;text-indent:0;color:#92ccb9;font:600 11px/1.45 var(--mono);border-radius:5px;border:1px solid #30564b;padding:0 5px;background:#13312a}
.hint{text-align:center;color:var(--sub);font-size:15px;line-height:1.65;margin:12px 0 24px;text-wrap:balance}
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
.methods{display:grid;grid-template-columns:.9fr 1.1fr;gap:10px;margin-top:12px}
.methods button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:5px 4px;color:#d3dfe9;font-size:14px}
.methods svg{flex-shrink:0;color:#adc1ca}
.methods button:hover,.shell:has(#mailForm:not([hidden])) #mailToggle,.shell:has(#keyForm:not([hidden])) #keyToggle{background:#15332d;border-color:#438b75;color:#a4ffdb}
.methods button:hover svg,.shell:has(#mailForm:not([hidden])) #mailToggle svg,.shell:has(#keyForm:not([hidden])) #keyToggle svg{color:currentColor}
#mailForm,#keyForm{border-top:1px solid var(--line);padding-top:18px;margin-top:18px}
.mail-fields{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}
.mail-fields label,.mail-fields input[type=email],.mail-fields .primary{grid-column:1/-1}
.mail-fields label{font-size:14px;color:#c7d6df;font-weight:550}
.mail-fields input{min-height:46px;padding:9px 12px}
.mail-fields input[inputmode=numeric]{font-family:var(--mono);font-variant-numeric:tabular-nums;letter-spacing:.15em}
.mail-fields input::placeholder{color:#90a5b8;font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:0}
.mail-fields button[type=button],#bindPass{font-size:14px;color:#a6fada;border-color:#326656;background:#15362d;min-height:42px;padding:6px 13px}
.mail-fields button[type=button]:hover,#bindPass:hover{background:#1a493b;border-color:#52ae8d}
.mail-note{color:var(--sub);font-size:13px;line-height:1.6;grid-column:1/-1}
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
#closePanel,#closeSecurity{display:grid;place-items:center;width:36px;height:36px;border-radius:50%}
#ttl{margin:7px 0 12px}#issued{margin-top:14px;color:var(--mint);font:15px/1.4 var(--mono);resize:vertical;height:82px}
#grants>div{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid #2a3945;font-size:14px}
#grants span{overflow-wrap:anywhere}#grants button{min-width:60px;min-height:36px;flex-shrink:0;color:#ffc5b1}
.disclaimer{font-size:14px;color:var(--sub);margin-top:14px}
#security{width:min(494px,calc(100% - 28px));overflow-y:auto;overscroll-behavior:contain;overflow-wrap:anywhere}
#security .dhead{margin-bottom:14px}
#security section{padding-top:14px;border-top:1px solid var(--line)}
#security section+section{margin-top:16px}
.setting-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
#security h3{font-size:16px;line-height:1.4;margin:0}
#mailState,#passList,#events{color:#c1d2e0;font-size:14px}
#mailState{margin:7px 0}
#bindForm{margin-top:12px}
#disableMail,#passList button{color:#ffc5b1;font-size:13px;padding:7px 10px;min-height:36px;flex-shrink:0}
#securityMsg{position:sticky;bottom:0;font-size:14px;color:#ffcfaf;line-height:1.6}
#securityMsg:not(:empty){margin:12px 0;padding:9px 11px;border-radius:8px;background:#293036}
#passList:not(:empty),#events:not(:empty){margin-top:8px}
#passList>div,#events>div{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0}
#passList>div+div,#events>div+div{border-top:1px solid #273641}
#passList span,#events span{min-width:0}
#events{font-size:13px;color:var(--sub);font-variant-numeric:tabular-nums}
@media(max-width:520px){.mast{min-height:calc(60px + env(safe-area-inset-top));width:calc(100% - 36px)}.mast .brand{font-size:16px}.back{font-size:13px;gap:6px}.shell{padding-top:8px}.bar{gap:4px}.bar .brand{font-size:12px}.bar button{font-size:13px;padding:0 4px}.bar .brand b{display:none}.seal{width:163px}h1{font-size:28px}.hint{font-size:14px;margin-bottom:22px}dialog{padding:18px}}
@media(max-width:390px){.bar .brand span{display:none}.methods{gap:8px}.methods button{gap:5px;font-size:13px}.hint{font-size:13px}}
@media(max-width:355px){.back svg,.methods svg{display:none}.bar{padding-right:8px;padding-left:8px;gap:3px}.bar button{padding:0 3px}.mail-fields{gap:8px}.mail-fields button[type=button],#bindPass{font-size:13px;padding:6px 9px}.mail-fields input{padding:9px}.mail-fields input[inputmode=numeric]{letter-spacing:.09em}}
@media(max-height:670px){.seal{width:119px}.shell{padding:6px 0 14px}.mast{min-height:56px}.hint{margin:7px 0 14px}.divider{margin:12px 0}.shell h1{font-size:26px}}
@media(max-height:765px){.shell:has(form:not([hidden])) .seal{width:102px}.shell:has(form:not([hidden])){padding:6px 0 max(14px,env(safe-area-inset-bottom))}.shell:has(form:not([hidden])) .hint{margin:7px 0 14px}#mailForm,#keyForm{margin-top:13px;padding-top:12px}}
@media(max-height:570px){.shell:has(form:not([hidden])) .seal{display:none}.shell:has(form:not([hidden])){padding-top:16px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}.scan{display:none}}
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
<linearGradient id="beam" gradientUnits="userSpaceOnUse" x1="66" y1="79" x2="134" y2="79"><stop stop-color="#7dffc9" stop-opacity="0"/><stop offset=".5" stop-color="#d4fff0"/><stop offset="1" stop-color="#7dffc9" stop-opacity="0"/></linearGradient>
</defs>
<circle cx="100" cy="79" r="92" fill="url(#halo)"/>
<path d="M4 79H50M150 79H196M100 5V25M100 133V153" stroke="#488676" stroke-width=".7"/>
<g stroke="#73eabd" stroke-opacity=".32"><circle cx="100" cy="79" r="63" stroke-dasharray=".9 4.05" stroke-width="5"/><circle cx="100" cy="79" r="53" stroke-width=".7"/><circle cx="100" cy="79" r="42" stroke-width=".8"/></g>
<g class="rotor"><circle cx="100" cy="79" r="71" stroke="#8ee8cd" stroke-opacity=".3" stroke-dasharray="62 33 19 54 92 42 88 88"/><circle cx="171" cy="79" r="2.6" fill="#99ffd8"/><path d="M91 8L100 5L109 8" stroke="#a5ffda" stroke-width="1.4"/></g>
<g class="rotor secondary"><circle cx="100" cy="79" r="53" stroke="url(#ring)" stroke-width="1.5" stroke-dasharray="54 63 24 45 50 97"/><circle cx="153" cy="79" r="2.3" fill="#a4ffdf"/></g>
<g stroke-linecap="round" stroke-linejoin="round">
<path d="M77 69V62Q77 56 83 56H90M110 56H117Q123 56 123 62V69M123 89V96Q123 102 117 102H110M90 102H83Q77 102 77 96V89" stroke="#8af6c9" stroke-width="2.8"/>
<path d="M89 71v5M111 71v5M101 71v9q0 3-3 3h-1M90 89q10 8 20 0" stroke="#c4ffdf" stroke-width="2.8"/>
<path class="scan" d="M66 79h68" stroke="url(#beam)" stroke-width="2"/>
</g>
</svg>
<h1><span>私人空间<small>V6</small></span></h1>
<p class="hint">首次使用，请先用原访问钥匙解锁，<br>再到「登录设置」绑定通行密钥。</p>
<button type="button" class="primary" id="passLogin">
<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="3.5"/><path d="M2 20v-1a6.5 6.5 0 0 1 10-5.5"/><circle cx="18" cy="11.5" r="3"/><path d="M18 14.5V21m0-2h2m-2-2h2"/></svg>
使用 Face ID / 通行密钥
</button>
<div class="methods">
<button type="button" id="mailToggle" aria-controls="mailForm">
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></svg>
邮箱验证码
</button>
<button type="button" id="keyToggle" aria-controls="keyForm">
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="8" cy="15" r="5"/><path d="M11.5 11.5L21 2M17 6L20 9M14 9L16 11"/></svg>
首次设置 / 访问钥匙
</button>
</div>
<form id="mailForm" class="mail-fields" method="post" hidden>
<label for="loginEmail">已绑定的备用邮箱</label>
<input id="loginEmail" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="输入邮箱地址" required aria-describedby="mailHint">
<input id="loginCode" type="text" pattern="[0-9]{8}" maxlength="8" inputmode="numeric" autocomplete="one-time-code" aria-label="8 位邮箱验证码" placeholder="8 位验证码" required>
<button id="sendLogin" type="button">发送验证码</button>
<button id="verifyLogin" type="submit" class="primary">验证并解锁</button>
<p class="mail-note" id="mailHint">仅限已绑定此邮箱的浏览器使用。清除网站数据后需重新绑定。</p>
</form>
<form id="keyForm" autocomplete="off" hidden>
<label class="filelabel" for="keyFile">选择钥匙文件（.txt 或 .zip）</label>
<input id="keyFile" type="file" accept=".txt,.zip" aria-describedby="msg">
<label for="keyText" class="divider">或输入访问码</label>
<div class="code">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="15" r="5"/><path d="M11.5 11.5L21 2M17 6L20 9M14 9L16 11"/></svg>
<input type="password" id="keyText" placeholder="粘贴访问码" autocomplete="off" autocapitalize="none" spellcheck="false" autocorrect="off" aria-describedby="msg">
</div>
<button type="submit" class="primary">解锁</button>
</form>
<p id="msg" role="status" aria-live="polite"></p>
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
<button type="button" id="securityBtn" aria-haspopup="dialog" aria-controls="security">登录设置</button>
<button type="button" id="grantBtn" aria-haspopup="dialog" aria-controls="manage">权限管理</button>
<button type="button" id="lock"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="7" width="10" height="8" rx="2"/><path d="M5 7V4a3 3 0 0 1 6 0v3"/></svg>锁定</button>
</header>
<div id="frame"></div>
</div>
<dialog id="security" aria-labelledby="securityTitle">
<div class="dhead"><h2 id="securityTitle">登录设置</h2><button id="closeSecurity" type="button" aria-label="关闭登录设置"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M2 2L14 14M2 14L14 2"/></svg></button></div>
<section aria-labelledby="passTitle">
<div class="setting-head"><h3 id="passTitle">通行密钥</h3><button type="button" id="bindPass">绑定通行密钥</button></div>
<p class="mail-note">在 iPhone 上按系统提示验证面容，然后点「确认绑定」再验证一次。</p>
<div id="passList"></div>
</section>
<section aria-labelledby="mailTitle">
<div class="setting-head"><h3 id="mailTitle">备用邮箱</h3><button type="button" id="disableMail" hidden>解除绑定</button></div>
<p id="mailState" role="status"></p>
<p class="mail-note" id="bindHint">邮箱验证码仅限绑定时使用的浏览器。清除网站数据后需重新绑定，请妥善保留原访问钥匙。</p>
<form id="bindForm" class="mail-fields" method="post">
<input id="bindEmail" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" aria-label="备用邮箱地址" placeholder="输入备用邮箱地址" required aria-describedby="bindHint">
<input id="bindCode" type="text" pattern="[0-9]{8}" maxlength="8" inputmode="numeric" autocomplete="one-time-code" aria-label="8 位邮箱绑定验证码" placeholder="8 位验证码" required>
<button id="sendBind" type="button">发送验证码</button>
<button id="verifyBind" type="submit" class="primary">验证并绑定邮箱</button>
</form>
</section>
<section aria-labelledby="eventTitle">
<h3 id="eventTitle">近期安全记录</h3>
<div id="events"></div>
</section>
<p id="securityMsg" role="status" aria-live="polite"></p>
</dialog>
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
    headers:{...(proof?{Authorization:'Bearer '+proof}:{}),'Content-Type':'application/json'},body:JSON.stringify(body)
  })
  const stamp = ms => new Date(ms).toLocaleString('zh-CN',{hour12:false})
  let session=null,pending=false,attempt=0,verifying=false
  const error=t=>{$('msg').textContent=t}
  function lock(text='已锁定'){
    attempt++;pending=false
    $('frame').replaceChildren()
    if($('security').open)$('security').close()
    clearSettings()
    if(session){session.raw?.fill(0);session.notes.fill(0);session.content.fill(0);session.proof='';session=null}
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
  async function unlock(code,setup=true){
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
      session={frame,owner,raw:owner?raw:null,proof,content,notes,noteId,active:Date.now(),checked:Date.now(),until:+resp.headers.get('X-Room-Until'),seq:0}
      $('securityBtn').hidden=!owner;$('grantBtn').hidden=!owner;$('role').textContent=owner?'所有者':'临时访问'
      $('login').hidden=true;$('desk').hidden=false
      frame.srcdoc=html
      $('frame').replaceChildren(frame)
      method('')
      if(owner && setup)settings(session,true).catch(()=>{})
    }catch(err){
      if(id===attempt)lock(({service:'内容暂未就绪，请稍后重试。',browser:'请使用新版 Safari、Chrome 或 Edge。',invalid:'访问钥匙无效、已过期或已被撤销。'})[err.message]||'未能解锁，请检查网络、钥匙及浏览器版本。')
    }finally{if(id===attempt)pending=false}
  }
  $('keyForm').addEventListener('submit',e=>{e.preventDefault();unlock($('keyText').value)})
  $('keyFile').addEventListener('change',async e=>{
    const f=e.target.files[0]
    if(!f)return
    const id=attempt
    try{
      const code=await readRecovery(f)
      if(id===attempt)await unlock(code)
    }catch{error('请选择原始钥匙文件，或解压后选择 atlas-key.txt。')}
    finally{e.target.value=''}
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
  // WebAuthn is intentionally serialized field-by-field. PRF outputs stay local.
  const rpId='zhangmin.name'
  const pack=b=>makeCode(new Uint8Array(b)).slice(4)
  const unpack=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),v=>v.charCodeAt(0))
  const credentialsOK=()=>window.PublicKeyCredential && navigator.credentials && window.isSecureContext
  const feedback=t=>{$('securityMsg').textContent=t}
  const messages={
    invalid:'验证码无效或已过期。请核对验证码，或重新发送。',
    slow:'请求较频繁，请等 60 秒再试。每小时最多发送 8 次。',
    expired:'验证已过期，请重新开始。',capacity:'已达 8 个绑定上限，请先移除旧绑定。',
    storage:'此浏览器无法保存设备钥匙。请在非隐私模式下打开网站并允许网站存储。',
    unpaired:'此浏览器与邮箱尚未配对。请先用通行密钥或原钥匙解锁，进入「登录设置」绑定。',
    sender:'发件域名尚未就绪。请在 Cloudflare Email Service 完成域名设置。',
    verifyDestination:'当前套餐只允许向已验证地址发信。请在 Cloudflare → Email Service → Email Routing → Destination Addresses 添加邮箱，并点击验证邮件中的链接。',
    recipient:'Cloudflare 未允许该收件地址。请检查目标地址是否已验证，以及发件域名和收件人限制。',
    suppressed:'Cloudflare 暂停向该地址投递。请在 Email Service 中检查退信和 Suppression 列表。',
    onboarding:'Cloudflare 正在启用发件服务，请稍后再试。',
    delivery:'邮件未能发出，请检查 Cloudflare Email Service 配置，或使用通行密钥或原钥匙。',
    address:'请填写有效邮箱地址。',unsupported:'此环境无法使用通行密钥，请用新版 Safari 直接打开本站。',
    local:'此通行密钥需要原浏览器的设备钥匙，请在原浏览器登录或改用原访问钥匙。',
    missing:'当前环境无法读取此通行密钥的加密扩展。请改用原设备、已绑定的邮箱或访问钥匙。',
    denied:'验证未通过。首次使用请先用原访问钥匙解锁并绑定。',
    duplicate:'此通行密钥已经绑定。',offline:'连接失败，请检查网络后重试。',
    NotAllowedError:'验证已取消或未找到匹配的通行密钥。首次使用请先选择「首次设置 / 访问钥匙」。',
    InvalidStateError:'此设备可能已绑定，请尝试使用通行密钥登录。',
    NotSupportedError:'当前设备不支持该通行密钥，请使用新版 Safari 或改用其他方式。',
    SecurityError:'请直接使用浏览器打开 https://zhangmin.name/private/ 。'
  }
  function explain(e){return messages[e.name]||messages[e.message]||'操作未完成。请重试，或使用原访问钥匙。'}
  async function action(op,body={},owner=null){
    if(owner && (!owner.owner || session!==owner))throw Error('expired')
    const r=await api(op,owner?.proof,body).catch(()=>{throw Error('offline')})
    const data=await r.json().catch(()=>null)
    if(!r.ok||!data)throw Error(data?.error||(r.status===503?'offline':'denied'))
    if(owner && session!==owner)throw Error('expired')
    return data
  }
  function task(button,fn,owner=false){
    return async event=>{
      event?.preventDefault()
      const s=session, id=attempt
      if(button.disabled || (owner ? !s?.owner : !!s||pending))return
      const show=owner?feedback:error
      button.disabled=true
      show('正在验证…')
      try{await fn(s,id)}
      catch(e){if(id===attempt && session===s)show(explain(e))}
      finally{button.disabled=false}
    }
  }
  function method(show){
    for(const name of ['key','mail']){
      const form=$(name+'Form')
      form.hidden=show!==name||!form.hidden
      $(name+'Toggle').setAttribute('aria-expanded',String(!form.hidden))
      if(form.hidden)form.reset()
    }
    error('')
  }
  $('keyToggle').onclick=()=>method('key')
  $('mailToggle').onclick=()=>method('mail')

  // Read precisely the existing, small single-file recovery archive, locally.
  async function readRecovery(f){
    if(f.size>1024)throw Error()
    const bytes=new Uint8Array(await f.arrayBuffer())
    if(bytes[0]!==80 || bytes[1]!==75)return dec.decode(bytes)
    const view=new DataView(bytes.buffer)
    const w=i=>view.getUint16(i,true),n=i=>view.getUint32(i,true)
    const offset=30+w(26)+w(28)
    if(n(0)!==0x04034b50 || w(6)&9 || n(22)>96 || n(18)>180 ||
      dec.decode(bytes.slice(30,30+w(26)))!=='atlas-key.txt')throw Error()
    const data=bytes.slice(offset,offset+n(18))
    if(w(8)===0)return dec.decode(data)
    if(w(8)!==8)throw Error()
    const output=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()
    if(output.length>96)throw Error()
    return output
  }

  // A local fallback for authenticators without PRF, also used for paired email.
  // IndexedDB stores a non-exportable CryptoKey and a random pairing identifier.
  async function deviceKey(create=false){
    let db
    try{
      db=await new Promise((resolve,reject)=>{
        const req=indexedDB.open('private-room-v6',1)
        req.onupgradeneeded=()=>req.result.createObjectStore('devices')
        req.onsuccess=()=>resolve(req.result)
        req.onerror=req.onblocked=()=>reject(Error('storage'))
      })
      const candidate=create?{
        device:hex(crypto.getRandomValues(new Uint8Array(32))),
        key:await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
      }:null
      return await new Promise((resolve,reject)=>{
        const tx=db.transaction('devices',create?'readwrite':'readonly')
        const store=tx.objectStore('devices'),req=store.get('current')
        let device
        req.onsuccess=()=>{
          device=req.result||candidate
          if(!req.result&&candidate)store.add(candidate,'current')
        }
        tx.oncomplete=()=>resolve(device)
        tx.onabort=tx.onerror=()=>reject(Error('storage'))
      })
    }catch{throw Error('storage')}finally{db?.close()}
  }
  async function envelope(key,data,context,seal){
    const iv=seal?crypto.getRandomValues(new Uint8Array(12)):data.slice(0,12)
    const opts={name:'AES-GCM',iv,additionalData:enc.encode('private-v6/'+context)}
    if(seal)return hex(iv)+hex(await crypto.subtle.encrypt(opts,key,data))
    return new Uint8Array(await crypto.subtle.decrypt(opts,key,data.slice(12)))
  }
  async function protection(cred,mode){
    if(mode==='local'){
      const local=await deviceKey()
      if(!local)throw Error('local')
      return local.key
    }
    const result=cred.getClientExtensionResults().prf?.results?.first
    if(!result)throw Error('missing')
    const bytes=await derive(new Uint8Array(result),'v6/prf/'+cred.id)
    try{return await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['encrypt','decrypt'])}
    finally{bytes.fill(0)}
  }
  function serialize(cred,creation=false){
    const r=cred.response
    const response={clientDataJSON:pack(r.clientDataJSON)}
    if(creation){
      if(!r.getPublicKey?.() || !r.getAuthenticatorData)throw Error('unsupported')
      response.authenticatorData=pack(r.getAuthenticatorData())
      response.publicKey=pack(r.getPublicKey())
      response.publicKeyAlgorithm=r.getPublicKeyAlgorithm()
    }else{
      response.authenticatorData=pack(r.authenticatorData)
      response.signature=pack(r.signature)
      response.userHandle=r.userHandle?pack(r.userHandle):null
    }
    return {id:cred.id,response}
  }
  function getCredential(challenge,only){
    return navigator.credentials.get({publicKey:{
      rpId,challenge:unpack(challenge),timeout:90000,userVerification:'required',
      ...(only?{allowCredentials:[{type:'public-key',id:unpack(only)}]}:{}),
      extensions:{prf:{eval:{first:enc.encode('zhangmin.name/private/v6/prf')}}}
    }})
  }
  async function resume(id,key,wrapped,label){
    const raw=await envelope(key,unhex(wrapped),label,false)
    try{if(id===attempt && !session)await unlock(makeCode(raw),false)}
    finally{raw.fill(0)}
  }
  $('passLogin').onclick=task($('passLogin'),async(_,id)=>{
    if(!credentialsOK())throw Error('unsupported')
    const {challenge}=await action('pass-start')
    const cred=await getCredential(challenge)
    const {mode,wrapped}=await action('pass-finish',{challenge,assertion:serialize(cred)})
    await resume(id,await protection(cred,mode),wrapped,'pass/'+cred.id)
  })
  function resetBinding(s){
    if(s)s.enrolling=null
    $('bindPass').textContent='绑定通行密钥'
  }
  $('bindPass').onclick=task($('bindPass'),async s=>{
    if(!credentialsOK())throw Error('unsupported')
    if(!s.enrolling || s.enrolling.until<=Date.now()){
      resetBinding(s)
      const started=Date.now()
      const req=await action('pass-options',{},s)
      const name='私人空间 · '+req.userId.slice(0,5)
      const credential=await navigator.credentials.create({publicKey:{
        rp:{id:rpId,name:'zhangmin.name'},user:{id:unpack(req.userId),name,displayName:name},
        challenge:unpack(req.challenge),timeout:90000,attestation:'none',
        pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
        authenticatorSelection:{authenticatorAttachment:'platform',residentKey:'required',requireResidentKey:true,userVerification:'required'},
        extensions:{prf:{}}
      }})
      if(session!==s || !$('security').open)return
      s.enrolling={...req,until:started+175000,registration:serialize(credential,true)}
      $('bindPass').textContent='确认绑定'
      feedback('通行密钥已创建。请点「确认绑定」，再验证一次以完成设置。')
      return
    }
    const {registration,challenge,confirm}=s.enrolling
    const cred=await getCredential(confirm,registration.id)
    if(session!==s || !$('security').open)return
    const mode=cred.getClientExtensionResults().prf?.results?.first?'prf':'local'
    const key=mode==='prf'?await protection(cred,mode):(await deviceKey(true)).key
    const wrapped=await envelope(key,s.raw,'pass/'+cred.id,true)
    resetBinding(s)
    await action('pass-bind',{challenge,registration,assertion:serialize(cred),mode,wrapped},s)
    feedback(mode==='prf'?'绑定成功，下次可直接用通行密钥登录。':'绑定成功。该通行密钥只可在当前浏览器解锁，请保留访问钥匙。')
    await settings(s)
  },true)

  async function mailInput(bind){
    const field=$(bind?'bindEmail':'loginEmail')
    if(!field.reportValidity())throw Error('address')
    const local=await deviceKey(bind)
    if(!local)throw Error('unpaired')
    return {key:local.key,body:{email:field.value.trim().toLowerCase(),device:local.device}}
  }
  for(const bind of [true,false]){
    const send=$(bind?'sendBind':'sendLogin'),verify=$(bind?'verifyBind':'verifyLogin')
    const code=$(bind?'bindCode':'loginCode')
    send.onclick=task(send,async(s,id)=>{
      const {body}=await mailInput(bind)
      await action(bind?'mail-bind':'mail-start',body,s)
      if(id!==attempt)return
      code.value=''
      code.focus()
      const notify=bind?feedback:error
      notify('已发送 8 位验证码，5 分钟内有效。')
    },bind)
    $(bind?'bindForm':'mailForm').onsubmit=task(verify,async(s,id)=>{
      const {key,body}=await mailInput(bind)
      body.code=code.value.trim()
      code.value=''
      const label='email/'+body.device+'/'+body.email
      if(bind){
        body.wrapped=await envelope(key,s.raw,label,true)
        await action('mail-confirm',body,s)
        $('bindForm').reset()
        feedback('已验证备用邮箱。此浏览器可以用验证码登录。')
        await settings(s)
      }else{
        const {wrapped}=await action('mail-finish',body)
        await resume(id,key,wrapped,label)
      }
    },bind)
  }
  $('disableMail').onclick=task($('disableMail'),async s=>{
    if(!confirm('解除所有浏览器的邮箱绑定？所有未使用的验证码将立即失效。')){feedback('');return}
    await action('mail-disable',{},s)
    $('bindForm').reset()
    feedback('已解除全部邮箱绑定。')
    await settings(s)
  },true)
  async function settings(s,first=false){
    const device=(await deviceKey().catch(()=>null))?.device
    const info=await action('security',{device},s)
    if(first && info.keys.length)return
    if(first && !$('manage').open && !$('security').open)$('security').showModal()
    const list=$('passList')
    list.replaceChildren()
    if(!info.keys.length)list.textContent='尚未绑定。请先创建通行密钥，再确认绑定。'
    for(const item of info.keys){
      const row=document.createElement('div'),span=document.createElement('span'),button=document.createElement('button')
      span.textContent=(item.mode==='prf'?'通行密钥':'仅原浏览器')+' · '+item.id.slice(0,5)+' · '+(item.last?'最近使用 '+stamp(item.last):'创建于 '+stamp(item.created))
      button.textContent='移除'
      button.type='button'
      button.onclick=task(button,async current=>{
        if(!confirm('移除此通行密钥？请确认仍保留原访问钥匙。')){feedback('');return}
        await action('pass-remove',{id:item.id},current)
        feedback('已移除。还可从设备密码管理器中删除对应条目。')
        await settings(current)
      },true)
      row.append(span,button)
      list.append(row)
    }
    $('mailState').textContent=info.email ? info.email+' · '+info.devices+' 个浏览器 · '+(info.paired?'本机已绑定':'本机未绑定'):'尚未绑定备用邮箱'
    $('disableMail').hidden=!info.email
    $('bindHint').textContent=(info.email?'改绑其他邮箱会解除原邮箱的全部浏览器授权。':'')+'仅已绑定的浏览器可用邮箱登录。清除网站数据后需重新绑定，请保留访问钥匙。'
    const labels={passkey:'通行密钥验证通过',email:'邮箱验证通过',removed:'移除通行密钥',bound:'绑定通行密钥',paired:'绑定备用邮箱',disabled:'解除邮箱绑定'}
    $('events').replaceChildren()
    if(!info.events.length)$('events').textContent='暂无通行密钥或邮箱记录'
    for(const event of info.events){
      const row=document.createElement('div')
      row.textContent=stamp(event.at)+' · '+labels[event.action]
      $('events').append(row)
    }
  }
  $('securityBtn').onclick=task($('securityBtn'),async s=>{
    $('security').showModal()
    await settings(s)
    feedback('')
  },true)
  function clearSettings(){
    $('bindForm').reset()
    $('mailForm').reset()
    $('passList').replaceChildren()
    $('events').replaceChildren()
    $('mailState').textContent=''
    $('disableMail').hidden=true
    feedback('')
    resetBinding(session)
  }
  $('closeSecurity').onclick=()=>$('security').close()
  $('security').onclose=()=>{resetBinding(session);$('bindForm').reset();feedback('')}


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
