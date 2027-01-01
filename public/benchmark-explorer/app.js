import { steps as guideSteps, examples as guideExamples } from './guide.js'
import {
  matchingCases,
  lexManifest,
  lexDraft,
  lexViewer,
  loadingReview,
  loadingSource,
} from './dynamic-pages.js'
import {
  changeLabels,
  changed,
  snapshot,
  coverage,
  membership,
  partsDiff,
  collections,
  focusTasks,
  candidatesMissingOne,
  roles,
  emphasis,
} from './selection.js'
import {
  catalogDate,
  dimensions,
  facets,
  versionScopes,
  reviewKinds,
  maintenanceScopes,
  systemType,
  resourceTypes,
  accessLevels,
} from './facets.js'
import {
  records,
  projects,
  preferenceKey,
  organizations,
  editions,
  recordKind,
  maintenanceLabel,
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
} from './catalog.js?v=1218r3'
import {
  inspectionKinds,
  conditionLabels,
  conditionOptions,
  conditionKeys,
  costLabel,
  budgetEntry,
  eligiblePaths,
  specifiesPath,
} from './conditions.js'
import { editionPair, startPair } from './edition-compare.js'
import { editionView } from './edition-view.js'
import { usageView } from './conditions-view.js'
import { updateEstimate } from './planner.js'
import { icon, mark } from './icons.js'
import { fileView } from './file-view.js'
import { fileManifest } from './file-check.js'
import { ictSheets } from './ict.js'
import { renderPanel, renderDocs, reruns, renderDate } from './render-check.js'
import { directoryPath, hasPage, pagePath } from './pages.js'
// The same query API is available from the page module in both builds.
export { intent, results, topics, domains, langs }
const $ = (s) => document.querySelector(s),
  modal = $('#modal'),
  input = $('#q')
