import {
  records,
  recordKind,
  byId,
  types,
  kind,
  group,
  role,
  status,
  regions,
  langs,
  method,
  domains,
  topics,
  target,
  intent,
  evidence,
  countUses,
  unique,
  results,
  normal,
} from './catalog.js'
import { icon, mark } from './icons.js'
const $ = (s) => document.querySelector(s),
  modal = $('#modal'),
  input = $('#q')
const h = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
const get = (k, f) => {
  try {
    return JSON.parse(localStorage.getItem('be-' + k)) ?? f
  } catch {
    return f
  }
}
const put = (k, v) => {
  try {
    localStorage.setItem('be-' + k, JSON.stringify(v))
  } catch {
    notify('Storage unavailable')
  }
}
let en = get('en', !navigator.language.startsWith('zh'))
let saved = get('saved', []).filter((id) => byId.has(id)),
  presets = get('presets', [])
let q = '',
  filters = {},
  sort = '',
  tab = 'all',
  cards = false,
  compare = [],
  skip = [],
  detail = '',
  popup = '',
  focusCountry = '',
  toastTimer
const t = (zh, eng) => (en ? eng : zh)
const tr = (a) => (Array.isArray(a) ? a[+en] || a[0] : a)
const unk = () => t('未披露', 'Undisclosed')
const fallback = () => t('未核实', 'Unverified')
const label = {
  picked: ['分享清单', 'Shared list'],
  targetType: ['资源类型', 'Type'],
  domains: ['评测领域', 'Fields'],
  tasks: ['二级场景', 'Tasks'],
  country: ['发布地区', 'Publisher region'],
  langs: ['评测语言', 'Language'],
  region: ['场景地区', 'Task region'],
  access: ['使用方式', 'Access'],
  status: ['维护状态', 'Maintenance'],
  target: ['评测对象', 'Target'],
  role: ['采用证据', 'Evidence'],
  user: ['模型或产品', 'Model or product'],
  by: ['评测方', 'Evaluator'],
  org: ['发布机构', 'Publisher'],
}
const menus = {
  targetType: kind,
  domains,
  tasks: topics,
  country: regions,
  langs,
  region: regions,
  access: method,
  status,
  target,
  role,
}
const sortNames = {
  relevance: ['按匹配度', 'Best match'],
  updated: ['最近实质更新', 'Last revision'],
  released: ['最近发布', 'Latest release'],
  paperDate: ['论文首发', 'First preprint'],
  adoption: ['厂商采用数', 'Vendor count'],
}
const linkNames = {
  code: ['代码', 'Code'],
  docs: ['方法说明', 'Method'],
  paper: ['论文', 'Paper'],
  source: ['原始出处', 'Source'],
  data: ['数据', 'Data'],
  board: ['查看榜单', 'Leaderboard'],
  update: ['更新依据', 'Update'],
  submit: ['提交说明', 'Submission guide'],
  apply: ['申请', 'Request access'],
  license: ['许可', 'License'],
  demo: ['示例', 'Example'],
  report: ['报告', 'Report'],
  results: ['结果', 'Results'],
}
const val = (k, v) =>
  h(tr(k === 'picked' ? byId.get(v)?.name : menus[k] && Object.hasOwn(menus[k], v) ? menus[k][v] : v))
const names = (k, vs) => vs.map((x) => val(k, x)).join(en ? ', ' : '、') || unk()
const btn = (act, v, txt, cls = '', title = '') =>
  `<button type="button" data-a="${act}" data-v="${h(v)}" class="${cls}"${title ? ` aria-label="${h(title)}" title="${h(title)}"` : ''}>${txt}</button>`
const out = (url, text, cls = '') =>
  `<a class="${cls}" target="_blank" rel="noopener noreferrer" href="${h(url)}">${h(text)} ${icon('ext', 14)}</a>`
const extLinks = (r) =>
  Object.entries(r.links)
    .filter(([k]) => k !== 'submit' || !r.access.includes('closed'))
    .map(([k, url]) => out(url, tr(linkNames[k] || k), 'outline'))
    .join('')
