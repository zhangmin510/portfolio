import search from './search.js'
import globalData from './global.js'
import fields from './fields.js'
import ecosystem from './ecosystem.js'
import adoption from './adoption.js'

export const domains = {
  search: ['搜索与信息检索', 'Search & retrieval'],
  knowledge: ['知识与推理', 'Knowledge & reasoning'],
  math: ['数学与科学', 'Math & science'],
  code: ['编程与软件工程', 'Code & engineering'],
  agents: ['Agent 与工具调用', 'Agents & tools'],
  language: ['语言与指令遵循', 'Language & instructions'],
  vision: ['多模态理解', 'Multimodal'],
  creative: ['内容与创意生成', 'Creative generation'],
  context: ['长上下文与记忆', 'Context & memory'],
  factual: ['事实性与可信度', 'Factuality'],
  safety: ['安全与对齐', 'Safety & alignment'],
  industry: ['行业与专业能力', 'Professional skills'],
  audio: ['语音与音频', 'Speech & audio'],
  robotics: ['具身智能', 'Embodied AI'],
}
export const types = {
  all: ['全部探索', 'Explore'],
  bench: ['基准与套件', 'Benchmarks'],
  index: ['指数', 'Indices'],
  board: ['榜单', 'Leaderboards'],
  platform: ['平台与机构', 'Platforms & labs'],
  saved: ['我的收藏', 'Saved'],
  topic: ['专题', 'Topics'],
}
export const kind = {
  bench: ['基准', 'Benchmark'],
  suite: ['套件', 'Suite'],
  index: types.index,
  board: types.board,
  platform: ['平台', 'Platform'],
}
export const method = {
  self: ['可自测', 'Self-test'],
  offline: ['可离线', 'Offline'],
  online: ['需联网', 'Online required'],
  partial: ['部分公开', 'Partial'],
  submit: ['可送评', 'Submissions open'],
  apply: ['需申请', 'By request'],
  reference: ['仅供参考', 'Reference'],
  private: ['含隐藏题', 'Hidden items'],
  closed: ['送评已关闭', 'Submissions closed'],
  translated: ['翻译版', 'Translated'],
}
export const status = {
  active: ['持续维护', 'Maintained'],
  fixed: ['稳定版本', 'Stable'],
  review: ['待复核', 'Review needed'],
  archived: ['已归档', 'Archived'],
  replaced: ['已被替代', 'Superseded'],
  unknown: ['未核实', 'Unverified'],
}
export const target = {
  model: ['模型', 'Model'],
  agent: ['智能体', 'Agent'],
  product: ['产品', 'Product'],
  api: ['搜索服务', 'Search API'],
  retriever: ['检索器', 'Retriever'],
  reranker: ['重排模型', 'Reranker'],
  robot: ['机器人', 'Robot'],
}
export const role = {
  vendor: ['厂商采用', 'Vendor'],
  third: ['第三方评测', 'Third party'],
  submission: ['官方送评', 'Submitted'],
}
export const topics = {
  ner: ['命名实体识别', 'Named entity recognition'],
  retrieval: ['检索召回', 'Retrieval'],
  rerank: ['重排', 'Reranking'],
  web: ['网页查证', 'Web search'],
  qa: ['问答', 'QA'],
  wide: ['广度搜索', 'Wide search'],
  report: ['研究报告', 'Research reports'],
  rag: ['检索增强生成', 'RAG'],
  'search-api': ['搜索服务', 'Search APIs'],
  repo: ['仓库修复', 'Repository repair'],
  function: ['函数生成', 'Function synthesis'],
  'us-history': ['美国史', 'US history'],
  'gov-report': ['政府报告', 'Government reports'],
  summary: ['摘要', 'Summarization'],
  customer: ['客服', 'Customer service'],
  multilingual: ['多语言', 'Multilingual'],
  'image-qa': ['看图问答', 'Visual QA'],
  science: ['科学问答', 'Science'],
  arithmetic: ['算术', 'Arithmetic'],
  instruction: ['指令遵循', 'Instruction following'],
  chart: ['图表', 'Charts'],
  bias: ['偏见', 'Bias'],
  health: ['医疗', 'Health'],
  speech: ['语音识别', 'ASR'],
  'text-image': ['文生图', 'Text to image'],
  manipulation: ['机器人操作', 'Manipulation'],
  desktop: ['桌面操作', 'Desktop'],
  'function-call': ['函数调用', 'Function calling'],
  general: ['综合能力', 'General'],
  catalog: ['目录', 'Directory'],
}
export const regions = {
  global: ['全球通用', 'Global'],
  SEA: ['东南亚', 'Southeast Asia'],
  EU: ['欧盟', 'EU'],
  Africa: ['非洲', 'Africa'],
}
export const langs = {
  both: ['中英均有', 'Both EN and ZH'],
  zh: ['中文', 'Chinese'],
  en: ['英文', 'English'],
}
export const group = (r) => (r.type === 'suite' ? 'bench' : r.type)
export const normal = (s) =>
  String(s || '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/τ/g, 'tau')
    .replace(/[^\p{L}\p{N}]/gu, '')
const order = [
  'browsecomp-zh',
  'swe-bench-verified',
  'mmlu',
  'widesearch',
  'mmmu',
  'gpqa',
  'tau2-bench',
  'browsecomp',
  'ceval',
  't2reranking',
  'govreport',
  'sea-helm',
  'mmbench',
  'deepresearch-bench',
  'beir',
  'osworld',
  'humaneval',
]
export const records = [...search, ...globalData, ...fields, ...ecosystem]
  .map((r) => {
    let uses = [...(r.uses || []), ...(adoption[r.id] || [])]
    uses = uses
      .filter(
        (u, i) =>
          uses.findIndex(
            (v) => v.kind === u.kind && v.name === u.name && v.version === u.version && v.url === u.url,
          ) === i,
      )
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    return { status: 'unknown', ...r, uses, order: order.includes(r.id) ? order.indexOf(r.id) : 100 }
  })
  .sort((a, b) => a.order - b.order)
export const byId = new Map(records.map((r) => [r.id, r]))
export const unique = (a) => [...new Set(a)]
const countryNames = ['zh', 'en'].map((l) => new Intl.DisplayNames([l], { type: 'region' }))
const languageNames = ['zh', 'en'].map((l) => new Intl.DisplayNames([l], { type: 'language' }))
for (const r of records) {
  for (const code of [...r.country, ...r.region]) regions[code] ??= countryNames.map((n) => n.of(code))
  for (const code of r.langs) langs[code] ??= languageNames.map((n) => n.of(code))
}
export function evidence(r, f = {}) {
  return r.uses.filter(
    (u) =>
      (!f.role?.length || f.role.includes(u.kind)) &&
      (!f.user?.length || f.user.includes(u.name)) &&
      (!f.by?.length || f.by.includes(u.by)),
  )
}
export function countUses(r, f = {}, kind = 'vendor') {
  return unique(
    evidence(r, f)
      .filter((u) => u.kind === kind)
      .map((u) => u.family || normal(u.name).replace(/^(claude|gpt|gemini).*/, '$1')),
  ).length
}
const patterns = [
  ['tasks', 'speech', /语音识别|speech recognition|^asr$/i],
  ['tasks', 'ner', /命名实体识别|named entity recognition/i],
  ['tasks', 'chart', /图表问答|图表理解|chart reading/i],
  ['tasks', 'desktop', /电脑操作|桌面操作|computer use|desktop automation/i],
  ['tasks', 'gov-report', /政府报告|government reports?|gao reports?/i],
  ['tasks', 'us-history', /美国(本土)?历?史|(?:u\.?s\.?|american|united states) history/i],
  [
    'tasks',
    'repo',
    /仓库.{0,12}(修复|补丁|issue)|issue.{0,6}修复|repo(sitory)?.{0,25}(repair|fix|issue)|fix(ing)? .{0,20}(bugs?|issues?)/i,
  ],
  ['tasks', 'function', /函数(补全|生成)|function (completion|synthesis)/i],
  ['tasks', 'rerank', /重排|候选段落|排序列表|rerank|re-rank/i],
  ['tasks', 'retrieval', /召回|固定语料检索|document retrieval/i],
  ['tasks', 'wide', /搜全|搜齐|找齐|广度搜索|wide search/i],
  ['tasks', 'report', /研究报告|深度研究|research reports?|deep research benchmark/i],
  ['tasks', 'search-api', /搜索\s*(服务|api)|search (api|provider)/i],
  ['tasks', 'rag', /\brag\b|检索增强/i],
  ['tasks', 'customer', /客服|customer service/i],
  ['tasks', 'web', /多步查证|网页查证|联网搜索|网上查证|hard.to.find|web.search|联网问答/i],
  ['tasks', 'summary', /摘要|summari[sz]/i],
  ['tasks', 'function-call', /函数调用|function call/i],
  ['tasks', 'instruction', /指令遵循|格式约束|instruction following/i],
  ['domains', 'search', /搜索|检索|search|retrieval/i],
  ['domains', 'code', /编程|软件工程|代码|coding|programming/i],
  ['domains', 'context', /长文|长上下文|long.context/i],
  ['domains', 'math', /数学|科学问答|mathematics|^math$|^science$/i],
  ['domains', 'vision', /多模态|图表理解|multimodal/i],
  ['domains', 'knowledge', /知识|常识|knowledge/i],
  ['domains', 'agents', /智能体|工具调用|\bagents?\b/i],
  ['domains', 'audio', /语音|audio|speech/i],
  ['domains', 'industry', /医疗|专业能力|health care|healthcare/i],
  ['domains', 'robotics', /机器人|具身|robotic/i],
  ['domains', 'safety', /安全|偏见|safety|bias/i],
  ['domains', 'factual', /幻觉|事实性|hallucination/i],
  ['domains', 'creative', /文生图|图像生成|text.to.image/i],
  ['langs', 'zh', /中文|汉语|chinese(?! (web|internet|team|market))/i],
  ['langs', 'en', /英文|英语|\benglish\b/i],
  ['langs', 'id', /印尼语|印度尼西亚语|indonesian/i],
  ['country', 'CN', /中国(的)?(团队|机构|发布|出品)|chinese team|from china/i],
  ['country', 'US', /美国(的)?(团队|机构|发布|出品)|(?:u\.?s\.?|american) team/i],
  ['langs', 'ja', /日语|日文|japanese language/i],
  ['langs', 'de', /德语|德文|german language/i],
  ['country', 'JP', /日本(机构|发布|团队)|japanese team/i],
  ['country', 'DE', /德国(机构|发布|团队)|german team/i],
  ['country', 'SG', /新加坡|singapore/i],
  ['region', 'CN', /中国(本土|互联网|网络|网站|市场|场景)|chinese (web|internet|market)/i],
  ['region', 'US', /美国(本土|市场|场景|政府报告|历?史)|(?:u\.?s\.?|american) (government|history|market)/i],
  ['region', 'SEA', /东南亚|southeast asia/i],
  ['access', 'offline', /离线|offline/i],
  ['access', 'self', /自测|自评|self.test/i],
  ['access', 'online', /联网|live web/i],
  ['access', 'translated', /翻译版|中文翻译|translated/i],
]
export function intent(input) {
  const q = input
      .trim()
      .replace(/通义\s*(深度研究|deepresearch)/i, 'Tongyi DeepResearch')
      .replace(/^通义$/, 'Tongyi'),
    n = normal(q),
    hard = {},
    pref = {}
  if (!n) return { hard, pref }
  const unscorable = /(自有|自己|自己的|my own|own|自备).{0,15}(url|链接|网址)|top\s*10\s*url/i.test(q)
  if (unscorable) return { hard, pref, unscorable }
  const specificLang = Object.keys(langs).find(
    (code) => code !== 'both' && (code === n || langs[code].some((name) => normal(name) === n)),
  )
  if (specificLang) return { hard: { langs: [specificLang] }, pref }
  const direct = records.some((r) =>
    [r.name, r.id, r.org, ...r.uses.flatMap((u) => [u.name, u.by])].some((s) => normal(s).includes(n)),
  )

  const geo = Object.entries(regions).find(([, a]) => a.some((name) => normal(name) === n))
  if (geo && !['global', 'SEA', 'Africa'].includes(geo[0])) return { hard, pref, ambiguous: geo[0] }
  if (geo) return { hard: { region: [geo[0]] }, pref }
  const ambiguous =
    /^(美国|中国|新加坡|日本|德国|unitedstates|us|usa|china|singapore|japan|germany)(评测|基准|benchmarks?)?$/.test(
      n,
    )
  if (ambiguous)
    return {
      hard,
      pref,
      ambiguous: n.match(/^(美国|unitedstates|us)/)
        ? 'US'
        : n.match(/^(中国|china)/)
          ? 'CN'
          : n.match(/^(日本|japan)/)
            ? 'JP'
            : n.match(/^(德国|germany)/)
              ? 'DE'
              : 'SG',
    }
  if (
    (direct &&
      n !== 'search' &&
      n !== 'retrieval' &&
      ![
        'rag',
        'websearch',
        'searchapi',
        'multimodal',
        'coding',
        'agent',
        'agents',
        'speech',
        'science',
        'knowledge',
        'bias',
      ].includes(n)) ||
    (/^aa|^人工智能综合指数|^晓天衡宇/.test(n) && records.some((r) => normal(r.alias).includes(n)))
  )
    return { hard, pref, term: n }
  for (const [key, value, re] of patterns) {
    const m = q.match(re)
    if (!m) continue
    const soft = /(优先|最好|偏好|preferably|prefer)[^，,。]{0,12}$/i.test(q.slice(0, m.index))
    const f = soft ? pref : hard
    if (key === 'tasks' && f.tasks) continue
    if (key === 'domains' && f.tasks) continue
    ;(f[key] ??= []).push(value)
  }
  if (/中英(文)?(均|都|双)|both (english|chinese)/i.test(q)) hard.langs = ['both']
  const term = Object.keys(hard).length || Object.keys(pref).length ? undefined : n
  return { hard, pref, term }
}
export function applies(r, key, values) {
  if (!values?.length) return true
  if (key === 'langs' && values.includes('both'))
    return r.langs.includes('zh') && r.langs.includes('en') && r.bilingual !== false
  if (key === 'access')
    return values.every((v) => r.access.includes(v) || r.partitions?.some((p) => p.access.includes(v)))
  if (key === 'picked') return values.includes(r.id)
  if (key === 'targetType') return values.includes(r.type)
  const v = r[key]
  return Array.isArray(v) ? values.some((x) => v.includes(x)) : values.includes(v)
}
export function matches(r, f) {
  if ((f.user?.length || f.role?.length || f.by?.length) && !evidence(r, f).length) return false
  if (!Object.entries(f).every(([k, v]) => ['user', 'role', 'by'].includes(k) || applies(r, k, v)))
    return false
  const languages = f.langs?.includes('both') ? ['zh', 'en'] : f.langs
  if (r.partitions && f.access?.length && !languages?.length)
    return r.partitions.some((p) => applies(p, 'access', f.access))
  if (r.partitions && languages?.length) {
    const valid = (l) => r.partitions.some((p) => p.lang === l && applies(p, 'access', f.access))
    return f.langs.includes('both') ? languages.every(valid) : languages.some(valid)
  }
  return true
}
export function results({ q = '', filters = {}, sort = '', skip = [], tab = 'all', saved = [] } = {}) {
  const spec = intent(q)
  const hard = Object.fromEntries(Object.entries(spec.hard).filter(([k]) => !skip.includes(k)))
  const all = records.flatMap((r) => {
    if (tab === 'saved' ? !saved.includes(r.id) : tab !== 'all' && tab !== group(r)) return []
    if (spec.unscorable || !matches(r, filters) || !matches(r, hard)) return []
    const access = unique([...(filters.access || []), ...(hard.access || [])])
    if (
      !matches(r, { langs: filters.langs || hard.langs, access }) ||
      !matches(r, { langs: hard.langs || filters.langs, access })
    )
      return []
    if (spec.ambiguous && ![...r.country, ...r.region].includes(spec.ambiguous)) return []
    const s = spec.term,
      name = normal(r.name)
    let score = 0
    if (s) {
      const hay = [
        r.id,
        r.alias,
        r.org,
        ...r.desc,
        ...r.io,
        ...r.tasks,
        ...r.domains.flatMap((x) => domains[x] || []),
        ...evidence(r, filters).flatMap((u) => [u.by, u.name, u.version]),
        ...(r.type === 'board' ? (r.related || []).map((id) => byId.get(id)?.name) : []),
      ]
      score =
        name === s || normal(r.id) === s
          ? 8
          : name.includes(s)
            ? 6
            : hay.some((x) => normal(x).includes(s))
              ? 3
              : 0
      if (!score) return []
    }
    for (const [k, v] of Object.entries(spec.pref)) if (applies(r, k, v)) score += 2
    if (hard.tasks?.includes('web') && r.tasks.includes('qa')) score++
    if (hard.tasks?.length || filters.tasks?.length) {
      if (r.type === 'bench') score += 0.5
      if (r.access.includes('self')) score += 0.25
      if (r.uses.length) score += 0.1
    }
    return [{ r, score }]
  })
  const compare = (a, b) =>
    sort === 'adoption'
      ? countUses(b.r, filters) - countUses(a.r, filters)
      : sort === 'updated' || sort === 'released'
        ? (b.r[sort] || '').localeCompare(a.r[sort] || '')
        : b.score - a.score
  return all.sort(compare).map((x) => x.r)
}