const brandLogo = $('.brand img')?.getAttribute('src') || './logo.svg'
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
  alternative = '',
  detail = '',
  popup = '',
  focusCountry = '',
  chosenEdition = '',
  against = '',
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
  alsoTasks: ['同时覆盖', 'Also cover'],
  country: ['发布地区', 'Publisher region'],
  langs: ['评测语言', 'Language'],
  region: ['场景地区', 'Task region'],
  access: ['使用方式', 'Access'],
  status: ['维护状态', 'Maintenance'],
  target: ['评测对象', 'Target'],
  role: ['采用证据', 'Evidence'],
  user: ['模型或产品', 'Model or product'],
  by: ['评测方', 'Evaluator'],
  ...conditionLabels,
  named: ['指定条目', 'Named resource'],
  exclude: ['排除', 'Exclude'],
  ...dimensions,
  org: ['发布机构', 'Publisher'],
}
const menus = {
  ...facets,
  ...conditionOptions,
  targetType: kind,
  domains,
  tasks: topics,
  alsoTasks: topics,
  country: regions,
  langs,
  region: regions,
  access: method,
  status: { ...status, fixed: ['稳定版本或固定范围', 'Stable release or fixed scope'] },
  target,
  role,
}
const sortNames = {
  relevance: ['按匹配度', 'Best match'],
  updated: ['最近实质更新', 'Last revision'],
  released: ['最近发布', 'Latest release'],
  paperDate: ['论文首发', 'First preprint'],
  adoption: ['开发方采用数', 'First-party count'],
  reportDate: ['最近评测报告', 'Latest report'],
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
  k === 'budget' && budgetEntry(v)
    ? h(costLabel(budgetEntry(v), en))
    : h(
        tr(
          k === 'picked' || k === 'named'
            ? byId.get(v)?.name
            : menus[k] && Object.hasOwn(menus[k], v)
              ? menus[k][v]
              : v,
        ),
      )
const names = (k, vs) => vs.map((x) => val(k, x)).join(en ? ', ' : '、') || unk()
const btn = (act, v, txt, cls = '', title = '') =>
  `<button type="button" data-a="${act}" data-v="${h(v)}" class="${cls}"${title ? ` aria-label="${h(title)}" title="${h(title)}"` : ''}>${txt}</button>`
const out = (url, text, cls = '') =>
  `<a class="${cls}" target="_blank" rel="noopener noreferrer" href="${h(url)}">${h(text)} ${icon('ext', 14)}</a>`
const fieldReport = (r) => r.type === 'board' && (r.staticReport || r.tasks.includes('car-owner-log'))
const resourceKind = (r) =>
  r.staticReport
    ? t('实测报告', 'Field report')
    : fieldReport(r)
      ? t('车主记录', 'Owner log')
      : tr(kind[recordKind(r)])
const linkCaption = (r, k) =>
  k === 'board' && fieldReport(r)
    ? r.staticReport
      ? t('查看实测原文', 'Read report')
      : t('查看车主记录', 'Open owner log')
    : tr(linkNames[k] || k)
const extLinks = (r) =>
  Object.entries(r.links)
    .filter(([k]) => k !== 'submit' || !r.access.some((s) => ['closed', 'paused'].includes(s)))
    .map(([k, url]) => out(url, linkCaption(r, k), 'outline'))
    .join('')
const usageUI = usageView({ h, t, tr, out, btn, names, label, icon, results })
const fileUI = fileView({ h, t, tr, btn, out, byId })
const editionUI = editionView({ h, t, tr, icon, btn, out, byId })
const selectedPair = () => editionPair(editions[detail], against, chosenEdition)
const pairButton = (r, version = '') =>
  editions[r.id]?.length > 1
    ? btn(
        'edition-pair',
        r.id + '|' + version,
        icon('compare', 15) + t('比较版本', 'Compare editions'),
        'outline',
      )
    : ''
let selectedUse,
  reportQuery = {}
const optionCache = new Map()
const options = (k) => {
  if (!optionCache.has(k)) optionCache.set(k, valuesFor(k))
  return optionCache.get(k)
}
const valuesFor = (k) => {
  if (k === 'picked' || k === 'named') return records.map((r) => r.id)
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
  if (alternative) p.set('alternative', alternative)
  if (tab !== 'all') p.set('tab', tab)
  for (const [k, vs] of Object.entries(filters)) for (const v of vs) p.append(k, v)
  if (skip.length) p.set('skip', skip.join(','))
  if (popup === 'organizations' && company) {
    p.set('organization', company)
    if (roleChoice) p.set('orgRole', roleChoice)
  }
  if (sort) p.set('sort', sort)
  if (cards) p.set('view', 'grid')
  if (popup === 'topic' && focusCountry) p.set('topic', focusCountry)
  if (popup === 'boards') p.set('panel', 'boards')
  if (popup === 'compare') p.set('panel', 'compare')
  if (compare.length) p.set('compare', compare.join(','))
  if (detail) {
    p.set('item', detail)
    if (popup === 'detail' && detail === 'lexbench-web-fetch' && modal.open) {
      const needle = $('#case-filter')?.value?.slice(0, 160)
      if (needle) p.set('caseQ', needle)
      if ($('#case-changes')?.checked) p.set('changed', '1')
    }
    const v = byId.get(detail)?.version
    if (v) p.set('v', v)
    const snap = byId.get(detail)?.snapshotRef
    if (snap) p.set('ref', snap.ref)
    if (popup === 'edition-diff' && selectedPair()) p.set('against', against)
    if (editions[detail]?.some((v) => v.version === chosenEdition)) p.set('edition', chosenEdition)
  }
  return p.size ? '#' + p : ''
}
function read() {
  const p = new URLSearchParams(location.hash.slice(1))
  tab = ['bench', 'board', 'index', 'platform', 'saved'].includes(p.get('tab')) ? p.get('tab') : 'all'
  q = (p.get('q') || '').slice(0, 180)
  alternative = p.get('alternative') === 'rerank' && intent(q).unscorable ? 'rerank' : ''
  filters = {}
  // A stale or malformed shared condition must never broaden the result set.
  const unavailable = []
  if (p.get('q')?.length > 180) unavailable.push('q · …' + p.get('q').slice(180, 335))
  for (const k in label) {
    for (const v of unique(p.getAll(k))) {
      const valid =
        k === 'budget' ? budgetEntry(v) : k === 'pending' ? v && v.length <= 180 : options(k).includes(v)
      if (valid) (filters[k] ??= []).push(v)
      else unavailable.push(k + ' · ' + (v || '–').slice(0, 150))
    }
  }
  if (unavailable.length) filters.pending = unique([...(filters.pending || []), ...unavailable])
  skip = (p.get('skip') || '').split(',').filter((k) => Object.hasOwn(label, k.replace(/^pref-/, '')))
  sort = Object.hasOwn(sortNames, p.get('sort')) ? p.get('sort') : ''
  cards = p.get('view') === 'grid'
  compare = unique((p.get('compare') || '').split(',').filter((x) => byId.has(x))).slice(0, 4)
  detail = byId.has(p.get('item')) ? p.get('item') : ''
  chosenEdition = editions[detail]?.find((x) => x.version === p.get('edition'))?.version || ''
  against = editionPair(editions[detail], p.get('against'), chosenEdition) ? p.get('against') : ''
  if (organizations.some((o) => o.name === p.get('organization'))) {
    company = p.get('organization')
    roleChoice = Object.hasOwn(roles, p.get('orgRole')) ? p.get('orgRole') : ''
    popup = 'organizations'
    return
  }
  focusCountry = options('country').includes(p.get('topic')) ? p.get('topic') : ''
  popup = detail
    ? against
      ? 'edition-diff'
      : p.get('panel') === 'boards' && records.some((x) => x.type === 'board' && x.related?.includes(detail))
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
  expandedTasks = false
  q = ''
  alternative = ''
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
const state = () => ({ filters, q, sort, skip, saved, tab, alternative })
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
const languagesFor = (r) =>
  r.nonverbal ? t('无需自然语言', 'No natural language required') : names('langs', r.langs)
const tracked = get('tracked', {})
const following = () => Object.keys(tracked).filter((id) => byId.has(id))
const differences = (id) => changed(tracked[id], snapshot(byId.get(id), editions[id]))
const waiting = () => following().filter((id) => differences(id).length)
let gapDimension = 'domains',
  gapSource = 'saved',
  company = '',
  roleChoice = '',
  localFeedback
function watchButton(r) {
  return btn(
    'watch',
    r.id,
    (tracked[r.id] ? icon('check') : icon('star', 14)) +
      (tracked[r.id] ? t('取消订阅', 'Unfollow') : t('订阅变更', 'Follow changes')),
    'outline',
  )
}
function watchPanel() {
  const all = following(),
    feed = waiting()
  return `<p>${t('每次打开目录时，在此浏览器对比你订阅的版本、使用方式、评测报告和指数组成。也可用 RSS 阅读器跟踪全站实质变更。', 'This browser checks followed versions, access, reports and index components when you open the catalog. An RSS feed tracks dated changes across the catalog.')}</p>
 <div class="chips">${out(new URL('./updates.xml', location.href).href, t('全站 RSS', 'Catalog RSS'), 'outline')}
 ${feed.length ? btn('read-all', '', t('全部标记已读', 'Mark all read'), 'outline') : ''}</div>
 ${section(
   t('订阅的项目', 'Following') + ' · ' + all.length,
   all.length
     ? [...feed, ...all.filter((id) => !feed.includes(id))]
         .map((id) => {
           const r = byId.get(id),
             diff = differences(id)
           return `<div class="part"><div>${ref(r)}${watchButton(r)}</div><p>${diff.length ? diff.map((k) => tr(changeLabels[k])).join(' · ') : t('订阅后暂无新变化', 'No changes since last check')}</p>${diff.length ? btn('read', id, t('标记已读', 'Mark read'), 'bare') : ''}</div>`
         })
         .join('')
     : t(
         '打开条目，选择“订阅变更”即可在这里跟踪。',
         'Open an entry and choose Follow changes to track it here.',
       ),
 )}`
}
function shortlistPanel() {
  const candidates =
    gapSource === 'saved' ? saved : gapSource === 'compare' ? compare : current().map((r) => r.id)
  const shortlist = candidates.filter((id) => group(byId.get(id)) === 'bench')
  const pool = records.filter((x) => group(x) === 'bench')
  const rows = coverage(pool, shortlist, gapDimension)
  const missing = rows.filter((x) => !x.selected).length
  return `<p>${t('检查公开候选覆盖哪些能力。分母包括基准、套件及单列子任务，同一条目可跨多个维度。点击一行查找补充候选。', 'Inspect coverage of public selections. Totals include suites and individual tasks. An entry may appear in several groups. Select a row to explore candidates.')}</p>
 <div class="chips">${[
   ['saved', t('我的收藏', 'Saved')],
   ['compare', t('对比清单', 'Comparison')],
   ['current', t('当前结果', 'Current results')],
 ]
   .map(([id, text]) => btn('gap-source', id, text, gapSource === id ? 'on' : ''))
   .join('')}</div>
 <div class="chips groupselect">${['domains', 'tasks', 'langs', 'country', 'region', 'access', 'target'].map((k) => btn('gap-dim', k, tr(label[k]), gapDimension === k ? 'on' : '')).join('')}</div>
 <div class="part"><div><strong>${shortlist.length} ${t('个候选', 'candidates')}</strong><span>${t('未覆盖', 'Missing')} ${missing} / ${rows.length}</span></div></div>
 ${rows.map((x) => btn('gap-find', gapDimension + '|' + x.key, val(gapDimension, x.key) + '<span>' + x.selected + ' / ' + x.total + icon('arrow', 14) + '</span>', x.selected ? 'org' : 'org gap')).join('')}`
}
function studyTopics() {
  return (
    `<div class="chips">${['zh', 'en', 'both'].map((code) => btn('language-scope', code, val('langs', code), 'outline')).join('')}${btn('coverage', '', t('候选覆盖分析', 'Check coverage'), 'outline')}</div>` +
    collections
      .map(
        (c) =>
          `<details class="guide"><summary>${h(tr(c.title))}</summary><p>${h(tr(c.why))}</p><div class="chips">${c.ids
            .map((id) => byId.get(id))
            .filter(Boolean)
            .map(ref)
            .join('')}</div></details>`,
      )
      .join('')
  )
}
function orgPanel() {
  const entry = organizations.find((o) => o.name === company)
  if (!entry)
    return (
      `<p>${t('按角色查找已核实合作关系。下方保留全部原始署名。', 'Explore documented roles, then browse all publisher credits below.')}</p><div class="chips">${organizations.map((o) => btn('org-open', o.name, h(o.name), 'outline')).join('')}</div>` +
      section(
        t('全部署名', 'All publisher credits'),
        options('org')
          .map((v) => btn('reverse', 'org|' + v, h(v) + icon('right'), 'org'))
          .join(''),
      )
    )
  const ins = Object.entries(entry.roles).filter(([, ids]) => ids.length)
  return (
    `<h2>${h(entry.name)}</h2><p>${names('country', entry.country)} · ${h(entry.alias?.join(' / '))}</p><div class="chips">${out(entry.url, t('机构来源', 'Source'), 'outline')}${btn('org-open', '', t('其他机构', 'Other organizations'), 'outline')}</div>
 <div class="chips groupselect">${ins.map(([key, ids]) => btn('org-role', key, tr(roles[key]) + ' ' + ids.length, roleChoice === key ? 'on' : '')).join('')}</div>` +
    ins
      .filter(([k]) => !roleChoice || k === roleChoice)
      .map(([k, ids]) =>
        section(
          tr(roles[k]),
          '<div class="chips">' +
            ids
              .map((id) => byId.get(id))
              .filter(Boolean)
              .map(ref)
              .join('') +
            '</div>',
        ),
      )
      .join('')
  )
}
function orgLinks(r) {
  const groups = organizations.flatMap((o) => {
    const matches = Object.keys(o.roles).filter((k) => o.roles[k].includes(r.id))
    return matches.length
      ? [btn('org-open', o.name, h(o.name) + ' · ' + matches.map((k) => tr(roles[k])).join(' / '), 'outline')]
      : []
  })
  return groups.length
    ? section(t('机构与职责', 'Organization roles'), '<div class="chips">' + groups.join('') + '</div>')
    : ''
}
function resourcePanel(r) {
  if (!r.availability?.length) return ''
  return section(
    t('分区与资源', 'Splits and resources'),
    r.availability
      .map(
        (row) => `<div class="part">
 <div><strong>${h(tr(row.scope))}</strong>${out(row.source, t('来源', 'Source'))}</div>
 <div class="resource-levels">${Object.entries(resourceTypes)
   .map(
     ([k, title]) =>
       `<span>${tr(title)}<b class="level-${row[k] || 'unknown'}">${tr(accessLevels[row[k] || 'unknown'])}</b></span>`,
   )
   .join('')}</div>
 ${row.note ? `<p>${h(tr(row.note))}</p>` : ''}</div>`,
      )
      .join(''),
  )
}
function versionPanel(r) {
  const versions = editions[r.id] || []
  const partTitle = (p) => h(tr(p.label) || p.name || byId.get(p.id)?.name || p.id)
  const rev = membership(editions, r.id).filter(
    ({ index, v }) => index !== 'aa-search' && v.version !== byId.get(index)?.version,
  )
  const reverse = rev.length
    ? section(
        t('其他版本收录', 'Other index editions'),
        rev
          .map(
            ({ index, part, v }) =>
              `<div class="part">${btn('edition', index + '|' + v.version, h(byId.get(index).name) + ' · ' + h(v.version), 'outline')} ${out(v.url, t('来源', 'Source'))} · ${h(part.weight ?? unk())}<p>${h(tr(part.note))}</p></div>`,
          )
          .join(''),
      )
    : ''
  if (!versions.length) return reverse
  const history = versions
    .map((v, i) => {
      const prev = versions[i + 1],
        delta = prev?.partial || v.partial ? null : partsDiff(prev?.parts, v.parts)
      const names = (a) => a.map(partTitle).join(' · ')
      const changes = delta
        ? [
            delta.added.length ? t('本期单列', 'Only in this edition') + ' · ' + names(delta.added) : '',
            delta.removed.length
              ? t('仅前一期列出', 'Only in the previous edition') + ' · ' + names(delta.removed)
              : '',
            ...delta.revised.map(({ left, right }) => partTitle(left) + ' → ' + partTitle(right)),
            ...delta.changed.map((p) => partTitle(p) + ' · ' + h(p.previous) + ' → ' + h(p.weight)),
          ]
            .filter(Boolean)
            .join('<br>')
        : ''
      return `<details class="guide" data-edition="${h(v.version)}" ${(chosenEdition ? v.version === chosenEdition : i === 0) ? 'open' : ''}><summary>${h(v.version)} ${h(v.date)}</summary>
 <p>${proofNote(v.summary, v.url)}</p><div class="chips">${pairButton(r, v.version)}${btn('edition-share', v.version, icon('link', 14) + t('复制此版本链接', 'Copy edition link'), 'outline')}</div>${changes ? `<div class="part"><strong>${t('相比', 'Compared with')} ${h(prev.version)}</strong><p>${changes}</p></div>` : ''}
 ${(v.parts || []).map((p) => `<div class="part"><div>${byId.has(p.id) ? partRef(p) : partTitle(p)}<strong>${h(p.weight ?? unk())}</strong></div><p>${h(tr(p.note))}</p></div>`).join('')}</details>`
    })
    .join('')
  return section(t('版本差异', 'Edition changes'), history) + reverse
}
function scopeLabel(r) {
  return r.versionScope ? tr(versionScopes[r.versionScope]) : ''
}
function scopedPrefix(r) {
  return r.versionScope ? h(scopeLabel(r)) + ' · ' : ''
}
function barriers(r) {
  const list = []
  if (r.proof.includes('unconfirmed')) list.push(t('当前获取方式', 'Current access'))
  if (['unknown', 'review'].includes(r.status)) list.push(t('维护情况', 'Maintenance'))
  if (r.maintenanceScope && r.maintenanceScope !== 'project' && !['unknown', 'review'].includes(r.status))
    list.push(t('项目整体维护情况', 'Project-wide maintenance'))
  if (!r.updated) list.push(t('最近实质更新', 'Last revision'))
  if (!r.uses.some((u) => u.kind === 'vendor')) list.push(t('开发方采用记录', 'Developer adoption evidence'))
  if (!r.version) list.push(t('版本号', 'Version'))
  if (r.proof.includes('implementation')) list.push(t('题集及评分协议版本', 'Dataset and protocol versions'))
  return list.join(' · ') || t('复核运行依赖及许可', 'Confirm dependencies and licensing')
}
function feedbackForm(r) {
  return `<form id="feedbackForm" class="feedback-form">
 <label>${t('原名', 'Name')}<input name="name" required maxlength="200" value="${h(localFeedback?.name ?? r?.name)}"></label>
 <label>${t('版本（可选）', 'Version (optional)')}<input name="version" maxlength="100" value="${h(localFeedback?.version ?? r?.version)}"></label>
 <label>${t('原始出处', 'Primary source')}<input name="source" type="url" required pattern="https://.+" placeholder="https://" value="${h(localFeedback?.source)}"></label>
 <label>${t('建议与依据', 'Suggestion and evidence')}<textarea name="note" required maxlength="4000" rows="4">${h(localFeedback?.note)}</textarea></label>
 <button type="submit" class="outline">${t('下载提报文件', 'Download submission')}</button></form><p>${t('将下载的 JSON 内容粘贴到下方 GitHub 议题。下载仅保存在本机。', 'Paste the downloaded JSON into the GitHub issue below. Downloads stay local.')}</p>`
}
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'feedbackForm') return
  e.preventDefault()
  const values = Object.fromEntries(new FormData(e.target))
  const body = {
    schema: 1,
    kind: detail ? 'correct' : 'suggest',
    ...(detail ? { id: detail } : {}),
    ...values,
  }
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(body, null, 2)], { type: 'application/json' }))
  a.download = 'benchmark-submission.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
})

const helpDoc = (cls = '', id = '', text = t('使用帮助', 'User guide')) =>
  `<a class="${cls}" data-help-doc href="./help.html${id ? '#' + id : ''}">${icon('knowledge', 16)} ${h(text)}</a>`
function header() {
  document.documentElement.lang = en ? 'en' : 'zh-CN'
  const title = t('全球 AI 评测导航', 'Explore AI benchmarks')
  document.title = (detail ? byId.get(detail).name : title) + ' · Benchmark Explorer'
  $('#bar').innerHTML =
    `<a class="brand" href="./"><img src="${h(brandLogo)}" width="33" height="33" alt="">Benchmark Explorer</a>
 <nav>${['all', 'bench', 'index', 'board', 'platform', 'topic'].map((k) => btn('tab', k, tr(types[k]), k === tab ? 'on' : '')).join('')}</nav>
 <div class="bar-tools">${btn('quickstart', '', icon('help', 18) + '<span>' + t('使用指引', 'Guide') + '</span>', 'guide-open', t('使用指引', 'Quick guide')) + btn('language', '', icon('globe', 16) + t('English', '中文'), 'lang') + btn('tab', 'saved', icon('star', 17) + `<span>${tr(types.saved)}</span>${waiting().length ? '<i class="unread"></i>' : ''}${saved.length ? `<b>${saved.length}</b>` : ''}`, 'saves ' + (tab === 'saved' ? 'on' : ''), tr(types.saved)) + btn('menu', '', icon('menu', 21), 'hamb', t('导航', 'Menu'))}</div>`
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
  if (!input.dataset.composing && input.value !== q) input.value = q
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
      ['可商用网页搜索', 'Web search for commercial use'],
    ]
      .map((a) => btn('sample', tr(a), tr(a)))
      .join('')
  $('#foot').innerHTML =
    `<a href="/">← ZhangMin.name</a><a href="${directoryPath(en)}">${t('条目目录', 'All entries')}</a>${helpDoc()}${btn('watchlist', '', t('变更订阅', 'Following') + (waiting().length ? ' · ' + waiting().length : ''))}${btn('about', '', t('收录与排序说明', 'About the catalog'))}${btn('feedback', '', t('纠错与推荐', 'Corrections & suggestions'))}<span>${t('目录快照', 'Snapshot')} · ${catalogDate}</span>`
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
const filterSearch = () =>
  `<input type="search" class="mini-search" id="miniSearch" aria-label="${t('查找选项', 'Find options')}" placeholder="${t('查找选项、机构或模型', 'Find options, organizations or models')}">`
