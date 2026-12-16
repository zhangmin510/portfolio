import ecosystem from './ecosystem.js'

// Reuse the exact parts shown on the main cards for the matching editions.
// Earlier editions link only to catalog records for the applicable task.
const index = (id) => ecosystem.find((r) => r.id === id)
const history = index('aa-intelligence').links.docs + '#version-history'
const announcement = (version) =>
  'https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v' +
  version.replaceAll('.', '-')
const edition = (version, date, zh, en, parts, url = history) => ({
  version,
  date,
  url,
  summary: [zh, en],
  ...(parts ? { parts } : {}),
  ...(/^v[123][.]/.test(version) ? { partial: true } : {}),
})
const part = (name, weight, zh, en, id) => ({
  name,
  ...(id ? { id } : {}),
  ...(weight != null ? { weight: weight + '%' } : {}),
  note: [zh, en],
})

const five = index('aa-intelligence').parts
const earlyFive = five.map((p) =>
  p.name === 'Terminal-Bench 4.1' ? { ...p, name: 'Terminal-Bench 4.0' } : p,
)
const hle = (w) =>
  part(
    "Humanity's Last Exam",
    w,
    '使用 HLE 原任务，v5 改用 HLE-Diamond。',
    'Original HLE task. The Diamond selection enters in v5.',
    'hle',
  )
const gpqa = (w) =>
  part(
    'GPQA Diamond',
    w,
    '研究生级科学选择题，仅 Diamond 子集。',
    'Graduate science multiple choice, Diamond split only.',
    'gpqa',
  )
const aaKnowledge = (w) =>
  part(
    'AA-Omniscience',
    w,
    w === 15
      ? '准确率 10%，1 减幻觉率 5%。'
      : w === 12
        ? '准确率 8%，1 减幻觉率 4%。'
        : '考察知识和幻觉控制。',
    w === 15
      ? '10% for accuracy and 5% for one minus hallucination rate.'
      : w === 12
        ? '8% for accuracy and 4% for one minus hallucination rate.'
        : 'Knowledge and hallucination control.',
  )
const crit = (w) => part('CritPt', w, '原版物理推理评测。', 'Original physics reasoning evaluation.')
const coding = (w) =>
  part(
    'SciCode',
    w,
    w === 10 ? '脚本独立执行，判分超时上限 300 秒。' : '科学计算编程。',
    w === 10 ? 'Isolated execution with a 300-second grading timeout.' : 'Scientific programming.',
  )
const lcr = (w, rev = false) =>
  part(rev ? 'AA-LCR v1.1' : 'AA-LCR', w, '长上下文推理。', 'Long-context reasoning.')
const ifbench = part('IFBench', null, '测试复杂指令遵循。', 'Complex instruction following.')
const telecom = part('τ²-Bench Telecom', null, '只取电信客服任务。', 'Telecom customer support tasks only.')
const hard = part('Terminal-Bench Hard', null, '终端操作困难子集。', 'Hard subset of terminal workflows.')
const banking = (w, original = false) =>
  part(
    'τ³-Banking',
    w,
    original ? '银行业务智能体任务。' : '沿用上游 tau2-bench v1.0.1 数据和评分器。',
    original ? 'Agent workflows in banking.' : 'Upstream tau2-bench v1.0.1 dataset and grader.',
  )
const terminal = (w) =>
  part('Terminal-Bench 2.1', w, '提高轮数上限，取消 token 上限。', 'Higher turn limits with no token cap.')
const gdp = (w, rev = false) =>
  rev
    ? part(
        'GDPval-AA v2.1',
        w,
        'DeepSeek V4.1 Flash (max) 的 Elo 固定为 1600。',
        'DeepSeek V4.1 Flash (max) anchors Elo at 1600.',
      )
    : part(
        'GDPval-AA v2',
        w,
        '人类专家的 Elo 基准为 1000，最多运行 250 轮。',
        'Human experts anchor Elo at 1000. Runs allow up to 250 turns.',
      )
