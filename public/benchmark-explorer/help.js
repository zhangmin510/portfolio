import { steps, examples, topics } from './guide.js'
import { intro, helpTitle, exampleHash, helpMarkdown } from './handbook.js'
import { icon } from './icons.js'
const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]
const escape = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
let en = !navigator.language.startsWith('zh')
try {
  const language = JSON.parse(localStorage.getItem('be-en'))
  if (typeof language === 'boolean') en = language
} catch {}
const t = (zh, eng) => (en ? eng : zh)
const tr = (a) => a[+en]
const number = (i) => String(i + 1).padStart(2, '0')
const origin = new URL('./', location.href)
// Carry the view only for navigation in the same browser tab. Never insert it into a help URL.
let back = history.state?.catalog || ''
try {
  const hash = sessionStorage.getItem('be-help-from')
  if (hash) back = hash
  sessionStorage.removeItem('be-help-from')
} catch {}
if (typeof back !== 'string' || !back.startsWith('#')) back = ''
history.replaceState({ catalog: back }, '', location.href)
function active(id) {
  for (const a of $$('#toc a')) {
    if (a.hash === '#' + id) a.setAttribute('aria-current', 'location')
    else a.removeAttribute('aria-current')
  }
}
const corpus = (s) =>
  [
    s.title,
    s.paragraphs,
    s.links,
    s.files,
    ...(s.id === 'start' ? [steps, examples.flatMap((x) => [x.q, x.hint])] : []),
  ]
    .flat(Infinity)
    .join(' ')
    .normalize('NFKC')
    .toLowerCase()
