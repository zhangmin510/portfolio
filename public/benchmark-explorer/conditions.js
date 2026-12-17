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
    license: ['有许可资料', 'Data terms listed'],
    runtime: ['有运行或判分说明', 'Runtime or grading notes'],
    price: ['有费用依据', 'Charges or estimates'],
    volume: ['有工作量依据', 'Workload documented'],
    repository: ['有仓库许可', 'Repository terms listed'],
  },
  license: {
    commercial: ['允许商业评测（有条件）', 'Commercial evaluation with terms'],
    research: ['限研究或非商业用途', 'Research or noncommercial only'],
    approval: ['商用需另获许可', 'Separate commercial permission'],
    mixed: ['分项授权或条款有差异', 'Mixed terms or exclusions'],
    declared: ['仅有数据卡标注', 'Data card declaration only'],
    upstream: ['需另查上游许可', 'Upstream terms to check'],
    unverified: ['数据许可未核实', 'Dataset terms unverified'],
  },
  runtime: {
    rules: ['无需模型裁判', 'No model judge needed'],
    api: ['外部 API 使用说明', 'External API instructions'],
    simulation: ['仿真环境', 'Simulation'],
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
export const hasEvidence = (p, key) =>
  Object.hasOwn(conditionOptions.documented, key) &&
  Boolean(p[key]) &&
  !(key === 'license' && p.license.policy === 'unverified')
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
    documented: values((p) => Object.keys(conditionOptions.documented).filter((k) => hasEvidence(p, k))),
    license: values((p) => p.license?.policy),
    licenseName: values(licenseName),
    runtime: values((p) => p.runtime?.flags || []),
    pricing: values((p) => p.price && pricingTypes(p.price)),
  }
}
export function needsPath(f) {
  return conditionKeys.some((k) => f[k]?.length)
}
function pathMatch(r, p, f) {
  if (f.pending?.length) return false
  if (f.documented?.length && !f.documented.some((k) => hasEvidence(p, k))) return false
  if (f.licenseName?.length && !f.licenseName.includes(licenseName(p))) return false
  if (f.license?.length && !f.license.includes(p.license?.policy)) return false
  if (f.runtime?.some((flag) => !p.runtime?.flags.includes(flag))) return false
  if (f.pricing?.length && (!p.price || !pricingTypes(p.price).some((k) => f.pricing.includes(k))))
    return false
  if (f.budget?.some((token) => !fitsBudget(p.price, token))) return false
  if (f.access?.some((k) => !p.access.includes(k))) return false
  if (f.available?.length && !p.rows.some((i) => f.available.every((k) => r.availability[i]?.[k] === 'open')))
    return false
  if (f.langs?.length && !f.langs.includes('both') && !p.langs.some((l) => f.langs.includes(l))) return false
  if (f.region?.length && p.region && !p.region.some((code) => f.region.includes(code))) return false
  return true
}
export function eligiblePaths(r, ...sets) {
  return (r.paths || []).filter((p) => sets.every((f) => pathMatch(r, p, f)))
}
export function usageMatches(r, ...sets) {
  if (!sets.some(needsPath)) return true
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

export function isPreference(prefix) {
  const clause = prefix
    .split(/[，。；,;!?]|\b(?:but|and must)\b|但是?|必须|只(?:要|看)|仅限|需要|\brequir(?:e|ed)\b/iu)
    .at(-1)
  return /(?:优先|最好|首选|尽量|偏好|倾向|prefer(?:ably|red)?|ideally|nice to have)[^，,。]{0,26}$/i.test(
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

// Return the remaining query with consumed spans masked. Named resources and
// qualifiers can coexist without matching "commercial" in "noncommercial".
export function parseConditions(input, hard, pref) {
  let q = input
  const put = (key, value, index) => {
    const spec = isPreference(input.slice(0, index)) ? pref : hard
    const values = (spec[key] ??= [])
    if (!values.includes(value)) values.push(value)
  }
  const consume = (re, key, value) => {
    q = q.replace(re, (s, ...args) => {
      if (key) {
        const parsed = typeof value === 'function' ? value(s) : value
        for (const v of Array.isArray(parsed) ? parsed : [parsed]) put(key, v, args.at(-2))
      }
      return blanks(s)
    })
  }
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
    if (token) put('budget', token, offset)
    else put('pending', s, offset)
    return blanks(s)
  })
  q = q.replace(
    /不收费|免费(?:下载|获取|数据集?)?|零(?:成本|费用|预算)|\b(?:zero.cost|no.cost|free (?:of charge|download|data(?:set)?)|free(?!\s*(?:of|form|text|response)))\b(?![-\s]*license)/gi,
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
    /(?:公开|开放)(?:题目|试题|语料)|(?:题目|试题|语料)(?:公开|可下载|可得)|(?:open|public|downloadable) (?:questions|items|corpus)/gi,
    'available',
    'questions',
  )
  consume(
    /(?:开源|开放|公开)(?:的)?(?:评分器|评分脚本)|(?:open|public) (?:grader|scorer)s?/gi,
    'available',
    'scorer',
  )
  consume(
    /(?:预算|费用|成本|budget|cost|price)\s*(?:(?:上限|最多|低于|小于|限制|不超过|为|是|在|under|below|of|less than|up to|[=:<>≤≥])\s*){0,2}(?:\d+(?:\.\d+)?(?:[Kk万千元])?|[一二两三四五六七八九十百千万]+(?:元|美元))/gi,
    'pending',
    (s) => s.trim(),
  )
  consume(
    /(?:商用|数据)许可(?:是什么|如何|情况)|商用(?:可以吗|行吗)|(?:能否|是否(?:可以?|允许|支持)?|可否)商用|(?:does|can|may) (?:it |i |we )?(?:allow |be used for )?commercial use(?:\?)?/gi,
  )
  consume(
    /(?:无须|无需|不(?:需要|要求|限))\s*(?:可|能)?商用|commercial use (?:is )?(?:optional|not required)|(?:non[- ]?commercial|research.only) (?:is )?(?:ok|fine|acceptable)/gi,
  )
  consume(
    /(?:非商业|非商用)(?:用途|使用|许可)?|(?:禁止|不能|不可|不得|不允许|不支持)(?:用于)?(?:商业(?:用途|使用)?|商用)|(?:限|仅供|仅限)?(?:学术|科研|研究)(?:用途|使用|专用)|\b(?:non[ -]?commercial|(?:academic|research)[ -](?:only|use only)|no commercial use|commercial use (?:is )?(?:not allowed|prohibited))\b/gi,
    'license',
    'research',
  )
  consume(
    /商用(?:需(?:要)?|须)(?:另行?|单独)?(?:申请|许可|授权)|separate commercial permission/gi,
    'license',
    'approval',
  )
  consume(
    /(?:允许|可以?|支持|准许|能够?|用于|具有)?(?:商用|商业(?:用途|评测|使用|许可|授权|应用|化))|commercial(?:ly)?[ -](?:use|usage|rights?|licen[cs]\w*|permitted|allowed|usable|applications?|evaluations?|purposes?|friendly)|\bcommercial\b/gi,
    'license',
    'commercial',
  )
  consume(
    /(?:不需(?:要)?|不用|无需|禁止|不依赖|不允许|不能|无)\s*(?:调用|使用)?\s*(?:外部|第三方)?\s*API\s*(?:和|或|及|[、,])\s*(?:大模型|LLM|AI|模型)\s*(?:判分|评分|裁判)/gi,
    'pending',
    (s) => s.trim(),
  )
  consume(
    /(?:不用|不需(?:要)?|无需|无|不要|不使用|禁止|免用?|不可用?)\s*(?:调用|使用)?\s*(?:大模型|模型|LLM|AI|GPT)?\s*(?:裁判模型|裁判|判分模型|模型评分|判分|评分)|(?:规则|确定性)(?:评分|判分)|\b(?:no|without(?: an?)?|doesn.t need|do not use|avoid)\s*(?:llm|model|ai|gpt)?[ -]?(?:as[ -]a[ -])?(?:judge|grader)s?\b|\b(?:rule.based|deterministic) (?:scoring|grading)\b|\bjudge-free\b/gi,
    'runtime',
    'rules',
  )
  consume(
    /(?:大模型|模型|LLM|AI|GPT)\s*(?:裁判|判分)|裁判模型|\b(?:llm|model|gpt|ai)[ -](?:as[ -]a[ -])?(?:judge|grader)s?\b/gi,
    'runtime',
    'judge',
  )
  consume(
    /(?:评分器?|判分|打分|评分脚本)\s*(?:仅需|只需|仅用|用|只用|可用|可以用|无需)?\s*CPU|CPU\s*(?:给.{0,10})?(?:判分|打分|评分器?)|(?:CPU[- ]?(?:only )?(?:scoring|grader|scorer)|(?:scor(?:er|ing)|grading) (?:on|with) (?:a )?CPU)/gi,
    'runtime',
    'cpuScore',
  )
  consume(
    /(?:无(?:需)?|不用|不需(?:要)?|没有|不依赖|不能用|不使用|不允许使用|不要|无须|禁用|不支持)\s*(?:GPU|显卡)|(?:纯|只有|仅用|只用|只靠|仅需)?\s*CPU(?:[ -]?only)?|\b(?:no|without(?: an?)?|do not need|doesn.t require)\s*GPUs?\b/gi,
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
  consume(/\b(?:ARM(?:64)?|aarch64)\b/gi, 'runtime', 'arm')
  consume(
    /(?:(?:限|只用|只有|必须|要求|支持|兼容|能|在|用|only|on|require[sd]?)\s*)?(?:Windows(?:\s*(?:10|11|Server))?|Ubuntu(?:\s*\d{2}\.\d{2})?|ROCm|CUDA(?:\s*\d+(?:\.\d+)?)?|NPU)(?:上(?:运行|跑))?/gi,
    'pending',
    (s) => s.trim(),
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
    /(?:不要求|不必|无需|不用|不需(?:要)?|不强制)(?:可|能|支持)?离线|\boffline (?:is )?(?:optional|not required)\b/gi,
  )
  consume(
    /(?:不(?:需(?:要)?|用|依赖|可|允许|要|能|得|可用)?|无需|无须|禁止|禁用|拒绝|断开|无)\s*(?:连接|接入|访问|使用|用|连)?(?:外网|互联网|联网|连网|网络|网(?!页|址|站))|用不了外网|(?:不能|无法|禁止|不允许|不需要|无需)上网|断网|离网|\bair[ -]?gapped\b|\b(?:no|without|does(?:n't| not) require|do(?:n't| not) need) (?:an? )?(?:external |public )?(?:network|internet|online)(?: access| connection)?\b|\b(?:internet|network) (?:access )?not (?:required|needed)\b/gi,
    'access',
    'offline',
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
