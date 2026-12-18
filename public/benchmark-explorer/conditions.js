import { unavailableVehicle } from './protocol-intent.js'
import { inVehicle } from './scenarios.js'
import { matchingCases, isCaseSubset } from './dynamic-pages.js'
import { hasSubject } from './selection.js'
import { consumeReleaseRules } from './release-intent.js'

// Keep documented usage paths separate. A price covers one cost unit and a license
// covers the specified data only. We never infer either from a public code link.
export const conditionLabels = {
  documented: ['使用资料', 'Use documentation'],
  license: ['数据许可', 'Data license'],
  licenseName: ['许可名称或标签', 'License name or tag'],
  runtime: ['运行与判分', 'Runtime & scoring'],
  pricing: ['费用依据', 'Cost evidence'],
  budget: ['预算上限', 'Spending limit'],
  pending: ['待核对条件', 'Unverified requirement'],
}
export const conditionOptions = {
  documented: {
    license: ['有许可或上游资料', 'License or upstream details'],
    usageScope: ['明确列出使用限制或商业评测条件', 'Use restrictions or commercial conditions specified'],
    runtime: ['有运行或判分说明', 'Runtime or grading notes'],
    price: ['有费用依据', 'Charges or estimates'],
    volume: ['有工作量依据', 'Workload documented'],
    codeRepo: ['公开评测代码仓库', 'Public evaluation code repository'],
    repository: ['有仓库许可', 'Repository terms listed'],
    openCode: ['公开代码及开源许可', 'Code with open-source license'],
  },
  license: {
    commercial: ['允许商业评测（有条件）', 'Commercial evaluation with terms'],
    research: ['限研究或非商业用途', 'Research or noncommercial only'],
    approval: ['商用需另获许可', 'Separate commercial permission'],
    mixed: ['分项授权或条款有差异', 'Mixed terms or exclusions'],
    declared: ['仅有发布方或数据卡标注', 'Publisher or data card declaration only'],
    upstream: ['需另查上游许可', 'Upstream terms to check'],
    unverified: ['数据许可未核实', 'Dataset terms unverified'],
  },
  runtime: {
    rules: ['无需模型裁判', 'No model judge needed'],
    api: ['外部 API 使用说明', 'External API instructions'],
    simulation: ['仿真环境', 'Simulation'],
    vehicle: ['实车测试或观察', 'Physical vehicle tests or observations'],
    voiceCommand: ['车内语音指令执行', 'In-cabin voice execution'],
    remoteControl: ['手机远控试验', 'Remote app test'],
    weakSignal: ['车辆弱信号试验', 'Weak vehicle signal'],
    dynamic: ['动态内容读取', 'Dynamic content retrieval'],
    httpComparison: ['HTTP 与浏览器对照', 'HTTP and browser comparison'],
    format: ['输入输出格式', 'Input or output format'],
    judge: ['模型裁判', 'Model judge'],
    cpuScore: ['评分器可用 CPU', 'Scorer runs on CPU'],
    cpu: ['有纯 CPU 评测流程', 'CPU-only evaluation route'],
    localScore: ['判分无需外部 API', 'Scoring without an external API'],
    container: ['容器环境', 'Container'],
    tools: ['需外部工具', 'External tools required'],
    gpu: ['GPU 运行说明', 'GPU instructions'],
    linux: ['Linux 部署说明', 'Linux setup'],
    mac: ['macOS 部署说明', 'macOS setup'],
    x86: ['x86_64 配置', 'x86_64 setup'],
    arm: ['ARM 配置', 'ARM setup'],
  },
  pricing: {
    limit: ['有明确费用或上限', 'Published charge or ceiling'],
    estimate: ['历史样例或估算', 'Historical examples or estimates'],
    historical: ['仅历史记录', 'Historical records'],
  },
}
export const costUnits = {
  run: ['整次评测', 'Full run'],
  dataset: ['数据获取', 'Data access'],
  judge: ['整批判分', 'Batch scoring'],
  item: ['每题', 'Per item'],
  request: ['每次请求', 'Per request'],
  sentences: ['每 100 句', 'Per 100 sentences'],
  submission: ['每次送评', 'Per submission'],
  rollout: ['每篇论文的单次复现', 'Per paper attempt'],
  model: ['每个被测模型', 'Per model'],
  paper: ['每份论文复现判分', 'Per paper graded'],
  report: ['每份报告判分', 'Per report graded'],
  example: ['每个任务样例', 'Per example'],
  conversation: ['每轮对话任务', 'Per conversation'],
  attempt: ['每次尝试', 'Per attempt'],
  sample: ['整批抽样', 'Sample batch'],
}
export const workloadUnits = {
  item: ['条', 'items'],
  dialogue: ['组对话', 'dialogues'],
  episode: ['回合', 'episodes'],
  hour: ['小时', 'hours'],
  image: ['张图像', 'images'],
  document: ['篇文档', 'documents'],
  pair: ['对', 'pairs'],
  group: ['组', 'groups'],
  sequence: ['条序列', 'sequences'],
  scene: ['个场景', 'scenes'],
  route: ['条路线', 'routes'],
  dataset: ['个数据集', 'datasets'],
  subject: ['名参与者', 'participants'],
  entity: ['个实体', 'entities'],
  template: ['个模板', 'templates'],
  step: ['步交互', 'interaction steps'],
  trial: ['次试验', 'trials'],
  stereo: ['组双目帧', 'stereo frames'],
  category: ['个类别', 'classes'],
  clip: ['段音视频', 'clips'],
  talk: ['场演讲', 'talks'],
  track: ['首曲目', 'tracks'],
  file: ['个文件', 'files'],
  task: ['个任务', 'tasks'],
  page: ['页', 'pages'],
  model: ['个模型', 'models'],
  token: ['个词元', 'tokens'],
  paper: ['篇论文', 'papers'],
  language: ['种语言', 'languages'],
  report: ['篇报告', 'reports'],
  request: ['次请求', 'requests'],
}
export const inspectionKinds = {
  files: ['文件核对', 'Files checked'],
  conflict: ['数据或程序差异', 'Data or code mismatch'],
  access: ['分发渠道核对', 'Distribution checked'],
  service: ['在线服务核对', 'Service checked'],
  time: ['时效提醒', 'Time-sensitive'],
  errata: ['勘误与争议', 'Errata and disputes'],
}
export const evidenceFields = ['license', 'repository', 'runtime', 'volume', 'price']
// Deliberately conservative. A repository label is not a data license.
// Only accept a known code license together with public code on this path.
const codeTerms = /^(?:MIT|Apache 2\.0|BSD-[23]-Clause|GPL[ -][23]\.0)$/
const repoFile =
  /^https:\/\/(?:(?:github\.com|raw\.githubusercontent\.com|gitlab\.com)\/[^/]+\/[^/]+|huggingface\.co\/(?:datasets\/|spaces\/)?[^/]+\/[^/]+)/
export function hasEvidence(p, key, r) {
  // A mirror, ZIP archive or license alone does not establish a code repository.
  if (key === 'codeRepo')
    return !!p.rows?.some((i) => {
      const row = r?.availability[i]
      return row?.code === 'open' && repoFile.test(row.source)
    })
  if (key === 'usageScope')
    return !!p.license?.url && ['commercial', 'research', 'approval'].includes(p.license.policy)
  if (key === 'openCode')
    return (
      codeTerms.test(p.repository?.name) &&
      Boolean(p.repository?.url && p.rows?.some((i) => r?.availability[i]?.code === 'open'))
    )
  return (
    Object.hasOwn(conditionOptions.documented, key) &&
    Boolean(p[key]) &&
    !(key === 'license' && p.license.policy === 'unverified')
  )
}
export function volumeLabel(volume, en = false) {
  return (
    volume.count.toLocaleString(en ? 'en-US' : 'zh-CN', { maximumFractionDigits: 4 }) +
    ' ' +
    workloadUnits[volume.unit][+en]
  )
}
const comparators = { lt: '<', lte: '≤', eq: '=', estimate: '≈' }
const licenseNames = [
  'CC0 1.0',
  'MIT',
  'Apache 2.0',
  'BSD-3-Clause',
  'CC BY-NC-SA 3.0',
  'GPL 3.0',
  'GPL-2.0',
  'CC BY 4.0',
  'CC BY-SA 4.0',
  'CC BY-ND 4.0',
  'CC BY-NC 4.0',
  'CC BY-NC-SA 4.0',
  'CC BY-NC-ND 4.0',
  'CC BY 3.0',
  'CC BY-SA 3.0',
  'ODC-BY',
  'C-UDA',
  'OPENRAIL',
]
const normalizeLicense = (s) => {
  const key = s
    .replace(/[\s.\-]/g, '')
    .toUpperCase()
    .replace(/^GPLV/, 'GPL')
    .replace(/(?<=\d)0$/, '')
  if (key === 'CC0' || key === 'CC01') return 'CC0 1.0'
  return licenseNames.find(
    (n) =>
      n
        .replace(/[\s.\-]/g, '')
        .toUpperCase()
        .replace(/(?<=\d)0$/, '') === key,
  )
}
const licenseName = (p) => hasEvidence(p, 'license') && normalizeLicense(p.license.name)
export const conditionKeys = Object.keys(conditionLabels)
export function costLabel({ unit, currency, amount, op, high }, en = false) {
  const name = unit === 'unspecified' ? (en ? 'Unit undisclosed' : '计费单位未披露') : costUnits[unit][+en]
  return [
    name,
    op === 'range' ? '≈' : comparators[op],
    currency === 'any' ? '' : currency,
    op === 'range' ? amount + '–' + high : amount,
  ]
    .filter((x) => x !== '')
    .join(' ')
}
export function budgetEntry(token) {
  if (typeof token !== 'string') return
  const [unit, currency, op, n, rest] = token.split(':')
  if (
    !Object.hasOwn(costUnits, unit) ||
    !(Object.hasOwn(currencyNames, currency) || (currency === 'any' && n === '0' && op === 'lte')) ||
    !['lt', 'lte'].includes(op) ||
    !/^\d{1,12}(?:\.\d{1,8})?$/.test(n) ||
    rest !== undefined
  )
    return
  return { unit, currency, op, amount: Number(n) }
}
export function fitsBudget(price, token) {
  const cap = budgetEntry(token)
  if (
    !cap ||
    !price ||
    price.historical ||
    !['lt', 'lte', 'eq'].includes(price.op) ||
    cap.unit !== price.unit
  )
    return false
  if (cap.currency !== price.currency && !(price.amount === 0 && price.currency === 'any')) return false
  return price.amount < cap.amount || (price.amount === cap.amount && (cap.op === 'lte' || price.op === 'lt'))
}
const pricingTypes = (price) =>
  price.historical
    ? ['estimate', 'historical']
    : ['estimate', 'range'].includes(price.op)
      ? ['estimate']
      : ['limit']
