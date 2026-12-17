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
export const focusTasks = {
  cockpit: [
    'car-wake',
    'distraction',
    'car-asr',
    'car-voice',
    'car-control',
    'car-dialog',
    'car-vqa',
    'driver-activity',
    'drowsiness',
  ],
  'page-read': [
    'page-fetch',
    'page-json',
    'page-coverage',
    'js-page',
    'page-body',
    'page-markdown',
    'live-markdown',
    'page-table',
    'page-formula',
    'code-blocks',
  ],
  law: [
    'legal-hallucination',
    'law-citations',
    'legal-qa',
    'consultation',
    'case-retrieval',
    'judgment',
    'sentencing',
    'contract',
    'contract-risk',
    'contract-correction',
    'provisions',
    'legal-evidence',
  ],
  finance: [
    'finance-knowledge',
    'financial-reports',
    'financial-hallucination',
    'financial-evidence',
    'financial-math',
    'financial-turns',
    'financial-sentiment',
    'filing-agent',
    'stock-agent',
    'backtesting',
  ],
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
  {
    title: ['汽车座舱与驾驶员监测', 'Cockpit assistants and driver monitoring'],
    why: [
      'IVISTA 测实车语音唤醒，CAR-bench 测模拟车控。听写、意图理解、分心动作和疲劳检测各有独立任务。',
      'Use IVISTA for physical wake-up trials and CAR-bench for simulated controls. Separate tasks cover transcription, speech intent, distraction and fatigue.',
    ],
    ids: [
      'aishell-5',
      'mac-slu',
      'car-bench',
      'superclue-auto',
      'intellicockpitbench',
      'drive-act',
      'fatigueview',
      'ivista-wake',
      'auc-distracted-driver',
    ],
  },
  {
    title: ['网页抓取和解析 · Web Fetch / ReadPage', 'Web Fetch, ReadPage and HTML extraction'],
    why: [
      '实时网址先看能否打开、耗时和字段覆盖。已有 HTML 时可以分开比较正文、表格、公式和代码块。动态字段样例有限。',
      'For live URLs, check page access, latency and field coverage. For saved HTML, compare body text, tables, formulas and code blocks. Dynamic-field coverage is limited.',
    ],
    ids: [
      'trace-fetch',
      'scraping-bench',
      'scrapiq-bench',
      'webmainbench',
      'page2ai',
      'article-extraction',
      'readerlm-eval',
    ],
  },
  {
    title: ['法律检索、合同审查与裁判预测', 'Legal retrieval, contract review and judgments'],
    why: [
      '先选法域，再看语言和证据。检索判例、查条款、给修订建议和预测判决分别计分。多轮咨询还要核对客户提供的事实。',
      'Choose a jurisdiction, then check language and evidence. Separate retrieval, clause extraction, revision and judgment prediction. For consultations, check how client facts are elicited.',
    ],
    ids: [
      'lecard-v2',
      'dlawbench',
      'zhifa-bench',
      'provbench',
      'cuad',
      'legalbench-rag',
      'cail2018',
      'lawbench',
      'legal-hallucinations',
      'law-citation-cn',
    ],
  },
  {
    title: ['财报取证、计算与量化回测', 'Financial evidence, calculations and backtesting'],
    why: [
      '核对报告年份、币种、证据位置和回答口径。区分按给定策略复算结果和让智能体自行交易。历史实验无法预示未来收益。',
      'Check year, currency, evidence location and answer format. Separate implementing a specified strategy from an agent making decisions. Historical outcomes cannot predict future returns.',
    ],
    ids: [
      'cfqa',
      'tat-qa',
      'finqa',
      'convfinqa',
      'financebench',
      'cfbenchmark',
      'finance-agent',
      'backtestbench',
      'stockbench',
      'faith-finance',
    ],
  },
]
// A suggestion to remove the evaluation task can turn an empty search
// into hundreds of unrelated hits. Keep the task and the selected scope
// intact here. They remain editable in the normal filter controls.
const subjectKeys = ['tasks', 'domains', 'named', 'picked']
export function hasSubject(state, hard) {
  return (
    state.alternative === 'rerank' ||
    subjectKeys.some((key) => state.filters[key]?.length || (hard[key]?.length && !state.skip.includes(key)))
  )
}
export function candidatesMissingOne(state, hard, find) {
  const options = []
  for (const [type, f] of [
    ['drop', state.filters],
    ['skip', hard],
  ]) {
    for (const k of Object.keys(f)) {
      if (type === 'skip' && state.skip.includes(k)) continue
      if (subjectKeys.includes(k) || (k === 'pending' && !hasSubject(state, hard))) continue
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
  cockpit: [
    '先选听写、意图、模拟车控或视觉任务',
    'Choose transcription, intent, simulated control or vision',
  ],
  'car-wake': ['唤醒率 100 次，响应时间另测 20 次', '100 wake-rate trials and 20 separate latency trials'],
  distraction: ['核对按人划分和商业系统限制', 'Check driver splits and restrictions on commercial systems'],
  'legal-hallucination': [
    '按法域区分判例问答和法条核验',
    'Choose a jurisdiction and distinguish case answers from statute checks',
  ],
  'financial-hallucination': [
    '核对年报表格与填空的数值单位',
    'Check masked values and units against filing tables',
  ],
  'page-json': ['输入已有 HTML 和字段定义', 'Provide saved HTML and a schema'],
  'car-asr': ['车内录音 → 文字与说话人', 'Cabin audio → transcript and speaker'],
  'car-control': ['文字指令 → 模拟动作或澄清', 'Text command → simulated action or clarification'],
  'car-voice': ['语音 → 意图与参数', 'Speech → intents and slots'],
  'page-read': ['实时 URL 看抓取，已存 HTML 看解析', 'Use live URLs for fetching or saved HTML for parsing'],
  'page-fetch': ['网址 → 可访问性、耗时或抓取内容', 'URL → access, latency or returned content'],
  'js-page': ['核心集中有两道动态字段题', 'Two dynamic-field tasks in the core set'],
  'page-body': ['已存 HTML → 去除导航和广告的正文', 'Saved HTML → text without navigation or ads'],
  'page-markdown': ['请区分实时网址与已保存的 HTML', 'Distinguish live URLs from saved HTML'],
  law: ['先核对法域，再选具体任务', 'Check the jurisdiction before picking a task'],
  'case-retrieval': ['查询案例 → 相似文书排序', 'Query case → ranked decisions'],
  finance: [
    '按输出选取证、计算、研究或模拟交易',
    'Select evidence, calculations, research or simulated trades',
  ],
  'financial-reports': ['先核对财报年份与证据位置', 'Check the year and evidence location'],
  backtesting: ['策略说明 → 历史回测结果', 'Strategy description → historical backtest'],

  rerank: ['候选段落 → 相关性排序', 'Candidate passages → ranking'],
  web: ['实时网页 → 可验证答案', 'Live web → verified answer'],
  wide: ['多来源检索 → 结构化表格', 'Many sources → table'],
  report: ['多来源检索 → 带引证报告', 'Many sources → cited report'],
  repo: ['仓库与问题 → 可测试补丁', 'Issue and repository → tested patch'],
  customer: ['多轮对话 → 最终业务状态', 'Dialogue → final business state'],
}