const fourOne = (original) => [
  gdp(20),
  terminal(16),
  banking(14, original),
  hle(12),
  aaKnowledge(12),
  coding(8),
  gpqa(6),
  lcr(6),
  crit(6),
]
const laterFour = (automation, revised = false) => [
  gdp(10, revised),
  part(
    revised ? 'AA-Briefcase v1.1' : 'AA-Briefcase',
    15,
    '成对比较知识工作交付物。',
    'Pairwise comparison of knowledge work deliverables.',
  ),
  automation ? part('AutomationBench-AA', 5, '软件操作任务。', 'Software workflows.') : banking(5),
  automation
    ? part('Terminal-Bench 4.0', 10, '66 个任务，使用 mini-swe-agent。', '66 tasks with mini-swe-agent.')
    : terminal(10),
  coding(10),
  lcr(5, true),
  aaKnowledge(15),
  hle(10),
  part('GDP.pdf', 10, '长文档理解与处理。', 'Long-document processing.'),
  crit(10),
]
const four = [
  part('GDPval-AA', null, '知识工作任务。', 'Knowledge work tasks.'),
  telecom,
  hard,
  coding(),
  lcr(),
  aaKnowledge(),
  ifbench,
  hle(),
  gpqa(),
  crit(),
]
const intelligence = [
  edition(
    'v5.0.2',
    '2026-11',
    '与本站主档一致。Terminal-Bench 4.1 保留 66 题，更新验证器。FrontierCode-AA 2.0 改进轨迹扫描和模型复核，用已有尝试重新判分。',
    'Matches the catalog. Terminal-Bench 4.1 keeps the same 66 tasks with updated verifiers. FrontierCode-AA 2.0 regrades existing attempts with a revised trajectory scanner and judge review.',
    five,
  ),
  edition(
    'v5.0.1',
    '2026-11',
    '采用 CritPt 作者改进的判分规则，对所有模型的 CritPt v2 结果重新评分。权重不变。',
    'All models were regraded on CritPt v2 after its authors improved grading reliability. Weights stayed the same.',
    earlyFive,
  ),
  edition(
    'v5.0',
    '2026-10-27',
    '知识工作、编程、科学和通用能力各占 25%。新增 FrontierCode-AA 2.0、Terminal-Bench-Science、HLE-Diamond。移除 GDPval-AA、SciCode、AA-LCR 和原版 HLE。GDP.pdf 从 10% 降至 5%，升级 CritPt 和 AA-Omniscience。',
    'Knowledge work, coding, science and general each receive 25%. FrontierCode-AA 2.0, Terminal-Bench-Science and HLE-Diamond enter. GDPval-AA, SciCode, AA-LCR and original HLE leave. GDP.pdf drops from 10% to 5%. CritPt and AA-Omniscience are upgraded.',
    earlyFive,
    announcement('5'),
  ),
  edition(
    'v4.3.2',
    '2026-09',
    'GDPval-AA v2.1 更换 Elo 参照模型，AA-Briefcase v1.1 仍将 GPT-5.5 (medium) 设为 1000 分。两项成对评分均采用 Crowd-BT 拟合。',
    'GDPval-AA v2.1 changes its Elo anchor. AA-Briefcase v1.1 keeps GPT-5.5 (medium) at 1000. Both fit pairwise ratings with Crowd-BT.',
    laterFour(true, true),
  ),
  edition(
    'v4.3.1',
    '2026-09',
    'AA-Briefcase 和 GDPval-AA v2 的成对比较改用 Claude Opus 5、GPT-5.6 Sol 和 Gemini 3.8 Flash。按量表打分的裁判保持不变。',
    'AA-Briefcase and GDPval-AA v2 switch pairwise judging to Claude Opus 5, GPT-5.6 Sol and Gemini 3.8 Flash. Rubric judges stay unchanged.',
    laterFour(true),
  ),
  edition(
    'v4.3',
    '2026-09-07',
    'AutomationBench-AA 接替 τ³-Banking，仍占 5%。终端任务由 2.1 升至 4.0。GDP.pdf 扩展超大图像的缩放处理范围。',
    'AutomationBench-AA replaces τ³-Banking at 5%. Terminal-Bench moves from 2.1 to 4.0. GDP.pdf resizes more oversized images to meet API limits.',
    laterFour(true),
    announcement('4.3'),
  ),
  edition(
    'v4.2',
    '2026-09-04',
    '新增 AA-Briefcase 和 GDP.pdf，移除 GPQA Diamond，长文推理升级至 AA-LCR v1.1。SciCode 的判分时限从 60 秒延长至 300 秒，并按 v1.0.1 重评。',
    'AA-Briefcase and GDP.pdf enter, GPQA Diamond leaves, and AA-LCR moves to v1.1. SciCode extends grading timeouts from 60 to 300 seconds and regrades under v1.0.1.',
    laterFour(false),
    announcement('4.2'),
  ),
  edition(
    'v4.1.1',
    '2026-08-06',
    'τ³-Banking 改用上游 v1.0.1 数据和评分器。HLE、AA-LCR 与 AA-Omniscience 统一改用 GPT-5.6 Luna (medium) 判分。',
    'τ³-Banking adopts the upstream v1.0.1 data and grader. GPT-5.6 Luna (medium) takes over grading HLE, AA-LCR and AA-Omniscience.',
    fourOne(false),
    announcement('4.1.1'),
  ),
  edition(
    'v4.1',
    '2026-06-15',
    '智能体权重升至 34%。GDPval-AA v2 更新沙箱和评分基准。Terminal-Bench 2.1 接替 Hard 子集，τ³-Banking 接替电信任务。IFBench 仍单独评测，退出总分。',
    'Agents rise to 34%. GDPval-AA v2 revises its sandbox and rating baseline. Terminal-Bench 2.1 replaces Hard and τ³-Banking replaces Telecom. IFBench continues separately outside the index.',
    fourOne(true),
    announcement('4.1'),
  ),
  edition(
    'v4.0',
    '2026-01',
    '智能体、编程、通用、科学推理各占 25%，单项权重未核实。纳入 GDPval-AA、AA-Omniscience、CritPt，移除 MMLU-Pro、LiveCodeBench、AIME 2025。Terminal-Bench Hard 保留 44 项任务。',
    'Agents, coding, general and scientific reasoning each count for 25%. Individual weights are unverified. GDPval-AA, AA-Omniscience and CritPt enter. MMLU-Pro, LiveCodeBench and AIME 2025 leave. Terminal-Bench Hard retains 44 tasks.',
    four,
  ),
  edition(
    'v3.0',
    '2025-09-02',
    '调整各项权重，引入终端和电信智能体评测。下列仅为变更记录明确列出的新增或纳入项。',
    'Weights changed and agent workflows entered. Only the additions explicitly listed in the changelog appear here.',
    [
      hard,
      telecom,
      part('MMLU-Pro', null, '专业知识推理。', 'Advanced knowledge and reasoning.'),
      part(
        'LiveCodeBench',
        null,
        '编程竞赛题。具体时间窗口未核实。',
        'Competitive programming. The task window is unverified.',
        'livecodebench',
      ),
    ],
  ),
  edition(
    'v2.2',
    '2025-08-06',
    '新增 AA-LCR，并调整权重。这里只列新增项，完整组成未核实。',
    'AA-LCR entered and the weights changed. Only the addition is shown. Full composition is unverified.',
    [lcr()],
  ),
  edition(
    'v2.1',
    '2025-08-05',
    '移除 MATH-500 和 AIME 2024，调整权重。这里只列变更记录注明的两项新增任务。',
    'MATH-500 and AIME 2024 left and weights changed. Only the two additions from the changelog are shown.',
    [ifbench, part('AIME 2025', null, '2025 年数学竞赛题。', '2025 competition mathematics.')],
  ),
  edition(
    'v2.0',
    '2025-02-11',
    '仅列下一期移除记录可确认的两项，完整组成与权重未核实。',
    'Only the two tasks confirmed by removals in v2.1 are shown. Full composition and weights are unverified.',
    [
      part('MATH-500', null, '数学推理子集。', 'Mathematical reasoning subset.'),
      part('AIME 2024', null, '2024 年数学竞赛题。', '2024 competition mathematics.'),
    ],
  ),
  edition(
    'v1.0–1.3',
    '2024-01',
    '官方将早期版本合并记载，覆盖至 2025 年 2 月 10 日。各版差异和权重未核实。',
    'The official history groups these early releases through 10 February 2025. Individual changes and weights are unverified.',
  ),
]
// SuperCLUE provides an in-page period picker. The historical Chinese
// scorecard columns document the reporting scope, not the scoring weights.
const sc = (date, zh, en, parts, version = date) =>
  edition(version, date, zh, en, parts, index('superclue-index').links.board)