export function usageFacets(r) {
  const values = (fn) => [...new Set((r.paths || []).flatMap(fn).filter(Boolean))]
  return {
    documented: values((p) => Object.keys(conditionOptions.documented).filter((k) => hasEvidence(p, k, r))),
    license: values((p) => p.license?.policy),
    licenseName: values(licenseName),
    runtime: values((p) => p.runtime?.flags || []),
    pricing: values((p) => p.price && pricingTypes(p.price)),
  }
}
export function needsPath(f) {
  return conditionKeys.some((k) => f[k]?.length)
}
// Only constrain a task if all matching task choices have explicit paths.
// Selecting a parent topic such as page reading still allows all its paths.
function taskOfPath(r, p, task) {
  return p.task === task || (r.id === 'stagehand-frames' && task === 'js-xframe' && p.task === 'js-frame')
}
export function specifiesPath(r, f) {
  if (!r.paths?.length || !f.tasks?.length || !r.paths.some((p) => p.task)) return false
  const requested = f.tasks.filter((task) => r.tasks.includes(task))
  return requested.length > 0 && requested.every((task) => r.paths.some((p) => taskOfPath(r, p, task)))
}
// A shared tool can have its own evidence row. Questions and labels must
// still be published together, and only rows for this path are eligible.
export function openMaterials(r, keys, rows) {
  if (!keys?.length) return true
  const evidence = rows ? rows.map((i) => r.availability?.[i]).filter(Boolean) : r.availability || []
  if (evidence.some((row) => keys.every((k) => row[k] === 'open'))) return true
  if (!rows) return r.paths?.some((p) => p.rows && openMaterials(r, keys, p.rows)) || false
  const data = keys.filter((k) => k === 'questions' || k === 'answers')
  return (
    evidence.some((row) => data.every((k) => row[k] === 'open')) &&
    keys.every((k) => evidence.some((row) => row[k] === 'open'))
  )
}
function pathMatch(r, p, f, nested) {
  if (
    specifiesPath(r, f) &&
    !f.tasks.some((task) => taskOfPath(r, p, task) || (nested && isCaseSubset(p.task, task)))
  )
    return false
  if (f.pending?.length) return false
  if (f.documented?.length && !f.documented.some((k) => hasEvidence(p, k, r))) return false
  if (f.licenseName?.length && !f.licenseName.includes(licenseName(p))) return false
  if (f.license?.length && !f.license.includes(p.license?.policy)) return false
  if (f.runtime?.some((flag) => !p.runtime?.flags.includes(flag))) return false
  if (f.pricing?.length && (!p.price || !pricingTypes(p.price).some((k) => f.pricing.includes(k))))
    return false
  if (f.budget?.some((token) => !fitsBudget(p.price, token))) return false
  if (f.access?.some((k) => !p.access.includes(k))) return false
  if (!openMaterials(r, f.available, p.rows)) return false
  if (f.langs?.length && !f.langs.includes('both') && !p.langs.some((l) => f.langs.includes(l))) return false
  if (f.region?.length && p.region && !p.region.some((code) => f.region.includes(code))) return false
  return true
}
export function eligiblePaths(r, ...sets) {
  // Search, the list and the detail panel must agree when different
  // parts of a material list come from the picker and from the query.
  const needs = sets.filter((f) => f.available?.length)
  const together = needs.length > 1 ? [...new Set(needs.flatMap((f) => f.available))] : null
  const nested = r.id === 'lexbench-web-fetch' && sets.filter((f) => specifiesPath(r, f)).length > 1
  const paths = (r.paths || []).filter(
    (p) => sets.every((f) => pathMatch(r, p, f, nested)) && (!together || openMaterials(r, together, p.rows)),
  )
  // A language and a target market must refer to the same actual case.
  if (r.id !== 'lexbench-web-fetch' || !sets.some((f) => f.langs?.length || f.region?.length)) return paths
  const both = sets.some((f) => f.langs?.includes('both'))
  return paths.filter((p) => {
    const cases = matchingCases(...sets, p.task ? { tasks: [p.task] } : {})
    return both ? ['zh', 'en'].every((lang) => cases.some((x) => x.lang === lang)) : cases.length > 0
  })
}
export function usageMatches(r, ...sets) {
  const resources = r.paths?.length && sets.some((f) => f.available?.length)
  const checkCase = r.id === 'lexbench-web-fetch' && sets.some((f) => f.langs?.length || f.region?.length)
  if (!resources && !checkCase && !sets.some(needsPath) && !sets.some((f) => specifiesPath(r, f))) return true
  if (!r.paths?.length) return false
  const paths = eligiblePaths(r, ...sets)
  if (!paths.length) return false
  if (!sets.some((f) => f.langs?.includes('both'))) return true
  // Matching paths can be separate for each language, but must describe the same task.
  return paths.some(
    (p) =>
      p.langs.includes('zh') &&
      paths.some((other) => other.langs.includes('en') && (p === other || (p.task && p.task === other.task))),
  )
}

