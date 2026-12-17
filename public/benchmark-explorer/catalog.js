import { actorParser, reportMatch, requiresReport } from './actors.js'
import splits from './split-access.js'
import { rankingBlock, repositoryRepair } from './task-intent.js'
import paths from './paths.js'
import inspections from './inspections.js'
import {
  conditionKeys,
  isPreference,
  parseConditions,
  usageFacets,
  usageMatches,
  needsPath,
} from './conditions.js'
import availability from './availability.js'
import reviews from './review.js'
import supplement from './supplement.js'
import { classify, systemType, reportTime, maintenanceScopes } from './facets.js'
import community, { corrections } from './community.js'
import organizations from './organizations.js'
import editions from './editions.js'
export { organizations, editions }
import moreAdoption from './more-adoption.js'
import china from './china.js'
import america from './america.js'
import world from './world.js'
import boards from './boards.js'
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
  bench: ['独立基准', 'Benchmark'],
  edition: ['子任务与其他版本', 'Subtasks & variants'],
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
  paused: ['暂停送评', 'Submissions paused'],
  closed: ['送评已关闭', 'Submissions closed'],
  translated: ['翻译版', 'Translated'],
}
export const status = {
  active: ['持续维护', 'Maintained'],
  fixed: ['稳定版本', 'Stable'],
  review: ['待复核', 'Review needed'],
  archived: ['停止维护 / 归档', 'Retired / archived'],
  replaced: ['已被替代', 'Superseded'],
  unknown: ['未核实', 'Unverified'],
}
// Qualify what is fixed or retired. A named split does not establish project activity.
const fixedScope = {
  release: ['固定版本', 'Fixed release'],
  competition: ['固定赛题', 'Fixed challenge'],
  split: ['固定分区', 'Fixed split'],
  task: ['固定任务', 'Fixed task'],
  method: ['固定协议', 'Fixed protocol'],
  data: ['固定数据', 'Fixed dataset'],
  tool: ['固定工具版本', 'Fixed tool version'],
}
export function maintenanceLabel(r) {
  const scope = r.maintenanceScope
  if (!scope || scope === 'project') return status[r.status]
  if (r.status === 'fixed' && fixedScope[scope]) return fixedScope[scope]
  if (r.status === 'archived') {
    if (scope === 'access') return ['原分发已撤下', 'Distribution withdrawn']
    if (scope === 'service') return ['服务已关闭', 'Service retired']
    if (scope === 'tool') return ['工具已归档', 'Tool archived']
    if (scope === 'competition') return ['榜单测项已停', 'Board entry retired']
  }
  if (r.status === 'active' && scope === 'access') return ['获取渠道有维护', 'Distribution maintained']
  if (r.status === 'replaced' && scope === 'release') return ['原版已有后继', 'Release superseded']
  const label = status[r.status]
  return label.map((s, i) => maintenanceScopes[scope][i] + ' · ' + s)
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
  vendor: ['开发方采用', 'First party'],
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
  gaokao: ['高考', 'Gaokao'],
  bill: ['法案摘要', 'Bill summaries'],
  'math-contest': ['数学竞赛', 'Math contests'],
  reasoning: ['推理', 'Reasoning'],
  sql: ['数据库查询', 'Database queries'],
  grammar: ['语法', 'Grammar'],
  'language-model': ['语言建模', 'Language modeling'],
  moderation: ['内容审核', 'Moderation'],
  proof: ['形式化证明', 'Formal proofs'],
  'code-reasoning': ['代码推理', 'Code reasoning'],
  programming: ['竞赛编程', 'Competitive coding'],
  terminal: ['终端操作', 'Terminal'],
  research: ['科研任务', 'Research tasks'],
  browser: ['浏览器操作', 'Browser tasks'],
  mobile: ['移动端操作', 'Mobile tasks'],
  navigation: ['导航与定位', 'Navigation'],
  caption: ['图像与声音描述', 'Captioning'],
  video: ['视频理解', 'Video'],
  law: ['法律', 'Law'],
  finance: ['金融', 'Finance'],
  writing: ['写作', 'Writing'],
  'long-context': ['长上下文', 'Long context'],
  'fact-check': ['事实核验', 'Fact checking'],
  safety: ['安全评测', 'Safety evaluation'],
  ocr: ['文字识别', 'OCR'],
  'video-qa': ['视频问答', 'Video QA'],
  'audio-qa': ['音频问答', 'Audio QA'],
  geometry: ['几何', 'Geometry'],
  'code-edit': ['代码编辑', 'Code editing'],
  'text-sql': ['文本转 SQL', 'Text to SQL'],
  'text-video': ['文生视频', 'Text to video'],
  editing: ['图像编辑', 'Image editing'],
  dialogue: ['对话', 'Dialogue'],
  tools: ['工具使用', 'Tool use'],
  control: ['控制策略', 'Control policies'],
  'multi-agent': ['多智能体', 'Multi-agent'],
  classification: ['分类', 'Classification'],
  segmentation: ['图像分割', 'Segmentation'],
  speaker: ['说话人识别', 'Speaker recognition'],
  'audio-event': ['声音事件', 'Sound events'],
  detection: ['目标检测', 'Object detection'],
  flow: ['光流', 'Optical flow'],
  tracking: ['目标跟踪', 'Tracking'],
  pose: ['姿态估计', 'Pose estimation'],
  'super-resolution': ['超分辨率', 'Super-resolution'],
  sentiment: ['情感分析', 'Sentiment'],
  tagging: ['标注', 'Tagging'],
  separation: ['音源分离', 'Source separation'],
  translation: ['翻译', 'Translation'],
  catalog: ['目录', 'Directory'],
}
export const regions = {
  global: ['全球通用', 'Global'],
  SEA: ['东南亚', 'Southeast Asia'],
  EU: ['欧盟', 'EU'],
  Africa: ['非洲', 'Africa'],
  Europe: ['欧洲', 'Europe'],
}
// ISO 639-3 names missing from some browser and Node ICU dictionaries.
export const languageOverrides = {
  arq: ['阿尔及利亚阿拉伯语', 'Algerian Arabic'],
  ary: ['摩洛哥阿拉伯语', 'Moroccan Arabic'],
  bbj: ['戈马拉语', 'Ghomala'],
  xh: ['科萨语', 'Xhosa'],
  nij: ['恩加朱语', 'Ngaju'],
  bjn: ['班贾尔语', 'Banjar'],
  bbc: ['托巴巴塔克语', 'Batak Toba'],
}
export const langs = {
  ...languageOverrides,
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
    .replace(/∞/g, 'infinite')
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
export const records = [
  ...search,
  ...globalData,
  ...fields,
  ...ecosystem,
  ...china,
  ...america,
  ...world,
  ...boards,
  ...community,
]
  .map((base) => {
    const update = reviews[base.id]
    const additions = supplement[base.id]
    const correction = corrections[base.id]
    const r = {
      ...base,
      ...update,
      ...(update ? { reviewedOn: '2026-12-15' } : {}),
      ...additions,
      ...inspections[base.id],
      ...correction,
      links: { ...base.links, ...update?.links, ...additions?.links, ...correction?.links },
    }
    for (const [k, v] of Object.entries(r.links)) if (v === null) delete r.links[k]
    // Null removes an inherited claim when its source only documents a tooling change.
    if (r.updated === null) delete r.updated
    if (r.change === null) delete r.change
    if (base.updated && r.updated && base.updated < r.updated && !r.updated?.startsWith(base.updated))
      r.previousUpdate = { date: base.updated, change: base.change, url: base.links.update }
    let uses = [
      ...(base.uses || []),
      ...(update?.uses || []),
      ...(additions?.uses || []),
      ...(adoption[r.id] || []),
      ...(moreAdoption[r.id] || []),
    ]
    if (correction?.uses) uses = correction.uses
    uses = uses
      .filter(
        (u, i) =>
          uses.findIndex(
            (v) => v.kind === u.kind && v.name === u.name && v.version === u.version && v.url === u.url,
          ) === i,
      )
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    const entry = {
      status: 'unknown',
      availability:
        availability[base.id] || splits[base.id]?.map((row) => ({ ...row, source: r.accessUrl })) || [],
      ...r,
      paths: correction?.paths ?? base.paths ?? paths[r.id] ?? [],
      uses,
    }
    return {
      ...entry,
      ...classify(entry),
      ...usageFacets(entry),
      order: order.includes(r.id) ? order.indexOf(r.id) : 100,
    }
  })
  .sort((a, b) => a.order - b.order)
// These entries remain independently searchable without inflating the project count.
const variants = new Set(['deepresearch-bench-ii', 'masakhaner-sw', 'jcommonsenseqa'])
export const recordKind = (r) =>
  r.type === 'bench' && (r.parent || variants.has(r.id) || r.access.includes('translated'))
    ? 'edition'
    : r.type
export const projects = records.filter((r) => recordKind(r) === 'bench')
export const byId = new Map(records.map((r) => [r.id, r]))
export const unique = (a) => [...new Set(a)]
const countryNames = ['zh', 'en'].map((l) => new Intl.DisplayNames([l], { type: 'region' }))
const languageNames = ['zh', 'en'].map((l) => new Intl.DisplayNames([l], { type: 'language' }))
for (const r of records) {
  for (const code of [...r.country, ...r.region]) regions[code] ??= countryNames.map((n) => n.of(code))
  for (const code of r.langs) langs[code] ??= languageNames.map((n) => n.of(code))
}
export function evidence(r, f = {}, query = {}) {
  return r.uses.filter(
    (u) => reportMatch(u, f, systemType, reportTime) && reportMatch(u, query, systemType, reportTime),
  )
}
export function countUses(r, f = {}, kind = 'vendor', query = {}) {
  return unique(
    evidence(r, f, query)
      .filter((u) => u.kind === kind)
      .map((u) => {
        const type = systemType(u) || 'other'
        const name = normal(u.family || u.name)
        const family = type === 'model' && !u.family ? name.replace(/^(claude|gpt|gemini).*/, '$1') : name
        return type + '/' + family
      }),
  ).length
}
const systemAliases = [
  [/^Doubao/i, '豆包'],
  [/^Tencent Yuanbao/i, '腾讯元宝', '元宝'],
  [/^Kimi/i, '月之暗面'],
  [/^Tongyi DeepResearch/i, '通义深度研究', '通义 DeepResearch'],
  [/^Qwen/i, '通义千问', '千问'],
  [/^DeepSeek/i, '深度求索'],
  [/^Gemini Deep Research/i, '谷歌深度研究'],
  [/^OpenAI Deep Research/i, 'OpenAI 深度研究'],
]
const systemTerms = (u) =>
  [
    u.name,
    u.by,
    u.version,
    u.benchmarkVersion,
    ...systemAliases.filter(([pattern]) => pattern.test(u.name)).flatMap(([, ...aliases]) => aliases),
  ].filter(Boolean)
const institutions = [
  ['北京大学', '北大', 'Peking University', 'PKU'],
  ['清华大学', '清华', 'Tsinghua University', 'THU'],
  ['复旦大学', '复旦', 'Fudan University'],
  ['上海交通大学', '上海交大', 'SJTU', 'Shanghai Jiao Tong University'],
  ['中国科学院', '中科院', 'Chinese Academy of Sciences'],
  ['上海人工智能实验室', 'Shanghai AI Laboratory', 'Shanghai AI Lab'],
  ['浙江大学', '浙大', 'Zhejiang University'],
  ['中国人民大学', '人大', 'Renmin University of China'],
  ['香港大学', '港大', 'HKU', 'University of Hong Kong'],
  ['香港科技大学', '港科大', 'HKUST', 'Hong Kong University of Science and Technology'],
  ['斯坦福大学', '斯坦福', 'Stanford'],
  ['加州大学伯克利分校', '伯克利', 'UC Berkeley', 'University of California Berkeley'],
  ['耶鲁大学', '耶鲁', 'Yale University'],
  ['卡内基梅隆大学', '卡内基梅隆', 'CMU', 'Carnegie Mellon University'],
  ['麻省理工学院', '麻省理工', 'MIT', 'Massachusetts Institute of Technology'],
  ['纽约大学', 'NYU', 'New York University'],
  ['普林斯顿大学', '普林斯顿', 'Princeton University'],
  ['华盛顿大学', 'University of Washington'],
  ['康奈尔大学', '康奈尔', 'Cornell'],
  ['哈佛大学', '哈佛', 'Harvard'],
  ['艾伦人工智能研究所', 'Allen Institute for AI', 'Allen AI', 'AI2'],
  ['字节跳动', '字节', 'ByteDance'],
  ['阿里巴巴', '阿里', 'Alibaba'],
  ['百度', 'Baidu'],
  ['腾讯', 'Tencent'],
  ['小米', 'Xiaomi'],
  ['商汤', 'SenseTime'],
  ['智源', 'BAAI'],
  ['谷歌', 'Google'],
  ['微软', 'Microsoft'],
  ['亚马逊', 'Amazon'],
  ['新加坡国立大学', 'National University of Singapore', 'NUS'],
  ['南洋理工大学', 'Nanyang Technological University', 'NTU'],
]
const parseActors = actorParser(records, institutions, isPreference)
const searchIndex = new Map(
  records.map((r) => {
    const name = normal(r.name),
      id = normal(r.id)
    const orgNames = institutions
      .filter((set) =>
        set.some((term) =>
          term.length <= 5
            ? r.org.split(/[^a-z0-9\p{Script=Han}]/iu).includes(term)
            : r.org.toLowerCase().includes(term.toLowerCase()),
        ),
      )
      .flat()
    const orgAliases = organizations
      .filter((o) => Object.values(o.roles).some((ids) => ids.includes(r.id)))
      .flatMap((o) => [o.name, ...(o.alias || [])])
    const keys = [
      ...orgAliases,
      r.name,
      r.id,
      r.org,
      ...(r.partition ? [r.name + ' ' + r.partition] : []),
      ...(r.version ? [r.name + ' ' + r.version] : []),
      ...orgNames,
      ...r.uses.flatMap(systemTerms),
    ].map(normal)
    const text = [
      r.id,
      r.alias,
      r.partition,
      r.version && r.name + ' ' + r.version,
      r.partition && r.name + ' ' + r.partition,
      r.org,
      ...orgNames,
      ...orgAliases,
      ...r.desc,
      ...r.io,
      ...r.tasks,
      ...r.tasks.flatMap((x) => topics[x] || []),
      ...r.domains.flatMap((x) => domains[x] || []),
      ...(r.type === 'board' ? (r.related || []).map((k) => byId.get(k)?.name) : []),
    ].map(normal)
    return [r, { name, id, keys, text }]
  }),
)
// Prefer the longest explicit project name. Keep general words like “math”
// available as scenarios. A query can name an edition and also specify a language.
const identifiers = records
  .flatMap((r) =>
    unique([r.name, r.id]).map((key) => ({ r, key: key.normalize('NFKC').toLowerCase(), slug: normal(key) })),
  )
  .filter(({ slug }) => slug.length >= 3)
  .filter(
    ({ slug }) =>
      ![
        'chart',
        'search',
        'codes',
        'tools',
        'bias',
        'health',
        'science',
        'speech',
        'agents',
        'longcontext',
        'factuality',
        'history',
        'safety',
        'browser',
        'general',
        'audio',
        'code',
        'multilingual',
        'language',
        'video',
        'agent',
        'legal',
        'finance',
        'summarization',
        'knowledge',
        'multimodal',
      ].includes(slug),
  )
  .sort((a, b) => b.slug.length - a.slug.length)
const exactNames = new Set(records.flatMap((r) => [r.name, r.id].map(normal)))
const directTerms = [...new Set([...searchIndex.values()].flatMap((item) => item.keys))]
const patterns = [
  ['tasks', 'gaokao', /高考|gao.?kao/i],
  ['tasks', 'text-image', /文生图|图像生成|text.to.image/i],
  ['tasks', 'bill', /法案摘要|议案摘要|(?:bills?|legislation) summari|summari[sz]\w* .*bills?\b/i],
  ['tasks', 'math-contest', /数学竞赛|竞赛数学|math(ematics)? (competition|contest)/i],
  ['tasks', 'image-qa', /视觉问答|看图问答|图片问答|visual (qa|question answering)/i],
  ['tasks', 'classification', /图片分类|图像分类|image classification/i],
  ['tasks', 'ocr', /文字识别|光学字符|手写识别|\bocr\b/i],
  ['tasks', 'video-qa', /视频问答|video (qa|question answering)/i],
  ['tasks', 'text-video', /文生视频|视频生成|text.to.video/i],
  ['tasks', 'editing', /图像编辑|image editing/i],
  ['tasks', 'segmentation', /语义分割|图像分割|视频分割|segmentation/i],
  ['tasks', 'detection', /目标检测|object detection/i],
  ['tasks', 'speech', /语音转写|speech.to.text/i],
  ['tasks', 'translation', /翻译任务|机器翻译|machine translation/i],
  ['tasks', 'proof', /形式化证明|定理证明|theorem proving|formal proof/i],
  ['tasks', 'terminal', /终端操作|命令行|terminal (use|tasks?)/i],
  ['tasks', 'browser', /浏览器操作|\bbrowser(?: (?:use|tasks?))?\b/i],
  ['tasks', 'mobile', /手机操作|移动端操作|安卓操作|mobile (use|tasks?)/i],
  ['tasks', 'law', /法律|司法|法务|legal (reasoning|tasks?|documents?)|^law$/i],
  ['tasks', 'finance', /金融|财报|finance|financial/i],
  ['tasks', 'health', /医学|医疗|临床|medical|healthcare/i],
  ['tasks', 'sentiment', /情感分析|情绪分类|sentiment/i],
  ['tasks', 'writing', /写作|creative writing/i],
  ['tasks', 'manipulation', /机器人操作|机械臂|robot(ic)? manipulation/i],
  ['tasks', 'fact-check', /事实核验|事实核查|fact.check/i],
  ['tasks', 'programming', /算法竞赛|竞赛编程|competitive (coding|programming)/i],
  ['tasks', 'code-edit', /代码编辑|code editing/i],
  ['tasks', 'dialogue', /对话|dialogue|multi.turn conversation/i],
  ['tasks', 'speech', /语音识别|speech recognition|^asr$/i],
  ['tasks', 'ner', /命名实体识别|named entity recognition/i],
  ['tasks', 'chart', /图表问答|图表理解|chart reading/i],
  ['tasks', 'desktop', /电脑操作|桌面操作|computer use|desktop automation/i],
  ['tasks', 'gov-report', /政府报告|government reports?|gao reports?/i],
  ['tasks', 'us-history', /美国(本土)?历?史|(?:u\.?s\.?|american|united states) history/i],
  ['tasks', 'repo', repositoryRepair],
  ['tasks', 'function', /函数(补全|生成)|function (completion|synthesis)/i],
  ['tasks', 'rerank', /重排|候选段落|排序列表|(?:段落|文档).{0,16}排序器|re[ -]?rank/i],
  ['tasks', 'retrieval', /召回|固定语料检索|document retrieval/i],
  ['tasks', 'wide', /搜全|搜齐|找齐|广度搜索|wide search/i],
  ['tasks', 'report', /研究报告|深度研究|research reports?|deep research benchmark/i],
  ['tasks', 'search-api', /搜索\s*(服务|api)|search (api|provider)/i],
  ['tasks', 'rag', /\brag\b|检索增强/i],
  ['tasks', 'customer', /客服|customer service/i],
  ['tasks', 'web', /多步查证|网页查证|网页搜索|联网搜索|网上查证|hard.to.find|web.search|联网问答/i],
  ['tasks', 'summary', /摘要|summari[sz]/i],
  ['tasks', 'function-call', /函数调用|function call/i],
  ['tasks', 'instruction', /指令遵循|格式约束|instruction following/i],
  ['domains', 'search', /搜索|检索|search|retrieval/i],
  ['domains', 'code', /编程|软件工程|代码|coding|programming/i],
  ['domains', 'context', /长文|长上下文|long.context/i],
  ['domains', 'math', /数学|科学问答|mathematics|math(?:ematical)? reasoning|\bmath\b|^science$/i],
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
  ['region', 'CN', /中国(本土|互联网|网络|网站|市场|场景|高考|法律|历史)|chinese (web|internet|market)/i],
  [
    'region',
    'US',
    /美国(本土|市场|场景|政府|历?史|法案|国会|法律|数学竞赛)|(?:u\.?s\.?|american|united states) (government|history|market|bills?|legal|law|math competition)/i,
  ],
  ['region', 'SEA', /东南亚|southeast asia/i],
  ['access', 'offline', /离线|offline|本地运行/i],
  ['access', 'self', /自测|自评|self.test/i],
  ['access', 'online', /(?<!互)联网|live web|online required/i],
  ['access', 'translated', /翻译版|中文翻译|translated/i],
]
const matchRule = (pattern, text) => (typeof pattern === 'function' ? pattern(text) : text.match(pattern))

function consumeNames(q, hard) {
  // Treat words inside a proper name as a single identifier. Keep the positions
  // of other terms intact so a stated requirement or preference still applies.
  let rest = normal(q)
  for (const { r, slug, key } of identifiers) {
    if (!rest.includes(slug)) continue
    if (slug === 'math' && !/\bMATH\b/.test(q)) continue
    // Ordinary “quality” in a sentence is not the reading-comprehension benchmark.
    if (slug === 'quality' && !/\b(?:QuALITY|QUALITY)\b/.test(q) && (repositoryRepair(q) || rankingBlock(q)))
      continue
    const parts = key.match(/[\p{L}\p{N}∞]+/gu)
    if (!parts) continue
    const span = parts.join('[^\\p{L}\\p{N}]*')
    const re = new RegExp(
      '(?<![a-z0-9])(?:' + span + (slug.length >= 6 ? '|' + slug : '') + ')(?![a-z0-9])',
      'igu',
    )
    if (!q.match(re)) continue
    if (!hard.named?.includes(r.id)) (hard.named ??= []).push(r.id)
    q = q.replace(re, (text) => ' '.repeat(text.length))
    rest = normal(q)
    if (!rest) break
  }
  return q
}
export function intent(input) {
  const raw = input
      .normalize('NFKC')
      .trim()
      .replace(/通义\s*(深度研究|deepresearch)/i, 'Tongyi DeepResearch')
      .replace(/^通义$/, 'Tongyi'),
    n = normal(raw),
    hard = {},
    pref = {}
  if (!n) return { hard, pref }
  if (exactNames.has(n)) return { hard, pref, term: n }
  const hints = {}
  const stripped = consumeNames(raw, hard)
  const q = parseActors(raw, parseConditions(stripped, hard, pref), hard, pref, hints)
  const specified = q !== raw
  // Keep parsing the complete set of constraints even when the user's own
  // search results cannot be evaluated directly. Use the unmasked context for
  // phrases like "without internet access or relevance judgments".
  const blocked = rankingBlock(stripped)
  if (!specified && institutions.some((group) => group.some((term) => normal(term) === n)))
    return { hard, pref, term: n }
  if (/^(?:text.to.)?sql$|自然语言转\s*sql|文本转\s*sql/i.test(q)) hard.tasks = ['sql', 'text-sql']
  const specificLang = Object.keys(langs).find(
    (code) => code !== 'both' && (code === n || langs[code].some((name) => normal(name) === n)),
  )
  if (specificLang) return { hard: { langs: [specificLang] }, pref }
  const direct = !specified && !hard.named && directTerms.some((s) => s.includes(n))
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
        'ocr',
        'asr',
        'sql',
        'texttosql',
        'legal',
        'finance',
        'financial',
        'law',
        'medical',
        'sentiment',
        'segmentation',
        'writing',
        'audio',
        'safety',
        'math',
        'mathematics',
        '编程',
        '代码',
        '检索',
        '搜索',
        '语音',
        '医疗',
        '金融',
        '中国团队',
        '美国团队',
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
    const m = matchRule(re, q)
    if (!m) continue
    const soft = isPreference(raw.slice(0, m.index))
    const f = soft ? pref : hard
    if (key === 'tasks' && f.tasks) continue
    if (key === 'domains' && f.tasks) continue
    if (!f[key]?.includes(value)) (f[key] ??= []).push(value)
  }
  if (/(?:优先|最好|prefer\w*)[^，,。]{0,10}(?:维护|maintain)/i.test(q)) pref.status = ['active']
  if (/(?:优先|最好|prefer\w*)[^，,。]{0,10}(?:采用|adopt)/i.test(q)) pref.role = ['vendor']
  if (
    /(?:只看|必须有|仅看)(?:开发方|厂商|模型|产品)(?:公开)?采用|\bonly (?:first[- ]party|vendor) (?:reports?|evaluations?)\b/i.test(
      q,
    )
  )
    hard.role = ['vendor']
  if (/(?:只看|必须有|仅看)第三方评测|\bonly third[- ]party (?:reports?|evaluations?)\b/i.test(q))
    hard.role = ['third']
  if (/中文互联网|中国互联网|Chinese web/i.test(q) && /检索|搜索|search/i.test(q) && !hard.tasks)
    hard.domains = ['search']
  if (/浏览器操作|网页操作|browser (?:use|automation)/i.test(q)) {
    hard.tasks = ['browser']
    delete hard.domains
  }
  if (/候选.{0,6}(段落|文档)|rank (?:candidate )?passages/i.test(q)) {
    hard.tasks = ['rerank']
    delete hard.domains
  }
  if (hard.tasks?.includes('gaokao')) hard.region = ['CN']
  if (/必须有(?:模型)?(?:厂商|开发方)(?:公开)?采用|需要有开发方采用/i.test(q)) hard.role = ['vendor']
  // Preserve unrecognized explicit demands when other parts of the query would otherwise match.
  for (const m of q.matchAll(
    /(?:必须(?:能|要|支持)?|要求(?:能|支持)?|\bmust\s+(?:be\s+|support\s+)?|\brequires?\s+)([^,，;。；!？?]{2,60})/gi,
  )) {
    const arg = m[1].trim()
    if (raw.slice(m.index, m.index + m[0].length) !== m[0]) continue
    const platform = arg.match(
      /^([a-zA-Z][a-zA-Z0-9.+_-]{2,})(?=\s*(?:的|和|兼容|库|框架|系统|平台|环境))/,
    )?.[1]
    if (
      platform &&
      !patterns.some(([, , re]) => matchRule(re, platform)) &&
      !exactNames.has(normal(platform))
    ) {
      ;(hard.pending ??= []).push(platform)
      continue
    }
    if (
      !arg ||
      !normal(arg) ||
      /(?:采用|送评|第三方|有(?:官方|开发方)|排名|排序|候选|中文|英文|中英|中国|美国|开发方|基准|benchmarks?|first.party|third.party)/i.test(
        arg,
      ) ||
      patterns.some(([, , re]) => matchRule(re, arg))
    )
      continue
    if (
      /^(?:能|可|有|用|在|按|于|支持|使用|小于|低于|不超过|以内|费用|预算|成本|预算在|纯|完成|allow|work|under|with|for|a|the|on|use|run|run on|below|cost|at most|no more than|less than|support|have|fit)$/i.test(
        arg,
      )
    )
      continue
    if (hard.named && normal(arg).includes(normal(hard.named[0]))) continue
    ;(hard.pending ??= []).push(arg)
  }
  if (/中英(文)?(均|都|双)|both (english|chinese)|bilingual (?:english|chinese)/i.test(q))
    hard.langs = ['both']
  if (hard.named) {
    // Resolve explicit tasks within a suite. Only linked translations can match
    // another language. A similarly named independent project never inherits it.
    const ids = hard.named.filter((id) => !hard.named.some((child) => byId.get(child).parent === id))
    hard.named = unique(
      ids.flatMap((id) => {
        const entry = byId.get(id)
        if (entry.type !== 'suite') return [id]
        const members = records.filter(
          (r) =>
            r.parent === id &&
            (hard.tasks?.some((t) => r.tasks.includes(t)) ||
              hard.region?.some((code) => r.region.includes(code))),
        )
        const translations = records.filter(
          (r) =>
            r.access.includes('translated') &&
            r.related?.includes(id) &&
            (hard.access?.includes('translated') ||
              hard.langs?.some((lang) => !entry.langs.includes(lang) && r.langs.includes(lang))),
        )
        return [id, ...members.map((r) => r.id), ...translations.map((r) => r.id)]
      }),
    )
  }
  if (blocked) {
    // Do not label a custom list as a supported web QA or passage task.
    if (['web', 'search-api', 'retrieval', 'rerank'].includes(hard.tasks?.[0])) delete hard.tasks
    return { hard, pref, unscorable: true, rankingBlock: blocked }
  }
  const term = Object.keys(hard).length || Object.keys(pref).length ? undefined : n
  return { hard, pref, term, ...(Object.keys(hints).length ? { hints } : {}) }
}
export function applies(r, key, values) {
  if (!values?.length) return true
  if (key === 'langs' && values.includes('both'))
    return r.langs.includes('zh') && r.langs.includes('en') && r.bilingual !== false
  if (key === 'access')
    return values.every((v) => r.access.includes(v) || r.partitions?.some((p) => p.access.includes(v)))
  if (key === 'available')
    return r.availability?.some((row) => values.every((field) => row[field] === 'open')) || false
  if (key === 'picked' || key === 'named') return values.includes(r.id)
  if (conditionKeys.includes(key)) return usageMatches(r, { [key]: values })
  if (key === 'targetType') return values.includes(recordKind(r))
  const v = r[key]
  return Array.isArray(v) ? values.some((x) => v.includes(x)) : values.includes(v)
}
export function matches(r, f) {
  if (requiresReport(f) && !evidence(r, f).length) return false
  if (
    !Object.entries(f).every(
      ([k, v]) => ['user', 'role', 'by', 'objectType', 'recency'].includes(k) || applies(r, k, v),
    )
  )
    return false
  if (!usageMatches(r, f)) return false
  const languages = f.langs?.includes('both') ? ['zh', 'en'] : f.langs
  const eligible = (p) => applies(p, 'access', f.access) && (!p.region || applies(p, 'region', f.region))
  if (r.partitions && !languages?.length) return r.partitions.some(eligible)
  if (r.partitions && languages?.length) {
    const valid = (l) => r.partitions.some((p) => p.lang === l && eligible(p))
    return f.langs.includes('both') ? languages.every(valid) : languages.some(valid)
  }
  return true
}
export function results({
  q = '',
  filters = {},
  sort = '',
  skip = [],
  tab = 'all',
  saved = [],
  alternative,
} = {}) {
  const spec = intent(q)
  const hard = Object.fromEntries(Object.entries(spec.hard).filter(([k]) => !skip.includes(k)))
  if (spec.unscorable) {
    if (alternative !== 'rerank') return []
    // Keep text requirements and manual filters as separate intersections.
    hard.tasks = ['rerank']
  }
  const access = unique([...(filters.access || []), ...(hard.access || [])])
  const all = records.flatMap((r) => {
    if (tab === 'saved' ? !saved.includes(r.id) : tab !== 'all' && tab !== group(r)) return []
    if (!matches(r, filters) || !matches(r, hard)) return []
    if (requiresReport(hard) && requiresReport(filters) && !evidence(r, filters, hard).length) return []
    if (!usageMatches(r, hard, filters)) return []
    if (
      !matches(r, { langs: filters.langs || hard.langs, access }) ||
      !matches(r, { langs: hard.langs || filters.langs, access })
    )
      return []
    if (
      r.partitions &&
      (!matches(r, { langs: filters.langs, region: hard.region, access }) ||
        !matches(r, { langs: hard.langs, region: filters.region, access }))
    )
      return []
    if (spec.ambiguous && ![...r.country, ...r.region].includes(spec.ambiguous)) return []
    const s = spec.term
    let score = 0
    if (s) {
      const { name, id, text } = searchIndex.get(r)
      score =
        name === s || id === s
          ? 8
          : name.includes(s)
            ? 6
            : text.some((x) => x.includes(s)) ||
                evidence(r, filters).some((u) => systemTerms(u).some((x) => normal(x).includes(s)))
              ? 3
              : 0
      if (!score) return []
    }
    for (const [k, v] of Object.entries(spec.pref))
      if (
        !skip.includes(k) &&
        matches(r, { [k]: v }) &&
        (!needsPath({ [k]: v }) || usageMatches(r, hard, filters, { [k]: v })) &&
        (!requiresReport({ [k]: v }) ||
          evidence(r, filters, hard).some((u) => reportMatch(u, { [k]: v }, systemType, reportTime)))
      )
        score += 2
    if (hard.tasks?.includes('web') && r.tasks.includes('qa')) score++
    if (hard.tasks?.length || filters.tasks?.length) {
      if (r.type === 'bench') score += 0.5
      if (r.access.includes('self')) score += 0.25
      if (r.uses.length) score += 0.1
    }
    return [{ r, score }]
  })
  const compare = (a, b) =>
    sort === 'reportDate'
      ? (evidence(b.r, filters, hard)[0]?.date || '').localeCompare(
          evidence(a.r, filters, hard)[0]?.date || '',
        )
      : sort === 'adoption'
        ? countUses(b.r, filters, 'vendor', hard) - countUses(a.r, filters, 'vendor', hard)
        : sort === 'updated' || sort === 'released' || sort === 'paperDate'
          ? (b.r[sort] || '').localeCompare(a.r[sort] || '')
          : b.score - a.score
  return all.sort(compare).map((x) => x.r)
}
