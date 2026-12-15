// Each index captures the methodology for one edition. References with no local
// benchmark ID remain text so that similarly named projects cannot inherit them.
const searchMethod = 'https://artificialanalysis.ai/methodology/search-api'
const searchBoard = 'https://artificialanalysis.ai/agents/search-api'
const intelligence = 'https://artificialanalysis.ai/methodology/intelligence-benchmarking'
const modelBoard = 'https://artificialanalysis.ai/leaderboards/models'
const multiBoard = 'https://artificialanalysis.ai/models/multilingual'
const multiTask = 'https://artificialanalysis.ai/evaluations/global-mmlu-lite'
const superMethod = 'https://www.superclueai.com/faq'
const superBoard = 'https://www.superclueai.com/generalpage'
const superReport = 'https://mp.weixin.qq.com/s/OqI5nd6uQmSN7i9FXYYLwQ'
const skyBoard = 'https://skyeval.com/sla/leaderboard?type=official'
const compassRules = 'https://opencompass.org.cn/rules/'
const compassRank = 'https://rank.opencompass.org.cn/leaderboard/llm'
const compassHub = 'https://hub.opencompass.org.cn/home?locale=zh-CN'
const compassDocs = 'https://github.com/open-compass/opencompass/blob/main/README_zh-CN.md'
const routerWide = 'https://openrouter.ai/benchmarks/widesearch/'
const seaID = 'https://leaderboard.sea-lion.ai/detailed/id'
const seaCode = 'https://github.com/aisingapore/SEA-HELM'

const aa = { org: 'Artificial Analysis', country: ['US', 'AU'] }
const sc = {
  org: 'SuperCLUE',
  country: ['CN'],
  langs: ['zh'],
  domains: ['code', 'math', 'factual', 'language', 'context'],
}
const sky = {
  org: 'SkyEval',
  country: ['CN'],
  langs: ['zh'],
  domains: ['agents', 'code', 'vision', 'knowledge', 'safety'],
}
const compass = {
  org: 'Shanghai AI Laboratory',
  country: ['CN'],
  alias: '上海人工智能实验室 司南 OpenCompass',
}
const search = {
  ...aa,
  target: 'api',
  domains: ['search', 'factual'],
  tasks: ['search-api', 'web'],
  langs: ['en'],
  access: ['reference', 'private'],
}
const general = {
  ...aa,
  domains: ['industry', 'code', 'math', 'knowledge'],
  tasks: ['general'],
  langs: ['en'],
}
const multilingual = {
  ...aa,
  domains: ['language', 'knowledge'],
  tasks: ['multilingual'],
  langs: ['en', 'zh', 'hi', 'es', 'fr', 'ar', 'bn', 'pt', 'id', 'ja', 'sw', 'de', 'ko', 'it', 'yo', 'my'],
}
const base = { target: 'model', region: [], access: ['reference'], status: 'unknown' }
const index = { ...base, type: 'index', tasks: ['general'] }
const board = { ...base, type: 'board', tasks: ['general'] }
const platform = { ...base, type: 'platform', tasks: ['catalog'], langs: [] }