const optionCache = new Map()
const options = (k) => {
  if (!optionCache.has(k)) optionCache.set(k, valuesFor(k))
  return optionCache.get(k)
}
const valuesFor = (k) => {
  if (k === 'picked') return records.map((r) => r.id)
  if (k === 'targetType') return Object.keys(kind)
  const vals = unique(
    records.flatMap((r) =>
      k === 'user'
        ? r.uses.map((u) => u.name)
        : k === 'by'
          ? r.uses.map((u) => u.by)
          : k === 'role'
            ? r.uses.map((u) => u.kind)
            : r[k] || [],
    ),
  )
  const earlier =
    { country: ['CN', 'US', 'SG'], region: ['CN', 'US', 'global', 'SEA'], langs: ['zh', 'en', 'both'] }[k] ||
    Object.keys(menus[k] || {})
  return unique([...earlier.filter((v) => v === 'both' || vals.includes(v)), ...vals.sort()])
}
function notify(msg) {
  $('#toast').textContent = msg
  $('#toast').classList.add('show')
  if (modal.open) modal.append($('#toast'))
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => $('#toast')?.classList.remove('show'), 2300)
}
function hash() {
  const p = new URLSearchParams()
  if (q) p.set('q', q)
  if (tab !== 'all') p.set('tab', tab)
  for (const [k, vs] of Object.entries(filters)) for (const v of vs) p.append(k, v)
  if (skip.length) p.set('skip', skip.join(','))
  if (sort) p.set('sort', sort)
  if (cards) p.set('view', 'grid')
  if (popup === 'topic' && focusCountry) p.set('topic', focusCountry)
  if (popup === 'boards') p.set('panel', 'boards')
  if (popup === 'compare') p.set('panel', 'compare')
  if (compare.length) p.set('compare', compare.join(','))
  if (detail) {
    p.set('item', detail)
    const v = byId.get(detail)?.version
    if (v) p.set('v', v)
  }
  return p.size ? '#' + p : ''
}
function read() {
  const p = new URLSearchParams(location.hash.slice(1))
  tab = ['bench', 'board', 'index', 'platform', 'saved'].includes(p.get('tab')) ? p.get('tab') : 'all'
  q = (p.get('q') || '').slice(0, 180)
  filters = {}
  for (const k in label) {
    const selected = unique(p.getAll(k)).filter((v) => options(k).includes(v))
    if (selected.length) filters[k] = selected
  }
  skip = (p.get('skip') || '').split(',').filter((k) => Object.hasOwn(label, k))
  sort = Object.hasOwn(sortNames, p.get('sort')) ? p.get('sort') : ''
  cards = p.get('view') === 'grid'
  compare = unique((p.get('compare') || '').split(',').filter((x) => byId.has(x))).slice(0, 4)
  detail = byId.has(p.get('item')) ? p.get('item') : ''
  focusCountry = options('country').includes(p.get('topic')) ? p.get('topic') : ''
  popup = detail
    ? p.get('panel') === 'boards' && records.some((x) => x.type === 'board' && x.related?.includes(detail))
      ? 'boards'
      : 'detail'
    : p.get('panel') === 'compare' && compare.length
      ? 'compare'
      : focusCountry
        ? 'topic'
        : ''
}
function push(replace = false) {
  const url = location.pathname + location.search + hash()
  if (url !== location.pathname + location.search + location.hash)
    history[replace ? 'replaceState' : 'pushState']({}, '', url)
}
function reset() {
  q = ''
  filters = {}
  skip = []
  sort = ''
  tab = 'all'
  detail = ''
  popup = ''
}
function change(key, v) {
  let arr = filters[key] || []
  if (key === 'langs' && (v === 'both' || arr.includes('both')) && !arr.includes(v)) arr = []
  arr = arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]
  if (arr.length) filters[key] = arr
  else delete filters[key]
}
const state = () => ({ filters, q, sort, skip, saved, tab })
const current = () => results(state())
const counts = Object.fromEntries(
  Object.keys(kind).map((k) => [k, records.filter((r) => recordKind(r) === k).length]),
)
const boardLinks = new Map()
for (const board of records.filter((r) => r.type === 'board')) {
  for (const id of board.related || []) {
    if (!boardLinks.has(id)) boardLinks.set(id, [])
    boardLinks.get(id).push(board)
  }
}
const languagesFor = (r) => (r.nonverbal ? t('非语言任务', 'Nonverbal') : names('langs', r.langs))
function header() {
  document.documentElement.lang = en ? 'en' : 'zh-CN'
  const title = t('全球 AI 评测导航', 'Explore AI benchmarks')
  document.title = (detail ? byId.get(detail).name : title) + ' · Benchmark Explorer'
  $('#bar').innerHTML =
    `<a class="brand" href="./"><img src="./logo.svg" width="33" height="33" alt="">Benchmark Explorer</a>
 <nav>${['all', 'bench', 'index', 'board', 'platform', 'topic'].map((k) => btn('tab', k, tr(types[k]), k === tab ? 'on' : '')).join('')}</nav>
 <div class="bar-tools">${btn('language', '', icon('globe', 16) + t('English', '中文'), 'lang') + btn('tab', 'saved', icon('star', 17) + `<span>${tr(types.saved)}</span>${saved.length ? `<b>${saved.length}</b>` : ''}`, 'saves ' + (tab === 'saved' ? 'on' : ''), tr(types.saved)) + btn('menu', '', icon('menu', 21), 'hamb', t('导航', 'Menu'))}</div>`
  $('#title').textContent = title
  $('#coverage').innerHTML =
    '<div>' +
    ['bench', 'suite', 'board']
      .map((k, i) =>
        btn(
          'collection',
          k,
          '<b>' +
            counts[k] +
            '</b> ' +
            [t('基准', 'benchmarks'), t('套件', 'suites'), t('榜单', 'boards')][i],
        ),
      )
      .join('') +
    '</div><div>' +
    ['CN', 'US']
      .map((code) => btn('country', code, val('country', code) + t('专题', '') + icon('right', 12)))
      .join('') +
    '</div>'
  if (input.value !== q) input.value = q
  input.placeholder = t(
    '描述你想评测的任务，或搜索基准、机构、模型…',
    'Describe a task, or search benchmarks, labs and models…',
  )
  if (innerWidth <= 600) input.placeholder = t('搜索任务、基准、机构或模型', 'Search tasks or benchmarks')
  input.setAttribute('aria-label', input.placeholder)
  $('#submit').innerHTML = t('搜索', 'Search') + icon('arrow', 17)
  $('#samples').innerHTML =
    `<span>${t('试试', 'Try')}</span>` +
    [
      ['中文检索重排', 'Chinese reranking'],
      ['美国政府报告摘要', 'U.S. government reports'],
      ['代码仓库修复', 'Repository repair'],
      ['多模态理解', 'Multimodal'],
    ]
      .map((a) => btn('sample', tr(a), tr(a)))
      .join('')
  $('#foot').innerHTML =
    `<a href="/">← ZhangMin.name</a>${btn('about', '', t('收录与排序说明', 'About the catalog'))}${btn('feedback', '', t('纠错与推荐', 'Corrections & suggestions'))}<span>${t('目录快照', 'Snapshot')} · 2026-12-15</span>`
}
function sidebar() {
  const base = { ...filters }
  delete base.domains
  const rr = results({ ...state(), filters: base })
  return `<h2>${tr(label.domains)}</h2><div class="side-items">${['all', ...Object.keys(domains)]
    .map((k) => {
      const count = k === 'all' ? rr.length : rr.filter((r) => r.domains.includes(k)).length
      return btn(
        'domain',
        k,
        icon(k) +
          `<span>${k === 'all' ? t('全部领域', 'All fields') : tr(domains[k])}</span><small>${count}</small>`,
        (k === 'all' ? !filters.domains : filters.domains?.includes(k)) ? 'on' : '',
      )
    })
    .join('')}</div>`
}
function filterList(keys) {
  return keys
    .map(
      (k) =>
        `<section class="filter-group"><h3>${tr(label[k])}</h3><div class="chips">${options(k)
          .map((v) => btn('filter', k + '|' + v, val(k, v), filters[k]?.includes(v) ? 'on' : ''))
          .join('')}</div></section>`,
    )
    .join('')
}
function controls(rows) {
  const spec = intent(q),
    cs = []
  for (const [k, vs] of Object.entries(filters))
    for (const v of vs)
      cs.push(btn('filter', k + '|' + v, tr(label[k]) + ' · ' + val(k, v) + icon('cross', 14), 'chip'))
  for (const [k, vs] of Object.entries(spec.hard))
    if (!skip.includes(k))
      cs.push(btn('skip', k, tr(label[k]) + ' · ' + names(k, vs) + icon('cross', 14), 'chip'))
  for (const [k, vs] of Object.entries(spec.pref))
    cs.push(`<span class="chip">${t('优先', 'Prefer')} · ${names(k, vs)}</span>`)
  const quick = ['country', 'langs', 'region', 'access', 'status']
  const isSearch = (spec.hard.domains || filters.domains || []).includes('search')
  const selected = filters.domains || spec.hard.domains
  const subtopics = selected?.length
    ? unique(
        records.filter((r) => r.domains.some((d) => selected.includes(d))).flatMap((r) => r.tasks),
      ).filter((x) => topics[x] && !['catalog', 'general'].includes(x))
    : []
  const amb = spec.ambiguous
  return `<div class="topline"><div class="heading"><h2>${tab === 'all' ? t('全部资源', 'All resources') : tr(types[tab])}</h2><span class="num">${rows.length}</span>${btn('about', '', icon('info', 15), 'bare', t('收录与排序说明', 'About and ranking'))}</div>
 <div class="actions">${btn('share', '', icon('link', 17), 'bare', t('分享当前选型', 'Share selection'))}
 <label class="sort">${icon('sort', 17)}<select id="sort" aria-label="${t('排序', 'Sort')}">${Object.entries(
   sortNames,
 )
   .map(([k, v]) => `<option value="${k}" ${k === sort ? 'selected' : ''}>${tr(v)}</option>`)
   .join('')}</select>${icon('down', 13)}</label>
 <div class="switch">${btn('view', 'list', icon('list'), cards ? '' : 'on', t('列表', 'List')) + btn('view', 'grid', icon('all', 16), cards ? 'on' : '', t('卡片', 'Cards'))}</div></div></div>
 <div class="filters">${btn('domains', '', icon('all', 15) + tr(label.domains), 'outline onlymobile')}
 ${quick
   .map(
     (k) =>
       `<details data-key="${k}"><summary class="outline ${filters[k] ? 'on' : ''}">${tr(label[k])}${filters[k] ? ` (${filters[k].length})` : ''}${icon('down', 14)}</summary><div class="pop">${options(
         k,
       )
         .map((v) =>
           btn(
             'filter',
             k + '|' + v,
             val(k, v) + (filters[k]?.includes(v) ? icon('check', 14) : ''),
             filters[k]?.includes(v) ? 'on' : '',
           ),
         )
         .join('')}</div></details>`,
   )
   .join('')}
 ${btn('more', '', icon('filter', 16) + t('更多筛选', 'Filters'), 'outline')}</div>
 ${cs.length || q ? `<div class="chips activechips">${cs.join('')}${btn('preset', '', icon('star', 14) + t('保存筛选', 'Save view'), 'bare')}${btn('reset', '', t('清空', 'Clear'), 'bare')}</div>` : ''}
 ${amb ? `<div class="chips branches">${t('你想查找', 'Choose a scope')} ${['country', 'region'].map((k) => btn('scope', k + '|' + amb, val(k, amb) + ' · ' + tr(label[k]), 'outline')).join('')}</div>` : ''}
 ${subtopics.length ? `<div class="chips branches">${(isSearch ? Object.keys(topics).filter((x) => subtopics.includes(x)) : subtopics).map((v) => btn('filter', 'tasks|' + v, val('tasks', v), filters.tasks?.includes(v) ? 'on' : '')).join('')}</div>` : ''}
 ${tab === 'saved' ? `<div class="presets"><b>${t('本机保存的筛选', 'Saved views on this device')}</b>${presets.length ? presets.map((p, i) => `<div>${btn('restore', i, h(p.name))}${btn('forget', i, icon('cross'), 'bare', t('删除', 'Remove'))}</div>`).join('') : t('搜索后可保存当前条件。', 'Save a view after searching.')}</div>` : ''}
 ${tab === 'platform' ? `<div class="chips branches">${btn('organizations', '', icon('platform') + t('浏览全部发布机构', 'Browse all publishers'), 'outline')}</div>` : ''}`
}
function badges(r) {
  if (!r.access.length) return '<span class="badge">' + t('使用待核实', 'Access unverified') + '</span>'
  return r.access.map((k) => `<span class="badge ${k}">${val('access', k)}</span>`).join('')
}
function maintenance(r) {
  return `<span class="status ${r.status}">${tr(status[r.status])}</span><small>${r.updated || t('更新未披露', 'No date disclosed')}</small>`
}
function saveButton(r) {
  const on = saved.includes(r.id)
  return btn(
    'save',
    r.id,
    icon('star', 18),
    'bare save ' + (on ? 'saved' : ''),
    (on ? t('取消收藏', 'Unsave') : t('收藏', 'Save')) + ' ' + r.name,
  )
}
function pickButton(r, full = false) {
  const on = compare.includes(r.id)
  return btn(
    'pick',
    r.id,
    icon(on ? 'check' : 'compare', 16) +
      (full ? (on ? t('移出对比', 'Remove') : t('加入对比', 'Compare')) : ''),
    (full ? 'outline' : 'bare') + ' pick ' + (on ? 'on' : ''),
    t('对比', 'Compare') + ' ' + r.name,
  )
}
function usage(r) {
  const u = evidence(r, filters)
  if (!u.length) return `<span class="muted">${fallback()}</span>`
  return `<span class="rep">${h(u[0].name)}</span><small>${['vendor', 'third', 'submission']
    .filter((k) => countUses(r, filters, k))
    .map((k) => tr(role[k]) + ' ' + countUses(r, filters, k))
    .join(' · ')}</small>`
}
function row(r) {
  const boards = boardLinks.get(r.id) || []
  const next = boards.length
    ? btn(
        'boards',
        r.id,
        t('相关榜单', 'Leaderboards') + ' · ' + boards.length + icon('right', 12),
        'boardlink',
      )
    : r.links.board
      ? out(r.links.board, t('查看榜单', 'View board'), 'boardlink')
      : ''
  return `<article data-id="${r.id}">
 <div class="identity">${mark(r)}<div><h3>${btn('detail', r.id, h(r.name))}${r.type === 'suite' ? `<em>${tr(kind.suite)}</em>` : recordKind(r) === 'edition' ? `<em>${t('分项', 'Variant')}</em>` : ''}</h3><p>${h(tr(r.desc))}</p>${next}</div></div>
 <div class="language"><span>${r.langs.length > 3 ? names('langs', r.langs.slice(0, 2)) + '…' : languagesFor(r)}</span><small>${h(r.version || (r.country.length > 1 ? r.country.slice(0, 3).join(' · ') : r.country.map((x) => tr(regions[x])).join('')) || unk())}</small></div>
 <div class="badges">${badges(r)}</div>
 <div class="maint" title="${h(tr(r.change))}">${maintenance(r)}</div>
 <div class="uses">${group(r) === 'bench' ? usage(r) : h(r.org)}</div>
 <div class="rowbtn">${saveButton(r)}${pickButton(r)}${btn('detail', r.id, t('详情', 'Details') + icon('right', 13), 'see')}</div></article>`
}
function empty() {
  if (tab === 'saved' && !saved.length)
    return `<div class="empty">${icon('star', 30)}<h3>${t('暂无收藏', 'No saved items yet')}</h3><p>${t('点击条目右侧的书签，即可在这台设备上保存。', 'Bookmark an entry to save it on this device.')}</p>${btn('reset', '', t('浏览目录', 'Explore'), 'solid')}</div>`
  const url = intent(q).unscorable
  const alternatives = []
  for (const k of Object.keys(filters)) {
    const next = { ...filters }
    delete next[k]
    const count = results({ ...state(), filters: next }).length
    if (count)
      alternatives.push(btn('drop', k, t('移除', 'Remove') + ' ' + tr(label[k]) + ' · ' + count, 'outline'))
  }
  return `<div class="empty">${icon('search', 28)}<h3>${t('完全匹配 0 项', '0 exact matches')}</h3>
 <p>${url ? t('评估自有 URL 排序需要查询、候选链接及逐条相关性标注。固定语料重排和在线问答无法直接为这批链接判分。', 'Ranking your own URLs requires queries, candidate links and relevance labels. Fixed-corpus reranking and live QA cannot score those URLs directly.') : t('当前目录没有同时满足这些条件的条目。请核对关键词，或选择要移除的条件。', 'No entry meets all current conditions. Check the keywords or choose a constraint to remove.')}</p>
 <div class="chips">${alternatives.join('')}${url ? btn('sample', t('中文检索重排', 'Chinese reranking'), t('改看固定语料重排', 'Switch to fixed-corpus reranking'), 'outline') : ''}${btn('reset', '', t('重置条件', 'Start over'), 'outline')}</div></div>`
}
const pageSize = 24
let viewKey,
  resultKey,
  limits = {}