function searchOptions() {
  const field = $('#miniSearch')
  if (!field) return
  const term = normal(field.value)
  for (const el of modal.querySelectorAll('[data-a="filter"],[data-a="org-open"],[data-a="reverse"]')) {
    const key = el.dataset.v.split('|')[0],
      v = el.dataset.v.split('|').at(-1)
    const aliases = el.dataset.a === 'org-open' ? organizations.find((o) => o.name === v)?.alias : []
    const text = normal(
      [el.textContent, ...(aliases || []), ...(menus[key]?.[v] || []), ...(label[key] || [])].join(' '),
    )
    el.hidden = !!term && !text.includes(term)
  }
  const budget = $('#budget-form')?.closest('.filter-group')
  if (budget)
    budget.hidden =
      !!term && !normal([budget.textContent, ...label.budget, '费用 cost budget'].join(' ')).includes(term)
  for (const group of modal.querySelectorAll('.filter-group:not(.amount-group)'))
    group.hidden = !group.querySelector('button:not([hidden])')
}
function filterCases(box) {
  const needle = normal(box.querySelector('#case-filter').value)
  const changed = box.querySelector('#case-changes')?.checked
  let visible = 0
  for (const row of box.querySelectorAll('li')) {
    row.hidden =
      (changed && !row.dataset.changed) ||
      (!!needle && !normal(row.textContent + ' ' + row.dataset.tags).includes(needle))
    if (!row.hidden) visible++
  }
  box.querySelector('output').textContent = visible
    ? t('显示 ' + visible + ' 项', visible + ' shown')
    : t('当前分区无此任务', 'No matches in this selection')
}
document.addEventListener('input', (e) => {
  if (e.target.matches('[data-file-filter]')) fileUI.filter(e.target)
  if (e.target.matches('[data-find-digest]')) fileUI.lookup(e.target)
  if (e.target.id === 'miniSearch') searchOptions()
  if (e.target.id === 'case-filter' || e.target.id === 'case-changes') {
    filterCases(e.target.closest('.case-index'))
    push(true)
  }
})
function filterList(keys) {
  return keys
    .map(
      (k) =>
        `<section class="filter-group"><h3>${tr(label[k])}${['runtime', 'reproducibility'].includes(k) ? t(' · 同时满足', ' · match all') : ''}</h3><div class="chips">${options(
          k,
        )
          .map((v) => btn('filter', k + '|' + v, val(k, v), filters[k]?.includes(v) ? 'on' : ''))
          .join('')}</div></section>`,
    )
    .join('')
}
const discoverTasks = [
  'cockpit',
  'page-read',
  'law',
  'finance',
  'retrieval',
  'repo',
  'speech',
  'function-call',
]
let expandedTasks = false
function taskBranches(spec, rows) {
  if (spec.unscorable) return ''
  const tasks = skip.includes('tasks') ? [] : spec.hard.tasks || []
  const focus = unique(tasks.flatMap((k) => focusTasks[k] || []))
  const selected = filters.domains || (!skip.includes('domains') && spec.hard.domains)
  if (!q && !filters.tasks?.length && !selected?.length && ['all', 'bench'].includes(tab)) {
    const groups = discoverTasks
      .map((id) => {
        const n = rows.filter((r) => r.tasks.includes(id)).length
        if (!n) return ''
        return btn('discover', id, h(tr(topics[id])) + ' <span>' + n + '</span>')
      })
      .join('')
    return groups
      ? `<div class="discover"><strong>${t('按场景找', 'Explore by task')}</strong><div>${groups}</div></div>`
      : ''
  }
  let choices = focus
  if (!choices.length && selected?.length) {
    const available = new Set(
      records.filter((r) => r.domains.some((d) => selected.includes(d))).flatMap((r) => r.tasks),
    )
    const order = selected.includes('search')
      ? [
          'retrieval',
          'rerank',
          'web',
          'page-read',
          'page-fetch',
          'page-body',
          'page-markdown',
          'rag',
          'wide',
          'report',
          'search-api',
        ]
      : []
    choices = unique([...order, ...Object.keys(focusTasks), ...Object.keys(topics)]).filter(
      (k) => available.has(k) && !['general', 'catalog'].includes(k),
    )
  }
  if (!choices.length) return ''
  const initial = 11
  const visible = expandedTasks
    ? choices
    : choices.filter((v, i) => i < initial || filters.tasks?.includes(v))
  const toggle =
    choices.length > initial
      ? btn(
          'expand-tasks',
          '',
          expandedTasks ? t('收起', 'Show less') : t('展开全部', 'Show all') + ' ' + choices.length,
          'task-toggle',
        )
      : ''
  return `<div class="chips branches">${visible.map((v) => btn('filter', 'tasks|' + v, val('tasks', v), filters.tasks?.includes(v) ? 'on' : '')).join('')}${toggle}</div>`
}
function controls(rows) {
  const spec = intent(q),
    cs = []
  const chipValue = (k, vs, mode = 'hard') => {
    if (k === 'exclude')
      return vs
        .map((token) => {
          const [key, id] = token.split(':')
          return tr(label[key]) + ' · ' + val(key, id)
        })
        .join(en ? ', ' : '、')
    const hint = spec.hints?.[mode + k]
    return hint && vs.length > 1 ? h(hint.join(' / ')) : names(k, vs)
  }
  for (const [k, vs] of Object.entries(filters))
    for (const v of vs)
      cs.push(btn('filter', k + '|' + v, tr(label[k]) + ' · ' + val(k, v) + icon('cross', 14), 'chip'))
  for (const [k, vs] of Object.entries(spec.hard))
    if (!skip.includes(k))
      cs.push(
        btn(
          'skip',
          k,
          (filters[k] ? t('查询 · ', 'Query · ') : '') +
            tr(label[k]) +
            ' · ' +
            chipValue(k, vs) +
            icon('cross', 14),
          'chip',
        ),
      )
  for (const [k, vs] of Object.entries(spec.pref))
    if (!skip.includes(preferenceKey(spec, k)))
      cs.push(
        btn(
          'skip',
          preferenceKey(spec, k),
          t('优先', 'Prefer') + ' · ' + chipValue(k, vs, 'pref') + icon('cross', 14),
          'chip',
        ),
      )
  for (const skipped of unique(skip)) {
    const k = skipped.replace(/^pref-/, '')
    const soft = skipped !== k || !spec.hard[k]
    const vs = soft ? spec.pref[k] : spec.hard[k]
    if (vs)
      cs.push(
        btn(
          'unskip',
          skipped,
          (soft ? t('恢复偏好', 'Restore preference') : t('恢复', 'Restore')) +
            ' · ' +
            chipValue(k, vs, soft ? 'pref' : 'hard'),
          'chip removed',
        ),
      )
  }
  if (!skip.includes('tasks') && spec.hard.tasks?.length === 1 && emphasis[spec.hard.tasks[0]])
    cs.push(`<span class="reason">${tr(emphasis[spec.hard.tasks[0]])}</span>`)
  const quick = ['country', 'langs', 'region', 'access', 'status']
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
 ${
   alternative
     ? `<div class="fixed-alternative" role="status">
   <div><strong>${t('替代方案 · 固定语料重排', 'Alternative · Fixed-corpus reranking')}</strong>
   <p>${t('使用基准提供的候选与标注，无法直接为你的列表打分。', 'These tasks use their own labeled candidates and cannot score your list directly.')}</p></div>
   ${btn('original-task', '', t('返回原需求', 'Back to original request'), 'outline')}
 </div>`
     : ''
 }
 ${rows.length ? usageUI.guidance(selectedUse) : ''}
 ${amb ? `<div class="chips branches">${t('你想查找', 'Choose a scope')} ${['country', 'region'].map((k) => btn('scope', k + '|' + amb, val(k, amb) + ' · ' + tr(label[k]), 'outline')).join('')}</div>` : ''}
 ${taskBranches(spec, rows)}
 ${tab === 'saved' ? `<div class="chips branches">${btn('watchlist', '', t('我的订阅', 'Following') + ' · ' + following().length + (waiting().length ? ' (' + waiting().length + ')' : ''), 'outline')}${btn('coverage', '', t('检查候选覆盖', 'Check coverage'), 'outline')}</div><div class="presets"><b>${t('本机保存的筛选', 'Saved views on this device')}</b>${presets.length ? presets.map((p, i) => `<div>${btn('restore', i, h(p.name))}${btn('forget', i, icon('cross'), 'bare', t('删除', 'Remove'))}</div>`).join('') : t('搜索后可保存当前条件。', 'Save a view after searching.')}</div>` : ''}
 ${tab === 'platform' ? `<div class="chips branches">${btn('organizations', '', icon('platform') + t('浏览全部发布机构', 'Browse all publishers'), 'outline')}</div>` : ''}`
}
function badges(r) {
  if (!r.access.length)
    return (
      '<span class="badge">' +
      (r.accessNote ? t('获取待确认', 'Access unresolved') : t('使用待核实', 'Access unverified')) +
      '</span>'
    )
  return r.access.map((k) => `<span class="badge ${k}">${val('access', k)}</span>`).join('')
}
function maintenance(r) {
  return `<span class="status ${r.status}" title="${h(tr(r.maintenance) || tr(r.change))}">${tr(maintenanceLabel(r))}</span><small>${r.updated || t('更新未披露', 'No date disclosed')}</small>${r.updated && r.change ? `<small class="revision-note" title="${h(tr(r.change))}">${h(tr(r.change))}</small>` : ''}`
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
const reverseLink = (k, v) => btn('reverse', k + '|' + v, h(v) + icon('arrow', 14), 'reverse')
function adoptionPanel(r) {
  if (!r.uses.length && r.adoptionReview) {
    const { checked, url, note } = r.adoptionReview
    return `<p>${t('采用未核实', 'Adoption unverified')} · ${h(checked)}</p><p>${proofNote(note, url)}</p>`
  }
  if (!r.uses.length) return `<p>${t('未核实采用记录。', 'No adoption evidence verified yet.')}</p>`
  const matches = evidence(r, filters, reportQuery)
  const others = r.uses.filter((u) => !matches.includes(u))
  const renderEvidence = (
    u,
  ) => `<div class="evidence"><div><strong>${tr(role[u.kind])}</strong> · ${reverseLink('user', u.name)} ${h(u.version)} </div>
 <small>${systemType(u) ? val('objectType', systemType(u)) + ' · ' : ''}${h(u.by)} · ${h(reportDate(u))} · ${t('基准版本', 'Benchmark version')} ${h(u.benchmarkVersion || unk())}</small><p>${h(tr(u.note))}</p>${out(u.url, t('原始记录', 'Original record'))}</div>`
  if (!others.length) return matches.map(renderEvidence).join('')
  const status = matches.length
    ? t('符合当前条件的记录', 'Matching reports') + ' · ' + matches.length
    : t('未核实符合当前条件的记录。', 'No reports verified for these criteria.')
  return `<p class="matches-summary">${status}</p>${matches.map(renderEvidence).join('')}
    <details class="guide"><summary>${t('其他公开记录', 'Other published reports')} · ${others.length}</summary>
    ${others.map(renderEvidence).join('')}</details>`
}
function usage(r) {
  const u = evidence(r, filters, reportQuery)
  if (!u.length) return `<span class="muted">${fallback()}</span>`
  return `<span class="rep">${h(u[0].name)}</span><small>${['vendor', 'third', 'submission']
    .filter((k) => countUses(r, filters, k, reportQuery))
    .map((k) => tr(role[k]) + ' ' + countUses(r, filters, k, reportQuery))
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
      ? out(
          r.links.board,
          fieldReport(r) ? linkCaption(r, 'board') : t('查看榜单', 'View board'),
          'boardlink',
        )
      : ''
  return `<article data-id="${r.id}">
 <div class="identity">${mark(r)}<div><h3>${btn('detail', r.id, h(r.name))}${fieldReport(r) ? `<em>${resourceKind(r)}</em>` : r.type === 'suite' ? `<em>${tr(kind.suite)}</em>` : recordKind(r) === 'edition' ? `<em>${t('分项', 'Variant')}</em>` : ''}</h3><p>${h(tr(r.desc))}</p>${usageUI.pathSummary(r, selectedUse)}${next}${editions[r.id]?.length > 1 ? btn('edition-pair', r.id + '|', icon('compare', 13) + t('比较版本', 'Compare editions') + ' · ' + editions[r.id].length, 'boardlink edition-quick') : ''}</div></div>
 <div class="language"><span>${r.langs.length > 3 ? names('langs', r.langs.slice(0, 2)) + '…' : languagesFor(r)}</span><small>${scopedPrefix(r)}${h(r.version || r.partition || (r.country.length > 1 ? r.country.slice(0, 3).join(' · ') : r.country.map((x) => tr(regions[x])).join('')) || unk())}</small></div>
 <div class="badges">${badges(r)}</div>
 <div class="maint" title="${h(tr(r.change))}">${maintenance(r)}</div>
 <div class="uses">${group(r) === 'bench' ? usage(r) : h(r.org)}</div>
 <div class="rowbtn">${saveButton(r)}${pickButton(r)}${btn('detail', r.id, t('详情', 'Details') + icon('right', 13), 'see')}</div></article>`
}
function noMatchHint({ hard }, { filters, skip }) {
  const values = (k) => [...(filters[k] || []), ...(skip.includes(k) ? [] : hard[k] || [])]
  const access = values('access')
  const tasks = values('tasks')
  if (
    values('runtime').includes('vehicle') ||
    values('pending').some((v) => /真车|实车|物理车控|physical|real (?:car|vehicle)/i.test(v))
  )
    return (
      '<p>' +
      t(
        'IVISTA 和 C-ICAP 可查实车试验规程，分别核对车内语音、手机远控及指令防护。未核实通用自测包、执行器日志或车窗位移精度。CAR-bench 仅测模拟工具调用。',
        'IVISTA and C-ICAP specify vehicle tests for voice, phone control and safeguards. A self-test kit, actuator logs and window travel tolerances are unverified. CAR-bench covers simulation.',
      ) +
      '</p>'
    )
  if (
    tasks.some((task) => task.startsWith('js-')) ||
    values('runtime').includes('dynamic') ||
    values('pending').some((v) => /动态|javascript|iframe|shadow|dynamic/i.test(v))
  )
    return (
      '<p>' +
      t(
        'LexBench 核对网页首次自动加载的指定内容。web-extraction-eval 用公共浏览器操作本地合成站。Stagehand 单独检查框架与点击后的文字。没有证据时，不能由这些任务推断真实网站上的自主翻页或整页保真度。',
        'LexBench checks specified content on initial loads. A shared browser drives local sites in web-extraction-eval. Stagehand checks frames and post-click text. These tasks alone cannot establish autonomous live pagination or full-page fidelity.',
      ) +
      '</p>'
    )
  if (
    access.includes('offline') &&
    (access.includes('online') ||
      tasks.some((v) => ['js-page', 'page-fetch', 'live-markdown', 'page-coverage'].includes(v)))
  )
    return (
      '<p>' +
      t(
        '实时抓取需要联网。离线可评已有 HTML 的正文和结构，但不能验证当前网址是否可访问。',
        'Live fetching needs a connection. Saved HTML can test extraction offline but cannot verify current URL access.',
      ) +
      '</p>'
    )
  if (tasks.includes('consultation') && values('region').length && values('langs').length)
    return (
      '<p>' +
      t(
        '已收录的 DLawBench 分区为中国法中文和美国法英文。语言、法域和使用条件需在同一分区成立。',
        'DLawBench pairs Chinese with Chinese law and English with US law. Language, jurisdiction and access must match on the same split.',
      ) +
      '</p>'
    )
  if (tasks.includes('page-tfc-same'))
    return (
      '<p>' +
      t(
        '精标中仅有 3 页同时标有表格、公式和独立代码块，均为英文。若允许三项分开测，可搜“网页表格、公式与代码块”。',
        'Only three annotated pages contain tables, formulas and separate code blocks together. All three are English. For separate coverage, search for “HTML tables, formulas and code blocks”.',
      ) +
      '</p>'
    )
  if (values('pending').length)
    return (
      '<p>' +
      t(
        '目录里没有足够的证据确认“待核对条件”。这些要求仍然有效。可检查标签，或选择移除某个条件后再查看候选。',
        'The catalog lacks evidence for the unverified requirement. It still applies. Check the chips or explicitly remove a requirement to see other candidates.',
      ) +
      '</p>'
    )
  return ''
}
function empty() {
  if (tab === 'saved' && !saved.length)
    return `<div class="empty">${icon('star', 30)}<h3>${t('暂无收藏', 'No saved items yet')}</h3><p>${t('点击条目右侧的书签，即可在这台设备上保存。', 'Bookmark an entry to save it on this device.')}</p>${btn('reset', '', t('浏览目录', 'Explore'), 'solid')}</div>`
  const spec = intent(q)
  if (spec.unscorable && !alternative) {
    const explanation =
      spec.rankingBlock === 'labels'
        ? t(
            '缺少相关性标注。请先标出每个候选结果与查询的相关程度，再用同一份标注比较排序。问答正确率无法衡量排序质量。',
            'Relevance labels are missing. Judge each candidate against its query, then compare rankings with the same labels. Answer accuracy cannot measure ranking quality.',
          )
        : t(
            '目录中的任务无法直接给自有 URL 排序打分。请核对每个查询的候选网址和相关性标注，再用同一份标注比较排序。',
            'No task here directly scores your own URL rankings. Check the candidate URLs and relevance labels for each query, then compare rankings using the same labels.',
          )
    return `<div class="empty ranking-block" role="status">
      ${icon('search', 28)}<h3>${t('完全匹配 0 项', '0 exact matches')}</h3>
      <p>${explanation}</p>
      <p>${t('也可换用基准提供的候选和标注，保留其他筛选条件。', 'You can use a benchmark’s labeled candidates instead and keep your other filters.')}</p>
      <div class="chips">
        ${btn('alt-task', 'rerank', t('改看固定语料重排', 'Try fixed-corpus reranking'), 'outline')}
        ${btn('reset', '', t('重置条件', 'Start over'), 'outline')}
      </div>
    </div>`
  }
  const help = noMatchHint(spec, state())
  const alternatives = candidatesMissingOne(state(), spec.hard, results).map(({ type, k, items }) => {
    const vs = type === 'drop' ? filters[k] : spec.hard[k]
    const scope = k === 'exclude' ? tr(label[k]) : tr(label[k]) + ' · ' + names(k, vs)
    const action = t('移除', 'Remove') + ' ' + scope
    const preview = items
      .slice(0, 3)
      .map((r) => h(r.name))
      .join(' · ')
    return `<div class="relax">${btn(type, k, action, 'outline')}<small>${t('可查看 ' + items.length + ' 项', items.length + (items.length === 1 ? ' result' : ' results'))} · ${preview}</small></div>`
  })
  if (selectedUse)
    return `<div class="empty constrained">
    <h3>${t('完全匹配 0 项', '0 exact matches')}</h3>
    ${help}
    ${usageUI.guidance(selectedUse, true)}
    ${usageUI.alternatives(state(), spec)}
    <div class="chips">${alternatives.join('')}${btn('more', '', icon('filter', 15) + t('调整筛选', 'Adjust filters'), 'outline')}</div>
    <small>${t('可逐项移除上方条件，或点击“恢复”重新加入。', 'Remove a condition above or choose Restore to add it back.')}</small>
  </div>`
  return `<div class="empty">${icon('search', 28)}<h3>${t('完全匹配 0 项', '0 exact matches')}</h3>
 ${help}
 <p>${t('当前目录没有同时满足这些条件的条目。请核对关键词，或选择要移除的条件。', 'No entry meets all current conditions. Check the keywords or choose a constraint to remove.')}</p>
 <div class="chips">${alternatives.join('')}${btn('reset', '', t('重置条件', 'Start over'), 'outline')}</div></div>`
}
const pageSize = 24
let viewKey,
  resultKey,
  limits = {}
function vehicleReportLink() {
  if (tab !== 'bench' || filters.targetType?.length || alternative) return ''
  const spec = intent(q)
  const values = (k) => [...(filters[k] || []), ...(!skip.includes(k) ? spec.hard[k] || [] : [])]
  if (
    !values('tasks').some((id) => id === 'cockpit' || id.startsWith('car-')) &&
    !values('runtime').includes('vehicle') &&
    !values('named').some((id) => byId.get(id)?.tasks.includes('cockpit'))
  )
    return ''
  const examples = results({ ...state(), tab: 'board' }).filter(fieldReport)
  if (!examples.length) return ''
  return `<div class="report-bridge"><div><strong>${t('同样条件下有 ' + examples.length + ' 份实车观察', examples.length + (examples.length === 1 ? ' field report matches' : ' field reports match'))}</strong>
    <p>${t('可以核对具体车型和动作。报告仅供参考，未提供完整自测包。', 'Check the car and action in each report. These observations have no full test kit.')}</p></div>
    ${btn('tab', 'board', t('去榜单看报告', 'See reports') + icon('right', 14), 'outline')}</div>`
}
function listing(rows) {
  const reports = vehicleReportLink()
  if (!rows.length) return reports + empty()
  return (
    reports +
    ['bench', 'index', 'board', 'platform']
      .map((k) => {
        const groupRows = rows.filter((r) => group(r) === k)
        if (!groupRows.length) return ''
        const size = limits[k] || pageSize
        const rest = groupRows.length - size
        const more =
          rest > 0
            ? `<div class="pagination"><span>${size} / ${groupRows.length}</span>${btn('next', k, t('再显示 ', 'Show ') + Math.min(pageSize, rest) + t(' 项', ' more') + icon('down', 14), 'outline')}${rest > pageSize ? btn('expand', k, t('全部展开', 'Show all'), 'bare') : ''}</div>`
            : ''
        return `<section class="group ${cards ? 'cards' : ''}"><div class="thead"><span>${k === 'bench' && filters.targetType?.length === 1 ? val('targetType', filters.targetType[0]) : k === 'bench' ? t('基准、套件与子任务', 'Benchmarks, suites & tasks') : k === 'board' && groupRows.some(fieldReport) ? t('榜单与实测报告', 'Boards & field reports') : tr(types[k])} <i>${groupRows.length}</i></span><span>${t('语言 / 版本或地区', 'Language & edition')}</span><span>${tr(label.access)}</span><span>${t('维护与更新', 'Maintenance')}</span><span>${k === 'bench' ? t('谁在用', 'Evidence') : tr(label.org)}</span><span>${t('操作', 'Actions')}</span></div><div class="entries">${groupRows.slice(0, size).map(row).join('')}</div>${more}</section>`
      })
      .join('')
  )
}

function section(title, body) {
  return `<section class="block"><h3>${title}</h3>${body}</section>`
}
const ref = (r) => btn('detail', r.id, h(r.name) + icon('right', 13), 'outline')
const partRef = (p) => ref({ id: p.id, name: p.name || byId.get(p.id)?.name })
const pair = (title, text) => `<div><dt>${title}</dt><dd>${text}</dd></div>`
const proofNote = (text, url) => (text ? h(tr(text)) + ' ' + out(url, t('查看依据', 'Source')) : '')
function serviceHistory(r) {
  return (r.toolHistory || [])
    .map((p) => `<p>${h(p.date)} · ${h(p.tool)} · ${proofNote(p.change, p.url)}</p>`)
    .join('')
}
function inspectionNote(r) {
  const v = r.inspection
  if (!v) return ''
  return `<div class="inspection"><strong>${h(tr(inspectionKinds[v.kind]))}</strong><small>${v.checked}</small>
    <p>${h(tr(v.note))}</p>${out(v.url, t('复核来源', 'Review source'))}${v.extra ? ' · ' + out(v.extra, t('交叉核对', 'Cross-check')) : ''}</div>`
}
function releaseNotes(r) {
  const audit = r.releaseReview
  if (!audit) return ''
  return `<div class="inspection rerun"><strong>${t('复测说明', 'Rerun notes')}</strong><small>${t('核对于 ', 'Checked ')}${h(audit.date)}</small>
    ${audit.checks.map((c) => `<p><b>${h(tr(reviewKinds[c.kind]))}</b> · ${h(tr(c.note))} ${out(c.url, t('依据', 'Source'))}${c.extra ? ' · ' + out(c.extra, t('交叉核对', 'Cross-check')) : ''}</p>`).join('')}</div>`
}
function maintenanceScopeNote(r) {
  if (!r.maintenanceScope || r.maintenanceScope === 'project') return ''
  const note =
    r.status === 'fixed'
      ? t(
          '可按出处锁定此范围，项目后续是否持续维护仍需另查。',
          'This scope can be pinned for comparison. Ongoing project maintenance is not established.',
        )
      : t('该结论只适用于下述范围。', 'The finding applies only to this scope.')
  return pair(t('结论范围', 'Scope'), tr(maintenanceScopes[r.maintenanceScope]) + ' · ' + note)
}
function detailsOfRevision(r) {
  const current = [
    r.updated || unk(),
    h(tr(r.change)),
    r.updated && r.links.update ? out(r.links.update, t('查看依据', 'Source')) : '',
  ]
    .filter(Boolean)
    .join(' · ')
  return (
    current +
    olderRevisions(r)
      .map((p) => '<p>' + h(p.date) + ' · ' + proofNote(p.change, p.url) + '</p>')
      .join('')
  )
}
function olderRevisions(r) {
  const seen = new Set()
  return [...(r.history || []), r.previousUpdate]
    .filter((p) => {
      if (!p || !p.date || (p.date === r.updated && p.url === r.links.update)) return false
      const key = p.date + ' ' + p.url
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}
const snapshotLabels = {
  repository: ['仓库快照', 'Repository snapshot'],
  data: ['数据快照', 'Data snapshot'],
  paper: ['论文修订版', 'Paper revision'],
  archive: ['存档标识', 'Archive identifier'],
  protocol: ['评测协议', 'Protocol'],
}
function refName(snap) {
  return /^[0-9a-f]{40,64}$/.test(snap.ref) ? snap.ref.slice(0, 10) : snap.ref
}
function reportDate(u) {
  return (
    u.date ||
    (u.observedOn
      ? t('查阅于 ', 'Viewed ') + u.observedOn + t('，报告日期未披露', ', report date unknown')
      : unk())
  )
}
function partitionLabel(r) {
  return out(r.partitionUrl, r.partition) + ' · ' + h(tr(r.partitionNote))
}
function snapshotDetail(r) {
  const snap = r.snapshotRef
  if (!snap) return ''
  const warning = t(
    '用于核对材料，项目版本和实质更新日期另列。',
    'For checking source materials. Project versions and revision dates are listed separately.',
  )
  return pair(
    tr(snapshotLabels[snap.kind]),
    out(snap.url, refName(snap)) + (snap.date ? ' · ' + h(snap.date) : '') + '<br>' + warning,
  )
}
function caseIndex() {
  const params = new URLSearchParams(location.hash.slice(1))
  const needle = (params.get('caseQ') || '').slice(0, 160)
  const delta = params.get('changed') === '1'
  const cases = matchingCases(filters, reportQuery)
  const title = t('动态网页任务索引', 'Dynamic page cases')
  const schemas = {
    body_text: ['正文', 'Body text'],
    table_row: ['表格行', 'Table rows'],
    named_link: ['具名链接', 'Named links'],
    api_operation: ['接口操作', 'API operations'],
    taxonomy_family: ['分类名称', 'Family names'],
    quote: ['引语', 'Quotes'],
    review: ['评论', 'Reviews'],
    name_description: ['名称与描述', 'Names and descriptions'],
    earthquake: ['地震记录', 'Earthquake records'],
    product: ['商品', 'Products'],
    catalog_product: ['商品目录', 'Catalog items'],
  }
  const hostAliases = {
    'www.feishu.cn': '飞书',
    's.weibo.com': '微博 新浪微博',
    'sspai.com': '少数派',
    'juejin.cn': '掘金 稀土掘金',
    'www.bilibili.com': '哔哩哔哩 B站',
    'arco.design': '字节跳动',
    'nutui.jd.com': '京东',
    'procomponents.ant.design': '蚂蚁设计',
    'tdesign.tencent.com': '腾讯',
  }
  const changed = cases.filter((x) => x.changedScopes.length).length
  const items = cases
    .map((x) => {
      const tag = schemas[x.schema]
      const label = tag ? tr(tag) : x.category.replaceAll('_', ' ')
      const min = x.minimum ? ' · ' + t('至少 ' + x.minimum + ' 条', x.minimum + ' records minimum') : ''
      const language = x.lang === 'und' ? t('语种未标', 'Language unspecified') : val('langs', x.lang)
      const tags = [
        x.schema,
        x.category,
        x.lang,
        x.region,
        hostAliases[x.host],
        ...(langs[x.lang] || []),
        ...(regions[x.region] || []),
        ...(tag || []),
      ].join(' ')
      const revision = x.changedScopes.length
        ? `<small>${t('v5 范围修订', 'v5 change')} · ${x.changedScopes.join(' + ')}</small>`
        : ''
      return `<li data-changed="${x.changedScopes.join(' ')}" data-tags="${h(tags)}"><div>${out(lexViewer(x.line), x.host)}<small>${t('第 ' + x.line + ' 行', 'Line ' + x.line)} · ${language}${x.region ? ' · ' + val('region', x.region) : ''}</small></div>
   <div>${h(label + min)}</div><code>${h(x.id)}</code>${revision}</li>`
    })
    .join('')
  return section(
    title,
    `<details class="case-index" ${needle || delta || (cases.length && cases.length <= 5) ? 'open' : ''}><summary>${t('查阅当前条件下的任务', 'Inspect cases under current filters')} · ${cases.length} / 100</summary>
  <p>${t('按 v5 的目标语种、地区和最低记录数查找。点击域名打开发布方当前行，核对任务 ID。固定版本可按下列文件的行号查证。', 'Check v5 target language, region and required minimums. Host links open the current viewer. Check the ID and use the line number for the fixed files.')}</p>
  <div class="case-files">${out(lexManifest, t('v5 清单 · JSONL', 'v5 manifest · JSONL'))}${out(lexDraft, t('修订前草稿 · JSONL', 'Draft · JSONL'))}</div>
  <label for="case-filter">${t('按站点、语种、地区或任务 ID 查找', 'Filter by host, language, market or case ID')}</label>
  <input id="case-filter" maxlength="160" value="${h(needle)}" class="mini-search" type="search" placeholder="${t('例如 微博、weibo.com、表格行', 'Try table rows, Japan or weibo.com')}">
  ${changed ? `<label class="case-changes"><input id="case-changes" type="checkbox" ${delta ? 'checked' : ''}>${t('只看 v5 调整验收范围的任务', 'Show only cases with changed v5 scopes')} (${changed})</label>` : ''}
  <output aria-live="polite" for="case-filter">${t('显示 ' + cases.length + ' 项', cases.length + ' shown')}</output>
  <ol>${items}</ol>
  <small>${t('任务元数据节选自', 'Task metadata adapted from')} ${out('lex-notice.txt', 'LexBench Web Fetch · © 2026 LexMount · Apache 2.0')}</small>
 </details>`,
  )
}
function ictPanel() {
  const header = t(
    '选取四份车型分表，点车型核对原文。年款不能替代车机版本。',
    'Four trim sheets are shown. Open a vehicle for the source. Model years do not identify software builds.',
  )
  const body = ictSheets
    .map(
      (r) => `<tr>
    <th scope="row">${out(r.url, r.name)}<small>${h(tr(r.trim))}</small></th>
    <td>${r.ordinary} + ${r.recognition} + ${r.conversation}<strong>${r.total} / 35</strong></td>
    <td>${r.temperature} / 2<br>${r.window} / 2</td>
    <td>${r.phone} / 1</td></tr>`,
    )
    .join('')
  return section(
    t('听懂与执行', 'Recognition and execution'),
    `<div class="loader-trials ict-sheets">
  <table><caption>${header}</caption><thead><tr>
  <th scope="col">${t('年款与配置', 'Vehicle & trim')}</th>
  <th scope="col">${t('语音分解', 'Voice breakdown')}</th>
  <th scope="col">${t('调温', 'Temp.')}<br>${t('车窗', 'Window')}</th>
  <th scope="col">${t('手机', 'Phone')}</th>
  </tr></thead><tbody>${body}</tbody></table>
  <p>${t('语音三项依次为常规功能、识别与纠错、多轮与联想。调温和车窗已计入常规功能。手机开窗及空调是独立项。', 'Voice points add standard tasks, recognition and correction, then dialogue and context. Standard tasks already include temperature and windows. Phone control is separate.')}</p>
  <p>${t('蒙迪欧能识别升降窗，但语音没有执行，手机项却得了满分。小鹏 P7 两个单项满分，组合请求仍可能只完成一项。', 'The Mondeo recognized the window command without acting and earned full phone credit. The P7 scored full marks on both individual tasks yet completed only part of a compound request.')}</p>
  <div class="chips links">${byId
    .get('ict300-voice')
    .uses.filter((u) => /T03|P7|M7/.test(u.name))
    .map((u) => out(u.url, u.name + ' · ' + u.date))
    .join('')}</div></div>`,
  )
}
function loadingPanel() {
  const percent = (x) => (x * 100).toFixed(x === 0 || x === 1 ? 0 : 2) + '%'
  const intro = t('本站复跑 · 2026-12-17', 'Local rerun · 2026-12-17')
  const labels = t(
    '同一手写提取器在本地合成站的记录覆盖率',
    'Record coverage of one handwritten extractor on local synthetic sites',
  )
  const note = t(
    '每行取商品和招聘两类站点、各 5 个种子的平均值。浏览器负责滚动和点击。两种方式都可跟随下一页链接。结果只反映这些页面，不衡量自主操作能力。',
    'Each mean covers five seeds for each of two sites, shopping and jobs. The browser scrolls and clicks. Both modes follow next links. These fixtures measure extraction after loading. Autonomous actions were outside scope.',
  )
  const rows = loadingReview
    .map(
      ([code, name, http, browser]) =>
        `<tr data-variant="${code}"><th scope="row">${tr(name)}</th><td>${percent(http)}</td><td>${percent(browser)}</td></tr>`,
    )
    .join('')
  return section(
    intro,
    `<div class="loader-trials">
 <table><caption>${labels}</caption><thead><tr><th scope="col">${t('加载方式', 'Loading')}</th><th scope="col">HTTP</th><th scope="col">${t('浏览器', 'Browser')}</th></tr></thead><tbody>${rows}</tbody></table>
 <p>${note}</p><div class="chips links"><a download href="./extraction-20261217.csv">${t('下载 40 组对照 · CSV', 'Download 40 pairs · CSV')}</a>${out(loadingSource, t('加载器源码', 'Fetcher source'))}</div></div>`,
  )
}
function detailView(r) {
  // A typed subtask can select one path even without any runtime filters.
  const pathIsSelected = selectedUse || specifiesPath(r, filters) || specifiesPath(r, reportQuery)
  const matchingPaths = pathIsSelected ? eligiblePaths(r, filters, reportQuery) : []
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
  const locationParams = new URLSearchParams(location.hash.slice(1))
  const versions = locationParams.get('v')
  const snapRef = locationParams.get('ref')
  return `<div class="hero-detail">${mark(r)}<div><small>${resourceKind(r)} · ${scopedPrefix(r)}${h(r.version || t('版本未披露', 'No version stated'))}</small><h2>${h(r.name)}</h2></div></div>
 ${(locationParams.has('against') && !selectedPair()) || (locationParams.has('edition') && !chosenEdition) ? `<p class="warn">${t('链接中的版本组合无法核实，请重新选择两版。', 'This edition selection is unavailable. Choose two editions to compare.')}</p>` : ''}
 ${versions && versions !== r.version ? `<p class="warn">${t('链接指定版本未收录，以下为现有版本。', 'The requested version is unavailable. Showing the catalog edition.')}</p>` : ''}
 ${snapRef && snapRef !== r.snapshotRef?.ref ? `<p class="warn">${t('分享链接中的快照与当前资料不同，请核对版本。', 'The shared snapshot differs from the current reference. Check the edition before comparing.')}</p>` : ''}
 <p>${h(tr(r.desc))}</p>
 <div class="chips">${badges(r)}</div>
 <div class="chips links">${pairButton(r, chosenEdition)}${extLinks(r)}${hasPage(r) ? `<a class="outline" href="${pagePath(r.id, en)}">${t('独立页面', 'Full page')}</a>` : ''}</div>
 ${r.id === 'lexbench-web-fetch' ? caseIndex() : ''}
 ${r.id === 'web-extraction-eval' ? loadingPanel() : ''}
 ${renderPanel(r.id, { t, tr, section, out })}
 ${r.id === 'ict300-voice' || r.id === 'ict300-voice-board' ? ictPanel() : ''}
 <dl>${pair(t('发布 / 运营', 'Publisher'), reverseLink('org', r.org) + ' · ' + names('country', r.country))}
 ${pair(tr(label.target), val('target', r.target))}
 ${pair(tr(label.langs), languagesFor(r))}
 ${pair(tr(label.region), names('region', r.region))}
 ${r.countryNote ? pair(t('发布地依据', 'Publisher location'), proofNote(r.countryNote, r.countryUrl)) : ''}
 ${r.languageNote ? pair(t('语种依据', 'Language evidence'), proofNote(r.languageNote, r.languageUrl)) : ''}
 ${r.regionNote ? pair(t('场景依据', 'Task context'), proofNote(r.regionNote, r.regionUrl)) : ''}
 ${r.versionUrl ? pair(scopeLabel(r) || t('版本依据', 'Version source'), out(r.versionUrl, r.version) + (r.versionNote ? ' · ' + h(tr(r.versionNote)) : '')) : ''}
 ${r.partition ? pair(t('评测分区', 'Evaluation split'), partitionLabel(r)) : ''}
 ${snapshotDetail(r)}
 ${r.releaseReview ? pair(t('复测', 'Rerun'), releaseNotes(r)) : ''}
 ${pair(t('输入与产出', 'Input → output'), h(tr(r.io)))}
 ${pair(t('如何判分', 'Scoring'), h(tr(r.metric)))}
 ${pair(t('使用条件', 'Requirements'), h(tr(r.requirements)))}
 ${r.boardType?.length ? pair(tr(label.boardType), names('boardType', r.boardType)) : ''}
 ${r.transparency ? pair(tr(label.transparency), val('transparency', r.transparency)) : ''}
 ${r.accessNote ? pair(t('获取范围', 'Availability'), proofNote(r.accessNote, r.accessUrl)) : ''}
 ${(r.partitions || []).map((p) => pair(val('langs', p.lang), (p.region?.length ? names('region', p.region) + ' · ' : '') + badges(p))).join('')}
 ${pair(t('使用局限', 'Limitations'), h(tr(r.limit)))}</dl>
 ${r.paths.length ? section(usageUI.heading(), usageUI.pathPanel(r, matchingPaths, true) + `<div class="usage-guides">${helpDoc('', 'licenses', t('如何核对许可', 'Check licenses'))}${r.tasks.some((x) => x.startsWith('car-') || x.startsWith('js-')) ? helpDoc('', 'fieldtests', t('查看场景说明和复跑记录', 'View protocols and reruns')) : ''}${helpDoc('', 'recheck', t('下载复核清单', 'Download review files'))}${helpDoc('', 'cost', t('如何估算开销', 'Estimate costs'))}</div>`) : ''}
 ${fileUI.panel(r)}
 ${resourcePanel(r)}
 ${r.parts?.length ? section(t('组成与权重', 'Components and weights'), r.parts.map((p) => `<div class="part"><div>${byId.has(p.id) ? partRef(p) : h(p.name)}<strong>${h(p.weight ?? unk())}</strong></div><p>${h(tr(p.note))}</p></div>`).join('')) : ''}
 ${section(t('维护与时间线', 'Maintenance and timeline'), `${inspectionNote(r)}<dl>${pair(tr(label.status), tr(maintenanceLabel(r)))}${maintenanceScopeNote(r)}${r.maintenance ? pair(t('复核依据', 'Review evidence'), proofNote(r.maintenance, r.maintenanceUrl)) : ''}${pair(t('首次发布', 'Released'), r.releaseUrl ? out(r.releaseUrl, r.released) : r.released || unk())}${r.paperDate ? pair(t('论文首发', 'First preprint'), r.paperDate + ' · ' + out(r.links.paper, t('论文记录', 'Paper history'))) : ''}${pair(r.type === 'board' ? t('成绩更新', 'Results updated') : t('实质更新', 'Revised'), detailsOfRevision(r))}${r.toolHistory?.length ? pair(t('工具与服务', 'Tools and services'), serviceHistory(r)) : ''}${pair(t('目录核对', 'Catalog review'), (r.reviewedOn || '2026-12-15') + (r.reviewSource ? ' · ' + out(r.reviewSource, t('目录来源', 'Review source')) : ''))}</dl>`)}
 ${
   group(r) === 'bench'
     ? section(t('采用与第三方评测', 'Adoption and independent evaluation'), adoptionPanel(r))
     : ''
 }
 ${r.references?.length ? section(t('补充来源', 'Additional sources'), '<div class="chips links">' + r.references.map((x) => out(x.url, tr(x.label))).join('') + '</div>') : ''}
 ${versionPanel(r)}${orgLinks(r)}
 ${included.length ? section(t('被以下指数纳入', 'Included in'), included.map((x) => `<div class="part">${ref(x)} ${h(x.version)}<p>${h(tr(x.parts.find((p) => p.id === r.id).note))}</p></div>`).join('')) : ''}
 ${linked.length ? section(t('相关基准、套件与榜单', 'Related entries'), `<div class="chips">${linked.map(ref).join('')}</div>`) : ''}
 ${alternatives.length ? section(t('同类任务', 'Similar tasks'), alternatives.map((x) => `<div class="part">${ref(x)}<p>${h(tr(x.desc))}</p></div>`).join('')) : ''}
 ${peers.length ? section(t('同一发布方', 'Same publisher'), `<div class="chips">${peers.map(ref).join('')}</div>`) : ''}
 <p class="note">${t('用途与方法为本站双语整理。可用性默认依据公开资料。局部验证另行标明。许可、费用及送评状态以原站为准。', 'Editorial summaries based on source documentation. Limited checks are labeled separately. Confirm licenses, costs and submission status at the source.')}</p>
 <div class="chips">${watchButton(r)}${btn('feedback', r.id, t('反馈条目信息', 'Suggest a correction'), 'bare')}</div>`
}
function compareView() {
  const entries = compare.map((id) => byId.get(id))
  const lines = [
    [t('候选', 'Selected'), (r) => ref(r) + pickButton(r, true)],
    [t('推荐用于', 'Best for'), (r) => h(tr(r.desc))],
    [t('输入与产出', 'Input → output'), (r) => h(tr(r.io))],
    [
      t('版本与语言', 'Version & language'),
      (r) =>
        scopedPrefix(r) +
        (r.versionUrl ? out(r.versionUrl, r.version) : h(r.version || unk())) +
        ' · ' +
        languagesFor(r) +
        (r.versionNote ? '<p>' + h(tr(r.versionNote)) + '</p>' : '') +
        (r.snapshotRef
          ? '<p>' +
            out(r.snapshotRef.url, tr(snapshotLabels[r.snapshotRef.kind]) + ' · ' + refName(r.snapshotRef)) +
            '</p>'
          : ''),
    ],
    ...(entries.some((r) => r.partition)
      ? [[t('评测分区', 'Evaluation split'), (r) => (r.partition ? partitionLabel(r) : unk())]]
      : []),
    ...(entries.some((r) => r.releaseReview) ? [[t('复测', 'Rerun'), (r) => releaseNotes(r) || unk()]] : []),
    ...(entries.some((r) => r.fileReview)
      ? [
          [
            t('文件校验', 'File verification'),
            (r) =>
              r.fileReview
                ? h(fileUI.summary(r)) +
                  '<br>' +
                  btn('manifest', r.id, t('下载校验清单', 'Save manifest'), 'outline')
                : unk(),
          ],
        ]
      : []),
    [t('判分口径', 'Scoring'), (r) => h(tr(r.metric))],
    ...(entries.some((r) => r.paths.length)
      ? [[usageUI.heading(), (r) => usageUI.pathPanel(r) || fallback()]]
      : []),
    ...(entries.some((r) => r.availability?.length)
      ? [
          [
            t('可用分区', 'Splits'),
            (r) =>
              r.availability
                .map(
                  (row) =>
                    `<p>${out(row.source, tr(row.scope))} · ${Object.keys(resourceTypes)
                      .filter((k) => row[k])
                      .map((k) => tr(resourceTypes[k]) + ' ' + tr(accessLevels[row[k]]))
                      .join(' / ')}${row.note ? ' · ' + h(tr(row.note)) : ''}</p>`,
                )
                .join('') || fallback(),
          ],
        ]
      : []),
    [
      tr(label.access),
      (r) => badges(r) + '<p>' + h(tr(r.requirements)) + '</p>' + proofNote(r.accessNote, r.accessUrl),
    ],
    [
      t('维护与更新', 'Maintenance'),
      (r) =>
        tr(maintenanceLabel(r)) +
        '<p>' +
        detailsOfRevision(r) +
        '</p>' +
        proofNote(r.maintenance, r.maintenanceUrl) +
        inspectionNote(r) +
        serviceHistory(r),
    ],
    [
      tr(label.role),
      (r) =>
        usage(r) +
        evidence(r, filters, reportQuery)
          .slice(0, 3)
          .map(
            (u) =>
              '<p>' +
              out(u.url, [tr(role[u.kind]), u.name, u.version, reportDate(u)].filter(Boolean).join(' · ')) +
              '<br><small>' +
              t('基准版本 ', 'Benchmark version ') +
              h(u.benchmarkVersion || unk()) +
              '</small>' +
              '</p>',
          )
          .join(''),
    ],
    [t('不适用 / 限制', 'Limitations'), (r) => h(tr(r.limit))],
    [t('待核实', 'To verify'), barriers],
    [t('下一步', 'Next step'), extLinks],
  ]
  return `<table class="compare-grid"><tbody>${lines.map(([title, fn]) => `<tr><th>${title}</th>${entries.map((r) => `<td>${fn(r)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}
function topicView() {
  const codes = focusCountry ? [focusCountry] : options('country')
  return (
    (focusCountry ? '' : studyTopics()) +
    `<p>${t('发布地区看团队署名，本土场景看实际任务。联合发布项目可在多个地区找到，全球只计一次。', 'Publisher regions reflect affiliations. Local tasks reflect the material. Joint projects appear in multiple countries and count once globally.')}</p>` +
    codes
      .map((code) => {
        const from = records.filter((r) => r.country.includes(code))
        const choices = [
          ['bench', t('独立基准', 'Benchmarks'), from.filter((r) => recordKind(r) === 'bench')],
          ...(!focusCountry
            ? []
            : [
                [
                  'revisions',
                  t('有实质更新日期', 'Dated revisions'),
                  from
                    .filter((r) => recordKind(r) === 'bench' && r.updated)
                    .sort((a, b) => b.updated.localeCompare(a.updated)),
                ],
                [
                  'vendors',
                  t('开发方公开采用', 'First-party reports'),
                  from.filter((r) => recordKind(r) === 'bench' && countUses(r)),
                ],
                ...Object.entries(conditionOptions.documented).map(([key, name]) => [
                  key,
                  tr(name),
                  from.filter((r) => recordKind(r) === 'bench' && r.documented.includes(key)),
                ]),
                [
                  'independent',
                  t('第三方评测', 'Third-party results'),
                  from.filter((r) => recordKind(r) === 'bench' && countUses(r, {}, 'third')),
                ],
              ]),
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
  } else if (popup === 'edition-diff' && selectedPair()) {
    title = t('指数版本对比', 'Compare index editions')
    body = editionUI.pairBody(r, editions[detail], selectedPair())
    actions =
      btn('back-edition', '', t('详情', 'Details'), 'bare', t('返回详情', 'Return to details')) +
      btn(
        'export-editions',
        '',
        t('导出', 'Export') + ' <span class="ed-format">Markdown</span>',
        'outline',
        t('导出 Markdown', 'Export Markdown'),
      ) +
      btn(
        'share',
        '',
        icon('link', 15) + t('复制链接', 'Copy link'),
        'solid',
        t('复制对比链接', 'Copy comparison link'),
      )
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
      btn('coverage', '', t('覆盖缺口', 'Coverage'), 'bare') +
      btn('share', '', icon('link') + t('分享候选', 'Share list'), 'solid') +
      btn('export', '', t('导出 Markdown', 'Export Markdown'), 'outline')
  } else if (popup === 'more' || popup === 'domains') {
    title = t('筛选资源', 'Filter catalog')
    body =
      filterSearch() +
      (popup === 'domains'
        ? filterList(['domains'])
        : fileUI.finder() +
          filterList(['identifier', 'reproducibility', 'documented', 'license', 'runtime', 'pricing']) +
          usageUI.budgetForm(filters) +
          filterList(['licenseName']) +
          filterList(
            Object.keys(label).filter(
              (k) =>
                ![
                  'picked',
                  'named',
                  'exclude',
                  'alsoTasks',
                  'identifier',
                  'reproducibility',
                  ...conditionKeys,
                ].includes(k),
            ),
          ))
    actions =
      btn('clearfilters', '', t('清空筛选', 'Clear filters'), 'bare') +
      btn('close', '', t('查看结果', 'Show results') + ' · ' + current().length, 'solid')
  } else if (popup === 'topic') {
    title = focusCountry
      ? val('country', focusCountry) + t('专题', ' · Collection')
      : t('国家与地区专题', 'Countries and regions')
    body = topicView()
    if (focusCountry) actions = btn('share', '', icon('link') + t('分享专题', 'Share collection'), 'solid')
  } else if (popup === 'watchlist') {
    title = t('订阅变更', 'Follow changes')
    body = watchPanel()
  } else if (popup === 'coverage') {
    title = t('候选覆盖与缺口', 'Coverage and gaps')
    body = shortlistPanel()
  } else if (popup === 'organizations') {
    title = t('机构与职责', 'Organization roles')
    body = orgPanel()
    if (!company) body = filterSearch() + body
    else actions = btn('share', '', t('分享机构', 'Share organization'), 'solid')
  } else if (popup === 'menu') {
    title = 'Benchmark Explorer'
    body = ['all', 'bench', 'index', 'board', 'platform', 'topic', 'saved']
      .map((k) => btn('tab', k, tr(types[k]) + icon('right'), 'org'))
      .join('')
    body += btn('quickstart', '', t('使用指引', 'Quick guide') + icon('right'), 'org') + helpDoc('org')
  } else if (popup === 'quickstart') {
    title = t('使用指引', 'Quick guide')
    body = `<ol class="guide-steps">${guideSteps.map(([label, description]) => `<li><strong>${h(tr(label))}</strong><p>${h(tr(description))}</p></li>`).join('')}</ol>
     ${fileUI.finder()}
     <h3>${t('试一条查询', 'Try a search')}</h3>
     <p class="info">${t('示例会替换当前查询和筛选。可用浏览器返回。', 'Examples replace the current search and filters. Use Back to restore them.')}</p>
     <div class="guide-examples">${guideExamples.map(({ q, hint }) => btn('sample', tr(q), icon('search', 17) + '<span>' + h(tr(q)) + '<small>' + h(tr(hint)) + '</small></span>' + icon('right', 16))).join('')}</div>`
    actions =
      helpDoc('outline') +
      btn('focus-search', '', t('开始检索', 'Start searching') + icon('right', 16), 'solid')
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
    body =
      feedbackForm(r) +
      `<p>${t('请附上条目、版本、建议和原始出处。GitHub 上的反馈公开可见，请勿填写私人信息。审核后再更新目录。', 'Include an entry, version, suggestion and original source. GitHub issues are public. Omit personal information. Changes are reviewed before inclusion.')}</p>${out(url.href, t('前往 GitHub 提交', 'Open GitHub issue'), 'outline')}`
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
            '按名称、别名与中英文任务词检索。可移除识别出的条件。同一筛选项内多选表示任一匹配，使用条件需同时满足。中英均有要求同一任务的中英文分区。资源开放项多选时须在同一条分区说明中得到证实。',
            'Search by name, alias or task in either language. Remove inferred filters as needed. Within a filter, alternatives are allowed except access requirements, which must all hold. Both languages must cover the same task. Open materials must be confirmed in one split record.',
          ),
        ],
        [
          '许可、运行和预算',
          'Licensing, runtime and budgets',
          t(
            '在更多筛选中选取已有资料或设定具体条件。运行要求须同时满足。CPU 判分和 CPU 推理分别核对。数据许可限所列范围。预算分别核对整次评测、判分与数据等费用，估算和历史开销仅供参考。',
            'Open Filters to find documentation or set requirements. All runtime constraints must hold together. CPU grading alone leaves inference unverified. Data terms apply only to the listed material. Spending limits distinguish full runs, scoring and data fees. Estimates and historical costs are for reference.',
          ),
        ],
        [
          '匹配度',
          'Order',
          t(
            '按类型分组，优先匹配原名和任务，再考虑偏好。相同时使用编辑选列顺序。也可按实质更新、发布、论文首发和开发方已披露的模型或产品系列数排序。不同榜单不合并计分。',
            'Grouped by resource type. Exact names and task fit precede preferences. Editorial order breaks ties. Sort by revisions, release, first preprint or number of system families evaluated by their developers. No cross-board scores.',
          ),
        ],
        [
          '证据边界',
          'Evidence',
          t(
            '可自测按文档标注，可能限于公开分区，本站未试跑。论文首发只表示相应预印本的首次提交，不能推断数据发布或更新。日期沿用来源精度。更新不含排版与新增成绩。开发方采用涵盖厂商和研究团队对自研系统的公开评测，按系统系列去重。其他团队的评测另计。新收录的论文记录按所引版本的发布日期展示。未核实表示缺少可靠证据。',
            'Self-testing follows documentation and may be limited to public splits. We have not run the evaluations. First preprint shows the paper’s initial submission and does not establish a dataset revision. Dates retain source precision. Formatting and new scores do not count as benchmark revisions. First-party reports cover public evaluations of systems by their own developers, including companies and research groups. Counts use system families. External evaluations are kept separate. New paper records use the date of the cited revision. Unverified indicates insufficient evidence.',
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
  const same =
    modal.open &&
    modal.dataset.view === popup + detail + focusCountry + (popup === 'organizations' ? company : '')
  const oldSearch = same ? $('#miniSearch')?.value : ''
  modal.dataset.view = popup + detail + focusCountry + (popup === 'organizations' ? company : '')
  modal.className = popup
  modal.innerHTML = `<div class="cap"><b id="dialogTitle">${title}</b>${btn('language', '', icon('globe', 15) + t('English', '中文'), 'lang')}${btn('close', '', icon('cross', 22), 'bare', t('关闭', 'Close'))}</div><div class="scroll">${body}</div>${actions ? `<div class="dialog-actions">${actions}</div>` : ''}`
  const caseList = modal.querySelector('.case-index')
  if (caseList) filterCases(caseList)
  if (oldSearch && $('#miniSearch')) {
    $('#miniSearch').value = oldSearch
    searchOptions()
  }
  modal.setAttribute('aria-labelledby', 'dialogTitle')
  if (!modal.open) modal.showModal()
  modal.querySelector('.scroll').scrollTop = same ? y : 0
  if (!same && chosenEdition && isDetail)
    modal.querySelector('[data-edition][open]')?.scrollIntoView({ block: 'start' })
}
function render() {
  header()
  const nextResult = JSON.stringify([q, filters, skip, alternative, sort, tab, tab === 'saved' ? saved : []])
  if (nextResult !== resultKey) limits = {}
  resultKey = nextResult
  const nextView = JSON.stringify([
    tracked,
    resultKey,
    limits,
    en,
    cards,
    saved,
    compare,
    presets,
    expandedTasks,
  ])
  if (viewKey !== nextView) {
    const rows = current()
    const spec = intent(q)
    reportQuery = Object.fromEntries(Object.entries(spec.hard).filter(([k]) => !skip.includes(k)))
    selectedUse = usageUI.applied(state(), spec)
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
function markdownRecord(r) {
  const cite = (label, url) =>
    !url ? label : '[' + String(label).replace(/([\[\]\\])/g, '\\$1') + '](<' + url + '>)'
  const labeled = (title, value) => value && '**' + title + '** · ' + value
  const param = new URLSearchParams({ item: r.id })
  if (r.version) param.set('v', r.version)
  const snap = r.snapshotRef
  if (snap) param.set('ref', snap.ref)
  const resource = (a) =>
    [
      cite(tr(a.scope), a.source),
      Object.keys(resourceTypes)
        .filter((k) => a[k])
        .map((k) => tr(resourceTypes[k]) + ' ' + tr(accessLevels[a[k]]))
        .join(' / '),
      tr(a.note),
    ]
      .filter(Boolean)
      .join(' · ')
  return [
    '## ' + cite(r.name, location.origin + location.pathname + '#' + param),
    labeled(t('发布 / 运营', 'Publisher'), r.org + ' · ' + names('country', r.country)),
    labeled(t('评测语言', 'Evaluation language'), languagesFor(r)),
    labeled(
      scopeLabel(r) || t('版本', 'Version'),
      [cite(r.version || unk(), r.versionUrl), tr(r.versionNote)].filter(Boolean).join(' · '),
    ),
    r.partition &&
      labeled(
        t('评测分区', 'Evaluation split'),
        cite(r.partition, r.partitionUrl) + ' · ' + tr(r.partitionNote),
      ),
    snap && labeled(tr(snapshotLabels[snap.kind]), cite(snap.ref, snap.url)),
    ...(reruns[r.id]
      ? [cite(t('本站复跑', 'Local rerun') + ' · ' + renderDate, renderDocs) + ' · ' + tr(reruns[r.id].note)]
      : []),
    ...fileUI.exportLines(r),
    ...(r.releaseReview?.checks ?? []).map((c) =>
      labeled(
        tr(reviewKinds[c.kind]) + ' · ' + r.releaseReview.date,
        cite(tr(c.note), c.url) + (c.extra ? ' · ' + cite(t('交叉核对', 'Cross-check'), c.extra) : ''),
      ),
    ),
    r.countryNote && labeled(t('发布地依据', 'Publisher location'), cite(tr(r.countryNote), r.countryUrl)),
    r.languageNote && labeled(t('语种依据', 'Language evidence'), cite(tr(r.languageNote), r.languageUrl)),
    r.regionNote && labeled(t('场景依据', 'Task context'), cite(tr(r.regionNote), r.regionUrl)),
    labeled(t('推荐用于', 'Best for'), tr(r.desc)),
    labeled(t('输入与产出', 'Input and output'), tr(r.io)),
    labeled(t('如何判分', 'Scoring'), tr(r.metric)),
    labeled(t('不适用于', 'Limitations'), tr(r.limit)),
    labeled(t('使用条件', 'Requirements'), tr(r.requirements)),
    r.accessNote && cite(tr(r.accessNote), r.accessUrl),
    ...r.paths.map((p) => usageUI.exportPath(p, cite)),
    ...r.availability.map(resource),
    labeled(
      t('维护', 'Maintenance'),
      [tr(maintenanceLabel(r)), r.maintenance && cite(tr(r.maintenance), r.maintenanceUrl)]
        .filter(Boolean)
        .join(' · '),
    ),
    labeled(
      t('最近实质更新', 'Last revision'),
      r.updated ? cite(r.updated + ' · ' + tr(r.change), r.links.update) : unk(),
    ),
    r.inspection &&
      labeled(
        tr(inspectionKinds[r.inspection.kind]) + ' · ' + r.inspection.checked,
        cite(tr(r.inspection.note), r.inspection.url) +
          (r.inspection.extra ? ' · ' + cite(t('交叉核对', 'Cross-check'), r.inspection.extra) : ''),
      ),
    ...olderRevisions(r).map((p) => cite(p.date + ' · ' + tr(p.change), p.url)),
    ...(r.toolHistory || []).map((p) =>
      labeled(t('工具与服务', 'Tools and services'), cite([p.date, p.tool, tr(p.change)].join(' · '), p.url)),
    ),
    labeled(t('待核实', 'To verify'), barriers(r)),
    !r.uses.length &&
      r.adoptionReview &&
      labeled(
        t('采用未核实', 'Adoption unverified'),
        cite(r.adoptionReview.checked + ' · ' + tr(r.adoptionReview.note), r.adoptionReview.url),
      ),
    ...evidence(r, filters, reportQuery).map(
      (u) =>
        cite(
          [
            tr(role[u.kind]),
            u.name,
            u.version,
            u.by,
            reportDate(u),
            t('基准版本 ', 'Benchmark version ') + (u.benchmarkVersion || unk()),
          ]
            .filter(Boolean)
            .join(' · '),
          u.url,
        ) +
        ' ' +
        tr(u.note),
    ),
    ...(r.references || []).map((x) => cite(tr(x.label), x.url)),
    Object.entries(r.links)
      .map(([k, v]) => cite(linkCaption(r, k), v))
      .join(' · '),
  ]
    .filter(Boolean)
    .join('\n\n')
}
function download() {
  const lines = compare.map((id) => markdownRecord(byId.get(id)))
  saveMarkdown('benchmark-shortlist.md', `# Benchmark Explorer\n\n${location.href}\n\n` + lines.join('\n\n'))
}
function saveMarkdown(filename, content, type = 'text/markdown') {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([content], { type }))
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
function query(value) {
  expandedTasks = false
  q = value
  alternative = ''
  skip = []
  if (tab === 'saved') tab = 'all'
}
$('#search').onsubmit = (e) => {
  e.preventDefault()
  if (input.dataset.composing) return
  if (input.value !== q) query(input.value)
  push()
  render()
  $('#catalog').scrollIntoView({ block: 'nearest' })
}
input.oninput = (e) => {
  if (!e.isComposing && !input.dataset.composing) {
    query(input.value)
    push(true)
    render()
  }
}
document.addEventListener('submit', (e) => {
  if (e.target.matches('form.workload')) {
    e.preventDefault()
    updateEstimate(e.target, en)
    return
  }
  if (e.target.id !== 'budget-form') return
  e.preventDefault()
  const { unit, currency, op, amount } = Object.fromEntries(new FormData(e.target))
  const key = [unit, currency, op, amount].join(':')
  if (!budgetEntry(key)) return
  filters.budget = [key]
  push()
  render()
})
document.addEventListener('input', (e) => {
  const form = e.target.closest('form.workload')
  if (form) updateEstimate(form, en, e.target.name)
})
document.addEventListener('reset', (e) => {
  if (e.target.matches('form.workload')) queueMicrotask(() => updateEstimate(e.target, en))
})
document.onchange = (e) => {
  if (popup === 'edition-diff' && ['version-A', 'version-B'].includes(e.target.id)) {
    const id = e.target.id
    const value = e.target.value
    const a = id === 'version-A' ? value : against
    const b = id === 'version-B' ? value : chosenEdition
    if (!editionPair(editions[detail], a, b)) return
    against = a
    chosenEdition = b
    push()
    dialog()
    $('#' + id).focus({ preventScroll: true })
    return
  }
  if (e.target.id === 'sort') {
    sort = e.target.value
    push()
    render()
  }
}
document.addEventListener('change', (event) => {
  if (event.target.matches('input[data-check-row]')) fileUI.verify(event.target)
  if (event.target.matches('input[data-find-file]')) fileUI.lookup(event.target)
})
document.addEventListener('click', async (e) => {
  if (e.target.closest('a[data-help-doc]') && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    try {
      sessionStorage.setItem('be-help-from', location.hash)
    } catch {}
  }
  if (e.target.closest('a')) return
  const el = e.target.closest('[data-a]') || e.target.closest('article')?.querySelector('[data-a=detail]')
  document.querySelectorAll('details[open]').forEach((d) => {
    if (!d.contains(e.target) && !d.matches('.guide, .planner')) d.open = false
  })
  if (!el) {
    if (e.target === modal) {
      const b = modal.getBoundingClientRect()
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) close()
    }
    return
  }
  const { a, v } = el.dataset,
    [k, ...parts] = v.split('|'),
    x = parts.join('|')
  const scroll = ['tab', 'reverse', 'sample', 'scope', 'restore', 'reset'].includes(a)
  switch (a) {
    case 'manifest': {
      const r = byId.get(v)
      if (r?.fileReview)
        saveMarkdown(v + '-sha256.json', JSON.stringify(fileManifest(r), null, 2) + '\n', 'application/json')
      return
    }
    case 'watch':
      if (tracked[v]) delete tracked[v]
      else tracked[v] = snapshot(byId.get(v), editions[v])
      put('tracked', tracked)
      break
    case 'read-all':
    case 'read':
      for (const id of v ? [v] : following()) tracked[id] = snapshot(byId.get(id), editions[id])
      put('tracked', tracked)
      break
    case 'coverage':
      gapSource = popup === 'compare' ? 'compare' : tab === 'saved' || saved.length ? 'saved' : 'current'
      popup = 'coverage'
      break
    case 'gap-dim':
      gapDimension = v
      break
    case 'gap-source':
      gapSource = v
      break
    case 'gap-find':
      reset()
      tab = 'bench'
      filters[k] = [x]
      break
    case 'alt-task':
      alternative = 'rerank'
      break
    case 'original-task':
      alternative = ''
      break
    case 'language-scope':
      reset()
      tab = 'bench'
      filters.langs = [v]
      break
    case 'organizations':
    case 'org-open':
      popup = 'organizations'
      detail = ''
      company = v
      roleChoice = ''
      break
    case 'org-role':
      roleChoice = roleChoice === v ? '' : v
      break
    case 'focus-search':
      close()
      input.focus()
      input.select()
      return
    case 'feedback':
      popup = 'feedback'
      localFeedback = undefined
      break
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
      if (popup === 'feedback') localFeedback = Object.fromEntries(new FormData($('#feedbackForm')))
      en = !en
      put('en', en)
      break
    case 'sample':
      reset()
      query(v)
      break
    case 'discover':
      if (discoverTasks.includes(v)) query(tr(topics[v]))
      break
    case 'expand-tasks':
      expandedTasks = !expandedTasks
      break
    case 'domain':
      expandedTasks = false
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
    case 'unskip':
      skip = skip.filter((k) => k !== v)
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
        if (Object.hasOwn(conditionOptions.documented, k)) {
          tab = 'bench'
          filters.targetType = ['bench']
          filters.documented = [k]
        }
        if (['revisions', 'vendors', 'independent'].includes(k)) {
          tab = 'bench'
          filters.targetType = ['bench']
          if (k === 'revisions') {
            filters.proof = ['revision']
            sort = 'updated'
          } else {
            filters.role = [k === 'vendors' ? 'vendor' : 'third']
            sort = 'reportDate'
          }
        }
        if (k === 'board' || k === 'platform') tab = k
      }
      break
    case 'reverse':
      reset()
      filters[k] = [x]
      break
    case 'edition-pair': {
      const pair = startPair(editions[k], x)
      if (!pair) return
      detail = k
      against = pair.from
      chosenEdition = pair.to
      popup = 'edition-diff'
      break
    }
    case 'back-edition':
      against = ''
      popup = 'detail'
      break
    case 'jump-edition': {
      const target = $('#edition-' + v)
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: 'start' })
      return
    }
    case 'swap-editions':
      ;[against, chosenEdition] = [chosenEdition, against]
      break
    case 'export-editions': {
      const r = byId.get(detail)
      const url = new URL(location.href)
      url.hash = new URLSearchParams({ item: detail, against, edition: chosenEdition }).toString()
      saveMarkdown(r.id + '-editions.md', editionUI.exportPair(r, selectedPair(), url.href))
      return
    }
    case 'edition':
      against = ''
      detail = k
      chosenEdition = x
      popup = 'detail'
      break
    case 'boards':
    case 'detail':
      against = ''
      chosenEdition = ''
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
    case 'edition-share':
    case 'share': {
      if (a === 'edition-share') {
        chosenEdition = v
        push(true)
      }
      const url = new URL(location.href)
      if (popup === 'organizations' && company)
        url.hash = new URLSearchParams({
          organization: company,
          ...(roleChoice ? { orgRole: roleChoice } : {}),
        }).toString()
      else if (popup === 'topic' && focusCountry) url.hash = 'topic=' + focusCountry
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
  if (a === 'swap-editions') $('[data-a="swap-editions"]')?.focus({ preventScroll: true })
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
  if (
    e.key === '?' &&
    !e.altKey &&
    !e.metaKey &&
    !e.ctrlKey &&
    !modal.open &&
    !e.target.matches('input, textarea, select, [contenteditable]')
  ) {
    e.preventDefault()
    popup = 'quickstart'
    dialog()
  }
  if (e.key === '/' && !modal.open && !e.target.matches('input, textarea, select, [contenteditable]')) {
    e.preventDefault()
    input.focus()
  }
})
read()
// The app may finish loading during IME composition. Don't let the
// initial render or an old detail dialog take the cursor away.
if (input.dataset.composing || input.dataset.draft) {
  popup = detail = ''
  if (input.dataset.draft && !input.dataset.composing) {
    query(input.value)
    delete input.dataset.draft
  }
}
render()
