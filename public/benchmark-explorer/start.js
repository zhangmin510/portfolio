// Keep the URL, including selected records and filters, when retrying a failed module request.
const field = document.querySelector('#q')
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
loading.textContent = t('正在加载目录…', 'Loading catalog…')
field.placeholder = t('搜索任务、基准、机构或模型', 'Search tasks or benchmarks')
submit.textContent = t('搜索', 'Search')

function offerReload(message) {
  const retry = document.createElement('button')
  retry.type = 'button'
  retry.className = 'reload'
  retry.textContent = t('重新加载', 'Reload')
  retry.addEventListener('click', () => location.reload())
  loading.textContent = message
  coverage.replaceChildren(loading, retry)
}
const timer = setTimeout(() => {
  offerReload(
    t('目录加载较慢，可以继续等待或重试。', 'The catalog is taking longer to load. You can wait or retry.'),
  )
}, 8000)

try {
  await import('./app.js?v=1217r5')
  field.disabled = false
  submit.disabled = false
} catch (error) {
  offerReload(
    t('目录加载失败，请检查网络后重试。', 'The catalog could not load. Check your connection and retry.'),
  )
  console.error(error)
} finally {
  clearTimeout(timer)
  document.querySelector('#catalog').removeAttribute('aria-busy')
}
