import { actorParser, reportMatch, requiresReport } from './actors.js'
import splits from './split-access.js'
import { rankingBlock, repositoryRepair } from './task-intent.js'
import paths from './paths.js'
import inspections from './inspections.js'
import releaseEvidence from './release-evidence.js'
import digests, { checked as fileDate } from './file-digests.js'
import {
  conditionKeys,
  isPreference,
  parseConditions,
  usageFacets,
  usageMatches,
  needsPath,
  openMaterials,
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
import fieldwork from './fieldwork.js'
import vehicleProtocols from './vehicle-protocols.js'
import dynamicPages from './dynamic-pages.js'
import practiceBench from './practice-bench.js'
import fieldReports from './field-reports.js'
import xcx from './xcx.js'
import ict from './ict.js'
import driverControls from './driver-controls.js'
import { cabinRequest } from './controlled-intent.js'
import { subtopics, assignedTasks, scenario, requiresOnePage } from './scenarios.js'
import { evidenceRules, localLawNames, localeRules, taskPhrase, unknownSubject } from './qualifiers.js'
import ecosystem from './ecosystem.js'
import adoption from './adoption.js'
import agentic, { revisions } from './agentic.js'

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
  ...subtopics,
  catalog: ['目录', 'Directory'],
}
// Keep word boundaries in labels. "Wide search" is a task, "WideSearch"
// names a particular project. A query copied from the picker must round-trip.
const pickerLabels = new Map()
const findLabel = (s) => pickerLabels.get(labelKey(s))
const labelKey = (s) => s.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ')
for (const [key, options] of Object.entries({ domains, tasks: topics })) {
  for (const [id, labels] of Object.entries(options)) {
    for (const label of labels) pickerLabels.set(labelKey(label), { key, id })
  }
}
export const regions = {
  global: ['全球通用', 'Global'],
  SEA: ['东南亚', 'Southeast Asia'],
  EU: ['欧盟', 'EU'],
  Africa: ['非洲', 'Africa'],
  Europe: ['欧洲', 'Europe'],
}
import { languageOverrides } from './language-labels.js'
export { languageOverrides }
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
// Keep the source of the dated review extracts stable when new evidence arrives.
const preReleaseReview = new Map()
const preRevision = new Map()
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
  ...fieldwork,
  ...vehicleProtocols,
  ...dynamicPages,
  ...practiceBench,
  ...fieldReports,
  ...xcx,
  ...ict,
  ...driverControls,
  ...agentic,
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
    const assembled = {
      status: 'unknown',
      availability:
        availability[base.id] || splits[base.id]?.map((row) => ({ ...row, source: r.accessUrl })) || [],
      ...r,
      tasks: [...r.tasks, ...assignedTasks(r.id)],
      paths: correction?.paths ?? base.paths ?? paths[r.id] ?? [],
      uses,
    }
    const files = Object.hasOwn(digests, base.id) && digests[base.id]
    const patch = files
      ? {
          ...releaseEvidence[base.id],
          fileReview: {
            date: fileDate,
            files: files.map(([kind, url, bytes, sha256, origin]) => ({ kind, url, bytes, sha256, origin })),
          },
        }
      : releaseEvidence[base.id]
    if (patch) preReleaseReview.set(base.id, assembled)
    const entry = patch
      ? { ...assembled, ...patch, links: { ...assembled.links, ...patch.links } }
      : assembled
    const finish = (item) => ({
      ...item,
      ...classify(item),
      ...usageFacets(item),
      order: order.includes(r.id) ? order.indexOf(r.id) : 100,
    })
    const revision = revisions[base.id]
    if (!revision) return finish(entry)
    preRevision.set(base.id, finish(entry))
    return finish({
      ...entry,
      ...revision,
      ...(revision.references && { references: [...(entry.references || []), ...revision.references] }),
      ...(revision.related && { related: [...new Set([...(entry.related || []), ...revision.related])] }),
      uses: [...(revision.uses || []), ...entry.uses].sort((a, b) =>
        (b.date || '').localeCompare(a.date || ''),
      ),
    })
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
export const atDecember17Review = (id) => preReleaseReview.get(id) ?? byId.get(id)
// The December files describe entries as they stood before the January 2027 review.
export const atDecember18Review = (id) => preRevision.get(id) ?? byId.get(id)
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
    // Keep normalized names per report so a manual role or time filter
    // still has to match the exact observation that supplied the term.
    const systems = r.uses.map((u) => ({ u, terms: systemTerms(u).map(normal) }))
    const keys = [
      ...orgAliases,
      r.name,
      r.id,
      r.org,
      ...(r.partition ? [r.name + ' ' + r.partition] : []),
      ...(r.version ? [r.name + ' ' + r.version] : []),
      ...orgNames,
    ]
      .map(normal)
      .concat(systems.flatMap((group) => group.terms))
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
    return [r, { name, id, keys, text, systems }]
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
const shortLaw = localLawNames(regions)
const patterns = [
  ['tasks', 'gaokao', /高考|gao.?kao/i],
  ['tasks', 'text-image', /文生图|图像生成|text.to.image/i],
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
  ['tasks', 'gov-report', /政府(?:工作)?报告|government reports?|gao reports?/i],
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
  [
    'tasks',
    'qa',
    /(?<!联网|查证|法律|视频|视觉|图像|图表|看图|医疗|音频)问答|\b(?:question answering|qa benchmarks?)\b/i,
  ],
  ['domains', 'search', /搜索|检索|\bsearch(?:ing|es)?\b|retrieval/i],
  ['domains', 'code', /编程|软件工程|代码|coding|programming/i],
  ['domains', 'context', /长文|长上下文|long.context/i],
  ['domains', 'math', /数学|科学问答|mathematics|math(?:ematical)? reasoning|\bmath\b|^science$/i],
  ['domains', 'vision', /多模态|图表理解|multimodal/i],
  ['domains', 'knowledge', /知识|常识|knowledge/i],
  ['domains', 'agents', /智能体|工具调用|\bagents?\b/i],
  ['domains', 'audio', /语音|audio|speech/i],
  [
    'domains',
    'industry',
    /(?:别的|其他|其它|其余)行业|行业评测|行业基准|专业领域|医疗|专业能力|health care|healthcare/i,
  ],
  ['domains', 'robotics', /机器人|具身|robotic|embodied/i],
  ['domains', 'safety', /安全|偏见|safety|bias/i],
  ['domains', 'factual', /幻觉|事实性|可信度|hallucination|factuality/i],
  ['domains', 'creative', /文生图|图像生成|创作|创意生成|text.to.image|creative generation/i],
  [
    'domains',
    'language',
    /语言能力|语言理解|语言与指令|自然语言处理|language (?:skills?|understanding|tasks?)|natural language processing|\bnlp\b/i,
  ],
  [
    'langs',
    'zh',
    /中文|汉语|普通话|\bmandarin\b|\bchinese\b(?! (?:web(?! pages?)|internet|groups?|teams?|market|law|legal|stocks|a[ -]shares|financial markets?|companies|institutions?|publishers?|researchers?|universit|labs?))/i,
  ],
  ['langs', 'en', /英文|英语|\benglish\b/i],
  [
    'country',
    'CN',
    /中国(?:的)?(?:团队|机构|发布|出品|高校|实验室|厂商|研究人员)|\bchinese (?:teams?|groups?|researchers?|institutions?|labs?|publishers?|universit)|\bfrom china\b|\bchina[ -]based\b/i,
  ],
  [
    'country',
    'US',
    /美国(?:的)?(?:团队|机构|发布|出品|高校|实验室|厂商|研究人员)|\b(?:u\.?s\.?a?\.?|american|united states) (?:teams?|groups?|institutions?|researchers?|labs?|publishers?|universit)|\bfrom (?:the )?(?:u\.?s\.?a?\.?|united states)\b|\b(?:u\.?s\.?a?\.?|united states)[ -]based\b/i,
  ],
  ...localeRules(langs, regions),
  ['region', 'GB', /\bu\.?k\.? (?:law|legal|court|statute|contracts?)\b/i],
  ['region', 'HK', /香港(?:的)?(?:法律|司法|判例|合同)|\bhong kong (?:law|legal|court)\b/i],
  [
    'region',
    'EU',
    /欧盟(?:的)?(?:法律|判例|法规|合同)|\b(?:eu|european union) (?:laws?|legal|regulations?)\b/i,
  ],
  ['region', 'Europe', /欧洲(?:的)?(?:法律|判例|合同)|\beuropean (?:law|legal|courts?)\b/i],
  ...evidenceRules,
  [
    'region',
    'CN',
    /中国(?:的)?(?:案[件例]|法院|判例|法条|法规|行业标准)|\b(?:chinese|china) (?:court|case|legal|law|precedent|statute)s?\b/i,
  ],
  [
    'region',
    'US',
    /美国(?:的)?(?:案[件例]|法院|判例|法条|法规|行业标准)|\b(?:american|u\.?s\.?|united states) (?:court|case|legal|law|precedent|statute)s?\b/i,
  ],
  ['country', 'CN', /中国(?:的)?(?:产(?!品)|团队做的)|出题方在中国|国内团队/],
  ['country', 'US', /美国(?:的)?(?:产(?!品)|团队做的)|出题方在美国/],
  [
    'region',
    'CN',
    /(?:A\s*股|沪深|境内上市|大陆(?:市场|法律|场景|本土|司法|互联网|金融|业务)|中国(?:的)?(?:刑事|司法|合同|本土|互联网|网络|网站|市场|场景|高考|法律?(?!语|文)|历史|境内|国内|文化|上市公司|财报|年报|金融|会计))|chinese (?:web(?! pages?)|internet|market|law|legal|financial markets?|stocks|a[ -]shares)|(?:in|for) (?:mainland )?china\b/i,
  ],
  [
    'region',
    'US',
    /美股|美国(刑事|司法|合同|本土|市场|场景|政府|历?史|议案|法案|国会|法律?(?!语|文)|数学竞赛|财报|年报|上市公司|金融|公司|判例)|(?:u\.?s\.?|american|united states) (government|history|market|bills?|legislation|legal|law|math competition|stock|filings?|annual reports?|companies|financial|earnings)/i,
  ],
  ['region', 'SEA', /东南亚|southeast asia/i],
  ['access', 'offline', /离线|offline|本地(?:运行|跑|部署|执行)|本机(?:运行|跑)/i],
  [
    'access',
    'self',
    /自测|自评|自己(?:来|动手|本地|在本地)?(?:跑|试跑|评测|打分|测|评估)|自行(?:跑|评测|测试)|self[ -]?(?:test(?:ing)?|evaluat(?:ion|e|ing)|grad(?:e|ing))|(?:run|test|score|evaluate).{0,15}(?:myself|ourselves|on (?:my|our) own)/i,
  ],
  ['access', 'online', /(?<!互)联网|live web|online required/i],
  [
    'access',
    'translated',
    /翻译版|中文翻译(?!成|为|到|质量)|译本|translated (?:version|benchmarks?|datasets?|assessment|test|edition)/i,
  ],
]
const matchRule = (pattern, text) => (typeof pattern === 'function' ? pattern(text) : text.match(pattern))