export function isPreference(prefix, suffix = '') {
  // “Offline if possible” is a preference. An explicit “must” on
  // the same condition wins over polite sentence endings.
  if (
    /^\s*(?:,?\s*if (?:possible|available|feasible)|would be (?:really )?(?:great|good|helpful|useful)|(?:能)?(?:优先考虑|更合适)|[,，]?\s*但(?:是)?不强求)/i.test(
      suffix,
    ) &&
    !/(?:必须|限定|仅限|只要|强制|要求|mandatory|must|only|have to|need to)\s*(?:能|可|be|run|work)?\s*$/i.test(
      prefix,
    )
  )
    return true
  if (
    /^\s*(?:(?:运行|评测|自测|可用|跑|团队|发布|的)?(?:优先(?![一-龥])|为佳|(?:就)?更好了?|最好(?=[，,、。\s；;!?？]|$)|更佳|加分)|(?:is |would be |would be a |is a )?(?:preferred|preferable|nice(?: to have)?|ideal|plus|bonus|a plus)\b)/i.test(
      suffix,
    ) &&
    !/(?:必须|限定|仅限|只要|强制|要求|mandatory|must|only)\s*(?:能|可|be)?\s*$/i.test(prefix)
  )
    return true
  const clause = prefix
    .split(
      /[，。；,;!?]|\b(?:but|however|must|only|need|require[sd]?|mandatory|have to|has to|cannot|can't)\b|但是?|必须|强制|要求|只(?:要|看|能|能用)|仅限|需要|不得|不能|禁止|得能/iu,
    )
    .at(-1)
  return /(?:优先|最好|首选|尽量|偏好|希望能有|偏向|倾向|如果可以|更希望|prefer(?:ably|red|ring)?|preference for|ideally|nice to have|bonus (?:if|for)|would prefer|(?:would|it'd) be (?:really )?(?:great|nice|helpful) if|if possible)[^，,。]{0,26}$/i.test(
    clause,
  )
}
const currencyNames = {
  USD: /^(?:US\s*\$|USD|\$|美元|美金|(?:US )?dollars?)$/i,
  CNY: /^(?:CNY|RMB|CN¥|元|人民币|人民币元|yuan)$/i,
  EUR: /^(?:€|EUR|euros?|欧元)$/i,
  GBP: /^(?:£|GBP|pounds?|英镑)$/i,
  JPY: /^(?:JPY|日[元圆]|yen)$/i,
  SGD: /^(?:SGD|S\$|新加坡元|新币)$/i,
  HKD: /^(?:HKD|HK\$|港[币元])$/i,
}
export const currencies = Object.keys(currencyNames)
function costUnit(s) {
  if (/每\s*100\s*句|per 100 sentences/i.test(s)) return 'sentences'
  if (/每(?:道)?题|单题|(?:per|each|\/)\s*(?:item|task|question|example)\b/i.test(s)) return 'item'
  if (/每(?:次)?(?:请求|调用)|(?:per|\/)\s*(?:call|request)\b/i.test(s)) return 'request'
  if (/总(?:费用|预算|成本|价)|全流程|整(?:批评测|次|套)|overall|total|end.to.end|whole run/i.test(s))
    return 'run'
  if (/(?:送评|提交)费?|submissions?/i.test(s)) return 'submission'
  if (
    /数据(?:集)?(?:获取|下载|采购|授权)?(?:费|成本|价格|免费|不收费)|(?:免费|不收费).{0,15}(?:获取|数据|语料)|下载|data(?:set)? (?:access|price|fee|cost|download)|free (?:data(?:set)?|download)/i.test(
      s,
    )
  )
    return 'dataset'
  if (
    /裁判(?:成本|费用|预算|开销|费)|判分|打分费|评分(?:成本|费用|预算|费)|(?:judg(?:e|ing)|scor(?:er|ing)|grad(?:er|ing)) (?:cost|budget|fee)/i.test(
      s,
    )
  )
    return 'judge'
  return 'run'
}
function parseCost(phrase, currency, amount) {
  const unit = costUnit(phrase)
  const code = Object.keys(currencyNames).find((k) => currencyNames[k].test(currency))
  const price = amount.replaceAll(',', '')
  if (
    !code ||
    !/^\d{1,12}(?:\.\d{1,8})?$/.test(price) ||
    /(?:不少于|不低于|高于|超过|至少|>=?|≥|at least|more than|over|above|每(?:月|天|小时|千|百|万)|per (?:month|hour|day|1[0,]+)|\/(?:mo|hr|h)\b)/i.test(
      phrase.replace(/不超过|不高于|不得超过|no more than|not over|not more than|no higher than/gi, ''),
    )
  )
    return
  const strict = /(?:低于|少于|小于|不足|(?<![<])<(?![=])|under\b|below\b|less than)/i.test(phrase)
  const token = [unit, code, strict ? 'lt' : 'lte', price].join(':')
  return budgetEntry(token) && token
}
const money =
  /(?:(US\s*\$|HK\$|S\$|CN¥|USD|CNY|RMB|JPY|HKD|SGD|EUR|GBP|人民币|[€£¥$])\s*(\d+(?:,\d{3})*(?:\.\d+)?)|(\d+(?:,\d{3})*(?:\.\d+)?)\s*(US\s*\$|USD|CNY|RMB|JPY|HKD|SGD|EUR|GBP|(?:US )?dollars?\b|yuan\b|euros?\b|pounds?\b|yen\b|人民币元?|元|美元|美金|欧元|英镑|日[元圆]|新加坡元|新币|港[币元]))/gi
const blanks = (s) => ' '.repeat(s.length)
// Read a whole list before the individual resource patterns can consume a
// prefix, e.g. "questions, reference answers and a scoring script".
const materials = [
  ['questions', /(?:原题|题目|试题|测试题|评测题|语料)|\b(?:test )?(?:questions?|items?|corpus)\b/i],
  [
    'answers',
    /(?:参考|标准|正确)?(?:答案|标注|标签)|\b(?:reference |gold |expected |ground[ -]truth )?(?:answers?|labels?|references?)\b/i,
  ],
  [
    'scorer',
    /(?:评测|评分|判分|打分)(?:脚本|程序|器)|\b(?:scorers?|graders?|(?:grading|scoring|evaluation) scripts?)\b/i,
  ],
  ['code', /(?:评测|评估|源)?代码(?!库|理解|修复|片段|生成)|\b(?:evaluation |source |benchmark )?code\b/i],
]
const materialTerm = '(?:' + materials.map(([, re]) => re.source).join('|') + ')'
const materialJoin =
  /(?:\s*(?:、|，|,|\+|以及|和|与|及|跟|&|\band\b|\bplus\b)\s*(?:and )?(?:有|提供|包含|with )?(?:a |the |公开的?|开源的?|官方)?)/
    .source
const materialList = new RegExp(materialTerm + '(?:' + materialJoin + materialTerm + '){1,3}', 'gi')
function parseMaterials(q, input, put) {
  const suffixes = []
  const result = q.replace(materialList, (span, index) => {
    const a = input.slice(0, index),
      b = input.slice(index + span.length)
    const asksFor =
      /(?:提供|必须|需要|要求|得有|要有|要|有|带|含|附|开放|公开|开源|下载)(?:的|官方|开源的?|完整的?|公开的?)?\s*$|\b(?:with|include|includes|provide|provides|need|needs|require|requires|have|want|public|open|open[ -]source|downloadable)(?: the| public| original| access to)?\s*$/i.test(
        a,
      )
    const publicSet =
      /^\s*(?:(?:都|全|均|必须|要|得|需|可|能|应|全部|同时)*(?:公开|开放|提供|下载|可得|有)|(?:(?:should|must|have to|need to) )?(?:all )?(?:be |are )?(?:available|open|public|downloadable|required))/i.test(
        b,
      )
    // “Open-source code” can start the list at “source code”.
    const openList = /\bopen-$/i.test(a) && /^source code\b/i.test(span)
    if (!asksFor && !publicSet && !openList) return span
    const passive = b.match(
      /^\s*(?:must|should|have to|need to) (?:all )?be (?:available|open|public(?:ly available)?|downloadable)\b/i,
    )
    if (passive) suffixes.push([index + span.length, passive[0]])
    for (const [field, re] of materials) if (re.test(span)) put('available', field, index, span.length)
    return blanks(span)
  })
  return suffixes.reduce((s, [i, span]) => s.slice(0, i) + blanks(span) + s.slice(i + span.length), result)
}

// Return the remaining query with consumed spans masked. Named resources and
// qualifiers can coexist without matching "commercial" in "noncommercial".
export function parseConditions(input, hard, pref) {
  // Keep offsets stable for preferences. “arm” and “windows” can also
  // denote physical parts of a robot or vehicle, not hardware constraints.
  let q = input
  const put = (key, value, index, length = 0) => {
    const spec = isPreference(input.slice(0, index), length ? input.slice(index + length) : '') ? pref : hard
    const values = (spec[key] ??= [])
    if (!values.includes(value)) values.push(value)
  }
  const consume = (re, key, value) => {
    q = q.replace(re, (s, ...args) => {
      if (key) {
        const parsed = typeof value === 'function' ? value(s) : value
        if (parsed === null) return s
        for (const v of Array.isArray(parsed) ? parsed : [parsed]) {
          const [dimension, item] = Array.isArray(v) ? v : [key, v]
          put(dimension, item, args.at(-2), s.length)
        }
      }
      return blanks(s)
    })
  }
  consume(
    /(?:不能|禁止|不允许|不要|无法|不许|不准|不可以|不用|无需|拒绝)(?:实时|在线|直接|实际|对外|再次)(?:联[网机]|出网|上网|连网|访问外网)|\b(?:no|without|cannot use|can't use) (?:a )?(?:live|real[ -]time) (?:internet|network) (?:connection|access)\b/gi,
    'access',
    'offline',
  )
  // "No need to go offline" is permission to connect. Handle it
  // before "no internet" and "断网" are consumed as hard requirements.
  consume(
    /(?:不(?:必|用|要求|强求|强制|需要)|无须|无需)(?:必须|一定要)?(?:断网|关掉网络|关闭网络)|(?:没(?:有)?|无)(?:离线|断网)(?:的)?要求|\b(?:no need to|(?:don['’]t|do not|doesn['’]t|does not) (?:need|have) to) (?:(?:go|be|run|work) offline|disconnect|turn off (?:the )?(?:internet|network))\b/gi,
  )
  // Mask optional requests before any positive recognizer runs, including
  // the language and task fallbacks in the catalog.
  consume(
    /(?:不要求|不强制|不必|不用|不一定要|无需)(?:必须|能)?(?:免费|零成本|开源|有代码|本地跑)|\b(?:free|open source|public code) (?:is )?(?:optional|not required|not necessary)\b/gi,
  )
  consume(
    /(?:不(?:用|必|要|需(?:要)?|要求)非(?:得|要)|不(?:强求|要求))(?:(?:必须|一定)是?)?(?:在|出自|由)?(?:中国|美国|日本|德国)(?:团队|机构)(?:发布|出品)?(?:的)?|(?:chinese|u\.?s\.?|american) (?:publishers?|teams?) (?:are |is )?(?:optional|not required)/gi,
  )
  consume(
    /(?:不是要求|不一定得是|没有要求|不限于)(?:用|是|使用)?(?:中文|英文|英语|汉语)|(?:不要求|不必|不强制|不需(?:要)?|不一定要|不用非得|无须|无需)(?:必须|一定要)?(?:是|可|能|支持)?(?:离线(?:运行|跑)?|商用|中文|英文|自测|自己跑|自行评测)|(?:offline|self[ -]?testing|commercial use|english|chinese) (?:is )?(?:optional|not (?:required|necessary|needed)|not a must)\b/gi,
  )
  consume(
    /(?:同时(?:提供|支持|包含|有)|(?:中英|双语)两个版本(?:都有)?)?(?:中英文(?!字)|中英两种(?:语言)?|英中(?:文)?双语|(?:中文|汉语)\s*(?:、|和|与|及|跟)?\s*(?:英文|英语)(?:都|均|两种|双语)|(?:英文|英语)\s*(?:、|和|与|及|跟)?\s*(?:中文|汉语)(?:都|均|两种|双语))|(?:同时(?:包含|支持|有|提供)|(?:必须|需要)提供)(?:中文英文|英文中文)/gi,
    'langs',
    'both',
  )
  consume(
    /(?:中英(?:文|语)?(?:均|都|双|两种|都要)|中英双语|(?:中文|英文|英语|汉语)\s*(?:和|与|及|、|跟|以及)\s*(?:英文|英语|中文|汉语)(?:两种)?(?:都|均|同时|一起|必须)|(?:同时支持|同时有|兼顾|要同时有|(?:必须|需要|要求|一定要|得|要)要?支持|两种都要)\s*(?:中文|英文|英语|汉语)(?:和|与|及|、|跟|以及)(?:英文|英语|中文|汉语)|\b(?:both|bilingual(?: in)?|support both)\s+(?:english (?:and|&) (?:chinese|mandarin)|(?:chinese|mandarin) (?:and|&) english)|\b(?:english (?:and|&) chinese|chinese (?:and|&) english)\s+(?:(?:are |must )?both|bilingual|together))/gi,
    'langs',
    'both',
  )
  if (/中文.{0,4}英文|英文.{0,4}中文|中英/.test(input))
    consume(
      /(?:必须|需要|得)(?:在)?(?:同一个版本|同一版|同版本)(?:同时|都)?(?:支持|有)这?两种语言/gi,
      'langs',
      'both',
    )
  // A required pair of languages can be phrased without the word “both”.
  consume(
    /(?:必须|要求|需要|一定要|要|得)(?:能|有|用|提供|测试?|评估|支持|覆盖|包含)?(?:到|有)?\s*(?:中文(?:和|与|及)英文|英文(?:和|与|及)中文)|\b(?:(?:must|should|need to|have to|has to|needs to) (?:work in|run in|support|cover|include|have|offer|be (?:available )?in)|require|requires|need|needs|looking for|support for) (?:chinese (?:and|&) english|english (?:and|&) chinese)\b(?! (?:publishers?|teams?|law|web|market|culture|institutions?|companies|universities)\b)/gi,
    'langs',
    'both',
  )
  consume(
    /\b(?:no|without|cannot (?:use|access)|must not (?:use|access)) (?:the |a )?(?:live |external |public )(?:internet|network|web)(?: connection| access)?\b|(?:必须|只能|限于)(?:在)?本地(?=测|测试|评测|解析)/gi,
    'access',
    'offline',
  )
  consume(
    /(?:不要|排除|不看|不用|不接受)(?:本地(?:的|合成|模拟|受控)?|合成)(?:网页|站点|页面|测试页)(?:样例)?|\b(?:exclude|without|skip|no|not) (?:local|synthetic|controlled) (?:web )?(?:pages?|sites?|fixtures?)\b/gi,
    'exclude',
    'tasks:js-fixture',
  )
  // Retain the live-site requirement when the page also needs a specific rendering step.
  consume(
    /(?:不要|排除|不看|不用|不接受)(?:真实)?(?:线上|公网)(?:网站|网页|页面|站点)|\b(?:exclude|without|skip|no|not) (?:real|live) (?:public )?(?:websites?|sites?)\b/gi,
    'exclude',
    'tasks:page-fetch',
  )
  consume(
    /(?:只(?:要|看)|要求|必须)?(?:真实)?(?:线上|公网)(?:网站|网页|页面|站点)|\b(?:real|live) (?:public )?(?:websites?|sites? on the web)\b/gi,
    'alsoTasks',
    'page-fetch',
  )
  consumeReleaseRules(consume)
  // A real test vehicle can be required by a protocol, even when the
  // workload cannot be downloaded. Recorded speech alone is insufficient.
  consume(new RegExp(unavailableVehicle.source, 'gi'))
  consume(
    /(?:不用|无需|不需要|不要求|不一定要|不必|不要非得)(?:在|有|用)?(?:真车|实车)(?:测试|实测|环境|验证)?|(?:no (?:real |physical )?(?:car|vehicle) (?:needed|required)|(?:real|physical) (?:car|vehicle) (?:tests? )?(?:is |are )?(?:optional|not required))/gi,
  )
  consume(
    /(?:不要|不用|不需要|不考虑|并非|不必|不是)(?:用|上|在)?(?:真车|实车)(?:里|上|实测|测试)?|(?:真车|实车)(?:和|或|还是|、)(?:模拟(?:器)?|仿真)(?:的)?(?:都|均)?(?:行|可以|可|接受)|(?:模拟(?:器)?|仿真)(?:和|或|还是|、)(?:真车|实车)(?:的)?(?:都|均)?(?:行|可以|可|接受)/gi,
  )
  consume(
    /(?:不用|不必|不要求|无需|不需要)(?:同时|在|出现在|都在|出现在同)?(?:同一页(?:面)?|同页|同一个页面)|(?:do not|don't|need not|don't have to) (?:have to )?(?:appear |be )?on (?:the )?same page/gi,
  )
  const wantsVehicle = inVehicle(input)
  if (wantsVehicle) {
    consume(
      /(?:不想|不考虑|不要|不测|排除)(?:测|测试|看)?(?:车控|控车)(?:执行)?|(?:车控|控车)(?:执行)?(?:不考虑|排除|不测|不要)|\b(?:without|no|excluding) (?:car|vehicle) controls?\b/gi,
      'exclude',
      'tasks:car-control',
    )
    consume(
      /(?:排除|不要|不测|别给|不考虑)(?:车机|车载)?(?:语音)?唤醒(?:词|率|时间)?|(?:语音)?唤醒(?:词|率|时间)?(?:不要|不考虑)|\b(?:without|excluding|no) wake[ -]words?\b/gi,
      'exclude',
      'tasks:car-wake',
    )
    consume(
      /(?:不需要|不要求|无需|不必)(?:测|测评|评估|验证|有|用|支持)?(?:车机|车内|车载)?(?:语音|声控)(?:指令|控车|控制)?|\b(?:voice|speech) (?:commands?|input|control) (?:is |are )?(?:optional|not required)\b/gi,
    )
    consume(
      /(?:不要|排除|不接受|不想看|不考虑|别给)(?:通过|用)?(?:车机|车内|车载)?(?:语音|声控)(?:指令|控车|控制)?|(?:车机|车内|车载)?(?:语音|声控)(?:指令|控车|控制)?(?:不考虑|排除|不要|不接受)|\b(?:no|without|exclude|excluding) (?:in[ -]car )?(?:spoken|voice) (?:commands?|control)\b|\b(?:spoken|voice) (?:commands?|control) (?:excluded|unwanted)\b/gi,
      'exclude',
      ['tasks:car-voice-act', 'tasks:car-gesture', 'tasks:car-voice'],
    )
    // Mask alternatives before imposing either runtime.
    consume(
      /(?:实车|真车)(?:车控|试验|评测)?(?:和|或者?|还是|、)(?:模拟器?|仿真车?)(?:的)?(?:都|均)?(?:行|可以|可|接受)|(?:模拟器?|仿真)(?:也行|也可以|也能接受)|\b(?:real (?:cars?|vehicles?) or (?:a )?simulat(?:ion|ors?)|simulat(?:ion|ors?) or (?:a )?real (?:cars?|vehicles?))\b/gi,
    )
    consume(
      /(?:不要|不想|别|排除|不接受|不考虑|不用)(?:使用|通过|用|给我|看|测|给)?(?:手机|移动端)|(?:手机|移动端)(?:操作|控制|远程控制|远程操作)?(?:不考虑|不要|不接受)|\b(?:no|without|exclude|excluding) (?:using |via )?(?:a |the )?(?:phone|mobile|smartphone)\b/gi,
      'exclude',
      ['tasks:car-remote', 'tasks:car-key'],
    )
    consume(
      /(?:不要|不想|别|排除|不接受|不考虑|不用)(?:使用|通过|用|给我|看|测|给)?(?:App|远程)(?:端|控车|远控|远程)?|\b(?:no|without|exclude|excluding) (?:a |the )?(?:remote control|remote app|apps?)(?: apps?)?\b/gi,
      'exclude',
      'tasks:car-remote',
    )
    consume(
      /(?:实际|真实)(?=车窗|车门|车辆动作|车辆执行)|(?:必须|需要|得)?(?:有|看)?(?:真实动作|实际动作|实际执行|真实执行|真的动了|真的有动作|实际有动作)|(?:真[的]?|实际)(?=升降|打开车窗|开了车窗)|(?:不想看|不看|排除)(?:模拟(?:器|的)?(?:或(?:者)?仿真)?|仿真(?:或(?:者)?模拟器?)?)|(?:仿真|模拟器?)(?:不要|不行|不接受)|\b(?:real (?:window|vehicle) movement|actual (?:physical )?(?:window movement|actuation)|no simulated (?:cars?|vehicles?|controls?))\b/gi,
      'runtime',
      'vehicle',
    )
  }
  // A utility bill has its own source material. The legislative and
  // general summarization sets do not establish invoice coverage.
  if (/摘要|概括|总结|提炼|summari[sz]|summar(?:ies|y)|sum up|recap|condens/i.test(input)) {
    consume(
      /(?:水电|电话|医疗|餐饮|信用卡)?账单|\b(?:(?:utility|medical|phone|hospital|restaurant|power|electricity|credit card) bills?|invoices?)\b/gi,
      'pending',
      (s) => s,
    )
  }
  // A known broad field is not evidence for a more specific unsupported
  // task. Preserve explicit requirements instead of falling back to the field.
  consume(
    /(?:区块链|智能合约)(?:安全|漏洞|审计|审核|检测|评测)?|\b(?:smart contracts?|blockchain)\b/gi,
    'pending',
    (s) => s.trim(),
  )
  const webPage =
    /网页|网站|网址|爬虫|抓取|页面|\b(?:web(?:sites?|pages?)?|pages?|urls?|sites?|html|scrap\w*|fetch\w*)\b|read[ -]?page|web[ -]?fetch/i.test(
      input,
    )
  if (webPage) {
    // This catalog documents paired HTTP/browser runs. It does not
    // certify that their full harness runs on a browser-free host.
    consume(
      /(?:不能|不允许|禁止|不准|不要|无法)(?:启动|打开|装|运行|使用|依赖)(?:无头)?浏览器|\b(?:without (?:using|starting|running|launching|installing)|cannot (?:use|launch)|can['’]t (?:use|launch)) (?:a |the )?(?:headless )?browser\b/gi,
      'pending',
      (s) => s.trim(),
    )
    consume(
      /(?:限流|重试|登录态|验证码|反爬|登录后|付费墙)(?:恢复|成功率|成功|策略|机制|后)?|\b(?:rate[ -]limit(?:ing|ed|s)?|retries|retry(?:ing)?|captchas?|paywalls?|authenticated pages?)\b/gi,
      'pending',
      (s) => s.trim(),
    )
    consume(
      /(?:安卓(?:手机|系统)?|iOS|移动设备)(?:上|端)|\b(?:on|using|under|running on) (?:my |an? |the )?(?:android|ios|iphone)\b/gi,
      'pending',
      (s) => s.trim(),
    )
  }
  if (wantsVehicle) {
    consume(
      /(?:别拿|别用|不光是|不只是|不要只给|不想只看|不只测|不想要)(?:仿真|模拟器?|模拟车)|\breal (?:in-car|vehicle) actions?\b/gi,
      'runtime',
      'vehicle',
    )
    consume(
      /触控(?:采样率|精度|坐标)|触屏(?:采样率|精度)|屏幕(?:卡顿|坏点)|车机(?:冷启动|开机时间)|\b(?:touch (?:accuracy|precision|sample rate|coordinates?)|boot time)\b/gi,
      'pending',
      (s) => s.trim(),
    )
    consume(
      /(?:不能|不要|拒绝|不接受|不允许|不准|不用|不想|不是|别)(?:只测|只用|仅用|用|是|用到|是用)?(?:模拟器?|仿真)(?:测试)?|\b(?:no|without|not (?:using )?a) (?:simulator|simulation)\b/gi,
      'runtime',
      'vehicle',
    )
    consume(
      /(?<!仿)(?!实车内温度)(?:真车|实车)(?:上|里|中)?(?!实测|测试|试验|验证|控制|环境)/gi,
      'runtime',
      'vehicle',
    )
    consume(
      /(?:分心(?:驾驶)?(?:和|跟|、|与|及)疲劳|疲劳(?:驾驶)?(?:和|跟|、|与|及)分心)(?:驾驶)?(?=.{0,10}(?:两项|同时|都(?:要|得|需要|必须|覆盖)|全都))|\bboth (?:driver )?(?:drowsiness|fatigue|distraction) and (?:drowsiness|fatigue|distraction)\b/gi,
      'pending',
      (s) => s.trim(),
    )
    consume(
      /麦克风(?:阵列|录音|音质|质量)?|(?:回声|噪声)(?:消除|抑制)|降噪(?:效果|算法|能力)?|录音(?:音质|质量)|\b(?:microphones?|mic quality|echo cancella?tion|noise (?:suppression|reduction|cancellation)|recording quality)\b/gi,
      'pending',
      (s) => s.trim(),
    )
    consume(
      /声纹(?:识别|验证|认证)?|说话人(?:验证|认证|身份|识别)|\b(?:voice ?print|speaker (?:verification|recognition|authentication))s?\b/gi,
      'pending',
      (s) => s.trim(),
    )
  }
  consume(
    /(?:不能|不要|拒绝|不接受|不允许|不准|不用)(?:只测|用)?(?:模拟器?|仿真)(?:测试)?|\b(?:(?:no|without|not (?:using )?a) (?:simulator|simulation))\b/gi,
    'pending',
    (s) => s.trim(),
  )
  consume(
    /(?:必须|要求|只考虑|要在|支持|仅限|需要|得有)?(?:真实车辆上|真实车辆环境|真车环境|实车环境|真车实测|车机实测|实车实测|实车验证|真实车辆测试|实车测试|实车试验|真实车控|实车控制|实车上(?:测|运行)|真车上(?:测试?|运行))|(?:需要|要用|要求|必须|得在)(?:上|用|是|在)?(?:真车|实车)|(?:physical (?:car |vehicle )?(?:window movement|actuation|controls?)|(?:(?:on|in|using|with|test(?:ing)? (?:on|in)) (?:an? )?)?(?:real|physical|actual) (?:car|vehicle))\b/gi,
    'runtime',
    'vehicle',
  )
  consume(
    /(?:不要求|不需要|不支持|无需)(?:执行|运行|渲染|加载|支持)?\s*(?:JavaScript|js\b)(?:渲染|执行|加载)?(?:也行|也可以)?|\b(?:javascript|js) (?:rendering )?(?:is )?(?:optional|not required)/gi,
  )
  const clause = (raw, offset) =>
    input
      .slice(0, offset)
      .split(/[,，;；。!?]/)
      .at(-1) +
    raw +
    input.slice(offset + raw.length).split(/[,，;；。!?]/)[0]
  q = q.replace(money, (s, c1, a1, a2, c2, offset) => {
    const phrase = clause(s, offset)
    const token = parseCost(phrase, c1 || c2, a1 || a2)
    if (token) put('budget', token, offset, s.length)
    else put('pending', s, offset)
    return blanks(s)
  })
  q = q.replace(
    /不收费|免费(?:下载|获取|数据集?)?|零(?:成本|费用|预算)|\b(?:zero.cost|no.cost|free (?:of charge|download|data(?:set)?)|(?<![-\w])free(?![- ]?(?:of|form|text|response)))\b(?![-\s]*license)/gi,
    (s, offset) => {
      put('budget', costUnit(clause(s, offset)) + ':any:lte:0', offset)
      return blanks(s)
    },
  )
  consume(
    /(?:题集|数据集?)?(?:许可|授权)(?:尚未|未|待)(?:核实|确认|复核|明确|核对)|\b(?:unverified|unconfirmed|unclear) (?:data(?:set)? )?(?:licen[cs]es?|terms)\b|\b(?:data(?:set)? )?(?:licen[cs]es?|terms) (?:unverified|unconfirmed|unclear)\b/gi,
    'license',
    'unverified',
  )
  // A request to avoid additional approval for commercial evaluation
  // requires a positive grant. Unknown terms cannot satisfy it.
  consume(
    /(?:排除|不想要|不要|别给我|不考虑|不接受)?(?:商用|商业(?:用途|使用|评测|应用))(?:不需要?|不用|无须|无需|不必)(?:另行?|额外|另外|再|单独)?(?:获得?|取得|申请)?(?:许可|同意|授权|批准)|(?:排除|不要|别给我|不考虑|不接受)(?:(?:商用|商业(?:用途|评测|使用))|还)?(?:需要?|须|得|要)(?:另行?|单独|另外|额外|再)(?:获得?|取得|申请)?(?:商业)?(?:许可|同意|授权|批准)|(?:商用|商业(?:评测|用途))(?:还)?(?:需要?|得|要)(?:自己|另行?|单独|另外|额外|再)?(?:获得?|取得|申请)?(?:许可|同意|授权|批准)的?(?:先|都)?(?:排除|不要|不考虑)|\b(?:(?:do not|don['’]t) (?:give|show) me|skip|exclude|avoid) (?:(?:benchmarks|datasets|ones|those) (?:where|for which) )?commercial (?:use|evaluation) (?:requires?|needs?) (?:extra|additional|prior|separate) (?:permission|authorization|approval)|\bcommercial (?:use|evaluation) (?:(?:must be |is )?(?:allowed |permitted )?without|does not require|doesn't require|must not require) (?:extra|additional|prior|separate) (?:permission|authorization|approval)\b/gi,
    'license',
    'commercial',
  )
  // “Additional permission required” is a restriction. Keep this whole
  // phrase together before the generic license and cost rules below.
  consume(
    /(?:商用|商业(?:用途|使用|评测|应用))(?:需要?|须|必须|要求)(?:另行?|单独|另外|额外|事先)?(?:获得?|取得|申请)?(?:许可|同意|授权|批准)|\b(?:(?:(?:where|for which) )?commercial (?:use|usage|evaluation|applications?|purposes?) (?:needs?|requires?|is subject to) (?:an? )?(?:extra |additional |prior |separate )?(?:permission|authorization|approval|licen[sc]e)|(?:separate|additional|prior) (?:commercial (?:use )?)?(?:permission|approval|authorization) (?:is )?required for commercial (?:use|evaluation))\b/gi,
    'license',
    'approval',
  )
  // An upstream link or a repository license is not enough to infer the
  // permitted use of the data. Check the policy of the selected path.
  consume(
    /(?:数据集?|题集|语料)(?:许可|授权)(?:无所谓|不限|不要求|没要求|无需明确|可有可无)|(?:不要求|不需要|无需|不必)(?:有|提供)?(?:明确的?)?(?:数据集?|题集|语料)?(?:许可|授权)(?!费)|\b(?:data(?:set)?|corpus) licen[cs]es? (?:are |is )?(?:optional|not (?:required|necessary|needed))\b|\b(?:do not|don['’]t) (?:need|require) (?:a |an )?(?:clear|explicit) (?:dataset|data) licen[cs]e\b/gi,
  )
  consume(
    /(?:数据集?|语料|题集|题库)(?:使用)?(?:授权|许可)(?=\s*(?:(?:和|与|以及|、|及|,)\s*)?(?:全|都|均|必须|要|需要|得)*有(?:的|且|$|\s|,))|(?:有|提供|具备)?(?:明确|清晰|清楚)(?:的)?(?:数据集?|语料|题集|题库)(?:使用)?(?:授权|许可|用途限制)(?:条款)?|(?:数据集?|题集|语料)(?:的)?(?:使用)?(?:许可|授权|用途限制)(?:要|必须|得|需要|是|很)?(?:明确|清楚|清晰)|(?:(?:必须|只要|要求|需要|要找)(?:有|提供)|(?:有|提供|带)(?=(?:数据集?|题集|语料)?(?:许可|授权)(?:的|和|与|及|跟|或|、|,|$|\s)))(?:明确的?)?(?:数据集?|题集|语料)?(?:许可|授权)(?!(?:的)?(?:信息|资料|依据|说明|条款|费|名称|未|尚|再))|\b(?:(?:clearly specified|clear|explicit|known) (?:data(?:set)?|corpus) (?:use )?(?:licen[cs]es?|rights|terms|restrictions)|(?:with|must have|need|have|require|include) (?:an? )?(?:data(?:set)?|corpus) (?:use )?(?:licen[cs]es?|terms)(?! (?:tag|field|names?|metadata|details|information))|(?<=datasets? with )(?:clear|explicit) (?:terms|restrictions|licen[cs]es?)|(?:dataset|data) (?:use )?(?:licen[cs]es?|terms|restrictions) (?:must be|are|needs? to be) (?:clear|explicit|specified))\b/gi,
    'documented',
    'usageScope',
  )
  consume(
    /(?:历史|过往)(?:开销|成本|费用)(?:样例|示例|记录|估算)?|\bhistorical (?:costs?|prices?|pricing)\b/gi,
    'pricing',
    'historical',
  )
  consume(/费用(?:示例|样例)|\b(?:cost examples?|cost estimates?)\b/gi, 'pricing', 'estimate')
  consume(
    /(?:有|已披露|已公开|提供)(?:评测)?工作量(?:说明|依据|资料|数据)?|(?:documented|published) workload\b/gi,
    'documented',
    'volume',
  )
  consume(
    /(?:有|已披露|已公开|提供)(?:代码|仓库)许可(?:说明|资料|依据)?|(?:documented|published) (?:repository|code) licen[cs]es?\b/gi,
    'documented',
    'repository',
  )
  consume(
    /(?:有|已披露|已公开|提供)(?:数据)?(?:许可|授权)(?:说明|信息|条款|资料|依据)|(?:documented|published) (?:data )?(?:licen[cs]es?|terms)\b/gi,
    'documented',
    'license',
  )
  consume(
    /(?:有|已披露|提供)(?:运行(?:环境)?(?:或判分)?|判分)(?:说明|信息|资料|依据)|(?:documented|published) (?:runtime|grading|setup)\b/gi,
    'documented',
    'runtime',
  )
  consume(
    /(?:有|已披露|提供)(?:评测|运行)?(?:费用|价格|成本)(?:说明|信息|资料|依据|估算)|(?:documented|published) (?:costs?|prices?|charges?|pricing)\b/gi,
    'documented',
    'price',
  )
  consume(
    /(?:CC[ -]?BY(?:[ -]?(?:NC|ND|SA)){0,2}[ -]?[34](?:\.0)?|CC[ -]?0(?:[ -]?1\.0)?|(?:Apache|GPL)[ -]?v?[23](?:\.0)?|BSD[ -]?3[ -]?Clause|ODC-BY|C-UDA|OpenRAIL|(?<![a-z0-9])MIT(?![a-z0-9]| university| team| researchers?))/gi,
    'licenseName',
    (s) => normalizeLicense(s) || s,
  )
  // Inspect the permission claim separately. A list recognizer may mask
  // “code” or “scorer” below before the general open-source rule sees it.
  for (const m of q.matchAll(
    /开源(?:的)?(?:评测|运行|评估)?(?:源代码|代码(?!库|仓|项目|片段|生成|理解|修复|补全)|评分器|评分脚本)|(?:源)?代码(?:要|必须|是)?开源|\bopen[ -]source (?:evaluation |benchmark |source )?(?:code|grader|scorer|grading script|scoring script)s?\b|\bcode (?:must be |is )?open[ -]source\b/gi,
  )) {
    put('documented', 'openCode', m.index, m[0].length)
  }
  consume(
    /(?:必须|需|要|有|提供|带|附带)(?:有|提供|带)?(?:公开的?)?数据(?:集)?(?:和|与|及|、|有|跟|还有)(?:公开的?)?(?:源)?代码(?!库|理解|修复|生成)|\b(?:with|include|provide|need|have|require) (?:public )?(?:datasets?|data) (?:and|&) (?:source )?code\b/gi,
    'available',
    ['questions', 'code'],
  )
  // The ranking guard reads the original phrase independently. Avoid
  // treating the tail of 没有标注 as a request for open gold labels.
  consume(/(?:没(?:有)?|未提供|不带)(?:任何|人工|现成的)?(?:相关性)?(?:标注|标签|金标|标准答案|参考答案)/gi)
  q = parseMaterials(q, input, put)
  // Only interpret a repository as a required resource when it is
  // explicitly requested. Repository repair itself is a separate task.
  consume(
    /(?:需(?:要)?|必须要?|想要|得|要求|希望|可|能)(?:能|可)?(?:有|看到|拿到|获取|提供|下载|访问)?(?:公开的?|项目|官方|评测|评估|实现)?(?:源)?代码仓库(?!中的?|里|内|级|问题|修复|补丁|漏洞|故障|的?\s*(?:issue|bug))|(?:提供|附带|有公开的?)(?:项目|评测|官方)?(?:源)?代码仓库|\b(?:with|must (?:have|include|provide)|needs?|requires?) (?:an? |the )?(?:public |official )?(?:evaluation |benchmark |source )?code repo(?:s|sitor(?:y|ies))?\b/gi,
    'documented',
    'codeRepo',
  )
  consume(
    /(?:有|带|附|提供|给出|要|需要|必须|需)(?:官方|公开|可用)?(?:参考|标准|正确)?(?:答案|标注|标签)(?!质量|问题|是否|支持|准确|生成|分类|预测|提取)|\b(?:include|includes|provide|provides|with|want|need|require|requires|have) (?:the |public )?(?:reference |gold |ground[ -]truth )?(?:answers|labels)\b/gi,
    'available',
    'answers',
  )
  consume(
    /(?:有|带|附|提供|给出|要|需要|必须|需|下载|拿到|获取)(?:官方|公开|可用)?(?:评测|打分|评分|判分)(?:脚本|程序|器|代码)|\b(?:include|includes|provide|provides|with|want|need|require|requires|have) (?:a |the |an? open |public )?(?:scorers?|graders?|scoring scripts?|grading scripts?|scoring code|grading code)\b/gi,
    'available',
    'scorer',
  )
  consume(
    /(?:同时)?(?:有|提供|需要|包含)(?:原题|题目|试题|语料)\s*[、和与及，]\s*(?:有|提供|需要|包含)?(?:参考|标准)?(?:答案|标签|标注)\s*[、和与及，]\s*(?:有|提供|需要|包含)?(?:评分|判分|打分)(?:器|脚本|程序)/gi,
    'available',
    ['questions', 'answers', 'scorer'],
  )
  consume(
    /(?:提供|公开|可下载)(?:官方)?(?:原题|题目|试题|语料)|有(?:原题|题目|试题)(?=$|[,、]|和|与|及|的)|\b(?:include|includes|provide|provides|with|need|require|requires|have) (?:the )?(?:original |test )?(?:questions|items)\b/gi,
    'available',
    'questions',
  )
  consume(
    /(?:提供|有|带|附带|公开|开放)(?:官方)?(?:源)?代码(?:和|及|与|、)(?:参考|标准)?答案|(?:public|open|include|with) (?:source )?code and (?:reference )?answers/gi,
    'available',
    ['code', 'answers'],
  )
  consume(
    /(?:有|附|带|提供|给出)(?:官方|可用|完整)?(?:评测|评估|运行|实现)?(?:源)?代码(?!库|仓|块|片段|许可|生成|理解|修复|补全|任务|执行)|\b(?:with|include|includes|need|requires?|provide|provides|must have|must provide|must include) (?:official |the |working |evaluation )?(?:source )?code\b(?! (?:blocks?|snippets?|&|and|search|retrieval|reasoning|editing|understanding|generation|review|execution|completion|repair|benchmarks?|tests?|tasks?))/gi,
    'available',
    // Bare code in an extraction request can mean page content. Explicit
    // "source code", "评测代码", etc. remain material requirements.
    (s) =>
      webPage &&
      /^(?:(?:有|带)代码|with code)$/i.test(s) &&
      /(?:网页|页面|文章|html).{0,6}(?:里|中|上|内|含|带)有?代码|还原|保留|原样|抽出|提取|代码块|(?:preserve|retain|extract|keep)\w*|code (?:blocks?|snippets?)/i.test(
        input,
      )
        ? null
        : 'code',
  )
  consume(
    /(?:有|需|要|提供)?(?:公开|开源|开放|可下载)(?:的)?(?:评测|运行|评估)?(?:源)?代码|(?:源)?代码(?:要|必须|是)?(?:开源|公开|开放|可得|可下载)|\b(?:open(?:[ -]source)?|public(?:ly available)?|downloadable) (?:evaluation |benchmark |source )?code\b|\bcode (?:must be |is )?(?:public|open[ -]source|available)\b/gi,
    'available',
    'code',
  )
  consume(
    /(?:原题|题目|试题|语料)(?:和|与|及|、|跟)(?:参考|标准)?(?:答案|标注)(?:都|均|全部)?(?:要|必须|得|需|需要)?(?:公开|开放|可下载|可得)|(?:公开|开放|提供)(?:原题|题目|试题)(?:和|与|及|、)(?:参考|标准)?(?:答案|标注)|(?:questions|items|corpus) and (?:reference |gold )?(?:answers|labels) (?:(?:must|should|need to) be |are )(?:open|public|downloadable|available)/gi,
    'available',
    ['questions', 'answers'],
  )
  consume(
    /(?:提供|公开|有)(?:开放|公开)?(?:题目|试题|语料)(?:与|和|及|、)(?:参考)?(?:答案|标注)(?:均)?(?:公开|可下载|可得)?|(?:题目|试题|语料)(?:与|和|及|、)(?:参考)?(?:答案|标注)(?:均|全部|都)?(?:公开|可下载|可得)|(?:public|open|downloadable) (?:questions|items|corpus) and (?:reference )?(?:answers|labels)/gi,
    'available',
    ['questions', 'answers'],
  )
  consume(
    /(?:公开|开放)(?:参考)?(?:答案|标注)|(?:答案|标注)(?:公开|可下载|可得)|(?:open|public|downloadable) (?:answers|labels)/gi,
    'available',
    'answers',
  )
  consume(
    /(?:公开|开放)(?:原题|题目|试题|语料)|(?:原题|题目|试题|语料)(?:公开|可下载|可得)|(?:open|public|downloadable) (?:questions|items|corpus)/gi,
    'available',
    'questions',
  )
  consume(
    /(?:开源|开放|公开)(?:的)?(?:评分器|评分脚本)|(?:open|public|open[ -]source) (?:grader|scorer|scoring script|grading script)s?/gi,
    'available',
    'scorer',
  )
  consume(
    /(?:预算|费用|成本|budget|cost|price)\s*(?:(?:上限|最多|低于|小于|限制|不超过|为|是|在|under|below|of|less than|up to|[=:<>≤≥])\s*){0,2}(?:\d+(?:\.\d+)?(?:[Kk万千元])?|[一二两三四五六七八九十百千万]+(?:元|美元))/gi,
    'pending',
    (s) => s.trim(),
  )
  // Statements about the user's intended research use do not require
  // a commercial grant. Keep explicit license restrictions searchable.
  consume(
    /(?:不要求|不需要|无需|不用|没必要)(?:必须)?(?:允许|支持|提供|能|可)?(?:商用|商业(?:授权|许可|用途|使用))|(?:我(?:们)?|自己|本次|项目)?不(?:做|打算|用于|会|要|用来)?(?:商用|商业(?:用途|使用|项目)?)|(?:只做|纯做?|仅做)(?:学术|科研|研究)(?:研究)?(?!用)|\b(?:(?:i|we) (?:do not|don['’]t|won['’]t|will not) (?:need|require|plan to use|use) (?:it |this )?(?:for )?(?:a )?commercial(?:ly| use| rights| licen[sc]e| purposes?)?|(?:no )?commercial (?:licen[sc]e|rights|use) (?:is |are )?not (?:needed|required|necessary)|no commercial (?:rights|licen[cs]e) (?:needed|required)|(?:we |i )?only do research)\b/gi,
  )
  consume(
    /(?:商用|数据)许可(?:是什么|如何|情况)|商用(?:可以吗|行吗)|(?:能否|是否(?:可以?|允许|支持)?|可否)商用|(?:does|can|may) (?:it |i |we )?(?:allow |be used for )?commercial use(?:\?)?/gi,
  )
  consume(
    /(?:无须|无需|不(?:需要|要求|限))\s*(?:可|能)?商用|commercial use (?:is )?(?:optional|not required)|(?:non[- ]?commercial|research.only) (?:is )?(?:ok|fine|acceptable)/gi,
  )
  consume(
    /(?:仅限|限于|只允许|仅允许)?(?:非商业|非商用)(?:用途|使用|许可)?|(?:禁止|不能|不可|不得|不允许|不支持)(?:用于)?(?:商业(?:用途|使用)?|商用)|(?:明确要求|要求)?(?:限|仅供|仅限|仅)?(?:学术|科研|研究)(?:用途|使用|专用)|\b(?:not (?:for )?commercial(?: use| purposes)?|(?:for )?non[ -]?commercial(?: academic)?(?: research)?(?: use)?(?: only)?|(?:academic|research)[ -](?:only|use only)|no commercial use|commercial use (?:is )?(?:not allowed|prohibited))\b/gi,
    'license',
    'research',
  )
  consume(/商用(?:需(?:要)?|须)(?:另行?|单独)?申请|separate commercial permission/gi, 'license', 'approval')
  consume(
    /(?:允许|可以?|支持|准许|能够?|用于|具有)?(?:商用|商业(?:用途|评测|使用|许可|授权|应用|项目|场景|化))|commercial(?:ly)?[ -](?:use|usage|rights?|licen[cs]\w*|permitted|allowed|usable|applications?|evaluations?|purposes?|friendly)|\bcommercial\b/gi,
    'license',
    'commercial',
  )
  // A single negation can govern both network access and model grading.
  // A missing data license must never be inferred from repository terms.
  consume(
    /(?:数据集?|题集|语料|题库)(?:得|要|必须|也)?(?:是)?开源|开源(?:的)?(?:题库|数据集?|题集|语料)|\bopen[ -]source (?:datasets?|data|corpora|test sets?)\b/gi,
    'pending',
    (s) => s.trim(),
  )
  consume(
    /开源(?!项目|代码库|仓库|软件项目)|(?<![a-z])open[ -]source(?![ -](?:projects?|repositories|repos?|software|models?)\b)/gi,
    'documented',
    'openCode',
  )
  consume(
    /(?:不|无法|不准|不能)(?:出网|连外网)|(?:禁止|不能|不准|不得)(?:有|使用|访问|调用|依赖)?(?:外部|外网|云端|第三方)\s*(?:服务|接口|API)|\b(?:without|no|cannot use|can't use) (?:any )?(?:external|remote|outbound) (?:network |api )?(?:calls?|requests?|services?|connections?)\b/gi,
    'access',
    'offline',
  )
  consume(
    /(?:不要求|不一定要|无需)(?:是)?(?:中国|美国)团队|(?:发布地|发布国|出品方|地区|语种|语言|评测语言|任务语言)(?:都)?(?:不限|无所谓)|(?:不限|任意)(?:评测语言|语言|发布地|发布国|出品方|地区|语种)/gi,
  )
  consume(
    /(?:数据|内容|文档|材料|请求|样本|文本|文件|信息|对话|问题|语料)(?:绝对|都)?(?:一律)?(?:不能|不得|禁止|不许|不准|不允许)(?:发给外部|发出去|离开(?:内网|本地|公司)|外发|外传|上传|出网)|(?:所有|全部)?数据(?:都|必须)?(?:要|得)?(?:留在|保留在)(?:本地|内网)|\b(?:without (?:sending|uploading|sharing) (?:any |my |our )?(?:data|files?|documents?|requests?)(?: outside(?: (?:my|the|our) (?:network|company|organization))?| to (?:a |an )?(?:third party|external (?:api|server)))?|(?:my |our )?(?:data|files?) (?:must|has to|have to|needs? to) (?:stay|remain) (?:local(?:ly)?|on[ -]premises|inside (?:my|our) network)|(?:data|files?) (?:cannot|can't|must not) leave (?:my |our |the )?(?:network|machine|device))\b/gi,
    'access',
    'offline',
  )
  consume(
    /(?:联网|上网|连接外网)(?:也|都|也都)(?:行|可以|没问题|可以接受|无所谓)|\b(?:internet access|a connection|online) (?:is |would be )?(?:also )?(?:fine|ok(?:ay)?|acceptable)\b/gi,
  )
  consume(
    /(?:误唤醒(?:率)?|误触发率|防误唤醒|(?:儿童|小孩(?:子)?|孩子|童声)(?:的)?(?:声音|语音|唤醒)|童声(?=.{0,8}唤醒)|(?:小孩|儿童)(?:子)?(?:说话|的声音)?的?(?=车载|车内|唤醒))|\b(?:accidental (?:activation|trigger)s?|false (?:wake[ -]?ups?|activation|alarm)s?(?: rate)?|(?:child(?:ren)?|kids?)(?:['’]s)? (?:voices?|speech))\b/gi,
    'pending',
    (s) => s.trim(),
  )
  consume(
    /(?:不能|不准|不许|不接受|不允许|没有|不得|禁止|不用|无需|不想|不需要)(?:有|使用|付费|额外|依赖|调用|用|借助)?(?:任何)?(?:外部依赖|付费\s*(?:接口|API|服务)|外部工具|第三方工具)|(?:没|没有)预算(?:买|用|付)?\s*(?:API|接口)|\b(?:no|without|cannot use|can't use) (?:any )?(?:paid (?:services?|apis?|api calls?)|external (?:tools?|dependencies)|third.party tools?)\b/gi,
    'pending',
    (s) => s.trim(),
  )
  // A network policy is often stated as the state of the host instead
  // of as an explicit request. Keep "not blocked" and "不能断网" distinct.
  consume(
    /(?:不能|不准|禁止|不得|不许)断网|\b(?:must|has to|needs? to) (?:stay|remain) online\b/gi,
    'access',
    'online',
  )
  consume(
    /(?:上不了网|连不上(?:外网|互联网|网络|网)|不通(?:外网|公网|互联网)|网断了|封闭(?:式)?内网|(?:内外网|内网|网络)隔离(?:环境)?|(?:网络|外网|互联网|联网|公网)(?:被|已|都被|已经被?)?(?:关(?:闭|掉|了)|禁(?:止|用)|封(?:住|锁|掉|了)|不可用|不通|断开)|(?:关掉|关闭|封锁|切断)(?:了)?(?:网络|外网|互联网|公网))/gi,
    'access',
    'offline',
  )
  consume(
    /\b(?:(?:internet|network(?:ing)?|wi[ -]?fi)(?: access| connections?| connectivity)? (?:(?:is|was|has been|must be) )?(?:blocked|disabled|disconnected|unavailable|forbidden|prohibited|turned off|switched off|off|not (?:allowed|available|permitted))|(?:internet|network) access (?:isn['’]t|wasn['’]t) (?:allowed|available|permitted)|(?:isn['’]t|is not|not) connected to (?:the )?(?:internet|network)|(?:can['’]t|cannot|can not|not allowed to|must not|unable to) (?:access|reach|use) (?:the )?(?:internet|network)|(?:no|without) any (?:internet|network)(?: access| connections?)?|disconnected (?:host|device|laptop|computer|from wi[ -]?fi)|(?:block(?:s|ed)?|disable[sd]?|turn off|switch off) (?:all |the )?(?:outbound |external )?(?:network(?:ing)?|internet)(?: access| connections?)?)\b/gi,
    'access',
    'offline',
  )
  const disconnected =
    /(?:连接|访问|使用|用)?(?:联网|出网|外网|上网|网络|互联网)|(?:(?:an? |the )?(?:internet|network)(?: access| connections?)?)/i
      .source
  const grading =
    /(?:依赖|使用|调用|让|用)?\s*(?:大语言模型|大模型|模型|LLM|AI)\s*(?:来|做|作为|当)?(?:裁判|打分|判分|评分)|(?:using )?(?:an? )?(?:LLM|AI|model)(?:[ -]as[ -](?:an?[ -])?)?[ -]?(?:judges?|graders?|scoring|grading)/i
      .source
  const join = /\s*(?:或(?:者)?|和|与|以及|及|、|也不能|也不用|and|nor|or)\s*/i.source
  const negative =
    /(?:不用|不需要|不允许|无需|不要|不想|不能|不准|不许|不|禁用|禁止|避免)(?:依赖|用|使用|让)?|\b(?:no|without|neither|must not use|do not use|cannot use|can['’]t use) /i
      .source
  const pair = (a, b) => '(?:' + a + ')' + join + '(?:' + b + ')'
  q = q.replace(
    new RegExp(
      '(?:' + negative + ')(?:' + pair(disconnected, grading) + '|' + pair(grading, disconnected) + ')',
      'gi',
    ),
    (s, offset) => {
      put('access', 'offline', offset, s.length)
      put('runtime', 'rules', offset, s.length)
      return blanks(s)
    },
  )
  consume(
    /(?:不需(?:要)?|不用|无需|禁止|不依赖|不允许|不能|无)\s*(?:调用|使用)?\s*(?:外部|第三方)?\s*API\s*(?:和|或|及|[、,])\s*(?:大模型|LLM|AI|模型)\s*(?:判分|评分|裁判)/gi,
    'pending',
    (s) => s.trim(),
  )
  consume(
    /(?:不要|不想|不用|不能|不许|不依赖|无需|不需要|禁止|禁用|别)(?:再)?(?:让|拿|调用|使用|用|请)?(?:任何)?\s*(?:大语言模型|大模型|模型|LLM|AI|GPT)\s*(?:来|做|当|作|作为|充当|进行|负责)?(?:裁判|评委|判分|打分|评分|评审|给分)|\b(?:(?:no|avoid|without|don['’]t (?:want|use)|do not (?:want|use)|must not (?:use|require)) (?:using )?(?:an? )?(?:llm|model|gpt|ai)(?:[ -]based)?(?: as (?:the |an? )?| (?:to )?|[ -]as[ -]a[ -])(?:judge|grader|grading|scoring|score)s?|(?:llm[- ]?)?judge[- ]free)\b/gi,
    'runtime',
    'rules',
  )
  consume(
    /(?:不用|不需(?:要)?|无需|无|不要|不使用|禁止|禁用|免用?|不可用?)\s*(?:调用|使用)?\s*(?:大模型|模型|LLM|AI|GPT)?\s*(?:裁判模型|裁判|判分模型|模型评分|判分|评分)|(?:规则|确定性)(?:评分|判分)|\b(?:no|without(?: an?)?|doesn.t need|do not use|avoid)\s*(?:llm|model|ai|gpt)?[ -]?(?:as[ -]a[ -])?(?:judge|grader)s?\b|\b(?:rule.based|deterministic) (?:scoring|grading)\b|\bjudge-free\b/gi,
    'runtime',
    'rules',
  )
  consume(
    /(?:大模型|模型|LLM|AI|GPT)\s*(?:裁判|判分)|裁判模型|\b(?:llm|model|gpt|ai)[ -](?:as[ -]a[ -])?(?:judge|grader)s?\b/gi,
    'runtime',
    'judge',
  )
  consume(
    /(?:评分器?|判分|打分|评分脚本)\s*(?:仅需|只需|只要|仅用|用|只用|可用|可以用|要能用|能用|必须能用)?\s*CPU|CPU\s*(?:给.{0,10})?(?:判分|打分|评分器?)|(?:CPU[- ]?(?:only )?(?:scoring|grader|scorer)|(?:scor(?:er|ing)|grading) (?:(?:needs to|has to|must|can) run )?(?:on|with) (?:a )?CPU)/gi,
    'runtime',
    'cpuScore',
  )
  consume(
    /(?:无(?:需)?|不用|不需(?:要)?|没有|不依赖|不能用|不使用|不允许使用|拿不到|用不了|不要|无须|禁用|不支持)\s*(?:GPU|显卡)|(?:纯|只有|仅用|只用|只靠|仅需)?\s*CPU(?:[ -]?only)?|\b(?:no|without(?: an?)?|do not need|doesn.t require|(?:can['’]t|cannot|must not|don['’]t|do not) (?:use|need|have(?: access to)?)(?: an?)?)\s*GPUs?\b/gi,
    'runtime',
    'cpu',
  )
  consume(
    /(?:判分|评分|打分)\s*(?:不需(?:要)?|不用|无需|不调用|不依赖)\s*(?:外部|第三方|模型)?\s*API|(?:scoring|grading) (?:without|with no) (?:an? )?(?:external )?API/gi,
    'runtime',
    'localScore',
  )
  consume(
    /(?:不用|无需|不使用|不依赖|不要|不需要|禁止|不能用|没有|不装|无|no |without (?:an? )?|avoid )\s*(?:调用|使用)?\s*(?:外部|external )?(?:搜索工具|工具|容器|浏览器|API|Docker|tools?|containers?|browser|model calls?)/gi,
    'pending',
    (v) => v.trim(),
  )
  consume(
    /(?:不支持|不用|排除|不依赖|无需|without |no )\s*(?:macOS|Mac(?:Book)?|苹果芯片|ARM64|x86[_-]64|Apple Silicon|Linux|CUDA)|(?:macOS|Linux)\s*\d+(?:\.\d+)*/gi,
    'pending',
    (s) => s.trim(),
  )
  consume(/(?:苹果(?:自研)?芯片|Apple silicon|M[1-5]\s*Mac(?:Book)?|M系列\s*Mac)/gi, 'runtime', [
    'arm',
    'mac',
  ])
  consume(/macOS|(?<![a-z])Mac(?:Book)?(?![a-z])/gi, 'runtime', 'mac')
  consume(/Linux/gi, 'runtime', 'linux')
  consume(/x86[_-]64|amd64/gi, 'runtime', 'x86')
  // Keep an arm on the robot, even if "robot" is several words away.
  // Explicit architecture, OS and deployment cues still apply.
  const robot = /\b(?:robot(?:s|ics?)?|gripper|manipulation|robotic)\b/i.test(input)
  const architecture =
    !robot ||
    /\b(?:on|run on|support|require|with|using|under) (?:an? )?arm\b|\barm (?:build|chips?|architecture|processor|cpu|linux|mac|devices?)\b/i.test(
      input,
    )
  consume(architecture ? /\b(?:arm(?:64)?|aarch64)\b/gi : /\b(?:arm64|aarch64)\b/gi, 'runtime', 'arm')
  consume(
    /(?:(?:限|只用|只有|必须|要求|支持|兼容|能|在|用|only|on|require[sd]?)\s*)?(?<![A-Za-z0-9])(?:(?<!car )(?<!vehicle )(?<!cabin )(?<!shut the )(?<!close the )(?<!open the )Windows(?:\s*(?:10|11|Server))?|Ubuntu(?:\s*\d{2}\.\d{2})?|ROCm|CUDA(?:\s*\d+(?:\.\d+)?)?|NPU)(?![A-Za-z0-9])(?:上(?:运行|跑))?/gi,
    'pending',
    (s) => {
      if (
        wantsVehicle &&
        /^windows$/i.test(s.trim()) &&
        /\bwindows (?:are |can |will |have )?(?:open|clos|roll|mov|go |up|down|shut)|\b(?:rais\w*|lower\w*|roll\w*|shut|clos\w*|open\w*) (?:down |up )?(?:both |the |my |all |its )?windows\b/i.test(
          input,
        )
      )
        return null
      return s.trim()
    },
  )
  consume(
    /(?:不(?:支持|允许|可|能|需要)?(?:使用|装|用)?|不想用|免用|禁用|no |without )\s*(?:容器|Docker|Docker Desktop|虚拟机|containers?|VMs?|virtual machines?)/gi,
    'pending',
    (s) => s.trim(),
  )
  consume(
    /(?<![a-z0-9])(?:显存|内存|硬盘|存储|RAM|VRAM|disk|memory)?\s*(?:不超过|最多|仅有|上限|only|up to|at most|[<≤=])?\s*\d+(?:\.\d+)?\s*(?:[KMGT]i?B|[KMGT](?:\s*(?:的)?\s*(?:显存|内存|硬盘|存储|RAM|VRAM|disk|memory)|(?=[\s，,。；;]|$))|核(?:心)?|cores?)|(?:[AH][1-9]\d{1,2}|(?:RTX\s*)?[345]090)(?!\d)/gi,
    'pending',
    (v) => v.trim(),
  )
  consume(/Docker|容器(?:环境)?|\bcontainers?\b/gi, 'runtime', 'container')
  consume(/GPU|显卡/gi, 'runtime', 'gpu')
  consume(/需(?:要)?(?:使用)?外部工具|with external tools/gi, 'runtime', 'tools')
  consume(
    /(?:不(?:用|需要?|要求|一定要)|无需|不强制)(?:能|可|支持)?(?:商用|自测|自评|本地运行)|(?:联网|网络|互联网|线上|在线)(?:也)?(?:可以|均可|不限|都行)|(?:network|internet|online access|self[ -]?testing) (?:is )?(?:okay|ok|fine|optional|allowed)/gi,
  )
  consume(
    /(?:不能|禁止|拒绝|不许|不想|不准|不允许|别|不得|不能有)(?:连|连接|用|向|发送|使用|走)?(?:外网|网络|公网|出网|对外请求|外部连接)|(?:局域网|内网|本地)(?:内)?(?:独立|部署)?(?:跑|运行|测试|评估)|只能在(?:公司)?内网|\b(?:(?:no|without|never|avoid|no need for|not (?:need|require)|(?:don['’]t|doesn['’]t|do not|does not) (?:need|require)) (?:access to )?(?:the |an? )?(?:(?:external|outside|public|outbound) )?(?:internet|network|web|wi[ -]?fi)(?: access| connections?| connectivity)?|(?:can['’]t|cannot|must not|don['’]t|do not|may not) (?:go online|connect to (?:the )?(?:internet|network)|make (?:any )?(?:network|outbound|external) (?:calls?|requests?|connections?))|no calls? (?:out|to the internet)|disconnected from the internet)\b/gi,
    'access',
    'offline',
  )
  consume(
    /(?:不能|不让|不许|不准|不得|不允许|禁止|不方便|没法|无法|不想|不可以|无需|不用|不需要|不依赖|不接|不连|不走|不访问|别|拒绝)(?:使用|连|连接|接入|走|访问|上|用)?(?:出网|外网|联[网机]|连网|上网|公网|互联网)|(?:没(?:有)?|无)(?:外|公)?网(?:络|线)?(?:的|环境|也能|可用|条件|机器)?(?!页|站|址|上)|(?:内网|断网|离线|本机|本地)(?:上|内部|里|环境|机器|服务器|电脑)?(?:能|也能|可以|可|自己|独立|直接)?(?:部署|评测|运行|跑|执行|用)|纯本地|(?:数据|题目|文件|请求|样本)(?:不能|不得|禁止|不)(?:出(?:公司|网|内网|域)|外传|上传|发到外面)|\b(?:(?:entirely|fully|completely|all|strictly|purely) local|(?:run|test|evaluate|execute|deploy|work|operate)(?:s|d|ing)?(?: it| them| this| everything| entirely| fully| all| locally)? (?:locally|on (?:my|our|a) (?:own )?(?:computer|laptop|machine|local server))|no (?:outbound|external) (?:traffic|connectivity|connections?)|(?:no|without|can't use|cannot use|can’t use) (?:access to )?(?:the )?(?:wi[ -]?fi|internet|network|web access)|disconnected (?:machine|server|network)|on[ -]?prem(?:ises)?(?: only)?|air[ -]?gap(?:ped)?)\b/gi,
    'access',
    'offline',
  )
  consume(
    /(?:要|需|必须|得|允许|可以|能够|可)?(?:让我们)?(?:自己|自行)(?:来|动手|独立)?(?:跑|试跑|评测|测试|验证|评估|打分|判分|自测)|\b(?:run|score|evaluate|test) (?:it |this |the tests? )?(?:myself|ourselves|on (?:my|our) own)\b/gi,
    'access',
    'self',
  )
  consume(
    /(?:不(?:需(?:要)?|用|依赖|可|允许|要|能|得|可用)?|无需|无须|禁止|禁用|拒绝|断开|无)\s*(?:连接|接入|访问|使用|用|连)?(?:外网|互联网|联网|连网|网络|网(?!页|址|站))|用不了外网|(?:不能|无法|禁止|不允许|不需要|无需)上网|断网|离网|\bair[ -]?gapped\b|\b(?:no|without|does(?:n't| not) require|do(?:n't| not) need) (?:an? )?(?:external |public )?(?:network|internet|online)(?: access| connection)?\b|\b(?:internet|network) (?:access )?not (?:required|needed)\b/gi,
    'access',
    'offline',
  )
  // Resolve the positive form last. "Must not need an internet
  // connection" has already been consumed as an offline requirement.
  consume(
    /\b(?:requires?|needs?|must have) (?:the |an? )?(?:internet|network)(?: access| connection)?\b/gi,
    'access',
    'online',
  )
  consume(
    /(?:不需(?:要)?|不用|无需|不支持|不能|禁止|暂停|关闭|不接受)(?:正式|官方)?送评|(?:no|without) (?:official )?submissions?/gi,
    'pending',
    (v) => v.trim(),
  )
  consume(
    /(?:可|能|必须|允许|开放)(?:正式|官方)?送评|accepts? submissions|submissions? open/gi,
    'access',
    'submit',
  )
  consume(
    /(?:无需|不需(?:要)?|不用|免|无)(?:申请|注册|登录|付费)|(?:no|without) (?:an? )?(?:registration|log[- ]?in|application|sign[- ]?up|payment)/gi,
    'pending',
    (v) => v.trim(),
  )
  consume(
    /(?:必须|要求|仅限)\s*(?:全流程)?(?:在)?手机(?:上|端)(?:运行|跑|可用)|(?:支持|兼容|使用|必须|要求|only|requires?)\s*(?:Python|PyTorch|TensorFlow)\s*[vV]?\d+(?:\.\d+){0,2}/gi,
    'pending',
    (s) => s.trim(),
  )
  return q
}

// Explain why a nearby item is absent without altering any applied filters.
export function relatedConditions(state, hard, find) {
  // Do not call unrelated records "near matches" when the only
  // recognized part of the request was an environment or price.
  if (!hasSubject(state, hard)) return []
  const relevant = conditionKeys.filter(
    (k) => state.filters[k]?.length || (hard[k]?.length && !state.skip.includes(k)),
  )
  if (!relevant.length) return []
  const base = { ...state, filters: { ...state.filters }, skip: [...state.skip, ...relevant] }
  for (const k of relevant) delete base.filters[k]
  const near = find(base).filter((r) => ['bench', 'suite'].includes(r.type))
  const active = Object.fromEntries(Object.entries(hard).filter(([k]) => !state.skip.includes(k)))
  const blocked = near.map((r) => {
    const missing = relevant.filter((key) => {
      const narrow = (f) =>
        Object.fromEntries(Object.entries(f).filter(([k]) => k === key || !conditionKeys.includes(k)))
      return !usageMatches(r, narrow(active), narrow(state.filters))
    })
    return { r, missing }
  })
  return blocked
    .sort((a, b) => (a.missing.length || relevant.length + 1) - (b.missing.length || relevant.length + 1))
    .slice(0, 3)
}
