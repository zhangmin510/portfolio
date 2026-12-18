#!/usr/bin/env node
// Local editorial workflow. Only publish writes to the public tree.
import { createHash } from 'node:crypto'
import { readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'
import { isIP } from 'node:net'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import {
  records,
  organizations,
  editions,
  byId,
  domains,
  topics,
  languageOverrides,
  method,
  status,
  target,
  role,
  normal,
} from '../public/benchmark-explorer/catalog.js'
import community, { corrections } from '../public/benchmark-explorer/community.js'
import {
  resourceTypes,
  accessLevels,
  versionScopes,
  reviewKinds,
  maintenanceScopes,
} from '../public/benchmark-explorer/facets.js'
import {
  conditionOptions,
  costUnits,
  currencies,
  evidenceFields,
  workloadUnits,
  inspectionKinds,
} from '../public/benchmark-explorer/conditions.js'
import { inspectLinks } from './benchmark-editor-links.mjs'
import { fileKinds, fileOrigins } from '../public/benchmark-explorer/file-check.js'

const output = fileURLToPath(new URL('../public/benchmark-explorer/community.js', import.meta.url))
const original = readFileSync(output, 'utf8')
const fail = (condition, why) => {
  if (!condition) throw Error(why)
}
const object = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
const includes = (dictionary, value) => typeof value === 'string' && Object.hasOwn(dictionary, value)
const isText = (value, max = 1500) =>
  typeof value === 'string' &&
  !!value.trim() &&
  value.length <= max &&
  !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/u.test(value)
const text = (value, field, max) => fail(isText(value, max), field + ' 需填写有效文字')
const both = (value) => Array.isArray(value) && value.length === 2 && value.every((s) => isText(s))
const validId = (id) =>
  typeof id === 'string' &&
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) &&
  id.length <= 100 &&
  !(id in Object.prototype) &&
  id !== 'prototype'
const date = (value) => {
  if (typeof value !== 'string' || !/^\d{4}(-\d{2}){0,2}$/.test(value)) return false
  const full = value + (value.length === 4 ? '-01-01' : value.length === 7 ? '-01' : '')
  const parsed = new Date(full)
  return Number.isFinite(+parsed) && parsed.toISOString().startsWith(full)
}
const digest = (data) => createHash('sha256').update(JSON.stringify(data)).digest('hex')
const knownKeys = (obj, allowed, field) => {
  fail(object(obj), field + ' 必须是 JSON 对象')
  for (const key of Object.keys(obj)) {
    fail(allowed.includes(key), field + ' 出现不支持的字段 ' + key)
  }
}

