import { guides } from './guides.mjs'
import { readFileSync } from 'node:fs'
import { documentTitle, escapeMarkup, panoramaHeadTags, replaced, restoreReplacements, titleText, withoutRemoteFonts } from '../panorama-seo.mjs'
export const sites = JSON.parse(readFileSync(new URL('../../src/data/sites.json', import.meta.url), 'utf8'))
export const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export const css = `
.portfolio-navigation{box-sizing:border-box;padding:0;border:0;overflow:visible;background:transparent;display:flex;align-items:center;gap:12px;flex-shrink:0;font:12px/1.5 system-ui,sans-serif;color:inherit;isolation:isolate}
.portfolio-navigation a,.portfolio-navigation summary{box-sizing:border-box;color:inherit;text-decoration:none;font:inherit;cursor:pointer;letter-spacing:normal}
.portfolio-navigation>a{display:inline-flex;align-items:center;min-height:40px;white-space:nowrap;padding:0 5px}
.portfolio-navigation a:hover{text-decoration:underline;text-underline-offset:4px}
.portfolio-navigation :focus-visible{outline:2px solid #41836a;outline-offset:3px}
.portfolio-navigation details{position:relative;margin:0;padding:0;border:0;background:none}
.portfolio-navigation summary{display:list-item;min-height:40px;align-content:center;white-space:nowrap;padding:0 5px}
.portfolio-navigation details>div{position:absolute;right:0;top:100%;width:min(300px,calc(100vw - 24px));max-height:65dvh;overflow:auto;padding:14px;background:#fff;color:#34483f;border:1px solid #cad7ce;border-radius:12px;box-shadow:0 12px 36px #172d2626;z-index:10000;text-align:left}
.portfolio-navigation details a{display:block;padding:9px 10px;min-height:38px;border-radius:5px;white-space:normal}
.portfolio-navigation details strong{display:block;padding:7px 10px;font-size:11px;color:#65796e}
.portfolio-navigation[data-placement="page"]{position:sticky;top:0;z-index:10000;justify-content:flex-end;min-height:44px;padding:0 18px;background:#f8fbf8;color:#34483f;border-bottom:1px solid #cad7ce}
.portfolio-navigation .portfolio-title{margin-right:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:45%;font-weight:600}
@media(max-width:650px){.portfolio-navigation{gap:5px;font-size:11px}.portfolio-navigation[data-placement="page"]{padding:0 10px}.portfolio-navigation .portfolio-title{display:none}.portfolio-navigation[data-placement="page"]>a:first-of-type{margin-right:auto}}
@media print{.portfolio-navigation{display:none}}
`
const generated = block => block ? `<!-- portfolio-nav:start -->${block}<!-- portfolio-nav:end -->` : ''
// Removes everything the generators add and restores markup they replaced.
export function stripNavigation(html) {
 return restoreReplacements(html.replace(/<!-- portfolio-nav:start -->[\s\S]*?<!-- portfolio-nav:end -->/g, ''))
}
function readerGuide(page, pages) {
 const guide = guides[page.slug]
 if (!guide) return ''
 const [first, experiment, nextSlug] = guide
 const next = pages.find(p => p.slug === nextSlug)
 const href = next ? `https://zhangmin.name/panoramas/${next.slug}/` : `https://zhangmin.name/panoramas/?category=${encodeURIComponent(page.category)}`
 const label = next?.title || `更多「${page.category}」专题`
 return `<button class="portfolio-trigger" type="button" popovertarget="portfolio-guide">导读</button>
 <div id="portfolio-guide" popover="auto" role="dialog" aria-labelledby="portfolio-guide-title">
  <div class="portfolio-guide-byline"><a href="https://zhangmin.name/#about">张敏 · ${escapeHtml(page.category)}</a><button type="button" aria-label="关闭导读" popovertarget="portfolio-guide" popovertargetaction="hide">×</button></div>
  <div id="portfolio-guide-title">${escapeHtml(page.title)}</div>
  <div class="portfolio-guide-step"><b>30 秒 · 先看</b>${escapeHtml(first)}</div>
  <div class="portfolio-guide-step"><b>3 分钟 · 试一试</b>${escapeHtml(experiment)}</div>
  <a class="portfolio-guide-next" href="${escapeHtml(href)}">接着看 · ${escapeHtml(label)} →</a>
 </div>`
}

