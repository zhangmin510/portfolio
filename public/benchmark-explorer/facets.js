// Only offer a facet where the editorial metadata supports it. Missing values are not negatives.
import { hasScoringLogic, gradingFor } from './file-check.js'
export const dimensions = {
  identifier: ['版本标识范围', 'Identifier scope'],
  reproducibility: ['复测资料', 'Rerun materials'],
  proof: ['核实范围', 'Evidence available'],
  objectType: ['报告涉及对象', 'Reported system'],
  recency: ['评测报告时间', 'Report date'],
  mode: ['数据与环境', 'Data & environment'],
  available: ['同一条分区说明明确开放', 'Open in one split record'],
  materials: ['资源入口', 'Materials'],
  modality: ['输入模态', 'Input modality'],
  output: ['输出形式', 'Output'],
  scoring: ['指标类型', 'Metrics'],
  releaseYear: ['首发年份', 'Release year'],
  revisionWindow: ['实质更新时间', 'Revision window'],
  revisionYear: ['实质更新年份', 'Revision year'],
  transparency: ['指数披露范围', 'Index disclosure'],
  boardType: ['榜单性质', 'Board type'],
}
export const resourceTypes = {
  questions: ['题目与语料', 'Items & corpus'],
  answers: ['参考答案', 'Labels'],
  scorer: ['评分器', 'Scorer'],
  code: ['代码', 'Code'],
  submit: ['送评', 'Submission'],
  results: ['结果', 'Results'],
}
export const accessLevels = {
  open: ['开放', 'Open'],
  partial: ['部分可得', 'Partial'],
  apply: ['申请', 'Request'],
  private: ['未公开', 'Not public'],
  paused: ['已暂停', 'Paused'],
  closed: ['已关闭', 'Closed'],
  unknown: ['待核实', 'Unverified'],
}
export const maintenanceScopes = {
  project: ['整个项目', 'Project'],
  split: ['指定分区', 'Split'],
  task: ['指定任务', 'Task'],
  competition: ['竞赛或榜单测项', 'Challenge or board entry'],
  data: ['数据文件', 'Data'],
  method: ['评分协议', 'Protocol'],
  release: ['指定版本', 'Release'],
  tool: ['评测工具', 'Tool'],
  access: ['获取渠道', 'Distribution'],
  service: ['在线服务', 'Service'],
}
export const versionScopes = {
  tool: ['项目或工具版本', 'Project or tool release'],
  environment: ['运行环境版本', 'Environment release'],
  split: ['命名分区', 'Named split'],
  corpus: ['语料版本', 'Corpus release'],
  protocol: ['评测协议或届次', 'Protocol or competition edition'],
  period: ['年份标识', 'Year identifier'],
  distribution: ['分发标识', 'Distribution identifier'],
  model: ['模型版本', 'Model version'],
}
export const reviewKinds = {
  identifier: ['标识适用范围', 'Identifier scope'],
  distribution: ['分发编号', 'Distribution identifier'],
  comparison: ['文件与方法核对', 'Files and methods'],
  limit: ['复测前需确认', 'Check before rerunning'],
  terms: ['许可适用范围', 'License scope'],
  maintenance: ['维护复核', 'Maintenance check'],
  access: ['使用入口核对', 'Access check'],
}
export const facets = {
  available: resourceTypes,
  identifier: versionScopes,
  reproducibility: {
    identified: ['有明确的版本或届次', 'Documented edition'],
    pinned: ['可定位数据或代码快照', 'Data or code snapshot'],
    data: ['可定位数据快照或具体题目文件', 'Data snapshot or pinned input file'],
    file: ['有文件 SHA-256', 'File SHA-256 available'],
    computed: ['本站重算过校验值', 'Recomputed file digest'],
    inputs: ['有题目或输入文件校验值', 'Input file digest'],
    recomputedInputs: ['本站重算过题目或输入文件', 'Recomputed input digest'],
    answers: ['有标注文件校验值', 'Annotation file digest'],
    code: ['有程序文件校验值', 'Code file digest'],
    scoring: ['有指标或判分规则代码校验值', 'Metric or rule code digest'],
    scoreSummary: ['有分数汇总代码校验值', 'Aggregation code digest'],
    scoreJudge: ['有裁判结果处理代码校验值', 'Judge output code digest'],
    reviewed: ['有复测说明', 'Rerun notes'],
    compared: ['有文件或方法对照', 'Files or methods compared'],
    identical: ['不同文件链接的摘要相同', 'Matching digests at different URLs'],
  },
  proof: {
    revision: ['有实质更新日期', 'Dated revisions'],
    edition: ['有版本或分区标识', 'Version or split identified'],
    versioned: ['已注明版本标识', 'Version identifier'],
    implementation: ['标识为项目、工具或环境版本', 'Project, tool or environment version'],
    split: ['有分区说明', 'Split documented'],
    snapshot: ['有可追溯快照', 'Traceable snapshot'],
    regional: ['有场景依据', 'Task region documented'],
    verified: ['有维护结论', 'Maintenance classified'],
    scoped: ['结论限特定范围', 'Scope-specific finding'],
    tools: ['有工具或服务变更记录', 'Tool or service history'],
    unresolved: ['维护未核实或待复核', 'Unresolved maintenance'],
    access: ['有获取条件说明', 'Access notes'],
    unconfirmed: ['获取待确认', 'Access unresolved'],
    referenceOnly: ['仅供参考', 'Reference only'],
    results: ['有评测记录', 'Evaluation reports'],
  },
  objectType: {
    model: ['模型', 'Model'],
    product: ['产品', 'Product'],
    agent: ['智能体', 'Agent'],
    api: ['API', 'API'],
  },
  revisionWindow: {
    month: ['近一个月实质更新', 'Revised in the past month'],
    quarter: ['近三个月实质更新', 'Revised in the past three months'],
    half: ['近半年实质更新', 'Revised in the past six months'],
    year: ['近一年实质更新', 'Revised in the past year'],
    older: ['更早的实质更新', 'Revised earlier'],
  },
  recency: { year: ['近一年', 'Past year'], older: ['更早', 'Earlier'] },
  mode: {
    corpus: ['固定语料', 'Fixed corpus'],
    web: ['实时互联网', 'Live web'],
    judge: ['模型裁判', 'Model judge'],
    tools: ['外部工具', 'External tools'],
    container: ['容器环境', 'Container'],
    budget: ['费用或预算说明', 'Cost or budget notes'],
  },
  materials: {
    data: ['有数据入口', 'Data link'],
    code: ['有代码入口', 'Code link'],
    both: ['数据和代码入口齐全', 'Data and code links'],
    license: ['有许可入口', 'License link'],
    board: ['有榜单入口', 'Board link'],
    apply: ['有申请入口', 'Request link'],
  },
  modality: {
    text: ['文本', 'Text'],
    picture: ['图像或文档', 'Image or document'],
    audio: ['音频', 'Audio'],
    video: ['视频', 'Video'],
    code: ['代码', 'Code'],
    interactive: ['交互环境', 'Interactive environment'],
  },
  output: {
    rank: ['排序列表', 'Ranked list'],
    short: ['答案或选项', 'Answer or choice'],
    table: ['结构化表格', 'Structured table'],
    content: ['网页正文或 Markdown', 'Page text or Markdown'],
    report: ['报告或摘要', 'Report or summary'],
    code: ['代码或补丁', 'Code or patch'],
    action: ['动作或状态', 'Action or state'],
    media: ['生成媒体', 'Generated media'],
  },
  scoring: {
    accuracy: ['准确率', 'Accuracy'],
    f1: ['F1', 'F1'],
    rank: ['排序与召回', 'Ranking & recall'],
    pass: ['测试通过率', 'Test pass rate'],
    quality: ['质量评分', 'Quality score'],
    overlap: ['文本重合度', 'Text overlap'],
    error: ['错误率', 'Error rate'],
  },
  transparency: {
    weights: ['公布组成权重', 'Weights specified'],
    partial: ['部分披露', 'Partial disclosure'],
  },
  boardType: {
    official: ['官方榜', 'Official'],
    third: ['第三方榜', 'Third party'],
    static: ['静态成绩表', 'Static results'],
    history: ['历史结果', 'Historical results'],
  },
}
const agentNames = new Set([
  'Tongyi DeepResearch',
  'Gemini Deep Research',
  'OpenAI Deep Research',
  'Deep Research',
])
export function systemType(u) {
  if (u.objectType) return u.objectType
  if (
    agentNames.has(u.name) ||
    /^(Doubao Deep Research|AutoGPT|WebDancer|BUTLER|ChatGPT \(ReAct\))$/.test(u.name)
  )
    return 'agent'
  if (/^(ChatGPT|Bard)$/.test(u.name)) return 'product'
  if (
    /^(GPT-|OpenAI (GPT|o\d)|Claude|Gemini|BERT|Qwen|DeepSeek|LLa[Mm]A|Llama|o[1-4]$|LLaVA|InternVL|T5\b|Transformer|RoBERTa|XLNet|ResNet|PaLM|BART|InstructBLIP|Mistral|ChatGLM|BLOOM|Gemma|Vicuna|mBERT|VideoChat|XLM|GLM-|LayoutLM|BioBERT|DeBERTa|BERT|ALBERT|Whisper|Stable Diffusion|Parti )/i.test(
      u.name,
    )
  )
    return 'model'
  return undefined
}
export const catalogDate = '2026-12-18'
function monthsAgo(months, asOf) {
  const [year, month, day] = asOf.split('-').map(Number)
  const last = new Date(Date.UTC(year, month - months, 0)).getUTCDate()
  return new Date(Date.UTC(year, month - 1 - months, Math.min(day, last))).toISOString().slice(0, 10)
}
function windowStarts(asOf) {
  return {
    year: monthsAgo(12, asOf),
    half: monthsAgo(6, asOf),
    quarter: monthsAgo(3, asOf),
    month: monthsAgo(1, asOf),
  }
}
const currentStarts = windowStarts(catalogDate)
const priorYear = currentStarts.year
export function revisionWindows(date, asOf = catalogDate) {
  if (!date || date > asOf) return []
  const revisionStarts = asOf === catalogDate ? currentStarts : windowStarts(asOf)
  if (date < revisionStarts.year.slice(0, date.length)) return ['older']
  // Never assume a day within the boundary month when only the month is cited.
  return Object.keys(revisionStarts).filter((key) => date >= revisionStarts[key])
}
export function reportTime(date) {
  if (!date) return
  // An imprecise date cannot resolve a boundary that falls inside its month or year.
  if (date >= priorYear && date <= catalogDate) return 'year'
  if (date < priorYear.slice(0, date.length)) return 'older'
}
// Credited project boards, including official platform rankings. Static tables are labeled separately.
const official = new Set(
  'ict300-voice-board xcx-gamp aa-multilingual-board widesearch-official aa-search-board aa-model-board superclue-board skyeval-board compassrank mmbench-history sea-helm-id swe-bench-board deepresearch-board'
    .split(' ')
    .concat(
      'bfcl tau2-bench osworld androidworld webarena mind2web-2 agentbench gaia terminal-bench livebench arc-prize helm hle alpacaeval mt-bench squad coqa quac hotpotqa mteb open-asr livecodebench bigcodebench evalplus scicode ceval mmmu cmmmu mmstar ocrbench docvqa mathvista mathverse we-math video-mme omnibench vbench kitti cityscapes davis sintel motchallenge mathvision pubmedqa spider'
        .split(' ')
        .map((x) => 'rank-' + x),
    ),
)
const third = new Set(['widesearch-openrouter'])
const marked = (checks) => Object.keys(checks).filter((k) => checks[k])
export function classify(r) {
  const { tasks, id, links, access, uses } = r
  const has = (...keys) => keys.some((k) => tasks.includes(k))
  const spec = [r.io[0], r.requirements[0], r.accessNote?.[0]].join(' ')
  const metric = r.metric.join(' ')
  const board = r.type === 'board'
  const files = r.fileReview?.files || []
  const inputFile = files.some((f) => f.kind === 'items')
  const filePin = files.some((f) => ['code', 'items', 'labels'].includes(f.kind))
  const referenceOnly = access.length === 1 && access[0] === 'reference'
  return {
    available: Object.keys(resourceTypes).filter((k) => r.availability?.some((a) => a[k] === 'open')),
    identifier: !board && r.versionScope ? [r.versionScope] : [],
    reproducibility: marked({
      identified:
        !board &&
        r.version &&
        ['corpus', 'protocol', 'environment', 'tool', 'model'].includes(r.versionScope),
      pinned: filePin || ['data', 'repository', 'archive'].includes(r.snapshotRef?.kind),
      data: inputFile || r.snapshotRef?.kind === 'data',
      file: files.length,
      computed: files.some((f) => f.origin === 'read'),
      inputs: inputFile,
      recomputedInputs: files.some((f) => f.kind === 'items' && f.origin === 'read'),
      answers: files.some((f) => f.kind === 'labels'),
      code: files.some((f) => f.kind === 'code'),
      scoring: files.some(hasScoringLogic),
      scoreSummary: files.some((f) => gradingFor(f)?.role === 'rollup'),
      scoreJudge: files.some((f) => gradingFor(f)?.role === 'verdict'),
      reviewed: r.releaseReview?.checks.length,
      compared: r.releaseReview?.checks.some((c) => c.kind === 'comparison'),
      identical: files.length > new Set(files.map((f) => f.sha256)).size,
    }),
    proof: marked({
      revision: r.updated && !board,
      edition: (r.version || r.partition) && !board,
      versioned: r.version && !board,
      implementation: ['tool', 'environment'].includes(r.versionScope) && !board,
      split: r.partition,
      snapshot: r.snapshotRef,
      regional: r.regionNote,
      verified: r.maintenance && !['review', 'unknown'].includes(r.status),
      scoped: r.maintenanceScope && r.maintenanceScope !== 'project',
      tools: r.toolHistory?.length,
      unresolved: r.maintenance && ['review', 'unknown'].includes(r.status),
      access:
        r.accessNote ||
        r.availability?.some(
          (a) => a.source && a.scope && (a.questions || a.answers || a.scorer || a.code || a.submit),
        ),
      unconfirmed:
        !access.length || (referenceOnly && r.availability?.some((a) => a.questions === 'unknown')),
      referenceOnly,
      results: uses.length,
    }),
    objectType: [...new Set(uses.map(systemType).filter(Boolean))],
    recency: [...new Set(uses.map((u) => reportTime(u.date)).filter(Boolean))],
    mode: marked({
      corpus:
        (has('rerank', 'retrieval', 'page-read') && access.includes('offline')) ||
        /固定语料|封闭语料/.test(spec),
      web: has('web', 'wide', 'search-api', 'report', 'page-fetch') && access.includes('online'),
      judge: /模型裁判|裁判模型|LLM 裁判|模型判分|模型评审|大模型评判/.test(spec + metric),
      tools:
        /浏览器|搜索工具|工具调用|外部工具|调用工具/.test(spec) ||
        has('function-call', 'desktop', 'browser', 'search-api'),
      container: /Docker|容器/i.test(spec),
      budget: /费用|成本|预算|按量收费/.test(spec),
    }),
    materials: marked({
      ...Object.fromEntries(['data', 'code', 'license', 'board', 'apply'].map((k) => [k, links[k]])),
      both: links.code && links.data,
    }),
    modality: marked({
      text:
        has(
          'qa',
          'summary',
          'rerank',
          'retrieval',
          'writing',
          'wide',
          'report',
          'gov-report',
          'translation',
          'text-image',
          'text-video',
          'us-history',
          'bill',
          'page-read',
          'contract',
          'consultation',
          'financial-reports',
        ) || /文本|段落|文段|句子/.test(r.io[0]),
      picture:
        has('image-qa', 'chart', 'ocr', 'segmentation', 'detection') ||
        /图片|图像|扫描件/.test(r.io[0].split('→')[0]),
      audio:
        has('speech', 'audio-qa', 'car-voice-act', 'car-wake', 'car-protection') ||
        /音频|录音/.test(r.io[0].split('→')[0]),
      video: has('video-qa') || /视频/.test(r.io[0].split('→')[0]),
      code: has('repo', 'code-edit', 'code-reasoning'),
      interactive: has(
        'desktop',
        'manipulation',
        'mobile',
        'terminal',
        'browser',
        'customer',
        'car-control',
        'car-protection',
        'js-shadow',
        'js-nested-action',
      ),
    }),
    output: marked({
      rank: has('rerank', 'retrieval') && /排[序名]|有序|检索结果|相关文档/.test(r.io[0]),
      short: has('qa', 'image-qa', 'us-history', 'video-qa', 'audio-qa') || /短答案|选项编号/.test(r.io[0]),
      table: has('wide'),
      content: has('page-body', 'page-markdown'),
      report: has('report', 'summary', 'gov-report', 'bill'),
      code: has('repo', 'function', 'code-edit', 'text-sql', 'sql'),
      action: has(
        'desktop',
        'mobile',
        'manipulation',
        'browser',
        'customer',
        'car-control',
        'car-protection',
        'js-shadow',
        'js-nested-action',
      ),
      media: has('text-image', 'text-video'),
    }),
    scoring: marked({
      accuracy: /准确率|正确率|accuracy/i.test(metric),
      f1: /\bf[- ]?1\b/i.test(metric),
      rank: /NDCG|MRR|召回率|Recall/i.test(metric),
      pass: /pass@|测试通过|通过率/i.test(metric),
      quality: /质量|偏好|裁判|偏爱/.test(metric),
      overlap: /ROUGE|BLEU/.test(metric),
      error: /WER\b|CER\b|错误率/.test(metric),
    }),
    releaseYear: r.released?.slice(0, 4),
    revisionWindow: !board ? revisionWindows(r.updated) : [],
    revisionYear: !board && r.updated ? r.updated.slice(0, 4) : undefined,
    transparency:
      r.type === 'index'
        ? r.parts?.length && r.parts.every((x) => x.weight != null)
          ? 'weights'
          : 'partial'
        : undefined,
    boardType: board
      ? marked({
          static: r.staticReport || /github\.com|arxiv\.org/.test(links.board),
          history: r.status === 'archived' || access.includes('closed'),
          official: official.has(id) || /官方榜|官方成绩|官方结果/.test(r.desc[0]),
          third: r.staticReport || id === 'tesla-owner-controls' || third.has(id) || /第三方/.test(r.desc[0]),
        })
      : [],
  }
}