const axis = (name, zh) => ({
  ...part(name, null, zh + '分项，权重未核实。', 'Reported dimension. Weight unverified.'),
  label: [zh, name],
})
const math = axis('Mathematical Reasoning', '数学推理')
const science = axis('Scientific Reasoning', '科学推理')
const reliability = axis('Hallucination Control', '幻觉控制')
const instructions = axis('Precise Instruction Following', '精确指令遵循')
const generate = axis('Code Generation', '代码生成')
const planning = axis('Agent Task Planning', '智能体任务规划')
const common = [math, reliability, science, instructions]
const late2025 = [...common, generate]
const early2026 = [...late2025, planning]
const scHard = [axis('Hard', 'Hard'), axis('Sciences', '理科'), axis('Humanities', '文科')]
const scOpen = [axis('OPEN', 'OPEN 多轮开放问题'), axis('OPT', 'OPT 客观题')]
const scAgent = axis('Agent', '智能体')
const scEarly2025 = [
  math,
  science,
  generate,
  scAgent,
  instructions,
  axis('Text Comprehension and Creation', '文本理解与创作'),
]
const currentColumns = {
  'Agentic Coding': '智能体编程',
  'Mathematical and Scientific Reasoning': '数理推理',
  'Hallucination Control': '幻觉控制',
  'Precise Instruction Following': '精确指令遵循',
  'Long Context': '超长上下文',
}
const superclue = [
  sc(
    '2026-11',
    '与本站主档一致。中文总榜列出数理推理和超长上下文，数学、科学与任务规划不再单列。可在原站中文界面切换期次，分项权重未核实。',
    'Matches the catalog. The Chinese scorecard lists math and science reasoning and long context. Math, science and task planning no longer have separate columns. Select the period in the Chinese view. Weights are unverified.',
    index('superclue-index').parts.map((p) => ({ ...p, label: [currentColumns[p.name], p.name] })),
  ),
  sc(
    '2026-07',
    '中文总榜的代码生成栏改为智能体编程，任务规划继续单列。这里只记录披露维度，题集变化未核实。',
    'The Chinese scorecard replaces the code generation column with agentic coding. Task planning remains separate. Changes to the underlying tasks are unverified.',
    [...common, axis('Agentic Coding', '智能体编程'), planning],
  ),
  sc(
    '2026-05',
    '总榜沿用三月六个分项，另提供推理模型、推理任务与开源榜。未核实题集是否相同。',
    'The six dimensions match March. Separate views cover reasoning models, reasoning tasks and open models. Identical task sets are unverified.',
    early2026,
  ),
  sc(
    '2026-03',
    '中文总榜沿用 2025 年度测评的六个分项。原站另有基础模型视图。',
    'The Chinese overview keeps the six dimensions from the 2025 annual report. The site also shows a base-model view.',
    early2026,
  ),
  sc(
    '2025',
    '年度测评比同年十一月总榜多列智能体任务规划。年度期次单独汇报。',
    'The annual scorecard includes agent task planning alongside the five dimensions listed in November. It is a separate reporting period.',
    early2026,
    '2025 Annual',
  ),
  sc(
    '2025-11',
    '中文总榜展示五个分项，数学推理和科学推理分别列出。',
    'The Chinese overview reports five dimensions with separate math and science scores.',
    late2025,
  ),
  sc(
    '2025-09',
    '总榜分项与七月相同，另列属地与是否推理。日期取自原站期次选择器，表内部分模型发布日期晚于当期。',
    'The breakdown matches July, with region and reasoning flags added. This date identifies the selected edition. Some model release dates in the table are later.',
    [...late2025, scAgent],
  ),
  sc(
    '2025-07',
    '总榜增加幻觉控制，文本理解与创作不再单列。智能体与代码生成分别展示。',
    'Hallucination control appears and text comprehension and creation no longer has a separate column. Agent and code generation scores remain separate.',
    [math, science, generate, scAgent, instructions, reliability],
  ),
  sc(
    '2025-05',
    '中文总榜沿用三月的六个分项，另列开源与闭源标识。',
    'The Chinese overview retains six dimensions from March and adds an open or closed model label.',
    scEarly2025,
  ),
  sc(
    '2025-03',
    '中文总榜设六个分项，其中包含智能体和文本理解与创作。幻觉控制未单列。',
    'The six reported dimensions include agent tasks and text comprehension and creation. Hallucination control has no separate column.',
    scEarly2025,
  ),
  sc(
    '2024-12',
    '总榜展示 Hard、理科和文科。三列之间是否有题目重合未核实。',
    'The overview shows Hard, sciences and humanities. Overlap across these columns is unverified.',
    scHard,
  ),
  sc(
    '2024-10',
    '理科、文科、Hard 分列。与八月的栏名相同，原站没有据此说明题集是否相同。',
    'Sciences, humanities and Hard remain separate. Matching August column names do not establish that the task sets are identical.',
    scHard,
  ),
  sc(
    '2024-08',
    '总榜沿用六月的三类分项，可分别查理科、文科和 Hard 成绩。',
    'The overview keeps the June breakdown into sciences, humanities and Hard scores.',
    scHard,
  ),
  sc(
    '2024-06',
    '总榜在总分之外展示理科、文科和 Hard 得分。四月只有总分可核对。',
    'The scorecard shows separate sciences, humanities and Hard results in addition to the overall score. April shows only the overall score.',
    scHard,
  ),
  {
    ...sc(
      '2024-04',
      '中文总榜仅披露总分。仅凭该表无法核定分项和权重。',
      'The Chinese overview reports only an overall score. The table does not establish components or weights.',
    ),
    partial: true,
  },
  sc(
    '2024-02',
    '总榜区分 OPEN 多轮对话与 OPT 客观题，需按当期任务范围解读。',
    'The overview separates OPEN multi-turn dialogue from OPT objective questions. Interpret both within this edition.',
    scOpen,
  ),
  sc(
    '2023-12',
    '沿用 OPEN 与 OPT 两列，原站注明 OPT 涵盖三大能力。分项间的权重未核实。',
    'The scorecard keeps OPEN and OPT. The OPT heading names three capability areas. Relative weights are unverified.',
    scOpen,
  ),
  sc(
    '2023-11',
    '十一月单列多轮开放问题和三大能力客观题，分数按当期公布结果解读。',
    'November presents multi-turn open questions and objective questions across three abilities. Scores refer to this reporting period.',
    scOpen,
  ),
  sc(
    '2023-10',
    '总榜在 OPT 栏明确标注三大能力，另列使用方式与发布日期。',
    'The OPT column specifies three capabilities. The overview also lists access methods and release dates.',
    scOpen,
  ),
  sc(
    '2023-09',
    '原站最早可选期次，分列 OPEN 多轮开放问题和 OPT 客观题，标明模型开源或闭源。',
    'The earliest selectable period separates OPEN multi-turn questions and OPT objective questions. It also identifies open and closed models.',
    scOpen,
  ),
]
export default {
  'aa-intelligence': intelligence,
  'superclue-index': superclue,
  'aa-search': [
    edition(
      '2026-08-18',
      '2026-08-18',
      '发布快照，按日期标识，官方未给版号。与本站主档口径一致。固定 GPT-5.6 Luna (medium) 和 Stirrup 框架，最多 25 轮，比较不同搜索服务。',
      'Launch snapshot labeled by date. No official version number is given. As in the catalog, search services are compared using GPT-5.6 Luna (medium) with Stirrup for up to 25 turns.',
      index('aa-search').parts,
      'https://artificialanalysis.ai/articles/search-api',
    ),
  ],
}