export function checkURL(value) {
  text(value, 'URL', 2048)
  fail(!/[\s\\"<>]/u.test(value), 'URL 包含非法字符')
  const { protocol, hostname, port, username, password, searchParams } = new URL(value)
  fail(
    protocol === 'https:' &&
      hostname.includes('.') &&
      !port &&
      !username &&
      !password &&
      !isIP(hostname) &&
      !hostname.startsWith('[') &&
      !/(^|\.)(?:localhost|local|internal|home|lan|test|invalid|onion)\.?$/i.test(hostname),
    '仅接收公开 HTTPS 页面，不接收内网、IP、凭据或自定义端口',
  )
  for (const key of searchParams.keys()) {
    fail(
      !/(?:api[_-]?key|token|password|signature|credential|authorization|^sig$)/i.test(key),
      '请移除 URL 中的密钥、凭据和签名',
    )
  }
}

export function validate(input) {
  knownKeys(input, ['schema', 'kind', 'id', 'name', 'version', 'note', 'source'], '提报')
  fail(
    input.schema === 1 && ['suggest', 'correct'].includes(input.kind),
    '提报格式应为 schema 1、suggest 或 correct',
  )
  text(input.name, 'name', 250)
  text(input.note, 'note', 4000)
  if (input.version !== undefined && input.version !== '') text(input.version, 'version', 160)
  checkURL(input.source)
  if (input.kind === 'correct') {
    fail(validId(input.id) && byId.has(input.id), '纠错需要已有条目 ID')
    const record = byId.get(input.id)
    fail(normal(input.name) === normal(record.name), '纠错对象名称与 ID 不匹配')
    if (input.version && record.version)
      fail(input.version === record.version, '纠错版本与目录不同，请手动核对')
  } else fail(input.id === undefined || input.id === '', '推荐新条目不需要 ID')
  return input
}

const bilingual = ['desc', 'io', 'metric', 'limit', 'requirements']
const allowed = [
  'id',
  'name',
  'type',
  'alias',
  'org',
  'country',
  'region',
  'langs',
  'domains',
  'tasks',
  'target',
  'access',
  'status',
  'links',
  'paperDate',
  'released',
  'updated',
  'change',
  'version',
  'related',
  'parent',
  'nonverbal',
  'staticReport',
  'bilingual',
  'uses',
  'adoptionReview',
  'partitions',
  'partition',
  'partitionNote',
  'partitionUrl',
  'availability',
  'paths',
  'regionNote',
  'regionUrl',
  'countryNote',
  'countryUrl',
  'languageNote',
  'languageUrl',
  'versionNote',
  'versionUrl',
  'versionScope',
  'releaseUrl',
  'references',
  'history',
  'toolHistory',
  'maintenanceScope',
  'inspection',
  'releaseReview',
  'fileReview',
  'snapshotRef',
  'parts',
  'maintenance',
  'maintenanceUrl',
  'accessNote',
  'accessUrl',
  ...bilingual,
]
const linkNames = [
  'data',
  'code',
  'paper',
  'docs',
  'source',
  'board',
  'update',
  'submit',
  'apply',
  'license',
  'demo',
  'report',
  'results',
]
const langName = new Intl.DisplayNames(['en'], { type: 'language', fallback: 'none' })
const regionName = new Intl.DisplayNames(['en'], { type: 'region', fallback: 'none' })
const language = (s) =>
  typeof s === 'string' && /^[a-z]{2,3}$/.test(s) && (includes(languageOverrides, s) || !!langName.of(s))
const country = (s) => typeof s === 'string' && /^[A-Z]{2}$/.test(s) && !!regionName.of(s)
const region = (s) => country(s) || ['global', 'SEA', 'Africa', 'Europe'].includes(s)
const array = (xs, test, min = 0) =>
  Array.isArray(xs) && xs.length >= min && xs.every(test) && new Set(xs).size === xs.length
const methods = (xs) =>
  array(xs, (s) => includes(method, s)) &&
  !(xs.includes('online') && xs.includes('offline')) &&
  xs.filter((k) => ['submit', 'paused', 'closed'].includes(k)).length < 2 &&
  (!xs.includes('offline') || xs.includes('self'))

function checkUsage(path, r) {
  knownKeys(
    path,
    ['scope', 'checked', 'langs', 'languageEvidence', 'region', 'access', 'rows', 'task', ...evidenceFields],
    'paths',
  )
  fail(
    both(path.scope) && date(path.checked) && path.checked.length === 10,
    '使用条件需要双语范围与完整核验日',
  )
  // A language-specific project can include a subset whose language is
  // untagged. Require its source and never infer a language from the host.
  if ('languageEvidence' in path) {
    checkURL(path.languageEvidence)
    fail(path.langs?.length === 0 && !!path.task && !!r.langs.length, '未标语种的子任务需要空语言列表')
  }
  fail(
    array(path.langs, (l) => r.langs.includes(l), r.langs.length && !path.languageEvidence ? 1 : 0),
    '使用条件与语种不一致',
  )
  fail(methods(path.access) && path.access.every((v) => r.access.includes(v)), '使用条件与主档方式不一致')
  fail(
    array(path.rows, (i) => Number.isInteger(i) && i >= 0 && !!r.availability?.[i]),
    '分区材料行号无效',
  )
  if ('region' in path)
    fail(
      array(path.region, (v) => r.region.includes(v)),
      '条件地区无效',
    )
  if ('task' in path) text(path.task, 'paths.task', 120)
  fail(
    evidenceFields.some((field) => path[field]),
    '至少需要一项条件依据',
  )
  for (const [k, keys] of [
    ['license', ['name', 'policy', 'terms', 'checked']],
    ['runtime', ['flags']],
    ['repository', ['name', 'repo']],
    ['volume', ['count', 'unit']],
    ['price', ['unit', 'currency', 'op', 'amount', 'historical', 'high']],
  ]) {
    const claim = path[k]
    if (!(k in path)) continue
    knownKeys(claim, ['note', 'url', 'extra', ...keys], 'paths.' + k)
    fail(both(claim.note), '每个条件需要单独的中英文说明')
    checkURL(claim.url)
    if ('extra' in claim) checkURL(claim.extra)
    if (k === 'license') {
      text(claim.name, 'paths.license.name')
      if ('checked' in claim) fail(date(claim.checked) && claim.checked.length === 10, '数据许可核对日期无效')
      fail(includes(conditionOptions.license, claim.policy), '许可类别无效')
      if ('terms' in claim || claim.policy === 'commercial') checkURL(claim.terms)
    } else if (k === 'volume') {
      fail(includes(workloadUnits, claim.unit), '工作量单位无效')
      fail(
        Number.isFinite(claim.count) &&
          claim.count > 0 &&
          claim.count <= 1e12 &&
          (claim.unit === 'hour' || Number.isSafeInteger(claim.count)),
        '工作量应为正数，只有小时可含小数',
      )
    } else if (k === 'repository') {
      text(claim.name, 'paths.repository.name')
      text(claim.repo, 'paths.repository.repo')
      fail(
        /^[-a-z0-9_.]+\/[-a-z0-9_.]+$/i.test(claim.repo) &&
          new URL(claim.url).hostname === 'github.com' &&
          new URL(claim.url).pathname.startsWith('/' + claim.repo + '/blob/'),
        '仓库许可需对应项目文件',
      )
    } else if (k === 'runtime') {
      fail(
        array(claim.flags, (v) => includes(conditionOptions.runtime, v), 1),
        '运行条件无效',
      )
      for (const [a, b] of [
        ['rules', 'judge'],
        ['cpu', 'gpu'],
      ])
        fail(!(claim.flags.includes(a) && claim.flags.includes(b)), '运行要求冲突，拆分判分协议')
    } else {
      fail(
        (includes(costUnits, claim.unit) || (claim.unit === 'unspecified' && claim.historical)) &&
          ['lt', 'lte', 'eq', 'estimate', 'range'].includes(claim.op),
        '费用单位或类型无效',
      )
      fail(
        claim.op === 'range'
          ? claim.historical && Number.isFinite(claim.high) && claim.high > claim.amount
          : !('high' in claim),
        '费用区间需有历史依据及较高上限',
      )
      fail(Number.isFinite(claim.amount) && claim.amount >= 0, '费用需要非负金额')
      fail(
        currencies.includes(claim.currency) ||
          (claim.currency === 'any' && claim.amount === 0 && claim.op === 'eq'),
        '币种无效，只有免费可省略币种',
      )
      if ('historical' in claim) fail(typeof claim.historical === 'boolean', '历史价格需明确标记')
    }
  }
}

// Record validation is shared by approval, publication and read-only audits.
export function checkRecord(r, all = byId, strict = false) {
  fail(object(r) && validId(r.id), '无效条目 ID')
  text(r.name, 'name', 250)
  text(r.org, 'org', 500)
  fail(['bench', 'suite', 'index', 'board', 'platform'].includes(r.type), '未知的资源类型')
  fail(includes(status, r.status) && includes(target, r.target), '无效的维护状态或被测对象')
  fail(array(r.country, country), 'country 需为机构国家代码数组')
  // Never infer a location from the task language. With no location, require
  // a bilingual explanation of the evidence gap and the source checked.
  if (strict && !r.country.length)
    fail(both(r.countryNote) && r.countryUrl, '发布地未核实时需提供双语说明和核对来源')
  fail(array(r.region, region), 'region 需为场景地区代码数组')
  fail(array(r.langs, language), 'langs 需为语言代码数组')
  fail(
    array(r.domains, (s) => includes(domains, s), 1),
    '无效领域 domains',
  )
  fail(
    array(r.tasks, (s) => includes(topics, s), 1),
    '无效任务 tasks',
  )
  fail(methods(r.access), '无效或冲突的 access 使用条件')
  for (const k of bilingual) fail(both(r[k]), k + ' 需要 [中文, English]')
  for (const k of ['alias', 'version']) if (r[k] !== undefined && r[k] !== '') text(r[k], k)
  for (const k of ['bilingual', 'nonverbal']) {
    if (k in r) fail(typeof r[k] === 'boolean', k + ' 需为布尔值')
  }
  for (const k of ['released', 'paperDate', 'updated', 'reviewedOn']) {
    if (k in r && r[k] !== '') fail(date(r[k]), '无效日期 ' + k)
  }
  knownKeys(r.links, linkNames, 'links')
  fail(Object.keys(r.links).length > 0, '需要公开来源链接')
  Object.values(r.links).forEach(checkURL)
  if ('reviewSource' in r) checkURL(r.reviewSource)
  if (r.type === 'board') fail(r.links.board || r.links.source, '请提供原榜单入口')
  if ('staticReport' in r)
    fail(r.type === 'board' && r.staticReport === true && r.links.board, '静态报告需有原表')
  if (r.updated) fail(both(r.change) && r.links.update, 'updated 需要 change 及 links.update')
  if ('change' in r) fail(both(r.change), 'change 需要双语说明')
  for (const [k, src] of [
    ['maintenance', 'maintenanceUrl'],
    ['accessNote', 'accessUrl'],
    ['regionNote', 'regionUrl'],
    ['countryNote', 'countryUrl'],
    ['languageNote', 'languageUrl'],
  ]) {
    if (!(k in r || src in r)) continue
    fail(both(r[k]), k + ' 需要双语说明')
    checkURL(r[src])
  }
  if (r.partition !== undefined || r.partitionNote || r.partitionUrl) {
    text(r.partition, 'partition', 220)
    fail(both(r.partitionNote), '分区说明需要中英文')
    checkURL(r.partitionUrl)
  }
  for (const k of ['availability', 'references', 'history', 'toolHistory'])
    if (k in r) fail(Array.isArray(r[k]), k + ' 需为数组')
  if ('adoptionReview' in r) {
    const review = r.adoptionReview
    knownKeys(review, ['checked', 'url', 'note'], 'adoptionReview')
    fail(
      both(review.note) && date(review.checked) && review.checked.length === 10,
      '采用证据复核需要双语结论和完整日期',
    )
    checkURL(review.url)
  }
  if ('inspection' in r) {
    const v = r.inspection
    knownKeys(v, ['kind', 'note', 'url', 'extra', 'checked'], 'inspection')
    fail(
      includes(inspectionKinds, v.kind) && both(v.note) && date(v.checked) && v.checked.length === 10,
      '专项复核需双语说明、类型和日期',
    )
    checkURL(v.url)
    if ('extra' in v) checkURL(v.extra)
  }
  if ('fileReview' in r) {
    const { date: when, files } = r.fileReview ?? {}
    knownKeys(r.fileReview, ['date', 'files'], 'fileReview')
    fail(date(when) && when.length === 10 && Array.isArray(files) && files.length, '文件记录缺少日期或清单')
    const seen = new Set()
    const sizes = new Map()
    for (const file of files) {
      knownKeys(file, ['kind', 'url', 'bytes', 'sha256', 'origin'], 'fileReview.files')
      fail(includes(fileKinds, file.kind) && includes(fileOrigins, file.origin), '文件类型或摘要来源无效')
      fail(Number.isSafeInteger(file.bytes) && file.bytes > 0, '文件大小无效')
      fail(typeof file.sha256 === 'string' && /^[a-f0-9]{64}$/.test(file.sha256), '无效的 SHA-256')
      // Two distribution paths may legitimately contain identical bytes.
      fail(!seen.has(file.url), '重复的文件来源')
      seen.add(file.url)
      fail(!sizes.has(file.sha256) || sizes.get(file.sha256) === file.bytes, '同一摘要的文件大小冲突')
      sizes.set(file.sha256, file.bytes)
      checkURL(file.url)
      const remote = new URL(file.url)
      fail(!remote.search && !remote.hash && remote.protocol === 'https:', '文件来源须为公开 HTTPS 永久链接')
      const host = ['github.com', 'huggingface.co'].includes(remote.hostname)
      if (host || file.origin === 'lfs')
        fail(
          host && /\/(?:blob|raw|resolve)\/[a-f\d]{40}\/.+/.test(remote.pathname),
          '仓库文件需要固定修订号',
        )
    }
  }
  if ('releaseReview' in r) {
    const audit = r.releaseReview
    knownKeys(audit, ['date', 'checks'], 'releaseReview')
    fail(date(audit.date) && audit.date.length === 10, '复测说明需有完整核对日期')
    fail(Array.isArray(audit.checks) && audit.checks.length > 0, '复测说明至少需要一条记录')
    const seen = new Set()
    for (const check of audit.checks) {
      knownKeys(check, ['kind', 'note', 'url', 'extra'], 'releaseReview.checks')
      fail(includes(reviewKinds, check.kind) && !seen.has(check.kind), '未定义或重复的复测说明类型')
      seen.add(check.kind)
      fail(both(check.note), '复测说明需有中英双语')
      checkURL(check.url)
      if ('extra' in check) checkURL(check.extra)
      if (check.kind === 'identifier')
        fail(r.version && r.versionScope && r.versionUrl === check.url, '复测标识与版本依据不一致')
    }
  }
  if ('previousUpdate' in r) {
    const item = r.previousUpdate
    knownKeys(item, ['date', 'change', 'url'], 'previousUpdate')
    fail(date(item.date) && item.date < r.updated && both(item.change), '历史变更须早于已记录更新')
    checkURL(item.url)
  }
  if ('maintenanceScope' in r)
    fail(
      includes(maintenanceScopes, r.maintenanceScope) && r.maintenanceUrl && both(r.maintenance),
      '维护范围需要已定义的类别、双语说明和出处',
    )
  for (const item of r.toolHistory || []) {
    knownKeys(item, ['tool', 'date', 'change', 'url'], 'toolHistory')
    text(item.tool, 'tool', 150)
    fail(date(item.date) && both(item.change), '工具或服务变更需含日期和双语说明')
    checkURL(item.url)
  }
  for (const row of r.availability || []) {
    const kinds = Object.keys(resourceTypes)
    knownKeys(row, ['source', 'scope', 'note', ...kinds], 'availability')
    fail(both(row.scope), '资源范围需要中英文')
    if (row.note) fail(both(row.note), '资源说明需要中英文')
    for (const key of kinds) {
      if (row[key] === 'paused')
        fail(key === 'submit' && r.access.includes('paused'), '暂停仅适用于已标记暂停的送评渠道')
    }
    if (row.submit === 'open')
      fail(!r.access.some((x) => ['closed', 'paused'].includes(x)), '暂停或关闭的送评不能标为开放')
    checkURL(row.source)
    fail(
      kinds.some((k) => row[k]),
      '需至少标明一项资源状态',
    )
    for (const k of kinds) if (row[k] !== undefined) fail(includes(accessLevels, row[k]), '资源状态无效 ' + k)
  }
  if (r.versionUrl) {
    text(r.version, 'version')
    checkURL(r.versionUrl)
  }
  if (r.versionScope !== undefined)
    fail(r.versionUrl && includes(versionScopes, r.versionScope), '版本范围需要已定义的类别和来源')
  if (r.versionNote) fail(both(r.versionNote) && r.versionUrl, '版本说明需要双语及依据')
  if (r.releaseUrl) {
    fail(date(r.released), '发布来源需要对应发布日期')
    checkURL(r.releaseUrl)
  }
  if (r.snapshotRef) {
    const snap = r.snapshotRef
    knownKeys(snap, ['kind', 'ref', 'url', 'date'], 'snapshotRef')
    fail(['data', 'repository', 'paper', 'archive', 'protocol'].includes(snap.kind), '未知快照类型')
    text(snap.ref, 'snapshotRef.ref')
    if (snap.date) fail(date(snap.date), '快照日期无效')
    checkURL(snap.url)
  }
  for (const item of r.references || []) {
    fail(both(item.label), '补充来源需要双语标签')
    checkURL(item.url)
  }
  for (const item of r.history || []) {
    fail(
      date(item.date) && item.date < r.updated && both(item.change),
      '历史修订需早于当前修订，并含双语说明',
    )
    checkURL(item.url)
  }
  if (strict && !r.langs.length && ['bench', 'suite'].includes(r.type))
    fail(
      r.nonverbal || (both(r.languageNote) && r.languageUrl),
      '请列出评测语言，未核实时需提供双语说明和来源，非语言任务请标 nonverbal',
    )
  if (strict && r.status !== 'unknown') fail(r.maintenanceUrl, '维护结论需要 maintenance 和 maintenanceUrl')
  if (strict && r.access.length) fail(r.accessUrl, '使用条件需要 accessNote 和 accessUrl')
  if (r.access.some((s) => ['closed', 'paused'].includes(s)))
    fail(!r.links.submit, '送评关闭或暂停后请移除 links.submit')
  if (strict && r.access.includes('submit')) fail(r.links.submit, '开放送评需要 links.submit')
  const reference = (s) => validId(s) && s !== r.id && all.has(s)
  if ('parent' in r && r.parent != null) fail(reference(r.parent), '无效的 parent')
  if ('related' in r) fail(array(r.related, reference), '无效或重复的 related 引用')
  for (const field of ['uses', 'parts', 'partitions']) {
    if (field in r) fail(Array.isArray(r[field]), field + ' 需要数组')
  }
  for (const p of r.parts || []) {
    knownKeys(p, ['id', 'name', 'weight', 'note'], 'parts')
    if (p.id !== undefined) fail(reference(p.id), '无效的指数成分引用')
    if (p.name !== undefined || !p.id) text(p.name, 'parts.name')
    if ('weight' in p) text(p.weight, 'parts.weight')
    fail(both(p.note), 'parts.note 需要双语说明')
  }
  for (const p of r.partitions || []) {
    knownKeys(p, ['lang', 'region', 'access'], 'partitions')
    fail(r.langs.includes(p.lang) && methods(p.access), '语言分区与条目不一致')
    if ('region' in p) fail(array(p.region, region), '分区地区无效')
  }
  if ('paths' in r) {
    fail(Array.isArray(r.paths), 'paths 需要数组')
    for (const path of r.paths) checkUsage(path, r)
  }
  const evidence = new Set()
  for (const u of r.uses || []) {
    knownKeys(
      u,
      [
        'name',
        'by',
        'kind',
        'date',
        'observedOn',
        'url',
        'note',
        'version',
        'benchmarkVersion',
        'family',
        'objectType',
      ],
      'uses',
    )
    for (const field of ['name', 'by']) text(u[field], 'uses.' + field)
    for (const field of ['version', 'benchmarkVersion', 'family'])
      if (field in u && u[field] !== '') text(u[field], field)
    if ('observedOn' in u) fail(date(u.observedOn) && u.observedOn.length === 10, '查阅日期不完整')
    const dated = date(u.date) || (u.date === undefined && u.kind === 'third' && u.observedOn)
    fail(includes(role, u.kind) && dated && both(u.note), '采用记录需要有效关系、日期与双语依据')
    if ('objectType' in u)
      fail(['model', 'agent', 'api', 'product'].includes(u.objectType), '采用对象类型无效')
    checkURL(u.url)
    const key = JSON.stringify([u.name, u.version, u.kind, u.url])
    fail(!evidence.has(key), '重复采用记录')
    evidence.add(key)
  }
}

export function review(request) {
  validate(request)
  const old = byId.get(request.id)
  const patch = old
    ? {}
    : {
        id: '',
        name: request.name,
        type: 'bench',
        org: '',
        ...(request.version ? { version: request.version } : {}),
        country: [],
        region: [],
        langs: [],
        domains: [],
        tasks: [],
        target: 'model',
        access: [],
        status: 'unknown',
        ...Object.fromEntries(bilingual.map((k) => [k, ['', '']])),
        links: { source: request.source },
      }
  return { stage: 'draft', request, base: old ? digest(old) : null, patch }
}

function prepare(draft, all = byId) {
  const { request, base, patch } = draft
  validate(request)
  knownKeys(patch, allowed, 'patch')
  const old = all.get(request.id)
  fail((old ? digest(old) : null) === base, '目录条目已变动，请重新审阅')
  if (old) {
    fail(!('id' in patch), '纠错不允许改动 ID')
    fail(!('type' in patch) || patch.type === old.type, '纠错不允许改动资源类型')
    if (('status' in patch && patch.status !== 'unknown') || 'maintenanceScope' in patch) {
      fail(patch.maintenance && patch.maintenanceUrl, '维护变更需要复核理由和出处')
    }
    if (old.paths?.length && ('availability' in patch || 'version' in patch || 'partition' in patch))
      fail('paths' in patch, '修改分区或版本时，请同时复核使用条件与材料行号')
    if ('access' in patch) fail(patch.accessNote && patch.accessUrl, '使用方式变更需要说明和出处')
    if ('updated' in patch || 'change' in patch)
      fail(patch.change && patch.links?.update, '实质更新需要同批提交变更说明和来源')
  }
  const next = { ...old, ...patch }
  if (old && 'links' in patch) {
    knownKeys(patch.links, linkNames, 'links')
    next.links = { ...old.links, ...patch.links }
    for (const [k, v] of Object.entries(next.links)) if (v === null) delete next.links[k]
  }
  checkRecord(next, all, !old)
  if (old) {
    fail(
      Object.keys(patch).some((k) => digest([next[k]]) !== digest([old[k]])),
      '纠错没有实际变化',
    )
  } else {
    fail(!all.has(next.id), '该 ID 已存在')
    for (const r of all.values()) {
      fail(normal(r.name) !== normal(next.name) || r.type !== next.type, '同名同类型资源已经存在 ' + r.id)
    }
  }
  return patch
}

export function decide(draft, stage, by, reason) {
  knownKeys(draft, ['stage', 'request', 'base', 'patch'], 'draft')
  fail(draft.stage === 'draft' && ['approved', 'rejected'].includes(stage), '审核需要待审草稿')
  text(by, '审核人', 100)
  text(reason, '审核理由')
  validate(draft.request)
  if (stage === 'approved') prepare(draft)
  const review = { ...draft, stage, by, reason, reviewedOn: new Date().toISOString().slice(0, 10) }
  return { ...review, digest: digest(review) }
}

export function publication(decision) {
  const { digest: expected, ...doc } = decision
  fail(doc.stage === 'approved' && expected === digest(doc), '需要已通过且未被改动的审核文件')
  const { stage, by, reason, reviewedOn, ...rest } = doc
  fail(date(reviewedOn) && reviewedOn.length === 10, '缺少审核日期')
  decide({ ...rest, stage: 'draft' }, stage, by, reason)
  const fields = { ...prepare(doc), reviewedOn, reviewSource: doc.request.source }
  const additions = [...community]
  const changes = { ...corrections }
  const id = doc.request.id || fields.id
  if (doc.request.kind === 'suggest') additions.push(fields)
  else {
    changes[id] = { ...changes[id], ...fields }
    if (fields.links) changes[id].links = { ...corrections[id]?.links, ...fields.links }
  }
  const pretty = (x) => JSON.stringify(x, null, 2)
  return {
    id,
    content:
      '// Reviewed public fields only. See docs/benchmark-editor.md.\n' +
      'export const corrections = ' +
      pretty(changes) +
      '\nexport default ' +
      pretty(additions) +
      '\n',
  }
}

function publish(decision) {
  const { id, content } = publication(decision)
  const temp = output + '.tmp'
  writeFileSync(temp, content, { flag: 'wx' })
  try {
    fail(original === readFileSync(output, 'utf8'), 'community.js 已变动，请重试')
    renameSync(temp, output)
  } catch (err) {
    unlinkSync(temp)
    throw err
  }
  return { id, file: 'public/benchmark-explorer/community.js', stage: 'published-locally' }
}

export async function audit({ id, links = false, timeout = 10000, limit, baseline } = {}) {
  const list = id ? records.filter((r) => r.id === id) : records
  fail(list.length, '找不到巡检条目')
  const fields = [],
    followUp = [],
    sources = new Map(),
    seen = new Set()
  for (const r of list) {
    try {
      fail(!seen.has(r.id), '重复 ID')
      checkRecord(r)
    } catch (e) {
      fields.push({ id: r.id, problem: e.message })
    }
    seen.add(r.id)
    const reasons = []
    if (['unknown', 'review'].includes(r.status)) reasons.push('维护状态待核实')
    if (!r.access?.length || r.proof?.includes('unconfirmed')) reasons.push('使用条件待核实')
    if (r.access?.includes('submit')) reasons.push('复查送评是否开放')
    if (r.access?.includes('paused')) reasons.push('复查送评是否恢复')
    if (r.type === 'bench' && !r.uses?.length) reasons.push('采用证据待核实')
    if (!r.updated) reasons.push('实质更新日期未核实')
    if (reasons.length) followUp.push({ id: r.id, reasons })
    function collect(field, url) {
      if (!url) return
      let key
      try {
        checkURL(url)
        const u = new URL(url)
        u.hash = ''
        key = u.href
      } catch {
        return
      }
      if (!sources.has(key)) sources.set(key, [])
      sources.get(key).push({ id: r.id, field })
    }
    for (const [key, url] of Object.entries(r.links || {})) collect('links.' + key, url)
    collect('maintenanceUrl', r.maintenanceUrl)
    collect('adoptionReview.url', r.adoptionReview?.url)
    for (const k of ['url', 'extra']) collect('inspection.' + k, r.inspection?.[k])
    for (const row of r.releaseReview?.checks ?? [])
      for (const k of ['url', 'extra']) collect('releaseReview.' + row.kind + '.' + k, row[k])
    collect('accessUrl', r.accessUrl)
    for (const key of ['regionUrl', 'versionUrl', 'partitionUrl', 'releaseUrl', 'countryUrl', 'languageUrl'])
      collect(key, r[key])
    collect('snapshotRef', r.snapshotRef?.url)
    for (const f of r.fileReview?.files ?? []) collect('fileReview.' + f.kind, f.url)
    r.references?.forEach((item, i) => collect('references.' + i, item.url))
    r.history?.forEach((item, i) => collect('history.' + i, item.url))
    r.toolHistory?.forEach((item, i) => collect('toolHistory.' + i, item.url))
    collect('reviewSource', r.reviewSource)
    collect('previousUpdate.url', r.previousUpdate?.url)
    r.availability?.forEach((row, i) => collect('availability.' + i, row.source))
    if (Array.isArray(r.paths))
      r.paths.forEach((path, i) => {
        for (const k of evidenceFields)
          for (const field of ['url', 'extra', 'terms'])
            collect(['paths', i, k, field].join('.'), path?.[k]?.[field])
      })
    editions[r.id]?.forEach((entry) => collect('editions.' + entry.version, entry.url))
    for (const org of organizations) {
      if (Object.values(org.roles).some((ids) => ids.includes(r.id)))
        collect('organization.' + org.name, org.url)
    }
    if (Array.isArray(r.uses)) r.uses.forEach((u, i) => collect('uses.' + i, u?.url))
  }
  const checked = links ? await inspectLinks(sources, { timeout, limit, baseline, checkURL }) : []
  return {
    checkedAt: new Date().toISOString(),
    records: list.length,
    uniqueSources: sources.size,
    checkedSources: checked.length,
    skippedSources: sources.size - checked.length,
    linksForReview: checked.filter((x) => x.review).length,
    fields,
    followUp,
    links: checked,
  }
}

function jsonFile(file) {
  fail(file, '缺少文件路径')
  const input = readFileSync(file, 'utf8')
  fail(input.length <= 5_000_000, '文件过大')
  return JSON.parse(input)
}

async function main() {
  const {
    positionals: [command, file, ...more],
    values,
  } = parseArgs({
    allowPositionals: true,
    options: Object.fromEntries(
      ['by', 'reason', 'id', 'timeout', 'limit', 'baseline', 'links', 'help'].map((k) => [
        k,
        { type: ['links', 'help'].includes(k) ? 'boolean' : 'string' },
      ]),
    ),
  })
  if (values.help || !command) {
    console.log(
      'validate FILE | review FILE | approve DRAFT --by NAME --reason TEXT | reject DRAFT --by NAME --reason TEXT | publish APPROVED | audit [--id ID] [--links] [--limit N] [--timeout MS] [--baseline FILE]\n详见 docs/benchmark-editor.md',
    )
    return
  }
  const flags = {
    validate: [],
    review: [],
    approve: ['by', 'reason'],
    reject: ['by', 'reason'],
    publish: [],
    audit: ['id', 'links', 'timeout', 'limit', 'baseline'],
  }
  fail(Object.hasOwn(flags, command) && !more.length, '未知命令或多余参数')
  fail(
    Object.keys(values).every((k) => flags[command].includes(k)),
    '该命令不支持这些选项',
  )
  let result
  if (command === 'audit') {
    fail(!file, '使用 --id 选择巡检条目')
    fail(values.links || !(values.limit || values.baseline || values.timeout), '检查网址时需要 --links')
    result = await audit({ ...values, baseline: values.baseline && jsonFile(values.baseline) })
  } else {
    const doc = jsonFile(file)
    switch (command) {
      case 'validate':
        if (doc.stage === 'draft') prepare(doc)
        else validate(doc)
        result = { valid: true, stage: doc.stage || 'submission' }
        break
      case 'review':
        result = review(doc)
        break
      case 'approve':
      case 'reject':
        result = decide(doc, command === 'approve' ? 'approved' : 'rejected', values.by, values.reason)
        break
      case 'publish':
        result = publish(doc)
        break
    }
  }
  console.log(JSON.stringify(result, null, 2))
  if (command === 'audit' && result.fields.length) process.exitCode = 2
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err.message)
    process.exitCode = 1
  })
}