function listing(rows) {
  if (!rows.length) return empty()
  return ['bench', 'index', 'board', 'platform']
    .map((k) => {
      const groupRows = rows.filter((r) => group(r) === k)
      if (!groupRows.length) return ''
      const size = limits[k] || pageSize
      const rest = groupRows.length - size
      const more =
        rest > 0
          ? `<div class="pagination"><span>${size} / ${groupRows.length}</span>${btn('next', k, t('再显示 ', 'Show ') + Math.min(pageSize, rest) + t(' 项', ' more') + icon('down', 14), 'outline')}${rest > pageSize ? btn('expand', k, t('全部展开', 'Show all'), 'bare') : ''}</div>`
          : ''
      return `<section class="group ${cards ? 'cards' : ''}"><div class="thead"><span>${k === 'bench' && filters.targetType?.length === 1 ? val('targetType', filters.targetType[0]) : k === 'bench' ? t('基准、套件与子任务', 'Benchmarks, suites & tasks') : tr(types[k])} <i>${groupRows.length}</i></span><span>${t('语言 / 版本或地区', 'Language & edition')}</span><span>${tr(label.access)}</span><span>${t('维护与更新', 'Maintenance')}</span><span>${k === 'bench' ? t('谁在用', 'Evidence') : tr(label.org)}</span><span>${t('操作', 'Actions')}</span></div><div class="entries">${groupRows.slice(0, size).map(row).join('')}</div>${more}</section>`
    })
    .join('')
}

