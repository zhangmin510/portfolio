import { editionPair, protocol } from './edition-compare.js'

// Local-only state. Shareable URLs contain public IDs and filters, never a watch list.
export function snapshot(r, versions = []) {
  return {
    revision: JSON.stringify([r.version, r.updated, r.status, r.change, r.links.update]),
    access: JSON.stringify([r.access, r.accessNote, r.links.data, r.links.submit]),
    reports: JSON.stringify(r.uses.map((u) => [u.kind, u.name, u.version, u.url, u.date])),
    composition: JSON.stringify([r.parts, versions.map((v) => v.version)]),
    details: {
      revision: JSON.stringify([
        r.partition,
        r.partitionUrl,
        r.versionUrl,
        ...(r.maintenanceScope ? [r.maintenanceScope, r.maintenance, r.maintenanceUrl] : []),
        ...(r.inspection ? [r.inspection.kind, r.inspection.note, r.inspection.url, r.inspection.extra] : []),
        ...(r.toolHistory?.length ? [r.toolHistory] : []),
      ]),
      access: JSON.stringify([
        r.requirements,
        r.partitions,
        r.availability,
        ...(r.paths?.length ? [r.paths.map(({ checked, ...conditions }) => conditions)] : []),
      ]),
      // An older edition can acquire corrected coverage or weights without a new version number.
      composition: JSON.stringify(
        versions.map((v) => [
          v.version,
          v.partial,
          v.parts?.map((p) => [p.id, p.name, p.weight, p.note]),
          protocol(r.id, v),
        ]),
      ),
      reports: JSON.stringify(r.uses.map((u) => [u.benchmarkVersion, u.by, u.objectType, u.note])),
    },
  }
}
export function changed(previous, next) {
  if (!previous) return []
  // Accept watches saved before split-level evidence was tracked, without spurious alerts.
  return Object.keys(changeLabels).filter(
    (k) =>
      previous[k] !== next[k] ||
      (previous.details && Object.hasOwn(previous.details, k) && previous.details[k] !== next.details?.[k]),
  )
}
export const changeLabels = {
  revision: ['维护或版本', 'Maintenance or version'],
  access: ['使用条件', 'Access'],
  reports: ['评测记录', 'Reports'],
  composition: ['指数组成', 'Components'],
}
export const roles = {
  publish: ['发布', 'Publisher'],
  maintain: ['维护', 'Maintainer'],
  host: ['托管', 'Host'],
  evaluate: ['评测与榜单', 'Evaluation & results'],
}
export function partsDiff(earlier, later) {
  if (!earlier?.length || !later?.length) return null
  const { rows } = editionPair(
    [
      { version: 'A', parts: earlier },
      { version: 'B', parts: later },
    ],
    'A',
    'B',
  )
  return {
    added: rows.filter((r) => r.kind === 'right').map((r) => r.right),
    removed: rows.filter((r) => r.kind === 'left').map((r) => r.left),
    revised: rows.filter((r) => r.kind === 'revision'),
    changed: rows.filter((r) => r.delta).map((r) => ({ ...r.right, previous: r.left.weight })),
  }
}
export function membership(history, id) {
  return Object.entries(history).flatMap(([index, versions]) =>
    versions.flatMap((v) => {
      const part = v.parts?.find((p) => p.id === id)
      return part ? [{ index, part, v }] : []
    }),
  )
}
export function coverage(rows, picks, dim) {
  const values = (r) => (Array.isArray(r[dim]) ? r[dim] : [r[dim]])
  const keys = [...new Set(rows.flatMap(values).filter(Boolean))]
  return keys
    .map((key) => {
      const pool = rows.filter((r) => values(r).includes(key))
      return { key, total: pool.length, selected: pool.filter((r) => picks.includes(r.id)).length }
    })
    .sort((a, b) => a.selected - b.selected || b.total - a.total)
}
export const collections = [
  {
    title: ['搜索结果、答案与长报告', 'Search results, answers and reports'],
    why: [
      '先确定要给排序、短答案、表格还是研究报告打分。自有 URL 的排序还需要相关性标注。',
      'Decide whether to score a ranking, short answer, table or report. Ranking your own URLs needs relevance labels.',
    ],
    ids: [
      't2reranking',
      'beir',
      'browsecomp-zh',
      'browsecomp',
      'widesearch',
      'deepresearch-bench',
      'aa-search',
    ],
  },
  {
    title: ['跨地区知识与长文', 'Regional knowledge and long documents'],
    why: [
      '按题材查本土知识，按分区查语言。翻译任务无法单独代表当地场景。',
      'Match local knowledge by subject and language by split. Translation alone does not establish local relevance.',
    ],
    ids: ['govreport', 'us-history', 'ceval', 'mmlu-zh', 'sea-helm', 'billsum'],
  },
  {
    title: ['从函数到可执行任务', 'From functions to executable tasks'],
    why: [
      '区分函数单测、仓库修复和跨系统操作。另查容器、工具与结果验证条件。',
      'Distinguish unit tests, repository patches and end-to-end actions. Check runtime, tools and state validation.',
    ],
    ids: ['humaneval', 'swe-bench', 'swe-bench-verified', 'terminal-bench', 'tau2-bench', 'osworld'],
  },
  {
    title: ['文档、图像与视频', 'Documents, images and video'],
    why: [
      '按文本提取、图表问答和时序理解拆分。历史榜单需单独看送评是否开放。',
      'Separate transcription, chart QA and temporal reasoning. Check submission availability before relying on historical results.',
    ],
    ids: ['omnidocbench', 'chartqa', 'mmbench', 'mmmu', 'video-mme'],
  },
]
export function candidatesMissingOne(state, hard, find) {
  const options = []
  for (const [type, f] of [
    ['drop', state.filters],
    ['skip', hard],
  ]) {
    for (const k of Object.keys(f)) {
      if (type === 'skip' && state.skip.includes(k)) continue
      const next = { ...state, filters: { ...state.filters } }
      if (type === 'drop') delete next.filters[k]
      else next.skip = state.skip.concat(k)
      const items = find(next)
      if (items.length) options.push({ type, k, items })
    }
  }
  return options
}
export const emphasis = {
  rerank: ['候选段落 → 相关性排序', 'Candidate passages → ranking'],
  web: ['实时网页 → 可验证答案', 'Live web → verified answer'],
  wide: ['多来源检索 → 结构化表格', 'Many sources → table'],
  report: ['多来源检索 → 带引证报告', 'Many sources → cited report'],
  repo: ['仓库与问题 → 可测试补丁', 'Issue and repository → tested patch'],
  customer: ['多轮对话 → 最终业务状态', 'Dialogue → final business state'],
}