function select() {
  const terms = $('#filter').value.trim().normalize('NFKC').toLowerCase().split(/\s+/).filter(Boolean)
  const found = topics.filter((s) => terms.every((q) => corpus(s).includes(q)))
  for (const s of topics) {
    const hidden = !found.includes(s)
    $('#' + s.id).hidden = hidden
    $('#toc a[href="#' + s.id + '"]').hidden = hidden
  }
  $('#first').hidden = !!terms.length
  $('#matches').textContent = !terms.length
    ? ''
    : found.length
      ? t(
          '匹配 ' + found.length + ' 个主题',
          found.length + (found.length === 1 ? ' matching topic' : ' matching topics'),
        )
      : t(
          '没有找到相关章节。试试“许可”“费用”或“对比”。',
          'No matching topics. Try “license”, “cost” or “compare”.',
        )
  active(found[0]?.id)
}
function render() {
  const title = tr(helpTitle)
  document.documentElement.lang = t('zh-CN', 'en')
  document.title = title + ' · Benchmark Explorer'
  $('#filter').setAttribute('aria-keyshortcuts', '/')
  $('#skip').textContent = t('跳到正文', 'Skip to guide')
  $('#title').textContent = title
  $('#intro').textContent = tr(intro)
  $('#lang').textContent = t('English', '中文')
  $('#filter').placeholder = t('搜索帮助，例如 费用', 'Search help, e.g. cost')
  $('#filter').setAttribute('aria-label', t('搜索使用帮助', 'Search user guide'))
  $('#toc').setAttribute('aria-label', t('章节目录', 'Contents'))
  $('#top').textContent = t('回到顶部 ↑', 'Back to top ↑')
  for (const a of $$('.back')) {
    a.textContent = t('← 返回目录', '← Catalog')
    a.href = './' + back
  }
  $('.brand').href = './' + back
  $('#print').innerHTML = t('打印或存为 PDF', 'Print or save PDF')
  $('#save').innerHTML = icon('context', 16) + ' ' + t('下载 Markdown', 'Download Markdown')
  $('#toc').innerHTML = topics
    .map((s, i) => `<a href="#${s.id}"><span>${number(i)}</span>${escape(tr(s.title))}</a>`)
    .join('')
  $('#first').innerHTML =
    `<h2>${t('快速入门', 'Quick start')}</h2><ol>${steps.map(([a, b]) => `<li><b>${escape(tr(a))}</b><p>${escape(tr(b))}</p></li>`).join('')}</ol>
  <div class="links">${examples.map((ex) => `<a href="./#${exampleHash(ex, en)}">${icon('search', 15)} ${escape(tr(ex.q))}</a>`).join('')}</div>`
  $('#content').innerHTML = topics
    .map(
      (s, i) => `<section id="${s.id}" tabindex="-1">
    <div class="heading"><span>${number(i)}</span><h2>${escape(tr(s.title))}</h2>
      <button type="button" class="copy" data-id="${s.id}" aria-label="${t('复制章节链接', 'Copy section link')} · ${escape(tr(s.title))}" title="${t('复制章节链接', 'Copy section link')}">${icon('link', 17)}</button></div>
    ${s.paragraphs.map((p) => `<p>${escape(tr(p))}</p>`).join('')}
    <div class="links">${s.files.map(([name, zh, eng]) => `<a href="./${escape(name)}" download>${icon('context', 14)} ${escape(t(zh, eng))}</a>`).join('')}${s.links.map(([hash, zh, eng]) => `<a href="./#${escape(hash)}">${escape(t(zh, eng))} ${icon('right', 14)}</a>`).join('')}</div>
    </section>`,
    )
    .join('')
  select()
}
let timer
$('#content').addEventListener('click', async (e) => {
  const button = e.target.closest('button.copy')
  if (!button) return
  const url = new URL(location.href)
  url.search = ''
  url.hash = button.dataset.id
  try {
    await navigator.clipboard.writeText(url.href)
    $('#notice').textContent = t('已复制章节链接', 'Section link copied')
    $('#notice').hidden = false
    clearTimeout(timer)
    timer = setTimeout(() => {
      $('#notice').hidden = true
    }, 2200)
  } catch {
    window.prompt(t('复制章节链接', 'Copy this section link'), url.href)
  }
})
function anchor() {
  // Fragment navigation can create a new history entry with empty state.
  if (history.state?.catalog !== back) history.replaceState({ catalog: back }, '', location.href)
  const s = topics.find((v) => '#' + v.id === location.hash)
  if (!s) return
  if ($('#' + s.id).hidden) {
    $('#filter').value = ''
    select()
  }
  $('#' + s.id).scrollIntoView({ block: 'start' })
  active(s.id)
}
$('#filter').addEventListener('input', () => {
  select()
  if (location.hash) history.replaceState({ catalog: back }, '', location.pathname)
  window.scrollTo(0, 0)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && e.target === $('#filter') && e.target.value) {
    e.preventDefault()
    e.target.value = ''
    e.target.dispatchEvent(new Event('input'))
    return
  }
  if (e.key === '/' && e.target !== $('#filter') && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault()
    $('#filter').focus()
  }
})
$('#lang').onclick = () => {
  const current = $('#toc a[aria-current]')?.hash
  en = !en
  try {
    localStorage.setItem('be-en', JSON.stringify(en))
  } catch {}
  render()
  if (current && window.scrollY > 180) $(current)?.scrollIntoView({ block: 'start' })
}
$('#save').onclick = () => {
  const url = URL.createObjectURL(
    new Blob([helpMarkdown(en, origin.href)], { type: 'text/markdown;charset=utf-8' }),
  )
  const a = document.createElement('a')
  a.href = url
  a.download = 'benchmark-guide-' + (en ? 'en' : 'zh') + '.md'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
$('#print').onclick = () => window.print()
let queued = false
window.addEventListener(
  'scroll',
  () => {
    if (queued) return
    queued = true
    requestAnimationFrame(() => {
      const items = $$('#content section:not([hidden])')
      const current = items.filter((el) => el.getBoundingClientRect().top < 128).at(-1)
      active(
        (window.innerHeight + window.scrollY >= document.body.scrollHeight - 3
          ? items.at(-1)
          : current || items[0]
        )?.id,
      )
      queued = false
    })
  },
  { passive: true },
)
window.addEventListener('hashchange', anchor)
render()
anchor()