function section(title, body) {
  return `<section class="block"><h3>${title}</h3>${body}</section>`
}
const ref = (r) => btn('detail', r.id, h(r.name) + icon('right', 13), 'outline')
const pair = (title, text) => `<div><dt>${title}</dt><dd>${text}</dd></div>`
function detailView(r) {
  const linked = records.filter(
    (x) =>
      x.id !== r.id &&
      (x.related?.includes(r.id) || r.related?.includes(x.id) || x.parent === r.id || r.parent === x.id),
  )
  const included = records.filter((x) => x.parts?.some((p) => p.id === r.id))
  const peers = records.filter(
    (x) => x.id !== r.id && x.org === r.org && !linked.includes(x) && !included.includes(x),
  )
  const alternatives = records
    .filter(
      (x) =>
        x !== r &&
        group(r) === 'bench' &&
        group(x) === 'bench' &&
        !linked.includes(x) &&
        !peers.includes(x) &&
        x.tasks.some((v) => r.tasks.includes(v) && !['qa', 'multilingual'].includes(v)),
    )
    .slice(0, 3)
  const reverse = (k, v) => btn('reverse', k + '|' + v, h(v) + icon('arrow', 14), 'reverse')
  const versions = new URLSearchParams(location.hash.slice(1)).get('v')
  return `<div class="hero-detail">${mark(r)}<div><small>${tr(kind[recordKind(r)])} · ${h(r.version || t('版本未披露', 'No version stated'))}</small><h2>${h(r.name)}</h2></div></div>
 ${versions && versions !== r.version ? `<p class="warn">${t('链接指定版本未收录，以下为现有版本。', 'The requested version is unavailable. Showing the catalog edition.')}</p>` : ''}
 <p>${h(tr(r.desc))}</p>
 <div class="chips">${badges(r)}</div>
 <div class="chips links">${extLinks(r)}</div>
 <dl>${pair(t('发布 / 运营', 'Publisher'), reverse('org', r.org) + ' · ' + names('country', r.country))}
 ${pair(tr(label.target), val('target', r.target))}
 ${pair(tr(label.langs), languagesFor(r))}
 ${pair(tr(label.region), names('region', r.region))}
 ${pair(t('输入与产出', 'Input → output'), h(tr(r.io)))}
 ${pair(t('如何判分', 'Scoring'), h(tr(r.metric)))}
 ${pair(t('使用条件', 'Requirements'), h(tr(r.requirements)))}
 ${(r.partitions || []).map((p) => pair(val('langs', p.lang), (p.region?.length ? names('region', p.region) + ' · ' : '') + badges(p))).join('')}
 ${pair(t('使用局限', 'Limitations'), h(tr(r.limit)))}</dl>
 ${r.parts?.length ? section(t('组成与权重', 'Components and weights'), r.parts.map((p) => `<div class="part"><div>${byId.has(p.id) ? ref(byId.get(p.id)) : h(p.name)}<strong>${h(p.weight ?? unk())}</strong></div><p>${h(tr(p.note))}</p></div>`).join('')) : ''}
 ${section(t('维护与时间线', 'Maintenance and timeline'), `<dl>${pair(tr(label.status), tr(status[r.status]))}${pair(t('首次发布', 'Released'), r.released || unk())}${r.paperDate ? pair(t('论文首发', 'First preprint'), r.paperDate + ' · ' + out(r.links.paper, t('论文记录', 'Paper history'))) : ''}${pair(r.type === 'board' ? t('成绩更新', 'Results updated') : t('实质更新', 'Revised'), [r.updated || unk(), h(tr(r.change)), r.links.update ? out(r.links.update, t('查看依据', 'Evidence')) : ''].filter(Boolean).join(' · '))}${pair(t('目录核对', 'Catalog review'), '2026-12-15')}</dl>`)}
 ${
   group(r) === 'bench'
     ? section(
         t('采用与第三方评测', 'Adoption and independent evaluation'),
         r.uses.length
           ? r.uses
               .map(
                 (
                   u,
                 ) => `<div class="evidence"><div><strong>${tr(role[u.kind])}</strong> · ${reverse('user', u.name)} ${h(u.version)} </div>
 <small>${h(u.by)} · ${h(u.date || unk())} · ${t('基准版本', 'Benchmark version')} ${h(u.benchmarkVersion || unk())}</small><p>${h(tr(u.note))}</p>${out(u.url, t('原始记录', 'Original record'))}</div>`,
               )
               .join('')
           : `<p>${t('未核实采用记录。', 'No adoption evidence verified yet.')}</p>`,
       )
     : ''
 }
 ${included.length ? section(t('被以下指数纳入', 'Included in'), included.map((x) => `<div class="part">${ref(x)} ${h(x.version)}<p>${h(tr(x.parts.find((p) => p.id === r.id).note))}</p></div>`).join('')) : ''}
 ${linked.length ? section(t('相关基准、套件与榜单', 'Related entries'), `<div class="chips">${linked.map(ref).join('')}</div>`) : ''}
 ${alternatives.length ? section(t('同类任务', 'Similar tasks'), alternatives.map((x) => `<div class="part">${ref(x)}<p>${h(tr(x.desc))}</p></div>`).join('')) : ''}
 ${peers.length ? section(t('同一发布方', 'Same publisher'), `<div class="chips">${peers.map(ref).join('')}</div>`) : ''}
 <p class="note">${t('用途与方法为本站双语整理。可用性依据公开文档，未代跑评测。许可、费用及送评状态以原站为准。', 'Editorial summaries based on source documentation. No runs performed. Confirm licenses, costs and submission status at the source.')}</p>
 ${btn('feedback', r.id, t('反馈条目信息', 'Suggest a correction'), 'bare')}`
}
function compareView() {
  const entries = compare.map((id) => byId.get(id))
  const lines = [
    [t('候选', 'Selected'), (r) => ref(r) + pickButton(r, true)],
    [t('适用任务', 'Best for'), (r) => h(tr(r.desc))],
    [t('输入与产出', 'Input → output'), (r) => h(tr(r.io))],
    [t('版本与语言', 'Version & language'), (r) => h(r.version || unk()) + ' · ' + languagesFor(r)],
    [t('判分口径', 'Scoring'), (r) => h(tr(r.metric))],
    [tr(label.access), (r) => badges(r) + '<p>' + h(tr(r.requirements)) + '</p>'],
    [t('维护与更新', 'Maintenance'), (r) => maintenance(r) + '<p>' + h(tr(r.change)) + '</p>'],
    [tr(label.role), (r) => usage(r)],
    [t('不适用 / 限制', 'Limitations'), (r) => h(tr(r.limit))],
    [t('下一步', 'Next step'), extLinks],
  ]
  return `<table><tbody>${lines.map(([title, fn]) => `<tr><th>${title}</th>${entries.map((r) => `<td>${fn(r)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}
function topicView() {
  const codes = focusCountry ? [focusCountry] : options('country')
  return (
    `<p>${t('发布地区看团队署名，本土场景看实际任务。联合发布项目可在多个地区找到，全球只计一次。', 'Publisher regions reflect affiliations. Local tasks reflect the material. Joint projects appear in multiple countries and count once globally.')}</p>` +
    codes
      .map((code) => {
        const from = records.filter((r) => r.country.includes(code))
        const choices = [
          ['bench', t('独立基准', 'Benchmarks'), from.filter((r) => recordKind(r) === 'bench')],
          ['suite', t('套件', 'Suites'), from.filter((r) => r.type === 'suite')],
          [
            'region',
            t('本土场景', 'Local tasks'),
            records.filter((r) => group(r) === 'bench' && r.region.includes(code)),
          ],
          ['board', t('榜单', 'Leaderboards'), from.filter((r) => r.type === 'board')],
          ['platform', t('平台与机构', 'Platforms'), from.filter((r) => r.type === 'platform')],
          ['country', t('全部发布', 'All published'), from],
        ]
        if (focusCountry)
          return (
            choices
              .filter(([, , rows]) => rows.length)
              .map(
                ([key, title, rows]) =>
                  `<div class="country-view">${btn('scope', key + '|' + code, title + ' <b>' + rows.length + '</b>' + icon('right', 16))}<small>${rows
                    .slice(0, 3)
                    .map((r) => h(r.name))
                    .join(' · ')}</small></div>`,
              )
              .join('') +
            btn(
              'tab',
              'topic',
              t('浏览所有国家和地区', 'All countries and regions') + icon('arrow', 16),
              'outline',
            )
          )
        return `<div class="country"><b>${val('country', code)}</b><div class="chips">${choices
          .filter(([, , rows]) => rows.length)
          .map(([key, title, rows]) => btn('scope', key + '|' + code, title + ' ' + rows.length, 'outline'))
          .join('')}</div></div>`
      })
      .join('')
  )
}
function dialog() {
  document.body.append($('#toast'))
  if (!popup) {
    if (modal.open) modal.close()
    return
  }
  const r = byId.get(detail),
    isDetail = popup === 'detail' && r
  let title = '',
    body = '',
    actions = ''
  if (isDetail) {
    title = names('domains', r.domains.slice(0, 1))
    body = detailView(r)
    actions =
      saveButton(r) +
      pickButton(r, true) +
      btn('share', '', icon('link') + t('复制链接', 'Copy link'), 'solid')
  } else if (popup === 'boards') {
    title = r.name + ' · ' + t('相关榜单', 'Leaderboards')
    body = records
      .filter((x) => x.type === 'board' && x.related?.includes(detail))
      .map((x) =>
        section(
          h(x.name),
          `<p>${h(tr(x.metric))}</p><p>${h(tr(x.limit))}</p><div class="chips">${ref(x)}${out(x.links.board || x.links.source, t('前往原榜', 'View board'), 'outline')}</div>`,
        ),
      )
      .join('')
  } else if (popup === 'compare') {
    title = t('候选对比', 'Compare entries')
    body = compareView()
    actions =
      btn('share', '', icon('link') + t('分享候选', 'Share list'), 'solid') +
      btn('export', '', t('导出 Markdown', 'Export Markdown'), 'outline')
  } else if (popup === 'more' || popup === 'domains') {
    title = t('筛选资源', 'Filter catalog')
    body = filterList(popup === 'domains' ? ['domains'] : Object.keys(label).filter((k) => k !== 'picked'))
    actions =
      btn('clearfilters', '', t('清空筛选', 'Clear filters'), 'bare') +
      btn('close', '', t('查看结果', 'Show results') + ' · ' + current().length, 'solid')
  } else if (popup === 'topic') {
    title = focusCountry
      ? val('country', focusCountry) + t('专题', ' · Collection')
      : t('国家与地区专题', 'Countries and regions')
    body = topicView()
    if (focusCountry) actions = btn('share', '', icon('link') + t('分享专题', 'Share collection'), 'solid')
  } else if (popup === 'organizations') {
    title = t('发布机构', 'Publishers')
    body = options('org')
      .map((v) => btn('reverse', 'org|' + v, h(v) + icon('right'), 'org'))
      .join('')
  } else if (popup === 'menu') {
    title = 'Benchmark Explorer'
    body = ['all', 'bench', 'index', 'board', 'platform', 'topic', 'saved']
      .map((k) => btn('tab', k, tr(types[k]) + icon('right'), 'org'))
      .join('')
  } else if (popup === 'feedback') {
    title = t('纠错与推荐', 'Corrections and suggestions')
    const url = new URL('https://github.com/zhangmin510/portfolio/issues/new')
    url.searchParams.set('title', '[Benchmark Explorer] ' + (r?.name || ''))
    url.searchParams.set(
      'body',
      t('条目和版本：', 'Entry and version: ') +
        (r?.name || '') +
        ' ' +
        (r?.version || '') +
        '\n\n' +
        t('建议与依据链接：', 'Suggestion and source URL: '),
    )
    body = `<p>${t('请附上条目、版本、建议和原始出处。GitHub 上的反馈公开可见，请勿填写私人信息。审核后再更新目录。', 'Include an entry, version, suggestion and original source. GitHub issues are public. Omit personal information. Changes are reviewed before inclusion.')}</p>${out(url.href, t('前往 GitHub 提交', 'Open GitHub issue'), 'outline')}`
  } else {
    title = t('收录与排序说明', 'About this catalog')
    body =
      [
        [
          '目录范围',
          'Coverage',
          t(
            '首页基准数仅计独立项目，套件、翻译、其他版本和单列子任务不重复计入。搜索结果按可打开的条目计数。各地区含署名合作方，全球按项目去重。语种按已收录的分区展示，可能只覆盖部分语种。',
            'The benchmark total excludes suites, translations, variants and separately indexed subtasks. Search counts include all matching entries. Co-publishers count in each region, once globally. Listed languages cover indexed partitions only.',
          ),
        ],
        [
          '查找方式',
          'How to search',
          t(
            '按名称、别名与中英文任务词检索。可移除识别出的条件。同一筛选项内多选表示任一匹配，使用条件需同时满足。中英均有要求同一任务的中英文分区。',
            'Search by name, alias or task in either language. Remove inferred filters as needed. Within a filter, alternatives are allowed except access requirements, which must all hold. Both languages must cover the same task.',
          ),
        ],
        [
          '匹配度',
          'Order',
          t(
            '按类型分组，优先匹配原名和任务，再考虑偏好。相同时使用编辑选列顺序。也可按实质更新、发布、论文首发和已核实厂商系列数排序。不同榜单不合并计分。',
            'Grouped by resource type. Exact names and task fit precede preferences. Editorial order breaks ties. Sort by revisions, release, first preprint or verified vendor families. No cross-board scores.',
          ),
        ],
        [
          '证据边界',
          'Evidence',
          t(
            '可自测按文档标注，可能限于公开分区，本站未试跑。论文首发只表示相应预印本的首次提交，不能推断数据发布或更新。日期沿用来源精度。更新不含排版与新增成绩。厂商报告按模型系列去重，第三方测试另计。未核实表示缺少可靠证据。',
            'Self-testing follows documentation and may be limited to public splits. We have not run the evaluations. First preprint shows the paper’s initial submission and does not establish a dataset revision. Dates retain source precision. Formatting and new scores do not count as benchmark revisions. Vendor reports count model families separately from third-party results. Unverified indicates insufficient evidence.',
          ),
        ],
        [
          '保存与分享',
          'Saving and sharing',
          t(
            '收藏与筛选保存在当前浏览器。链接携带公开查询、筛选和对比候选，接收者的界面语言独立。',
            'Bookmarks and saved filters stay in this browser. Links include the query, filters and comparison picks. Readers choose their own language.',
          ),
        ],
      ]
        .map(([zh, eng, text]) => section(t(zh, eng), `<p>${text}</p>`))
        .join('') + btn('feedback', '', t('纠错与推荐', 'Corrections and suggestions'), 'outline')
  }
  const y = modal.querySelector('.scroll')?.scrollTop || 0
  const same = modal.open && modal.dataset.view === popup + detail + focusCountry
  modal.dataset.view = popup + detail + focusCountry
  modal.className = popup
  modal.innerHTML = `<div class="cap"><b id="dialogTitle">${title}</b>${btn('language', '', icon('globe', 15) + t('English', '中文'), 'lang')}${btn('close', '', icon('cross', 22), 'bare', t('关闭', 'Close'))}</div><div class="scroll">${body}</div>${actions ? `<div class="dialog-actions">${actions}</div>` : ''}`
  modal.setAttribute('aria-labelledby', 'dialogTitle')
  if (!modal.open) modal.showModal()
  modal.querySelector('.scroll').scrollTop = same ? y : 0
}
function render() {
  header()
  const nextResult = JSON.stringify([q, filters, skip, sort, tab, tab === 'saved' ? saved : []])
  if (nextResult !== resultKey) limits = {}
  resultKey = nextResult
  const nextView = JSON.stringify([resultKey, limits, en, cards, saved, compare, presets])
  if (viewKey !== nextView) {
    const rows = current()
    $('#side').innerHTML = sidebar()
    $('#tools').innerHTML = controls(rows)
    $('#rows').innerHTML = listing(rows)
    viewKey = nextView
  }
  $('#tray')?.remove()
  if (compare.length)
    document.body.insertAdjacentHTML(
      'beforeend',
      `<div id="tray">${btn('unpick', '', icon('cross'), 'bare', t('清空对比', 'Clear comparison'))}<span>${compare.map((x) => h(byId.get(x).name)).join(' · ')}</span>${btn('compare', '', t('对比候选', 'Compare') + ' ' + compare.length + '/4 ' + icon('arrow', 16), 'solid')}</div>`,
    )
  dialog()
}
function download() {
  const lines = compare
    .map((id) => byId.get(id))
    .map(
      (r) =>
        `## [${r.name}](${location.origin}${location.pathname}#item=${r.id}${r.version ? '&v=' + encodeURIComponent(r.version) : ''}) · ${r.version || unk()}\n\n${[r.desc, r.io, r.metric, r.limit, r.requirements].map(tr).join('\n\n')}\n\n${tr(status[r.status])} · ${r.updated || unk()}\n\n${r.uses.map((u) => '[' + tr(role[u.kind]) + ' · ' + u.name + ' · ' + (u.date || unk()) + '](' + u.url + ')').join('  \n')}\n\n${Object.entries(
          r.links,
        )
          .map(([k, v]) => '[' + tr(linkNames[k] || k) + '](' + v + ')')
          .join(' · ')}`,
    )
  const a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob([`# Benchmark Explorer\n\n${location.href}\n\n` + lines.join('\n\n')], {
      type: 'text/markdown',
    }),
  )
  a.download = 'benchmark-shortlist.md'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