export default [
  {
    ...index,
    ...search,
    id: 'aa-search',
    name: 'Artificial Analysis Search Index',
    alias: 'AA Search Index 搜索指数 搜索 API 对比',
    desc: [
      '固定回答模型，比较更换搜索服务对答案质量的影响。',
      'Compare search providers with the answering model held fixed.',
    ],
    io: [
      '同一批问题和搜索工具 → 答案项或短答案',
      'Same questions and tools → sets of answers or short facts',
    ],
    metric: [
      '三项独立评分换算到百分制后等权平均。每题一次作答，成本和时延另列。',
      'Mean of three equally weighted scores on a 0–100 scale, one attempt per task. Cost and latency are separate.',
    ],
    limit: [
      '600 道私有题阻碍完整复现。把 1,700 题混算会改变权重。',
      '600 private questions prevent full replication. Pooling all 1,700 questions would change the weights.',
    ],
    requirements: [
      '常规搜索循环最多 25 轮，每次最多展示 10 条结果。核对回答模型、裁判、抓取方式与特例。',
      'The standard search loop allows 25 turns and up to 10 results per search. Check the answer model, grader, page extraction and provider exceptions.',
    ],
    parts: [
      {
        id: 'deepsearchqa',
        name: 'DeepSearchQA',
        weight: '1/3',
        note: ['900 道公开题，按答案项计算平均 F1。', '900 public tasks, mean answer-item F1.'],
      },
      {
        id: 'browsecomp',
        name: 'BrowseComp',
        weight: '1/3',
        note: [
          '从 1,266 题选出 200 道难题，短答案准确率。',
          '200 difficult questions out of 1,266, short-answer accuracy.',
        ],
      },
      {
        id: 'aa-omniscience',
        name: 'AA-Omniscience',
        weight: '1/3',
        note: [
          '六个领域各 100 道私有留出题，计准确率，排除 Net Score。',
          '100 private held-out questions per domain across six domains. Only accuracy counts here, excluding Net Score.',
        ],
      },
    ],
    links: { docs: searchMethod, board: searchBoard },
  },
  {
    ...index,
    ...general,
    id: 'aa-intelligence',
    name: 'Artificial Analysis Intelligence Index',
    alias: 'AA Intelligence Index 人工智能综合指数',
    version: 'v5.0.2',
    access: ['reference', 'private'],
    desc: [
      '用九个评测比较模型的知识工作、编程、科学与通用能力。',
      'Compare models on nine evaluations of knowledge work, coding, science and general ability.',
    ],
    io: [
      '英文任务、文件或工具环境 → 答案、代码与工作成果',
      'English prompts, files or tool environments → answers, code and work products',
    ],
    metric: [
      '四类各占 25%，类内按具体测项权重汇总。正确率、测试通过率、量表与偏好评分各有协议。',
      'Each category carries 25%. The weighted inputs use task-specific accuracy, tests, rubrics or preference scoring.',
    ],
    limit: [
      '部分题目私有。站内独立展示的多语言指数及其他测项不进入本版总分。',
      'Some inputs are private. The separate multilingual index and supplemental evaluations are excluded.',
    ],
    requirements: [
      '按方法页的版本历史核对。v5.0 移除了 GDPval-AA、SciCode 和 AA-LCR，旧分数不宜直接对比。',
      'Consult Version History. Version 5.0 removed GDPval-AA, SciCode and AA-LCR, limiting comparisons with earlier results.',
    ],
    updated: '2026-11',
    status: 'active',
    change: [
      'Terminal-Bench 升至 4.1，FrontierCode-AA 2.0 调整评审并重判。',
      'Terminal-Bench moved to 4.1 and FrontierCode-AA 2.0 runs were regraded under revised checks.',
    ],
    parts: [
      {
        name: 'AA-Briefcase v1.1',
        weight: '15%',
        note: [
          '知识工作 · 91 项任务，成对比较交付物。',
          'Knowledge work · pairwise judgments of deliverables across 91 tasks.',
        ],
      },
      {
        name: 'AutomationBench-AA',
        weight: '5%',
        note: [
          '知识工作 · 657 个软件操作任务，触发限制得零分。',
          'Knowledge work · 657 software workflows, zero credit on guardrail violations.',
        ],
      },
      {
        name: 'GDP.pdf',
        weight: '5%',
        note: [
          '知识工作 · 100 项长文档任务，逐项核对评分要求。',
          'Knowledge work · 100 long-document tasks graded against rubrics.',
        ],
      },
      {
        name: 'FrontierCode-AA 2.0',
        weight: '15%',
        note: [
          '编程 · 132 项仓库改动，测试结合量表判分。',
          'Coding · tests and rubrics on 132 repository changes.',
        ],
      },
      {
        name: 'Terminal-Bench 4.1',
        weight: '10%',
        note: ['编程 · 66 个终端任务，按测试结果判分。', 'Coding · tests on 66 terminal tasks.'],
      },
      {
        name: 'Terminal-Bench-Science 0.1',
        weight: '15%',
        note: ['科学 · 70 项终端任务，分布于五个领域。', 'Science · 70 terminal tasks spanning five areas.'],
      },
      {
        name: 'CritPt v2',
        weight: '10%',
        note: [
          '科学 · 70 题中的 40 道难题，由官方服务判分。',
          'Science · official grading for 40 hard problems selected from 70.',
        ],
      },
      {
        id: 'aa-omniscience',
        name: 'AA-Omniscience v1.1',
        weight: '15%',
        note: [
          '通用 · 3,000 题。准确率占 10%，1 减幻觉率占 5%。',
          'General · 3,000 prompts. Accuracy contributes 10% and one minus hallucination rate contributes 5%.',
        ],
      },
      {
        name: 'HLE-Diamond',
        weight: '10%',
        note: ['通用 · 推理与知识各 500 题。', 'General · 500 reasoning and 500 knowledge questions.'],
      },
    ],
    links: { docs: intelligence, board: modelBoard, update: intelligence },
  },
  {
    ...index,
    ...sc,
    id: 'superclue-index',
    name: 'SuperCLUE 智能指数',
    alias: 'SuperCLUE Intelligence Index 中文通用测评',
    version: '2026-11',
    desc: [
      '查看中文通用模型在五项能力上的综合表现。',
      'Review general performance on five dimensions of Chinese-language tasks.',
    ],
    io: ['中文通用测评各项结果 → 百分制综合分', 'Chinese task scores → overall score out of 100'],
    metric: [
      '综合分越高越好。推理效率和价格独立展示，分项权重未从所列一手材料核实。',
      'Higher is better. Inference efficiency and prices are separate. Component weights are unverified in the linked primary sources.',
    ],
    limit: [
      '题库与维度会变，先核对期次。不能据此推断五项等权。',
      'Questions and dimensions vary by edition. Equal weights cannot be assumed.',
    ],
    requirements: [
      '查看官方常见问题及 11 月总榜，补测报告单列新增模型。微信原文可能要求验证。',
      'See the FAQ and November table. The supplemental report covers additional models and may require WeChat verification.',
    ],
    parts: [
      {
        name: 'Agentic Coding',
        note: ['智能体编程，另查单题成本。', 'Inspect per-task coding cost separately.'],
      },
      {
        name: 'Mathematical and Scientific Reasoning',
        note: ['数理推理，按本期任务范围解读。', 'Read the math and science scores within this edition.'],
      },
      {
        name: 'Hallucination Control',
        note: ['幻觉控制，关注回答可靠性。', 'Check reliability of model answers.'],
      },
      {
        name: 'Precise Instruction Following',
        note: ['精确指令遵循，考察约束满足情况。', 'Check whether outputs satisfy explicit constraints.'],
      },
      {
        name: 'Long Context',
        note: ['超长上下文，比较长输入处理表现。', 'Compare how models handle long inputs.'],
      },
    ],
    links: { docs: superMethod, board: superBoard, source: superReport },
  },
  {
    ...index,
    ...sky,
    id: 'skyeval-index',
    name: 'SKYEVAL INDEX',
    alias: '晓天衡宇 综合指数',
    access: ['reference', 'apply'],
    desc: [
      '六个自建基准先归为五类，再合成模型综合指数。',
      'Six in-house evaluations contribute to five weighted dimensions.',
    ],
    io: ['基准原始结果 → 五维能力得分 → 综合指数', 'Task scores → five capability scores → overall index'],
    metric: [
      '按能力维度加权，越高越好。单题成本、用时与 Token 消耗分开查看。',
      'Higher weighted capability scores rank better. Cost, time and token use are reported separately.',
    ],
    limit: [
      '编程维度下两项基准的相对权重未核实，不能平分该维度的 30%。',
      'The split between the two coding evaluations is unverified. Do not divide their 30% equally by default.',
    ],
    requirements: [
      '阅读官方页的评测方法和任务示例。联系主办方时提供模型名称、版本和接入方式。',
      'See the methods and task examples. For evaluation requests, provide the operator with the model name, version and access method.',
    ],
    parts: [
      {
        name: 'Agentic · WorkEval Hard',
        weight: '30%',
        note: [
          '智能体 · 29 个职业各选两项任务，核对交付质量。',
          'Two tasks per profession across 29 professions, assessed on deliverables.',
        ],
      },
      {
        name: 'Coding · Spec2Repo + Terminal Bench S',
        weight: '30%',
        note: [
          '编程 · 按规格实现软件库、在中文终端完成任务。权重属整个维度。',
          'Implement a library from a specification and work in a Chinese terminal. The weight covers both tests.',
        ],
      },
      {
        name: 'Reasoning · VLMBench',
        weight: '15%',
        note: ['推理 · 视觉认知与图文推理。', 'Visual perception and multimodal reasoning.'],
      },
      {
        name: 'General · BeyondHLE',
        weight: '15%',
        note: ['通用 · 专业知识和推理。', 'Specialist knowledge and reasoning.'],
      },
      {
        name: 'Safety · HalluBench',
        weight: '10%',
        note: [
          '安全 · 事实正确性及对给定材料的忠实程度。',
          'Accuracy and faithfulness to supplied information.',
        ],
      },
    ],
    links: { docs: skyBoard, board: skyBoard },
  },
  {
    ...index,
    ...multilingual,
    id: 'aa-multilingual',
    name: 'Artificial Analysis Multilingual Index',
    alias: 'AA 多语言指数 Global-MMLU-Lite',
    desc: [
      '按 16 种语言对比知识与推理，单列多语言表现。',
      'Compare knowledge and reasoning across 16 languages on a dedicated index.',
    ],
    io: [
      '多语言四选一题 → 每种语言得分及跨语言平均',
      'Multiple-choice questions in 16 languages → language scores and overall average',
    ],
    metric: [
      '从一次作答中抽取选项，按语言报告正确率。跨语言平均的具体权重未核实。',
      'Choices are extracted from a single response. Accuracy is shown by language. Exact averaging weights are unverified.',
    ],
    limit: [
      '分项页将此评测列为历史项目。它独立于 Intelligence Index v5.0.2，也不同于 OpenAI 的 MMLU 中文译本。',
      'The evaluation page marks this test as legacy. It is separate from Intelligence Index v5.0.2 and OpenAI’s MMLU translation.',
    ],
    requirements: [
      '方法页的 Additional Evaluations 列出语言范围。查看单语言页面后再考虑平均分。',
      'See Additional Evaluations for language coverage. Review individual languages before relying on the mean.',
    ],
    parts: [
      {
        name: 'Global-MMLU-Lite',
        note: [
          '约 6,000 道选择题，每种语言约 400 题，按方法页近似数记录。',
          'Approximately 6,000 questions, about 400 per language according to the methodology.',
        ],
      },
    ],
    links: { docs: intelligence, board: multiBoard, source: multiTask },
  },
  {
    ...board,
    ...multilingual,
    id: 'aa-multilingual-board',
    name: 'Artificial Analysis · Multilingual Leaderboard',
    alias: '多语言榜单 Global-MMLU-Lite',
    desc: [
      '切换语言，比较同一组模型在各语种下的表现。',
      'Switch languages to compare the same models across language splits.',
    ],
    io: ['语言与模型 → 跨语言热图及单语言榜单', 'Languages and models → heatmap and per-language tables'],
    metric: [
      '多语言指数 ↑。归一化视图在每种语言内独立着色，绝对值视图保留原分数。',
      'Multilingual Index ↑. Normalized colors are relative within each language. Absolute view shows the underlying values.',
    ],
    limit: [
      '两列颜色相同不代表两种语言的绝对得分相同。',
      'The same color in different columns does not imply equal absolute scores.',
    ],
    requirements: [
      '核对原站评测模式和版本。Global-MMLU-Lite 单项页有历史标记。',
      'Check the model settings and version. The Global-MMLU-Lite page carries a legacy label.',
    ],
    related: ['aa-multilingual'],
    links: { board: multiBoard, docs: intelligence, source: multiTask },
  },
  {
    ...board,
    id: 'widesearch-official',
    name: 'WideSearch · ByteDance Seed',
    alias: 'WideSearch 官方榜 整表成功率 SR Avg@4',
    region: ['global'],
    org: 'ByteDance Seed',
    country: ['CN'],
    langs: ['en', 'zh'],
    domains: ['search', 'agents'],
    tasks: ['wide', 'web'],
    target: 'agent',
    desc: [
      '官方榜按整表成功率排序，检验搜全并填对一张表的能力。',
      'The official board ranks agents on fully correct tables.',
    ],
    io: ['问题与指定字段 → 全部实体和属性', 'Question and column schema → all entities and attributes'],
    metric: [
      'SR Avg@4 ↑，四次试验的平均整表成功率。另列 Pass@4、行级和单元格 F1。',
      'SR Avg@4 ↑, mean whole-table success over four trials. Pass@4, row and item F1 appear separately.',
    ],
    limit: [
      '只错一格也会失去整题成功分。不能和单元格 F1 混排。',
      'One wrong cell can invalidate an entire table. Item F1 uses a different denominator.',
    ],
    requirements: [
      '核对 Agent 类型、语言和工具环境。共 200 题，中英各 100 题。',
      'Match agent type, language and tools. The 200 tasks split evenly between Chinese and English.',
    ],
    related: ['widesearch'],
    links: {
      board: 'https://widesearch-seed.github.io/#leaderboard',
      data: 'https://huggingface.co/datasets/ByteDance-Seed/WideSearch',
    },
  },
  {
    ...board,
    id: 'widesearch-openrouter',
    name: 'WideSearch · OpenRouter',
    alias: 'WideSearch 第三方榜 单元格 Item F1',
    region: ['global'],
    org: 'OpenRouter',
    country: ['US'],
    langs: ['zh', 'en'],
    domains: ['search', 'agents'],
    tasks: ['wide', 'search-api'],
    target: 'api',
    desc: [
      '第三方榜按单元格得分比较搜索提供商、调用方式与预算。',
      'A third-party comparison of search providers, request formats and budgets by item quality.',
    ],
    io: [
      '相同模型与表格任务 → 不同搜索配置下的表格',
      'Same model and table tasks → tables across search configurations',
    ],
    metric: [
      'Item F1 ↑，按答案项对齐计算精确率和召回率的调和平均。',
      'Item F1 ↑, the harmonic mean of precision and recall over answer items.',
    ],
    limit: [
      '部分填对即可获得分数。这个数值不能当成完全正确的表格比例。',
      'Partly correct tables can earn credit. This score does not measure the fraction of perfect tables.',
    ],
    requirements: [
      '先锁定回答模型，再选 1、5、25 次预算或插件模式，另查价格与耗时。',
      'Fix the model, compare budgets of 1, 5 or 25 or plugin mode, then inspect cost and time.',
    ],
    updated: '2026-08-18',
    change: ['页面标注的最近一次运行时间，按 UTC 记录。', 'Latest benchmark run shown on the board, in UTC.'],
    related: ['widesearch'],
    links: { board: routerWide, update: routerWide },
  },
  {
    ...board,
    ...search,
    id: 'aa-search-board',
    name: 'Artificial Analysis · Search API Leaderboard',
    alias: '搜索 API 榜单 搜索服务 成本 时延',
    desc: [
      '查看各家搜索 API 的总分、单项表现、任务成本与延迟。',
      'Inspect provider scores, component results, per-task cost and latency.',
    ],
    io: [
      '指定回答系统中的搜索 API → 答案质量与资源消耗',
      'Search API within the tested system → answer quality and resource use',
    ],
    metric: [
      '官方 Search Index ↑，另列每任务美元成本、每次搜索用时。',
      'Official Search Index ↑, with separate USD per task and time per query.',
    ],
    limit: [
      '只能解释该回答模型及配置下的效果，无法判断自有 URL 的排序质量。',
      'Applies to the tested answering setup. It cannot assess the order of your own URLs.',
    ],
    requirements: [
      '选择相同配置，分别查看三项子分与无搜索参照。私有题限制复算。',
      'Compare matching settings and inspect all three component scores and the no-search baseline. Private items limit replication.',
    ],
    related: ['aa-search'],
    links: { board: searchBoard, docs: searchMethod },
  },
  {
    ...board,
    ...general,
    id: 'aa-model-board',
    name: 'Artificial Analysis · LLM Leaderboard',
    alias: '大语言模型排行榜 AA',
    desc: [
      '查找模型综合能力、推理配置、价格和输出速度。',
      'Review model intelligence, reasoning settings, price and throughput.',
    ],
    io: ['指定版本及推理配置 → 模型对照表', 'Model version and reasoning effort → comparison table'],
    metric: [
      '官方 Intelligence Index ↑，价格与每秒输出 Token 分列。',
      'Official Intelligence Index ↑. Price and output tokens per second have separate columns.',
    ],
    limit: [
      '同一模型的推理配置会影响分数和成本。单列评测未必计入指数。',
      'Reasoning effort can change scores and cost. Individually listed tests may be outside the index.',
    ],
    requirements: [
      '先核对方法版本、模型标签和筛选范围，再打开模型页。',
      'Check the method revision, model label and filters before opening a model page.',
    ],
    related: ['aa-intelligence'],
    links: { board: modelBoard, docs: intelligence },
  },
  {
    ...board,
    ...sc,
    id: 'superclue-board',
    name: 'SuperCLUE · General Leaderboard',
    alias: '中文通用大模型测评 总榜 五大任务榜单',
    version: '2026-11',
    desc: [
      '按评测期次查看中文通用总分、任务分和补测报告。',
      'Select the Chinese evaluation edition to inspect overall and task scores.',
    ],
    io: ['模型及评测期次 → 综合榜和五类任务榜', 'Model and edition → overall and five task tables'],
    metric: [
      '官方智能指数 ↑，满分 100。单项榜反映不同能力。',
      'Official Intelligence Index ↑, out of 100. Individual tables capture distinct capabilities.',
    ],
    limit: [
      '其他期次的任务构成可能不同。平台公告更新时间不能用作成绩日期。',
      'Task composition can vary by edition. Platform news dates do not date these results.',
    ],
    requirements: [
      '在原榜选择 2026 年 11 月。补测文章记录 Qwen4-Max、Hy4 的结果，微信原文可能要求验证。',
      'Select November 2026. The report on Qwen4-Max and Hy4 may require WeChat verification.',
    ],
    related: ['superclue-index'],
    links: { board: superBoard, docs: superMethod, source: superReport },
  },
  {
    ...board,
    ...sky,
    id: 'skyeval-board',
    name: 'SkyEval · Official Leaderboard',
    alias: '晓天衡宇 综合指数排名 单项基准排名',
    desc: [
      '对照综合指数、六项基准原始分和运行效率。',
      'Compare the overall index, six individual test results and efficiency.',
    ],
    io: [
      '模型与单项基准 → 能力排名和效率图表',
      'Model and evaluation → capability tables and efficiency charts',
    ],
    metric: [
      '官方 SKYEVAL INDEX ↑。查看单项时按其具体计分规则解读。',
      'Official SKYEVAL INDEX ↑. Each component has its own scoring rule.',
    ],
    limit: [
      '单项分数和综合分量纲可能不同，耗时与价格应单独核对。',
      'Individual and aggregate scales can differ. Compare time and price separately.',
    ],
    requirements: [
      '在“单项基准排名”选择对应任务，查看示例及送评指引。',
      'Open the individual rankings for each task, examples and evaluation requests.',
    ],
    access: ['reference', 'apply'],
    related: ['skyeval-index'],
    links: { board: skyBoard },
  },
  {
    ...board,
    ...compass,
    id: 'compassrank',
    name: 'CompassRank · LLM',
    version: 'V3.0',
    langs: [],
    domains: ['knowledge', 'agents', 'safety'],
    access: ['reference', 'apply', 'private'],
    desc: [
      '查看司南大语言模型官方评测榜，区分仅文本和全量基准。',
      'Browse OpenCompass official language-model results for text-only or full evaluations.',
    ],
    io: ['模型与评测范围 → 平均分和各能力得分', 'Model and scope → average score and capability breakdown'],
    metric: [
      '官方榜平均分 ↑。可查看知识、抽象、推理、交互、安全和智能体等维度。',
      'Official average score ↑ with dimensions including knowledge, reasoning, interaction, safety and agency.',
    ],
    limit: [
      '自建闭源榜、公开学术榜与竞技场投票采用不同协议。',
      'In-house, public academic and arena results follow different protocols.',
    ],
    requirements: [
      '查阅发布规则。自建评测集有公开验证材料，正式题目受限。',
      'Read the rules. The in-house evaluation has public validation material and restricted test questions.',
    ],
    updated: '2026-11-20',
    change: ['官方评测榜新增模型成绩。', 'The official leaderboard added a model result.'],
    links: { board: compassRank, docs: compassRules, update: compassRank },
  },
  {
    ...board,
    ...compass,
    id: 'mmbench-history',
    name: 'MMBench · Leaderboard',
    version: 'v1.1 / v1.0',
    langs: ['zh', 'en'],
    domains: ['vision'],
    tasks: ['image-qa'],
    status: 'archived',
    access: ['reference', 'closed'],
    desc: [
      '中英文多模态历史榜，官方在线送评已于 2026-03-31 关闭。',
      'Historical multilingual results. Online evaluation closed on 2026-03-31.',
    ],
    io: [
      '模型与 Test 分区 → 历史总分和能力分项',
      'Model and test split → historical overall and skill scores',
    ],
    metric: [
      '官方 Overall ↑，分别查看 Test 与 Test (CN)，筛选已核验成绩。',
      'Official Overall ↑. Select Test or Test (CN) and filter verified results.',
    ],
    limit: [
      '停更公告仅适用于在线服务及对应榜单。数据和本地工具另查。',
      'The closure concerns the hosted service and its leaderboard. Check data and local tools separately.',
    ],
    requirements: [
      '选择相同版本、语言和验证状态，仅查历史记录。',
      'Match version, language and verification status. Results are historical.',
    ],
    related: ['mmbench'],
    links: {
      board: 'https://mmbench.opencompass.org.cn/leaderboard',
      code: 'https://github.com/open-compass/MMBench',
    },
  },
  {
    ...board,
    id: 'sea-helm-id',
    name: 'SEA-HELM · Indonesian Performance',
    alias: '东南亚 印尼语 印度尼西亚语 榜单 Bahasa Indonesia',
    org: 'AI Singapore',
    country: ['SG'],
    region: ['SEA', 'ID'],
    langs: ['id'],
    domains: ['language', 'knowledge'],
    tasks: ['multilingual'],
    desc: [
      '查看印尼语分区中不同模型的得分和不确定性。',
      'Inspect model scores and uncertainty on the Indonesian split.',
    ],
    io: ['印尼语任务 → 模型分数与区间', 'Indonesian tasks → scores and intervals by model'],
    metric: [
      '官方印尼语得分 ↑，展示 2,000 次自助抽样均值和 95% 置信区间。',
      'Official Indonesian score ↑. Mean across 2,000 bootstrap samples with 95% confidence intervals.',
    ],
    limit: [
      '只代表印尼语分区，不能替代东南亚多语言总体表现。',
      'This split alone cannot establish performance across Southeast Asia.',
    ],
    requirements: [
      '按模型规模、权重开放性筛选，查看原站任务说明。',
      'Match parameter size and weight availability. Consult task descriptions on the board.',
    ],
    updated: '2026-11-24',
    change: ['印尼语榜数据更新。', 'Indonesian results updated.'],
    related: ['sea-helm'],
    links: { board: seaID, code: seaCode, update: seaID },
  },
  {
    ...board,
    id: 'swe-bench-board',
    name: 'SWE-bench · Official Leaderboards',
    alias: '代码仓库修复榜单 Verified Bash Only',
    org: 'SWE-bench Team',
    country: ['US'],
    region: ['global'],
    langs: ['en'],
    domains: ['code', 'agents'],
    tasks: ['repo'],
    target: 'agent',
    desc: [
      '比较代码智能体在真实仓库中解决 Issue 的比例。',
      'Compare the share of real repository issues solved by coding agents.',
    ],
    io: [
      '仓库、Issue 与执行环境 → 补丁和测试结果',
      'Repository, issue and environment → patch and test outcomes',
    ],
    metric: [
      '官方 % Resolved ↑，分母为该分区实例数。Verified 500 项，Lite 300 项。',
      'Official % Resolved ↑ over instances in the selected split. Verified has 500 and Lite has 300.',
    ],
    limit: [
      'Bash Only 使用统一的 mini-SWE-agent。更改框架后不能只归因于模型。',
      'Bash Only fixes mini-SWE-agent. Changes across harnesses cannot be attributed to the model alone.',
    ],
    requirements: [
      '固定分区、框架和工具预算。按官方说明向 experiments 仓库提交结果。',
      'Match split, harness and tool budget. The submission guide points to the experiments repository.',
    ],
    access: ['reference', 'submit'],
    related: ['swe-bench', 'swe-bench-verified', 'swe-bench-multilingual'],
    links: {
      board: 'https://www.swebench.com/',
      submit: 'https://www.swebench.com/submit.html',
      source: 'https://github.com/SWE-bench/experiments',
    },
  },
  {
    ...board,
    id: 'deepresearch-board',
    name: 'DeepResearch Bench · Leaderboard',
    alias: '深度研究报告 引文 排行榜',
    version: 'v1',
    org: 'USTC · Metastone Technology',
    country: ['CN'],
    region: ['global'],
    langs: ['zh', 'en'],
    domains: ['search', 'agents', 'factual'],
    tasks: ['report'],
    target: 'agent',
    desc: [
      '分别查看深度研究报告质量和引用可信度。',
      'Inspect report quality and citation trustworthiness separately.',
    ],
    io: ['中英文研究任务 → 带引文的研究报告', 'Chinese and English research tasks → reports with citations'],
    metric: [
      '官方 RACE 衡量报告质量。FACT 统计有效引用数和引用准确率。',
      'Official RACE assesses report quality. FACT measures effective citations and citation accuracy.',
    ],
    limit: [
      '报告质量分无法直接换算成短答案准确率，引用量也不等于引用正确率。',
      'Report quality cannot be converted to short-answer accuracy. Citation count alone says little about correctness.',
    ],
    requirements: [
      '原始版本共 100 项任务。核对报告生成预算、裁判与网页抓取条件。',
      'The original release has 100 tasks. Verify the report budget, judge and page-fetch conditions.',
    ],
    related: ['deepresearch-bench'],
    links: {
      board: 'https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard',
      docs: 'https://deepresearch-bench.github.io/',
    },
  },
  {
    ...platform,
    ...compass,
    id: 'opencompass',
    name: 'OpenCompass',
    domains: ['knowledge', 'vision', 'agents', 'math', 'safety'],
    desc: [
      '用司南评测框架组织模型、数据集、推理后端和评分器。',
      'Configure models, datasets, inference backends and graders with the OpenCompass framework.',
    ],
    io: [
      '模型与数据集配置 → 评测任务和报告',
      'Model and dataset configuration → evaluation jobs and reports',
    ],
    metric: [
      '各任务有独立指标，查榜前先确认评测协议。',
      'Each task defines its metric. Check the protocol before comparing results.',
    ],
    limit: [
      '平台收录不代表司南是原始作者。平台本身没有统一总分。',
      'Inclusion does not establish authorship. The platform has no single overall score.',
    ],
    requirements: [
      '先看项目文档，再按数据集许可和模型接口准备运行环境。',
      'Start with the project docs, dataset terms and model interface requirements.',
    ],
    related: ['compasshub', 'compassrank', 'mmbench-history'],
    links: { source: 'https://opencompass.org.cn/', code: compassDocs, docs: compassRules },
  },
  {
    ...platform,
    ...compass,
    id: 'compasshub',
    name: 'CompassHub',
    domains: ['knowledge', 'vision', 'agents', 'math', 'robotics'],
    desc: [
      '按评测对象、学科、核心能力和来源浏览司南收录的评测集。',
      'Find evaluations by target, subject, capability and provenance.',
    ],
    io: ['任务或能力 → 对应数据集与说明', 'Task or capability → dataset entries and guidance'],
    metric: [
      '基准目录不计算模型分数，成绩见 CompassRank。',
      'The catalogue does not assign scores. Open CompassRank to inspect results.',
    ],
    limit: [
      '在线评测能力按条目确认，不能从平台收录推断。',
      'Hosted evaluation depends on the individual entry.',
    ],
    requirements: [
      '按官方自建、合作共建或开源收录筛选，回原项目查许可。',
      'Filter by in-house, joint or community source and consult the original project for licensing.',
    ],
    related: ['compassrank'],
    links: { source: compassHub, docs: compassDocs },
  },
  {
    ...platform,
    ...aa,
    id: 'artificial-analysis',
    name: 'Artificial Analysis',
    alias: 'AA 人工智能评测',
    domains: ['knowledge', 'code', 'math', 'search', 'vision', 'audio'],
    desc: [
      '按模型或搜索服务查看综合指数、专项方法和运行成本。',
      'Browse model and search-provider indices, methods and operating costs.',
    ],
    io: ['候选模型或服务 → 方法、分项成绩与成本', 'Candidate model or service → methods, scores and costs'],
    metric: [
      '模型综合指数与搜索指数独立计算，被测对象和构成都不同。',
      'Model intelligence and search quality use different targets and inputs.',
    ],
    limit: [
      '私有评测无法从公开页面完整重跑。',
      'Private evaluations cannot be reconstructed from public pages alone.',
    ],
    requirements: [
      '先选测量对象，再查对应的方法版本。团队在美国和澳大利亚设点。',
      'Choose a target and inspect its method version. The team has US and Australian locations.',
    ],
    related: [
      'aa-search',
      'aa-intelligence',
      'aa-multilingual',
      'aa-model-board',
      'aa-search-board',
      'aa-multilingual-board',
    ],
    links: { source: 'https://artificialanalysis.ai/', docs: 'https://artificialanalysis.ai/careers' },
  },
  {
    ...platform,
    ...sc,
    id: 'superclue',
    name: 'SuperCLUE',
    alias: '中文大模型测评基准',
    desc: [
      '浏览中文通用测评、专项能力评测与历期报告。',
      'Browse Chinese general evaluations, specialist tests and earlier reports.',
    ],
    io: ['任务类型和期次 → 评测说明与榜单', 'Task type and edition → evaluation notes and results'],
    metric: [
      '通用测评提供智能指数，专项评测另有口径。',
      'The general evaluation reports an Intelligence Index. Specialist evaluations have separate protocols.',
    ],
    limit: [
      '专项结果不能直接累加到通用测评总分。',
      'Specialist scores cannot simply be added to the general score.',
    ],
    requirements: [
      '在通用榜切换期次，核对测评维度和样本范围。',
      'Switch editions on the general board to check the dimensions and coverage.',
    ],
    related: ['superclue-index', 'superclue-board'],
    links: { source: 'https://www.superclueai.com/homepage', docs: superMethod },
  },
  {
    ...platform,
    ...sky,
    id: 'skyeval',
    name: 'SkyEval',
    alias: '晓天衡宇',
    desc: [
      '查阅自建基准的任务示例、指标说明、能力和效率图表。',
      'Explore in-house examples, scoring methods, capability and efficiency charts.',
    ],
    io: ['能力维度 → 任务示例与单项榜', 'Capability dimension → examples and individual tables'],
    metric: [
      '单项榜、加权指数及效率分析分别展示。',
      'Component scores, the weighted index and efficiency are reported separately.',
    ],
    limit: [
      '任务示例只展示部分内容，完整题目可用性需另行确认。',
      'Examples cover only a sample. Verify access to the full task set independently.',
    ],
    requirements: [
      '查看原站“指数使用指南”中的模型送评说明。',
      'See the site’s index guide for model evaluation requests.',
    ],
    related: ['skyeval-index', 'skyeval-board'],
    links: { source: 'https://skyeval.com/', docs: skyBoard },
  },
  {
    ...platform,
    id: 'sea-lion',
    name: 'SEA-LION · SEA-HELM',
    alias: 'AI Singapore 新加坡 东南亚 多语',
    org: 'AI Singapore',
    country: ['SG'],
    region: ['SEA'],
    langs: ['id', 'ms', 'th', 'vi', 'my', 'tl', 'ta'],
    domains: ['language', 'knowledge'],
    tasks: ['multilingual'],
    desc: ['按东南亚语言查任务说明和模型表现。', 'Explore Southeast Asian language tasks and model results.'],
    io: ['语言和模型选择 → 分语言的表现与区间', 'Languages and models → language profiles and intervals'],
    metric: [
      '分语言图表列出抽样区间，区域汇总另看 SEA Overall。',
      'Language charts show uncertainty. SEA Overall reports the regional view.',
    ],
    limit: [
      '发布团队所在地与各语言覆盖地区需分开看。',
      'The publisher’s location and language coverage are separate.',
    ],
    requirements: [
      '选择语言分区和模型规模，再核对评测设置。',
      'Select a language and model size, then check evaluation settings.',
    ],
    related: ['sea-helm', 'sea-helm-id'],
    links: { source: 'https://leaderboard.sea-lion.ai/', code: seaCode },
  },
  {
    ...platform,
    id: 'openrouter',
    name: 'OpenRouter · Benchmarks',
    org: 'OpenRouter',
    country: ['US'],
    domains: ['search', 'agents'],
    target: 'api',
    desc: [
      '按搜索工具和模型配置比较回答质量、成本与速度。',
      'Compare answer quality, cost and speed across model and search-tool configurations.',
    ],
    io: ['模型、工具和预算 → 分任务表现', 'Model, tools and budget → task-specific results'],
    metric: [
      '分任务查看质量分数、单题成本和平均耗时。',
      'Inspect task-specific quality, cost per question and mean time.',
    ],
    limit: [
      '第三方运行的协议可能不同于原作者的榜单。',
      'Third-party configurations may differ from the original project’s protocol.',
    ],
    requirements: [
      '先锁定模型和预算，再比较服务商。',
      'Hold model and budget fixed before comparing providers.',
    ],
    related: ['widesearch-openrouter'],
    links: { source: 'https://openrouter.ai/benchmarks' },
  },
  {
    ...platform,
    id: 'kaggle',
    name: 'Kaggle Benchmarks',
    org: 'Kaggle',
    country: ['US'],
    domains: ['knowledge', 'math', 'code', 'agents'],
    desc: [
      '从 Benchmark 或 Task 两种视角查找评测和作者。',
      'Find evaluations and creators through benchmark and task views.',
    ],
    io: [
      '任务、创建者或模型 → 评测说明与关联结果',
      'Task, creator or model → evaluation details and related results',
    ],
    metric: [
      '按具体任务查评分方法，套件需另查汇总规则。',
      'Check scoring by task and aggregation rules by benchmark.',
    ],
    limit: [
      '托管方和创建者可能不同，数据许可按项目确认。',
      'Hosts and creators can differ. Check the underlying project’s terms.',
    ],
    requirements: [
      '可公开浏览目录。运行、贡献和受限资源可能需要账号。',
      'The directory is public. Runs, contributions and restricted resources may require an account.',
    ],
    links: { source: 'https://www.kaggle.com/benchmarks' },
  },
  {
    ...platform,
    id: 'benchmarklist',
    name: 'BenchmarkList',
    org: 'BenchmarkList',
    country: [],
    domains: ['search', 'code', 'agents', 'vision', 'math', 'knowledge'],
    desc: [
      '按能力树查找基准、模型和公开成绩入口。',
      'Use capability categories to find benchmarks, models and public results.',
    ],
    io: ['能力分类或名称 → 基准条目与成绩来源', 'Category or name → benchmark entries and score sources'],
    metric: ['聚合目录保留各项目的原始指标。', 'Consult each project’s original metric in the directory.'],
    limit: [
      '搜索类项目分散在不同分支，只查一类会漏项。',
      'Search tasks span categories. A single branch may miss relevant projects.',
    ],
    requirements: [
      '交叉查看 Search + RAG 和 Browser / Web，再回到原项目核实。',
      'Browse both Search + RAG and Browser / Web, then verify at the original project.',
    ],
    links: { source: 'https://benchmarklist.com/benchmarks/' },
  },
]