export function navigation({slug, title, panorama=false, placement='header', related=[], guide=''}) {
 const link = s => `<a href="${escapeHtml(s.href)}">${escapeHtml(s.name || s.title)}</a>`
 const others = sites.filter(s => s.slug !== slug && (!panorama || s.slug !== 'panoramas'))
 const selected = sites.find(s => s.slug === slug)?.related || ['evalfrontier','evaltube','evalpapers'];
 const recommended = related.length ? related : selected.map(id=>others.find(s=>s.slug===id)).filter(Boolean)
 return `<nav class="portfolio-navigation" data-placement="${placement}" aria-label="个人网站导航">${title ? `<span class="portfolio-title">${escapeHtml(title)}</span>` : ''}<a href="https://zhangmin.name/">← 个人主页</a>${panorama ? '<a href="https://zhangmin.name/panoramas/" data-panorama-return>全景图目录</a>' : ''}${guide}<details><summary>更多作品</summary><div>${recommended.length ? '<strong>继续探索</strong>'+recommended.map(link).join('') : ''}<strong>其他网站</strong>${others.filter(s=>!recommended.some(r=>r.href===s.href)).map(link).join('')}</div></details></nav>`
}
// Title, description, canonical, sharing tags and structured data go right after
// the title so crawlers that read only the start of a large page still see them.
export function withPanoramaHead(html, page) {
 const headEnd=html.search(/<\/head\s*>/i)
 if(headEnd<0)return html
 const head=html.slice(0,headEnd)
 const source=/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i.exec(head)
 const title=documentTitle(source?.[1]??'',page)
 const titleTag=`<title>${escapeMarkup(title)}</title>`
 const tags=panoramaHeadTags(page,head)
 if(source){
  const end=source.index+source[0].length
  const current=titleText(source[1])===title?source[0]:replaced(source[0],titleTag)
  return html.slice(0,source.index)+current+generated(tags)+html.slice(end)
 }
 const open=/<head\b[^>]*>/i.exec(head)
 if(!open)return html
 const at=open.index+open[0].length
 return html.slice(0,at)+generated(titleTag+tags)+html.slice(at)
}
export function decoratePanorama(html, page, pages) {
 html=withPanoramaHead(withoutRemoteFonts(stripNavigation(html)),page)
 const related=pages.filter(p=>p.slug!==page.slug && p.category===page.category).slice(0,3).map(p=>({...p,href:`https://zhangmin.name/panoramas/${p.slug}/`}))
 const offsets = `
.portfolio-navigation .portfolio-trigger,#portfolio-guide{display:none}
@supports selector(:popover-open){
 .portfolio-navigation button.portfolio-trigger{display:inline-flex;align-items:center;justify-content:center;position:static;margin:0;padding:0 6px;min-width:40px;min-height:40px;height:auto;width:auto;border:none;border-radius:5px;box-shadow:none;color:inherit;background:none;white-space:nowrap;font:inherit;letter-spacing:normal;cursor:pointer}
 .portfolio-navigation button.portfolio-trigger:hover{background:#e6f2ed}
 #portfolio-guide:popover-open{display:block;box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(460px,calc(100vw - 28px));height:fit-content;max-height:85dvh;overflow:auto;padding:20px 24px;background:#fff;color:#263c36;border:1px solid #c6d8d1;border-radius:16px;box-shadow:0 18px 70px #10221b40;white-space:normal;text-align:left;font:15px/1.7 system-ui,sans-serif;letter-spacing:normal;overscroll-behavior:contain}
 #portfolio-guide::backdrop{background:#0b222455;backdrop-filter:blur(3px)}
 #portfolio-guide .portfolio-guide-byline{display:flex;align-items:center;justify-content:space-between;color:#266350;font-size:13px}
 #portfolio-guide button{margin:0;background:#f0f5f1;color:#324c42;width:40px;height:40px;border:0;border-radius:8px;cursor:pointer;line-height:1;font-size:23px;padding:0;box-shadow:none}
 #portfolio-guide #portfolio-guide-title{margin:12px 0 18px;font-size:21px;line-height:1.4;font-weight:700;color:#182e26}
 #portfolio-guide .portfolio-guide-step{display:block;margin:15px 0}
 #portfolio-guide b{display:block;margin-bottom:4px;color:#21684e;font-size:13px}
 #portfolio-guide .portfolio-guide-next{display:block;margin:22px 0 0;padding:16px 0 4px;border-top:1px solid #dae7df;color:#1a6652;font-size:14px;font-weight:600}
}
body:has(>.portfolio-navigation[data-placement="page"]) .viz-menu{top:60px}
body:has(>.portfolio-navigation[data-placement="page"])>.sidebar,body:has(>.portfolio-navigation[data-placement="page"])>.rail{top:44px}
body:has(>.portfolio-navigation[data-placement="page"]) .topbar,body:has(>.portfolio-navigation[data-placement="page"]) .site-header,body:has(>.portfolio-navigation[data-placement="page"]) .view-tabs{top:44px}
`
 const block=`<!-- portfolio-nav:start --><style>${css}${offsets}</style><!-- portfolio-nav:end -->`
 html=html.replace(/<\/head>/i,block+'</head>')
 return html.replace(/(<body\b[^>]*>)/i, '$1'+`<!-- portfolio-nav:start -->${navigation({slug:page.slug,title:page.title,panorama:true,placement:'page',related,guide:readerGuide(page,pages)})}<!-- portfolio-nav:end -->`)
}