function query(value) {
  q = value
  skip = []
  if (tab === 'saved') tab = 'all'
}
$('#search').onsubmit = (e) => {
  e.preventDefault()
  if (input.value !== q) query(input.value)
  push()
  render()
  $('#catalog').scrollIntoView({ block: 'nearest' })
}
input.oninput = (e) => {
  if (!e.isComposing) {
    query(input.value)
    push(true)
    render()
  }
}
input.oncompositionend = () => {
  query(input.value)
  push(true)
  render()
}
document.onchange = (e) => {
  if (e.target.id === 'sort') {
    sort = e.target.value
    push()
    render()
  }
}
document.addEventListener('click', async (e) => {
  if (e.target.closest('a')) return
  const el = e.target.closest('[data-a]') || e.target.closest('article')?.querySelector('[data-a=detail]')
  document.querySelectorAll('details[open]').forEach((d) => {
    if (!d.contains(e.target)) d.open = false
  })
  if (!el) {
    if (e.target === modal) {
      const b = modal.getBoundingClientRect()
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) close()
    }
    return
  }
  const { a, v } = el.dataset,
    [k, x] = v.split('|')
  const scroll = ['tab', 'reverse', 'sample', 'scope', 'restore', 'reset'].includes(a)
  switch (a) {
    case 'tab':
      if (v === 'topic') {
        focusCountry = ''
        popup = 'topic'
        break
      }
      if (v === 'saved' || tab === 'saved' || v === tab) reset()
      delete filters.targetType
      tab = v
      popup = ''
      detail = ''
      break
    case 'language':
      en = !en
      put('en', en)
      break
    case 'sample':
      reset()
      query(v)
      break
    case 'domain':
      if (v === 'all') delete filters.domains
      else change('domains', v)
      break
    case 'filter':
      change(k, x)
      break
    case 'drop':
      delete filters[v]
      break
    case 'view':
      cards = v === 'grid'
      break
    case 'skip':
      skip.push(v)
      break
    case 'clearfilters':
      filters = {}
      break
    case 'country':
      focusCountry = v
      popup = 'topic'
      break
    case 'collection':
      reset()
      if (v === 'board') tab = 'board'
      else {
        tab = 'bench'
        filters.targetType = [v]
      }
      break
    case 'next':
      limits[v] = (limits[v] || pageSize) + pageSize
      break
    case 'expand':
      limits[v] = records.length
      break
    case 'scope':
      reset()
      if (k === 'region') {
        tab = 'bench'
        filters.region = [x]
      } else {
        filters.country = [x]
        if (k === 'bench' || k === 'suite') {
          tab = 'bench'
          filters.targetType = [k]
        }
        if (k === 'board' || k === 'platform') tab = k
      }
      break
    case 'reverse':
      reset()
      filters[k] = [x]
      break
    case 'boards':
    case 'detail':
      detail = v
      popup = a
      break
    case 'close':
      close()
      return
    case 'reset':
      reset()
      break
    case 'save':
      saved = saved.includes(v) ? saved.filter((id) => id !== v) : [...saved, v]
      put('saved', saved)
      break
    case 'pick':
      if (compare.includes(v)) compare = compare.filter((id) => id !== v)
      else if (compare.length === 4) {
        notify(t('最多同时对比 4 项', 'Compare up to 4 entries'))
        return
      } else compare.push(v)
      if (!compare.length && popup === 'compare') popup = ''
      break
    case 'unpick':
      compare = []
      break
    case 'share': {
      const url = new URL(location.href)
      if (popup === 'topic' && focusCountry) url.hash = 'topic=' + focusCountry
      else if (tab === 'saved') {
        const search = new URLSearchParams(url.hash.slice(1))
        search.delete('tab')
        if (!detail && popup !== 'compare') {
          if (!current().length) {
            notify(t('当前没有可分享的收藏', 'No saved items to share'))
            return
          }
          for (const r of current()) search.append('picked', r.id)
        }
        url.hash = search.toString()
      }
      try {
        await navigator.clipboard.writeText(url.href)
        notify(t('链接已复制', 'Link copied'))
      } catch {
        window.prompt(t('复制链接', 'Copy link'), url.href)
      }
      return
    }
    case 'export':
      download()
      return
    case 'preset': {
      const name = [q, ...Object.entries(filters).map(([key, vs]) => names(key, vs)), tr(types[tab])]
        .filter(Boolean)
        .join(' · ')
      presets = [{ name, hash: hash() }, ...presets.filter((p) => p.hash !== hash())].slice(0, 30)
      put('presets', presets)
      notify(t('已保存到我的收藏', 'View saved'))
      return
    }
    case 'restore':
      history.pushState({}, '', location.pathname + presets[+v].hash)
      read()
      break
    case 'forget':
      presets.splice(+v, 1)
      put('presets', presets)
      break
    default:
      popup = a
  }
  push()
  render()
  if (scroll) window.scrollTo(0, 0)
})
function close() {
  if (popup === 'feedback' && detail) {
    popup = 'detail'
    dialog()
    return
  }
  popup = ''
  detail = ''
  push(true)
  header()
  dialog()
}
modal.oncancel = (e) => {
  e.preventDefault()
  close()
}
window.onpopstate = () => {
  read()
  render()
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelectorAll('details[open]').forEach((d) => (d.open = false))
  if (e.key === '/' && !modal.open && e.target !== input) {
    e.preventDefault()
    input.focus()
  }
})
read()
render()