const ordinaryNames = new Set(
  'apps faith quality drop ruler glue cold bold ropes fever sick clue chef hellaswag blink helm squad arc paws swag ale'.split(
    ' ',
  ),
)
// Protocol aliases refer to an entire family. A date next to the family
// denotes its edition. It is unrelated to the date of a vehicle review.
const protocolNames = [
  ['euro-ncap-controls', /\bEuro[ -]?NCAP\b|\bSD[ -]?203\b|欧洲新车安全评鉴协会/i],
  ['ivista-cabin', /(?<![a-z])IVISTA(?![a-z])|中国汽研(?:标准指数中心)?|中国汽车工程研究院/i],
  ['cicap-cabin', /(?<![a-z])C[ -]?ICAP(?![a-z])|中汽测评/i],
  ['lexbench-web-fetch', /(?<![a-z])LexBench(?:[ _-]*Web[ _-]*Fetch)?(?![a-z])/i],
  ['stagehand-frames', /(?<![a-z])Stagehand(?![a-z])/i],
  ['web-extraction-eval', /(?<![a-z])WXEval(?![a-z])/i],
]
function protocolRequest(input, hard, pref) {
  let q = input,
    vehicle = false
  const requested = new Map()
  for (const [id, matcher] of protocolNames) {
    const m = q.match(matcher)
    if (!m) continue
    const cabin = id.endsWith('-cabin')
    const euro = id === 'euro-ncap-controls'
    vehicle ||= cabin || euro
    const prefix = q.slice(0, m.index)
    const suffix = q.slice(m.index + m[0].length)
    const edition = cabin
      ? suffix.match(/^[\s·-]*((?:20\d\d)(?:\s*A\d)?|A\d)(?:\s*年?版)?(?!\d)/i) ||
        prefix.match(/(20\d\d)(?:\s*年?版)?\s*$/)
      : euro
        ? suffix.match(/^[\s·-]*((?:20\d\d)|v\d+(?:\.\d+){0,2})(?:年?版)?(?![\d.])/i)
        : id === 'lexbench-web-fetch'
          ? suffix.match(/^[\s-]*(v\d+(?:\.\d+){0,2})(?![\d.])/i)
          : null
    const key = edition?.[1].trim()
    const tokens = key?.toLowerCase().match(/20\d\d|a\d+|v\d+(?:\.\d+)*/g)
    const supported = (r) => {
      const tags = r.version?.toLowerCase().split(/[^a-z0-9.]+/) || []
      if (!key) return true
      if (euro)
        return (
          key === '2026' ||
          (/^SD/i.test(m[0]) ? key.toLowerCase() === 'v1.1' : ['v1.1', 'v1.2'].includes(key.toLowerCase()))
        )
      return tokens?.every((part) =>
        tags.some((tag) => tag === part || (part.startsWith('v') && tag.startsWith(part + '.'))),
      )
    }
    const family = records.filter((r) => (r.id === id || r.parent === id) && supported(r))
    const target = isPreference(prefix, suffix) ? pref : hard
    if (!family.length) (target.pending ??= []).push(m[0] + ' ' + key)
    else if (target === pref) (target.named ??= []).push(...family.map((r) => r.id))
    else {
      requested.set(id, family)
      if (!hard.named?.includes(id)) (hard.named ??= []).push(id)
    }
    q = q.replace(matcher, withoutSpan)
    if (edition) {
      const offset = edition.input === suffix ? m.index + m[0].length : edition.index
      q = q.slice(0, offset) + withoutSpan(edition[0]) + q.slice(offset + edition[0].length)
    }
  }
  return { q, vehicle, requested }
}
function consumeNames(q, hard) {
  // Treat words inside a proper name as a single identifier. Keep the positions
  // of other terms intact so a stated requirement or preference still applies.
  let rest = normal(q)
  for (const { r, slug, key } of identifiers) {
    if (!rest.includes(slug)) continue
    if (slug === 'widesearch' && /\bwide search\b/i.test(q)) continue
    if (slug === 'math' && !/\bMATH\b/.test(q)) continue
    // A number of projects take their names from ordinary words. For a
    // sentence, require distinctive casing or an explicit project marker.
    if (
      ordinaryNames.has(slug) &&
      !q.includes(r.name) &&
      !new RegExp('(?:^|\\\\b)' + slug + ' +(?:dataset|benchmark|评测集|基准)', 'i').test(q)
    )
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
// Disallow explicit exclusions in matching. Keep offsets in the original query
// for later clauses. Ordinary "not required" phrases were already masked.
const excludedPhrase =
  /(?:排除|不包括|不考虑|不要(?:再)?(?:推荐|给我|测评|测)?|不想(?:要|看|测)|不测|不看|不能是|(?<!是)不是(?:要测)?|而非|别给我?|除去|\b(?:no (?=(?:chinese|american|u\.?s\.?|japanese|german|singaporean|english|french|spanish|archived|retired|legal|financial)\b)|not (?!required|need|require|necessarily|sure|a must)|excluding |exclude |leave out |skip |except |instead of |rather than ))\s*([^,，;；。!！?？]{1,70}?)(?=[,，;；。!！?？]|而是|只(?:想|看|要|测)|想(?:要|看|测)|(?:改为|改成|而要|\s要|要测)|优先|但是?|\b(?:but|instead|please|only)\b|$)/gi
const withoutSpan = (s) => ' '.repeat(s.length)
function excludeDemands(q, hard) {
  q = q.replace(
    /(?:法律|金融|法务|财经)\s*(?:(?:和|或|跟|与|、)(?:法律|金融|法务|财经))?(?:都)?(?:不要|除外|以外|之外|不看|不考虑)/g,
    (span) => {
      const negative = []
      if (/法律|法务/.test(span)) negative.push('tasks:law')
      if (/金融|财经/.test(span)) negative.push('tasks:finance')
      hard.exclude = unique([...(hard.exclude || []), ...negative])
      return withoutSpan(span)
    },
  )
  return q.replace(excludedPhrase, (span, arg) => {
    const negative = []
    for (const [key, value, pattern] of patterns) {
      if (!['langs', 'country', 'region', 'status'].includes(key)) continue
      if (matchRule(pattern, arg)) negative.push(key + ':' + value)
    }
    if (/^(?:美法|美国法|美国法律|中国法|中国法律)(?:的)?$/.test(arg.trim()))
      negative.push('region:' + (arg.trim().startsWith('中') ? 'CN' : 'US'))
    if (/中美(?:两国)?(?:团队|机构)/.test(arg)) negative.push('country:CN', 'country:US')
    // “Leave out US law” excludes the jurisdiction, not every law task.
    if (
      negative.some((token) => token.startsWith('region:')) &&
      /(?:法|法律)(?:的)?$|\b(?:law|jurisdiction)\b/i.test(arg.trim())
    ) {
      hard.exclude = unique([...(hard.exclude || []), ...negative])
      return withoutSpan(span)
    }
    const picked = findLabel(arg.replace(/的$/, ''))
    const task = scenario(arg)
    if (picked) negative.push(picked.key + ':' + picked.id)
    else if (task?.tasks) negative.push(...task.tasks.map((k) => 'tasks:' + k))
    else if (task?.task) negative.push('tasks:' + task.task)
    else if (!negative.length) {
      const m = patterns.find(([k, , re]) => ['domains', 'tasks'].includes(k) && matchRule(re, arg))
      if (m) negative.push(m[0] + ':' + m[1])
    }
    if (!negative.length) return span
    hard.exclude = unique([...(hard.exclude || []), ...negative])
    return withoutSpan(span)
  })
}
export function intent(input) {
  const raw = input
      .normalize('NFKC')
      .trim()
      .replace(shortLaw, '$&律')
      .replace(/通义\s*(深度研究|deepresearch)/i, 'Tongyi DeepResearch')
      .replace(/^通义$/, 'Tongyi'),
    n = normal(raw),
    hard = {},
    pref = {}
  if (!n) return { hard, pref }
  const label = findLabel(raw)
  if (label) return { hard: { [label.key]: [label.id] }, pref }
  if (exactNames.has(n)) return { hard, pref, term: n }
  const digest = raw.match(/^(?:sha[- ]?256[\s:=]*)?([a-f0-9]{12,64})$/i)?.[1]?.toLowerCase()
  if (digest) return { hard, pref, term: digest, digest: true }
  const hints = {}
  const editionMatch = raw.match(
    /(?:新出行\s*(?:GAMP\s*)?|XCX[ -]?IC(?:[ -]*Test)?\s*(?:v\s*)?|GAMP\s*)(\d+\.\d+)(?![\d.])/i,
  )
  if (editionMatch && editionMatch[1] !== '3.0') {
    const pick = isPreference(
      raw.slice(0, editionMatch.index),
      raw.slice(editionMatch.index + editionMatch[0].length),
    )
      ? pref
      : hard
    ;(pick.pending ??= []).push(editionMatch[0])
  }
  const framed = taskPhrase(raw, findLabel)
  const namedProtocol = protocolRequest(framed ? raw : consumeNames(raw, hard), hard, pref)
  const stripped = cabinRequest(namedProtocol.q, hard, pref, isPreference)
  const q = excludeDemands(parseActors(raw, parseConditions(stripped, hard, pref), hard, pref, hints), hard)
  const picked = framed || (!hard.named && taskPhrase(q, findLabel))
  const specified = q !== raw || !!picked
  // Keep the task even when its only vehicle cue is in a masked demand
  // such as "on a real car". Removing that demand must retain the action.
  const physical =
    hard.runtime?.includes('vehicle') ||
    pref.runtime?.includes('vehicle') ||
    [...(hard.pending || []), ...(pref.pending || [])].some((x) =>
      /真车|实车|physical (?:car|vehicle)|real (?:car|vehicle|in-car)/i.test(x),
    )
  const vehicleHint =
    !hard.exclude?.includes('tasks:cockpit') &&
    (physical ||
      (stripped !== namedProtocol.q && !!normal(stripped)) ||
      (namedProtocol.vehicle && !!normal(stripped)) ||
      /实车|真车|车机实测/.test(stripped))
  const wake =
    /车里|车载|车机|舱内|车内|座舱|实车|真车|\b(?:vehicle|car|cockpit)\b/i.test(raw) &&
    /误唤醒|误触发|accidental (?:activation|trigger)|false (?:wake|alarm)/i.test(raw)
  const control =
    physical &&
    /实车控制|真实车控|实际执行|真实执行|实际动作|真实动作|physical (?:car |vehicle )?(?:window movement|actuation|controls?)/i.test(
      raw,
    )
  // A recognized task label can still carry a masked hardware constraint.
  // Preserve those requirements regardless of whether the task comes first.
  const scene =
    picked && !picked.id?.startsWith('car-')
      ? undefined
      : scenario(
          q +
            ((hard.alsoTasks?.includes('page-fetch') || pref.alsoTasks?.includes('page-fetch')) && normal(q)
              ? ' 网页'
              : '') +
            (namedProtocol.requested.has('euro-ncap-controls') && /语音|voice|speech/i.test(q)
              ? ' 车机信息娱乐'
              : '') +
            (vehicleHint ? ' 车载' : '') +
            (wake ? ' 车载唤醒' : '') +
            (control ? ' 车控' : ''),
          stripped,
        )
  // Keep parsing the complete set of constraints even when the user's own
  // search results cannot be evaluated directly. Use the unmasked context for
  // phrases like "without internet access or relevance judgments".
  const blocked = rankingBlock(stripped)
  if (!specified && institutions.some((group) => group.some((term) => normal(term) === n)))
    return { hard, pref, term: n }
  if (/^(?:text.to.)?sql$|自然语言转\s*sql|文本转\s*sql/i.test(q)) hard.tasks = ['sql', 'text-sql']
  const specificLang = Object.keys(langs).find(
    (code) =>
      code !== 'both' &&
      ((code === n &&
        ![
          'bug',
          'ban',
          'ace',
          'mad',
          'min',
          'war',
          'sat',
          'fur',
          'pag',
          'din',
          'vec',
          'tum',
          'mag',
          'as',
          'or',
          'is',
          'am',
          'so',
          'no',
          'it',
        ].includes(code)) ||
        langs[code].some((name) => normal(name) === n)),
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
      !scene &&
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
  if (picked) hard[picked.key] = [picked.id]
  if (scene && !picked) hard.tasks = scene.tasks || [scene.task]
  if (hard.alsoTasks?.includes('page-fetch') && !hard.tasks?.length) {
    hard.tasks = ['page-fetch']
    hard.alsoTasks = hard.alsoTasks.filter((tag) => tag !== 'page-fetch')
    if (!hard.alsoTasks.length) delete hard.alsoTasks
  }
  for (const [key, value, match] of scene?.specs || []) {
    const target = isPreference(raw.slice(0, match.index), raw.slice(match.index + match[0].length))
      ? pref
      : hard
    if (key === 'exclude' && value === 'tasks:js-complex' && hard.access?.includes('offline')) continue
    if (!target[key]?.includes(value)) (target[key] ??= []).push(value)
  }
  if (scene?.rendering) {
    const m = scene.rendering
    const target = isPreference(raw.slice(0, m.index), raw.slice(m.index + m[0].length)) ? pref : hard
    ;(target.pending ??= []).push(m[0])
  }
  // "Fetch a live URL and strip ads" keeps both the live and extraction
  // constraints. A static corpus alone cannot establish a live result.
  if (/^(?:js-|page-)/.test(scene?.task) || ['code-blocks', 'live-markdown'].includes(scene?.task)) {
    // Keep "Web Fetch + ReadPage" as a broad catalog query. When a
    // user explicitly asks to fetch AND extract, require live access.
    const extraction = !scene.controlled && !['page-read', 'page-fetch'].includes(scene.task)
    const live =
      (extraction &&
        q.match(
          /web[ _.:-]?fetch|(?:抓取|抓到|加载|打开|访问|爬取)\s*(?:目标|指定|给定的?)?\s*(?:网址|网站|网页|url)|(?:url|网址|网站).{0,24}(?:能打开|加载|成功访问|抓取|爬取|be loaded|be fetched)|(?:fetch|load|visit|open)(?:ing|es|s)? (?:a |the )?(?:web ?page|website|url)s?\b/i,
        )) ||
      q.match(
        /(?:必须|需要|要求|一定要|得|只看)?(?:实时|在线|公网|线上)(?:从|抓|爬|解析|读|访问|获取|加载|网|打开|提取|站点|页面)|\b(?:real|public|external) (?:urls?|websites?|sites?)\b|\blive (?:urls?|sites?|scraping|pages?|web ?(?:pages?|sites?)|web|fetching|fetch)\b/i,
      )
    if (
      live &&
      !(
        /web[ _.:-]?fetch/i.test(live[0]) &&
        /read[ _.:-]?page/i.test(q) &&
        !/实时|在线|live |external /i.test(q)
      )
    ) {
      const f = isPreference(raw.slice(0, live.index), raw.slice(live.index + live[0].length)) ? pref : hard
      if (!f.access?.includes('online')) (f.access ??= []).push('online')
    }
  }
  // A legal system has no one-to-one mapping to a country. Retain
  // the requirement until system-specific coverage has been checked.
  const system = q.match(
    /(?:英美|普通|(?<!中国)大陆)(?:合同|刑)?法(?:体系|系)?(?!国|语|律|文)|\b(?:common[ -]law|civil[ -]law (?:jurisdictions?|systems?))\b/i,
  )
  if (system) {
    const target = isPreference(raw.slice(0, system.index), raw.slice(system.index + system[0].length))
      ? pref
      : hard
    ;(target.pending ??= []).push(system[0])
    if (!scene && !picked) hard.tasks = ['law']
  }
  const matchedParts = []
  for (const [key, value, re] of patterns) {
    const m = matchRule(re, q)
    if (!m) continue
    matchedParts.push(m)
    const soft = isPreference(raw.slice(0, m.index), raw.slice(m.index + m[0].length))
    const f = soft ? pref : hard
    if (picked && (key === 'tasks' || key === 'domains')) continue
    if (key === 'tasks' && (scene || f.tasks)) continue
    if (key === 'domains' && (scene || f.tasks)) continue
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
  if (!picked && !scene && /浏览器操作|网页操作|browser (?:use|automation)/i.test(q)) {
    hard.tasks = ['browser']
    delete hard.domains
  }
  if (!picked && !scene && /候选.{0,6}(段落|文档)|rank (?:candidate )?passages/i.test(q)) {
    hard.tasks = ['rerank']
    delete hard.domains
  }
  if (hard.tasks?.includes('gaokao')) hard.region = ['CN']
  if (
    hard.tasks?.some((t) => ['translation', 'text-translation', 'speech-translation'].includes(t)) &&
    /中英(?:翻译|互译|口译)|中译英|英译中|(?:英文|英语|中文|汉语|普通话).{0,9}(?:译成|翻成|转成|到|译为|译至|译).{0,4}(?:中文|汉语|英语|英文)|\b(?:english|chinese|mandarin)\b.{0,60}\btranslat\w*.{0,20}\b(?:in)?to (?:chinese|english|mandarin)\b|\b(?:english|chinese|mandarin)[ -]+(?:in)?to[ -]+(?:english|chinese|mandarin)\b/i.test(
      q,
    )
  )
    hard.langs = ['both']
  if (/必须有(?:模型)?(?:厂商|开发方)(?:公开)?采用|需要有开发方采用/i.test(q)) hard.role = ['vendor']
  // Preserve unrecognized explicit demands when other parts of the query would otherwise match.
  for (const m of q.matchAll(
    /(?:必须(?:能|要|支持)?|(?<!按|不)要求(?:能|支持)?|\bmust\s+(?:be\s+|support\s+)?|\brequires?\s+)([^,，;。；!？?]{2,60})/gi,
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
      scenario(arg) ||
      (scene &&
        /^(?:js-|page-)/.test(scene.task) &&
        /^(?:(?:处理|支持|执行|加载|渲染|运行)\s*)?(?:javascript|js)(?:\s*(?:动态|渲染|处理|执行|rendering))?$/i.test(
          arg,
        )) ||
      (scene?.rendering &&
        /^(?:处理|执行|加载|渲染|运行)$/.test(arg) &&
        /(?:javascript|js)\s*$/i.test(q.slice(0, m.index))) ||
      (scene?.task?.endsWith('-same') && requiresOnePage(arg)) ||
      (scene &&
        /^(?:page-|js-|code-blocks|live-markdown)/.test(scene.task) &&
        scenario('网页 ' + arg)?.task === scene.task) ||
      (scene?.task?.startsWith('car-') && scenario('车载 ' + arg)?.task === scene.task) ||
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
  if (hard.langs?.includes('both')) hard.langs = ['both']
  // A fallback language belongs to the accepted set, while the preferred
  // language still contributes to ranking.
  if (
    pref.langs?.length &&
    hard.langs?.length &&
    !hard.langs.includes('both') &&
    /(?:中文|英文|汉语|英语)(?:也|都)(?:行|可|能接受|接受)|\b(?:chinese|english) (?:is |would be )?(?:also )?(?:fine|ok(?:ay)?|acceptable|works?)\b/i.test(
      q,
    )
  )
    hard.langs = unique([...hard.langs, ...pref.langs])
  if (hard.named) {
    // Resolve explicit tasks within a suite. Only linked translations can match
    // another language. A similarly named independent project never inherits it.
    const ids = hard.named.filter((id) => !hard.named.some((child) => byId.get(child).parent === id))
    hard.named = unique(
      ids.flatMap((id) => {
        const entry = byId.get(id)
        if (namedProtocol.requested.has(id)) {
          const family = namedProtocol.requested.get(id)
          const specific = family.filter((r) => hard.tasks?.some((task) => r.tasks.includes(task)))
          return (specific.length ? specific : family).map((r) => r.id)
        }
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
  const unresolved = unknownSubject(q, hard, pref, matchedParts)
  if (unresolved) hard.pending = [unresolved]
  const term = Object.keys(hard).length || Object.keys(pref).length || !normal(q) ? undefined : n
  return { hard, pref, term, ...(Object.keys(hints).length ? { hints } : {}) }
}
export function applies(r, key, values) {
  if (!values?.length) return true
  if (key === 'exclude')
    return values.every((token) => {
      const [field, id] = token.split(':')
      if (!['tasks', 'domains', 'country', 'langs', 'region', 'status', 'identifier'].includes(field))
        return false
      const known = Array.isArray(r[field]) ? r[field].length : r[field] && r[field] !== 'unknown'
      return known && !applies(r, field, [id])
    })
  if (key === 'langs' && values.includes('both'))
    return r.langs.includes('zh') && r.langs.includes('en') && r.bilingual !== false
  if (key === 'access')
    return values.every((v) => r.access.includes(v) || r.partitions?.some((p) => p.access.includes(v)))
  if (key === 'available') return openMaterials(r, values)
  if (key === 'alsoTasks') return values.every((v) => r.tasks.includes(v))
  if (key === 'reproducibility') return values.every((v) => r.reproducibility?.includes(v))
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
// A preference can share a dimension with a requirement. Keep previously
// shared URLs compatible when there is only one chip in that dimension.
export function preferenceKey(spec, key) {
  return spec.hard[key] ? 'pref-' + key : key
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
  const available = unique([...(filters.available || []), ...(hard.available || [])])
  const hasManual = Object.keys(filters).length > 0
  const hasQuery = Object.keys(hard).length > 0
  const preferences = Object.entries(spec.pref).filter(([key]) => !skip.includes(preferenceKey(spec, key)))
  const all = records.flatMap((r) => {
    if (tab === 'saved' ? !saved.includes(r.id) : tab !== 'all' && tab !== group(r)) return []
    if ((hasManual && !matches(r, filters)) || (hasQuery && !matches(r, hard))) return []
    // matches() has already validated each side, including language splits.
    // Only requests with two sets of conditions need an intersection check.
    if (hasManual && hasQuery) {
      if (filters.available?.length && hard.available?.length && !applies(r, 'available', available))
        return []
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
    }
    if (spec.ambiguous && ![...r.country, ...r.region].includes(spec.ambiguous)) return []
    const s = spec.term
    let score = 0
    if (spec.digest) {
      if (
        !r.fileReview?.files.some((f) => f.sha256.startsWith(s)) &&
        !r.snapshotRef?.ref.toLowerCase().startsWith(s)
      )
        return []
      score = 8
    } else if (s) {
      const { name, id, text, systems } = searchIndex.get(r)
      score =
        name === s || id === s
          ? 8
          : name.includes(s)
            ? 6
            : text.some((x) => x.includes(s)) ||
                systems.some(
                  ({ u, terms }) =>
                    terms.some((x) => x.includes(s)) && reportMatch(u, filters, systemType, reportTime),
                )
              ? 3
              : 0
      if (!score) return []
    }
    for (const [k, v] of preferences)
      if (
        matches(r, { [k]: v }) &&
        (!needsPath({ [k]: v }) || usageMatches(r, hard, filters, { [k]: v })) &&
        (!requiresReport({ [k]: v }) ||
          evidence(r, filters, hard).some((u) => reportMatch(u, { [k]: v }, systemType, reportTime)))
      )
        score += 2
    const task = hard.tasks?.[0]
    if (task === 'web' && r.tasks.includes('qa')) score++
    if (['law', 'finance'].includes(task) && r.type === 'suite') score++
    if (['js-page', 'js-complex'].includes(task)) {
      if (r.tasks.includes('js-complex')) score += 0.3
      if (r.tasks.includes('page-fetch')) score += 0.2
    }
    if (task === 'page-read' && r.tasks.includes('page-body')) score++
    if (task === 'page-read' && r.tasks.includes('page-markdown')) score += 0.3
    if (task === 'page-read' && /web[ _.:-]?fetch/i.test(q) && r.tasks.includes('page-fetch')) score++
    if (task === 'citation-support' && r.tasks.includes('qa')) score++
    if (task === 'page-fetch' && r.id === 'trace-fetch') score++
    if (task === 'common-sense' && r.tasks.includes('reasoning')) score += 0.1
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
