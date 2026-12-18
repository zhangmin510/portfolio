// Keep the URL, including selected records and filters, when retrying a failed module request.
const field = document.querySelector('#q')
const search = document.querySelector('#search')
const submit = document.querySelector('#submit')
const coverage = document.querySelector('#coverage')
const loading = document.querySelector('#loading')
let english = !navigator.language.startsWith('zh')
try {
  const saved = JSON.parse(localStorage.getItem('be-en'))
  if (typeof saved === 'boolean') english = saved
} catch {
  // The directory also works without browser storage.
}
const t = (zh, en) => (english ? en : zh)
document.documentElement.lang = t('zh-CN', 'en')
document.querySelector('#title').textContent = t('全球 AI 评测导航', 'Explore AI benchmarks')
const loadingText = t('正在加载目录，可先输入…', 'Loading… You can type now.')
loading.textContent = loadingText
field.placeholder = t('搜索任务、基准、机构或模型', 'Search tasks or benchmarks')
submit.textContent = t('搜索', 'Search')

// Only update the fragment after an edit. In particular, don't normalize
// untouched detail URLs, repeated filters or overlong shared queries.
function restore() {
  const params = new URLSearchParams(location.hash.slice(1))
  field.value = (params.get('q') || '').slice(0, 180)
  delete field.dataset.composing
  delete field.dataset.draft
}
function edit() {
  if (field.dataset.composing) return
  const params = new URLSearchParams(location.hash.slice(1))
  if ((params.get('q') || '').slice(0, 180) === field.value) return
  if (field.value) params.set('q', field.value)
  else params.delete('q')
  // A fresh query leaves the current dialog and resets intent overrides.
  for (const k of [
    'skip',
    'alternative',
    'organization',
    'orgRole',
    'topic',
    'panel',
    'item',
    'caseQ',
    'changed',
    'v',
    'ref',
    'edition',
    'against',
  ])
    params.delete(k)
  if (params.get('tab') === 'saved') params.delete('tab')
  try {
    history.replaceState(
      history.state,
      '',
      location.pathname + location.search + (params.size ? '#' + params : ''),
    )
    delete field.dataset.draft
  } catch {
    // A browser may throttle history writes. Keep the in-page draft.
    field.dataset.draft = '1'
  }
  if (loading.textContent === loadingText)
    loading.textContent = t('目录加载后自动搜索…', 'Search will run when ready…')
}
restore()
window.onpopstate = restore
field.addEventListener('compositionstart', () => {
  field.dataset.composing = '1'
})
field.oninput = (event) => {
  if (event.isComposing) field.dataset.composing = '1'
  else edit()
}
// In Chrome the final input can still have isComposing=true. Forward
// the committed value to whichever input handler is active at that point.
field.addEventListener('compositionend', () => {
  delete field.dataset.composing
  field.dispatchEvent(new Event('input'))
})
search.onsubmit = (event) => {
  event.preventDefault()
  edit()
}
field.disabled = submit.disabled = false

function offerReload(message) {
  const retry = document.createElement('button')
  retry.type = 'button'
  retry.className = 'reload'
  retry.textContent = t('重新加载', 'Reload')
  retry.addEventListener('click', () => {
    if (field.dataset.draft) edit()
    location.reload()
  })
  loading.textContent = message
  coverage.replaceChildren(loading, retry)
}
const timer = setTimeout(() => {
  offerReload(
    t('目录加载较慢，可以继续等待或重试。', 'The catalog is taking longer to load. You can wait or retry.'),
  )
}, 8000)

try {
  await import('./app.js?v=1218r3')
  field.dataset.ready = '1'
} catch (error) {
  field.disabled = submit.disabled = true
  offerReload(
    t('目录加载失败，请检查网络后重试。', 'The catalog could not load. Check your connection and retry.'),
  )
  console.error(error)
} finally {
  clearTimeout(timer)
  document.querySelector('#catalog').removeAttribute('aria-busy')
}
