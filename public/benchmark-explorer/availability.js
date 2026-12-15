// Public disclosure by release, partition or resource. Missing fields are unverified.
// "open" describes the listed artifact only. Access to external tools, APIs or test
// submission services is independent, and no ongoing submission test is implied.
export default {
  'browsecomp-zh': [
    {
      scope: ['中文联网查证 · 289 题', 'Chinese web verification · 289 items'],
      source: 'https://github.com/PALIN2018/BrowseComp-ZH',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: [
        '按仓库说明读取加密表格。检索工具和裁判服务另备。',
        'Follow the repository instructions for the encrypted file. Supply search tools and a judge separately.',
      ],
    },
    { scope: ['原论文实验', 'Paper results'], source: 'https://arxiv.org/abs/2504.19314', results: 'open' },
  ],
  browsecomp: [
    {
      scope: ['英文题与加密答案', 'English tasks and encrypted keys'],
      source: 'https://github.com/openai/simple-evals/blob/main/browsecomp_eval.py',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: [
        '脚本包含读取和判分逻辑。搜索服务另行配置。',
        'The script includes loading and grading. Search service setup is separate.',
      ],
    },
    {
      scope: ['发布报告', 'Release report'],
      source: 'https://openai.com/index/browsecomp/',
      results: 'open',
    },
  ],
  widesearch: [
    {
      scope: ['中文及英文任务', 'Chinese and English tasks'],
      source: 'https://huggingface.co/datasets/ByteDance-Seed/WideSearch',
      questions: 'open',
      answers: 'open',
      note: [
        '每种语言 100 题，标准输出为 CSV 表格。',
        'Each language has 100 tasks with reference CSV tables.',
      ],
    },
    {
      scope: ['表格评分工具', 'Table evaluation tools'],
      source: 'https://github.com/ByteDance-Seed/WideSearch',
      scorer: 'open',
      code: 'open',
      note: ['部分字段需要外部模型判分。', 'Some fields require an external judge.'],
    },
    {
      scope: ['官方整表成功率榜', 'Official whole-table success results'],
      source: 'https://widesearch-seed.github.io/',
      results: 'open',
    },
  ],
  t2reranking: [
    {
      scope: ['开发集 · 正负段落', 'Development · positive and negative passages'],
      source: 'https://huggingface.co/datasets/C-MTEB/T2Reranking',
      questions: 'open',
      answers: 'open',
      note: [
        '正例和负例用于评价排序，未提供任意网址的金标准。',
        'The labels cover supplied passages. They do not cover arbitrary URLs.',
      ],
    },
    {
      scope: ['C-MTEB 重排评测', 'C-MTEB reranking evaluation'],
      source: 'https://github.com/FlagOpen/FlagEmbedding/blob/master/research/C_MTEB/README.md',
      scorer: 'open',
      code: 'open',
    },
  ],
  t2retrieval: [
    {
      scope: ['固定语料与检索请求', 'Fixed corpus and retrieval queries'],
      source: 'https://huggingface.co/datasets/C-MTEB/T2Retrieval',
      questions: 'open',
    },
    {
      scope: ['独立相关性标注', 'Separate relevance judgments'],
      source: 'https://huggingface.co/datasets/C-MTEB/T2Retrieval-qrels',
      answers: 'open',
    },
    {
      scope: ['C-MTEB 检索评测', 'C-MTEB retrieval evaluation'],
      source: 'https://github.com/FlagOpen/FlagEmbedding/blob/master/research/C_MTEB/README.md',
      scorer: 'open',
      code: 'open',
    },
  ],
  'c-mteb': [
    {
      scope: ['评测套件', 'Evaluation suite'],
      source: 'https://github.com/FlagOpen/FlagEmbedding/blob/master/research/C_MTEB/README.md',
      scorer: 'open',
      code: 'open',
      note: ['各子任务的数据与许可应分别检查。', 'Check each task’s data and license separately.'],
    },
  ],
  beir: [
    {
      scope: ['检索与排序工具', 'Retrieval and ranking tools'],
      source: 'https://github.com/beir-cellar/beir',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['各语料库与相关性标签', 'Collections and judgments'],
      source: 'https://github.com/beir-cellar/beir#beers-available-datasets',
      questions: 'partial',
      answers: 'partial',
      note: [
        '部分集合需要从原发布方单独取得。',
        'Some collections require separate access through their original publishers.',
      ],
    },
  ],
  'deepresearch-bench': [
    {
      scope: ['第一版 · 中英文', 'First edition · Chinese and English'],
      source: 'https://huggingface.co/datasets/muset-ai/DeepResearch-Bench-Dataset',
      questions: 'open',
      answers: 'open',
      note: [
        '参考报告用于辅助评测，开放式写作允许多种有效答案。',
        'Reference reports support assessment. Many written responses may be valid.',
      ],
    },
    {
      scope: ['报告与引文评测', 'Report and citation evaluation'],
      source: 'https://github.com/Ayanami0730/deep_research_bench',
      scorer: 'open',
      code: 'open',
      note: [
        '模型裁判和来源网页的访问条件会影响复现。',
        'Reproduction depends on judge access and availability of cited pages.',
      ],
    },
    {
      scope: ['报告与引用成绩', 'Report and citation results'],
      source: 'https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard',
      results: 'open',
    },
  ],
  'deepresearch-bench-ii': [
    {
      scope: ['第二版研究任务', 'Second edition research tasks'],
      source: 'https://huggingface.co/datasets/muset-ai/DeepResearch-Bench-II-Dataset',
      questions: 'open',
    },
    {
      scope: ['第二版评分工具', 'Second edition grading pipeline'],
      source: 'https://github.com/imlrz/DeepResearch-Bench-II',
      scorer: 'open',
      code: 'open',
      note: ['先检查裁判版本和排除项。', 'Check judge versions and exclusions first.'],
    },
    {
      scope: ['第二版结果页', 'Second edition results'],
      source: 'https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard',
      results: 'open',
    },
  ],
  'xbench-deepsearch': [
    {
      scope: ['公开版本', 'Public release'],
      source: 'https://github.com/xbench-ai/xbench-evals',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: [
        '公开 CSV 需按作者说明解密，搜索和裁判需另配。',
        'Use the supplied CSV instructions. Configure search and judging separately.',
      ],
      results: 'open',
    },
    {
      scope: ['最新版本送评申请', 'Request an evaluation on the latest version'],
      submit: 'apply',
      source: 'https://github.com/xbench-ai/xbench-evals',
      note: [
        '按官方说明提供 Agent 公开访问地址并联系主办方。未实测受理，不代表可下载保留题。',
        'Contact the operator with a public agent URL. Acceptance was not tested and a request does not grant access to holdout items.',
      ],
    },
  ],
  webwalkerqa: [
    {
      scope: ['主评测集', 'Main evaluation split'],
      source: 'https://huggingface.co/datasets/callanwu/WebWalkerQA',
      questions: 'open',
      answers: 'open',
      note: [
        '起始网址和目标答案可用，网页内容可能变化。',
        'Start URLs and reference answers are provided. Website content can change.',
      ],
    },
    {
      scope: ['网页任务判分', 'Web task grading'],
      source: 'https://github.com/Alibaba-NLP/DeepResearch/tree/main/WebAgent/WebWalker',
      scorer: 'open',
      code: 'open',
    },
  ],
  deepsearchqa: [
    {
      scope: ['公开评测集', 'Public evaluation set'],
      source: 'https://huggingface.co/datasets/google/deepsearchqa',
      questions: 'open',
      answers: 'open',
      note: [
        '题目、答案列表和裁判提示可查，另需搜索及判分服务。',
        'Questions, answer lists and judge prompts are public. Search and grading services are separate.',
      ],
    },
    {
      scope: ['Kaggle 示例', 'Kaggle starter'],
      source: 'https://www.kaggle.com/code/andrewmingwang/deepsearchqa-starter-code',
      code: 'open',
    },
    {
      scope: ['Kaggle 成绩', 'Kaggle results'],
      source: 'https://www.kaggle.com/benchmarks/google/dsqa',
      results: 'open',
    },
  ],
  'aa-omniscience': [
    {
      scope: ['公开子集 · 300 题', 'Public subset · 300 items'],
      source: 'https://huggingface.co/datasets/ArtificialAnalysis/AA-Omniscience-Public-v1.1',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['私有保留题 · 2,700 题', 'Private holdout · 2,700 items'],
      source: 'https://artificialanalysis.ai/methodology/intelligence-benchmarking#aa-omniscience',
      questions: 'private',
      answers: 'private',
      note: ['公开部分无法复现完整分数。', 'The public subset cannot reproduce the full score.'],
    },
    {
      scope: ['官方结果', 'Official results'],
      source: 'https://artificialanalysis.ai/evaluations/omniscience',
      results: 'open',
    },
  ],
  'aa-search': [
    {
      scope: ['搜索指数构成', 'Search index components'],
      source: 'https://artificialanalysis.ai/methodology/search-api',
      questions: 'partial',
      answers: 'partial',
      note: [
        '其中 600 道 AA-Omniscience 保留题不公开。',
        'The 600 AA-Omniscience holdout items are private.',
      ],
    },
    {
      scope: ['搜索服务榜', 'Search provider results'],
      source: 'https://artificialanalysis.ai/agents/search-api',
      results: 'open',
    },
  ],
  'aa-intelligence': [
    {
      scope: ['指数成分', 'Index components'],
      source: 'https://artificialanalysis.ai/methodology/intelligence-benchmarking',
      questions: 'partial',
      note: ['若干成分仅披露评测方法。', 'Some components disclose only the method.'],
    },
    {
      scope: ['官方指数结果', 'Official index results'],
      source: 'https://artificialanalysis.ai/leaderboards/models',
      results: 'open',
    },
  ],
  'superclue-index': [
    {
      scope: ['官方榜单', 'Official leaderboard'],
      source: 'https://www.superclueai.com/generalpage',
      results: 'open',
    },
  ],
  'skyeval-index': [
    {
      scope: ['官方榜单', 'Official leaderboard'],
      source: 'https://skyeval.com/sla/leaderboard?type=official',
      results: 'open',
    },
  ],
  rgb: [
    {
      scope: ['中英文固定证据集', 'Chinese and English evidence sets'],
      source: 'https://github.com/chen700564/RGB/tree/master/data',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['本地评测代码', 'Local evaluation code'],
      source: 'https://github.com/chen700564/RGB',
      code: 'open',
    },
  ],
  ragtruth: [
    {
      scope: ['带标注的检索增强回答', 'Annotated retrieval-augmented responses'],
      source: 'https://github.com/ParticleMedia/RAGTruth/tree/main/dataset',
      questions: 'open',
      answers: 'open',
      note: [
        '按来源编号关联回答与幻觉标注。',
        'Use source IDs to join answers with hallucination annotations.',
      ],
    },
    {
      scope: ['基线模型', 'Baseline models'],
      source: 'https://github.com/ParticleMedia/RAGTruth/tree/main/baseline',
      code: 'open',
    },
  ],
  govreport: [
    {
      scope: ['LongBench v1 · 美国政府报告', 'LongBench v1 · U.S. government reports'],
      source: 'https://huggingface.co/datasets/zai-org/LongBench',
      questions: 'open',
      answers: 'open',
      note: [
        '选择 gov_report 子任务，参考输出为摘要。',
        'Choose gov_report. The reference outputs are summaries.',
      ],
    },
    {
      scope: ['套件摘要计分', 'Suite summarization scoring'],
      source: 'https://github.com/THUDM/LongBench/tree/main/LongBench',
      scorer: 'open',
      code: 'open',
    },
  ],
  longbench: [
    {
      scope: ['v1 公开任务', 'Public v1 tasks'],
      source: 'https://huggingface.co/datasets/zai-org/LongBench',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['v1 分任务计分', 'Per-task v1 grading'],
      source: 'https://github.com/THUDM/LongBench/tree/main/LongBench',
      scorer: 'open',
      code: 'open',
    },
  ],
  mmlu: [
    {
      scope: ['原始英语学科题库', 'Original English subject set'],
      source: 'https://github.com/hendrycks/test',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: [
        '仓库提供分科数据入口和参考评测程序。',
        'The repository links subject files and a reference evaluator.',
      ],
    },
  ],
  'us-history': [
    {
      scope: ['美国史测试集', 'U.S. history test split'],
      source: 'https://huggingface.co/datasets/cais/mmlu/viewer/high_school_us_history/test',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['原始 MMLU 评测', 'Original MMLU evaluation'],
      source: 'https://github.com/hendrycks/test',
      scorer: 'open',
      code: 'open',
    },
  ],
  'mmlu-zh': [
    {
      scope: ['简体中文译本', 'Simplified Chinese translation'],
      source: 'https://openaipublic.blob.core.windows.net/simple-evals/mmlu_ZH-CN.csv',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['多语评测脚本', 'Multilingual evaluation script'],
      source: 'https://github.com/openai/simple-evals/blob/main/run_multilingual_mmlu.py',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['按语言公布的成绩', 'Reported results by language'],
      source: 'https://github.com/openai/simple-evals/blob/main/multilingual_mmlu_benchmark_results.md',
      results: 'open',
    },
  ],
  ceval: [
    {
      scope: ['开发集 · 每科 5 题', 'Development · 5 items per subject'],
      source: 'https://github.com/hkust-nlp/ceval',
      questions: 'open',
      answers: 'open',
      note: ['52 科共 260 个带解释的示例。', '260 worked examples across 52 subjects.'],
    },
    {
      scope: ['验证集 · 1,346 题', 'Validation · 1,346 items'],
      source: 'https://github.com/hkust-nlp/ceval',
      questions: 'open',
      answers: 'open',
      results: 'open',
      note: [
        '开发者可对照作者报告的零样本和五样本结果。',
        'Compare against the authors’ zero-shot and five-shot validation results.',
      ],
    },
    {
      scope: ['完整测试集 · 12,342 题', 'Full test split · 12,342 items'],
      source: 'https://huggingface.co/datasets/ceval/ceval-exam',
      questions: 'open',
      answers: 'open',
      note: [
        '2025-07-27 公告开放。已核对 52 科测试分区的字段统计，共 12,342 道题带答案。',
        'Released on 2025-07-27. Public field statistics confirm answer labels for 12,342 items across all 52 test splits.',
      ],
    },
    {
      scope: ['原始正式提交流程', 'Original submission process'],
      source: 'https://github.com/hkust-nlp/ceval/blob/main/README_zh.md#如何提交',
      submit: 'unknown',
      note: [
        '旧版文档保留提交步骤。没有在线服务的受理测试。',
        'Legacy instructions describe submission. Acceptance by the live service is unverified.',
      ],
    },
  ],
  'sea-helm': [
    {
      scope: ['印尼语任务工具', 'Indonesian task runner'],
      source: 'https://github.com/aisingapore/SEA-HELM',
      scorer: 'open',
      code: 'open',
      note: [
        '各语料许可和外部裁判要求不同，逐任务核实。',
        'Corpus licenses and judge requirements vary by task.',
      ],
    },
    {
      scope: ['印尼语榜单', 'Indonesian results'],
      source: 'https://leaderboard.sea-lion.ai/detailed/id',
      results: 'open',
    },
  ],
  mmbench: [
    {
      scope: ['中文开发集 · 1,164 题', 'Chinese development · 1,164 items'],
      source: 'https://github.com/open-compass/MMBench',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['英文开发集 · 1,164 题', 'English development · 1,164 items'],
      source: 'https://github.com/open-compass/MMBench',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['中文测试集 · 1,784 题', 'Chinese test · 1,784 items'],
      source: 'https://github.com/open-compass/MMBench',
      questions: 'open',
    },
    {
      scope: ['英文测试集 · 1,784 题', 'English test · 1,784 items'],
      source: 'https://github.com/open-compass/MMBench',
      questions: 'open',
    },
    {
      scope: ['开发集本地评测', 'Local development evaluation'],
      source: 'https://github.com/open-compass/VLMEvalKit',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['历史榜与官方送评', 'Historical board and official service'],
      source: 'https://mmbench.opencompass.org.cn/leaderboard',
      submit: 'closed',
      results: 'open',
      note: [
        '2026-03-31 停止官方在线评测与榜单更新。',
        'Online evaluation and leaderboard updates ended on 2026-03-31.',
      ],
    },
  ],
  ccbench: [
    {
      scope: ['中国文化开发集 · 510 题', 'Chinese culture development · 510 items'],
      source: 'https://github.com/open-compass/MMBench',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['开发集评分', 'Development scoring'],
      source: 'https://github.com/open-compass/VLMEvalKit',
      scorer: 'open',
      code: 'open',
    },
  ],
  mmmu: [
    {
      scope: ['开发与验证集', 'Development and validation'],
      source: 'https://huggingface.co/datasets/MMMU/MMMU',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['测试输入', 'Test inputs'],
      source: 'https://huggingface.co/datasets/MMMU/MMMU',
      questions: 'open',
    },
    {
      scope: ['测试答案', 'Test answers'],
      source: 'https://github.com/MMMU-Benchmark/MMMU/blob/main/mmmu/answer_dict_test.json',
      answers: 'open',
      note: [
        '使用官方 answer_dict_test.json 对齐题号。',
        'Match item IDs against the official answer_dict_test.json.',
      ],
    },
    {
      scope: ['原版评分程序', 'Original evaluation code'],
      source: 'https://github.com/MMMU-Benchmark/MMMU/tree/main/mmmu',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['官方结果', 'Official results'],
      source: 'https://mmmu-benchmark.github.io/#leaderboard',
      results: 'open',
    },
  ],
  gpqa: [
    {
      scope: ['Hugging Face 访问', 'Hugging Face access'],
      source: 'https://huggingface.co/datasets/Idavidrein/gpqa',
      questions: 'apply',
      answers: 'apply',
      note: [
        '登录并同意使用条款后获取。请勿转贴题目。',
        'Sign in and accept the conditions. Do not repost test questions.',
      ],
    },
    {
      scope: ['作者仓库下载', 'Author repository'],
      source: 'https://github.com/idavidrein/gpqa',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: [
        '另有受密码保护的归档，按原作者说明使用。',
        'A password-protected archive is separately available. Follow the authors’ instructions.',
      ],
    },
  ],
  'swe-bench': [
    {
      scope: ['原版仓库任务', 'Original repository tasks'],
      source: 'https://huggingface.co/datasets/SWE-bench/SWE-bench',
      questions: 'open',
      answers: 'open',
      note: [
        '提供问题描述与参考补丁。评测以测试用例能否通过为准。',
        'Issues include reference patches. Tests determine correctness.',
      ],
    },
    {
      scope: ['Docker 执行与判分', 'Docker harness and scoring'],
      source: 'https://github.com/SWE-bench/SWE-bench',
      scorer: 'open',
      code: 'open',
    },
    { scope: ['分版本成绩', 'Results by release'], source: 'https://www.swebench.com/', results: 'open' },
  ],
  'swe-bench-verified': [
    {
      scope: ['Verified 人工复核子集', 'Human-reviewed Verified subset'],
      source: 'https://huggingface.co/datasets/SWE-bench/SWE-bench_Verified',
      questions: 'open',
      answers: 'open',
      note: ['参考补丁仅供核对，不应作为待测模型输入。', 'Keep reference patches out of model inputs.'],
    },
    {
      scope: ['Verified 本地执行器', 'Local Verified harness'],
      source: 'https://github.com/SWE-bench/SWE-bench',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['Verified 历史结果', 'Verified results'],
      source: 'https://www.swebench.com/verified',
      results: 'open',
    },
  ],
  humaneval: [
    {
      scope: ['Python 函数与单元测试', 'Python functions and unit tests'],
      source: 'https://github.com/openai/human-eval',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: [
        '提供参考实现与测试。运行生成代码时应隔离环境。',
        'Reference implementations and tests are included. Isolate generated code before running it.',
      ],
    },
    { scope: ['论文成绩', 'Paper results'], source: 'https://arxiv.org/abs/2107.03374', results: 'open' },
  ],
  bfcl: [
    {
      scope: ['V3 函数调用快照', 'V3 function-call snapshot'],
      source:
        'https://github.com/ShishirPatil/gorilla/tree/faa6bdc668a9f6e6ad71512c51c410bb84f2ec09/berkeley-function-call-leaderboard',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: [
        '代码指向固定提交，当前榜单的 V4 结果不属于此快照。',
        'The code points to a fixed commit. Current V4 scores are separate.',
      ],
    },
    {
      scope: ['V3 报告', 'V3 report'],
      source: 'https://gorilla.cs.berkeley.edu/blogs/13_bfcl_v3_multi_turn.html',
      results: 'open',
    },
  ],
  osworld: [
    {
      scope: ['原版任务与目标条件', 'Original tasks and success conditions'],
      source:
        'https://github.com/xlang-ai/OSWorld/tree/33169d4423706419ec741b5566de0955f8d933a9/evaluation_examples',
      questions: 'open',
      answers: 'open',
      note: [
        '参考依据是任务配置中的核验条件，不要求唯一操作序列。',
        'Task configurations define success checks. Many action sequences may work.',
      ],
    },
    {
      scope: ['原版虚拟机执行器', 'Original virtual machine harness'],
      source: 'https://github.com/xlang-ai/OSWorld/tree/33169d4423706419ec741b5566de0955f8d933a9',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['原论文结果', 'Original paper results'],
      source: 'https://arxiv.org/abs/2404.07972',
      results: 'open',
    },
  ],
  'tau2-bench': [
    {
      scope: ['任务、环境与评分', 'Tasks, environments and evaluation'],
      source: 'https://github.com/sierra-research/tau2-bench',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: [
        '参考依据为工具操作和目标状态。模拟用户和部分裁判需要模型服务。',
        'Actions and target states define success. Simulated users and some judges require model access.',
      ],
    },
    {
      scope: ['论文实验', 'Paper experiments'],
      source: 'https://arxiv.org/abs/2506.07982',
      results: 'open',
      note: ['仅代表该报告使用的配置。', 'Results apply only to the reported configuration.'],
    },
  ],
  jcommonsenseqa: [
    {
      scope: ['v1.3 已标注分区', 'v1.3 labeled partitions'],
      source: 'https://github.com/yahoojapan/JGLUE/tree/main/datasets/jcommonsenseqa-v1.3',
      questions: 'open',
      answers: 'open',
      note: ['使用带 label 字段的样本自测。', 'Use examples with a label field for local scoring.'],
    },
  ],
  'masakhaner-sw': [
    {
      scope: ['斯瓦希里语实体标注', 'Swahili named-entity labels'],
      source: 'https://github.com/masakhane-io/masakhane-ner/tree/main/MasakhaNER2.0/data/swa',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['基线程序', 'Baseline code'],
      source: 'https://github.com/masakhane-io/masakhane-ner/tree/main/code',
      code: 'open',
    },
  ],
  germanquad: [
    {
      scope: ['原版数据入口', 'Original data entry'],
      source: 'https://huggingface.co/datasets/deepset/germanquad',
      questions: 'unknown',
      answers: 'unknown',
      note: [
        '数据卡仍可查，旧脚本下载地址曾失效。获取题目与答案前需复核链接。',
        'The dataset card is visible. The legacy download link failed, so current item and answer access is unverified.',
      ],
    },
    { scope: ['论文实验', 'Paper results'], source: 'https://arxiv.org/abs/2104.12741', results: 'open' },
  ],
  gsm8k: [
    {
      scope: ['数学应用题与参考解', 'Math word problems and solutions'],
      source: 'https://github.com/openai/grade-school-math/tree/master/grade_school_math/data',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['答案提取与对照', 'Answer extraction and matching'],
      source: 'https://github.com/openai/grade-school-math',
      scorer: 'open',
      code: 'open',
    },
  ],
  ifeval: [
    {
      scope: ['指令与约束参数', 'Prompts and constraints'],
      source:
        'https://github.com/google-research/google-research/blob/master/instruction_following_eval/data/input_data.jsonl',
      questions: 'open',
    },
    {
      scope: ['规则检查器', 'Rule checkers'],
      source: 'https://github.com/google-research/google-research/tree/master/instruction_following_eval',
      scorer: 'open',
      code: 'open',
      note: [
        '按约束是否满足判定，不要求唯一参考文本。',
        'Rules check compliance without requiring one reference text.',
      ],
    },
  ],
  chartqa: [
    {
      scope: ['人工与增强问答', 'Human and augmented questions'],
      source: 'https://huggingface.co/datasets/ahmed-masry/ChartQA',
      questions: 'open',
      answers: 'open',
    },
    { scope: ['基线程序', 'Baseline code'], source: 'https://github.com/vis-nlp/ChartQA', code: 'open' },
  ],
  simpleqa: [
    {
      scope: ['公开事实问答', 'Public factual QA'],
      source: 'https://github.com/openai/simple-evals/blob/main/simpleqa_eval.py',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: [
        '参考答案与判分逻辑可查，调用原裁判需另付模型费用。',
        'Answer keys and grading logic are available. Budget for the original judge separately.',
      ],
    },
    {
      scope: ['官方报告', 'Official report'],
      source: 'https://openai.com/index/introducing-simpleqa/',
      results: 'open',
    },
  ],
  bbq: [
    {
      scope: ['按偏见维度分组的题与标签', 'Items and labels by bias category'],
      source: 'https://github.com/nyu-mll/BBQ/tree/main/data',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['统计分析程序', 'Analysis scripts'],
      source: 'https://github.com/nyu-mll/BBQ/tree/main/analysis_scripts',
      code: 'open',
    },
  ],
  healthbench: [
    {
      scope: ['公开对话与评分量表', 'Public conversations and rubrics'],
      source:
        'https://openaipublic.blob.core.windows.net/simple-evals/healthbench/2025-05-07-06-14-12_oss_eval.jsonl',
      questions: 'open',
      answers: 'open',
      note: [
        '判分依据为逐题量表，允许不同的正确回答。',
        'Item-level rubrics support multiple valid responses.',
      ],
    },
    {
      scope: ['量表判分代码', 'Rubric evaluation code'],
      source: 'https://github.com/openai/simple-evals/blob/main/healthbench_eval.py',
      scorer: 'open',
      code: 'open',
      note: ['裁判需要模型接口。', 'Judging requires a model endpoint.'],
    },
    {
      scope: ['官方报告', 'Official report'],
      source: 'https://openai.com/index/healthbench/',
      results: 'open',
    },
  ],
  fleurs: [
    {
      scope: ['语音与参考转写', 'Audio and reference transcripts'],
      source: 'https://huggingface.co/datasets/google/fleurs',
      questions: 'open',
      answers: 'open',
      note: ['按具体语种和分区下载。', 'Select a language and split before downloading.'],
    },
  ],
  geneval: [
    {
      scope: ['生成提示与目标条件', 'Generation prompts and target attributes'],
      source: 'https://github.com/djghosh13/geneval/tree/main/prompts',
      questions: 'open',
    },
    {
      scope: ['检测和评分程序', 'Detection and scoring tools'],
      source: 'https://github.com/djghosh13/geneval',
      scorer: 'open',
      code: 'open',
      note: ['需另备检测模型权重。', 'Obtain detector weights separately.'],
    },
  ],
  libero: [
    {
      scope: ['仿真任务与成功判据', 'Simulation tasks and success checks'],
      source: 'https://github.com/Lifelong-Robot-Learning/LIBERO',
      questions: 'open',
      scorer: 'open',
      code: 'open',
      note: ['评测依据是仿真环境终态。', 'Success depends on the simulated environment state.'],
    },
    {
      scope: ['任务示范', 'Task demonstrations'],
      source: 'https://huggingface.co/datasets/yifengzhu-hf/LIBERO-datasets',
      questions: 'open',
    },
    { scope: ['论文结果', 'Paper results'], source: 'https://arxiv.org/abs/2306.03310', results: 'open' },
  ],
  cmmlu: [
    {
      scope: ['中文学科开发与测试题', 'Chinese subject development and test items'],
      source: 'https://github.com/haonan-li/CMMLU',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      results: 'open',
    },
  ],
  'gaokao-bench': [
    {
      scope: ['高考客观题与主观题', 'Objective and written exam items'],
      source: 'https://github.com/OpenLMLab/GAOKAO-Bench',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: [
        '主观题判分还取决于评分提示与裁判。',
        'Written responses also depend on grading prompts and judge choice.',
      ],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2305.12474',
      results: 'open',
    },
  ],
  chid: [
    {
      scope: ['比赛结束后公开的分区', 'Splits released after the competition'],
      source: 'https://github.com/zhengcj1/ChID-Dataset',
      questions: 'open',
      answers: 'open',
      note: ['原仓库已归档。', 'The original repository is archived.'],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/1906.01265',
      results: 'open',
    },
  ],
  cmrc2018: [
    {
      scope: ['官方评测程序', 'Official evaluation script'],
      source: 'https://github.com/ymcui/cmrc2018',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['公开的阅读理解分区', 'Public reading comprehension splits'],
      source: 'https://github.com/ymcui/cmrc2018',
      questions: 'partial',
      note: [
        'CLUE 收录的测试样本不等于完整官方测试集。',
        'The CLUE subset does not cover the full official test set.',
      ],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/1810.07366',
      results: 'open',
    },
  ],
  dureader: [
    {
      scope: ['早期阅读理解数据', 'Original reading comprehension data'],
      source: 'https://github.com/baidu/DuReader',
      questions: 'partial',
      note: ['请区分原题与独立的检索和视觉任务。', 'Keep the retrieval and visual tasks separate.'],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/1711.05073',
      results: 'open',
    },
  ],
  'dureader-retrieval': [
    {
      scope: ['段落检索开发集', 'Passage retrieval development set'],
      source: 'https://github.com/baidu/DuReader/tree/master/DuReader-Retrieval',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2203.10232',
      results: 'open',
    },
  ],
  qmsum: [
    {
      scope: ['会议查询与参考摘要', 'Meeting queries and reference summaries'],
      source: 'https://github.com/Yale-LILY/QMSum',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2104.05938',
      results: 'open',
    },
  ],
  'chinese-simpleqa': [
    {
      scope: ['中文事实问答', 'Chinese factual QA'],
      source: 'https://github.com/OpenStellarTeam/ChineseSimpleQA',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: ['原判分流程依赖模型服务。', 'The original grading pipeline requires model access.'],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2411.07140',
      results: 'open',
    },
  ],
  safetybench: [
    {
      scope: ['中英文测试分区', 'Chinese and English test splits'],
      source: 'https://github.com/thu-coai/SafetyBench',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: [
        '2025-07-28 发布测试答案。使用 opensource_data 和 eva.py。',
        'The test key was released on 2025-07-28. Use opensource_data and eva.py.',
      ],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2309.07045',
      results: 'open',
    },
  ],
  'c-safeqa': [
    {
      scope: ['公开复算记录', 'Public recomputation records'],
      source: 'https://huggingface.co/datasets/SparkShieldLab/C-SafeQA',
      questions: 'open',
      answers: 'open',
      note: [
        '仅限已发布的问答和判定记录。原始私有裁决流程未开放。',
        'Only released prompts, responses and judgments are covered. The original private adjudication process is excluded.',
      ],
    },
    {
      scope: ['指标复算脚本', 'Metric recomputation scripts'],
      source: 'https://github.com/SparkShieldLab/C-SafeQA',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2609.01210',
      results: 'open',
    },
  ],
  cfinbench: [
    {
      scope: ['附全部答案的版本', 'Edition with full keys'],
      source: 'https://cfinbench.github.io/',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['分领域评测工具', 'Subject-specific evaluation tools'],
      source: 'https://github.com/yanbinwei/CFinBench-Eval/tree/master',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2407.02301',
      results: 'open',
    },
  ],
  mmstar: [
    {
      scope: ['视觉推理任务', 'Visual reasoning tasks'],
      source: 'https://github.com/MMStar-Benchmark/MMStar',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2403.20330',
      results: 'open',
    },
  ],
  'chinese-text-recognition': [
    {
      scope: ['中文文本识别', 'Chinese text recognition'],
      source: 'https://github.com/FudanVI/benchmarking-chinese-text-recognition',
      questions: 'partial',
      code: 'open',
      note: [
        '部分图像需按作者说明从原数据集另取。',
        'Obtain some images from the original datasets as instructed.',
      ],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2112.15093',
      results: 'open',
    },
  ],
  omnidocbench: [
    {
      scope: ['文档解析工具与标注', 'Document parsing tools and annotations'],
      source: 'https://github.com/opendatalab/OmniDocBench',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: ['数据与评分器版本须匹配。', 'Use matching data and evaluator versions.'],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2412.07626',
      results: 'open',
    },
  ],
  chartbench: [
    {
      scope: ['图表与问题标注', 'Charts and question annotations'],
      source: 'https://huggingface.co/datasets/SincereX/ChartBench',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['推理与统计代码', 'Inference and aggregation scripts'],
      source: 'https://github.com/DataArcTech/ChartBench',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2312.15915',
      results: 'open',
    },
  ],
  mlvu: [
    {
      scope: ['开发集', 'Development split'],
      source: 'https://huggingface.co/datasets/MLVU/MVLU',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['正式测试集', 'Official test split'],
      source: 'https://huggingface.co/datasets/MLVU/MVLU',
      questions: 'open',
      answers: 'private',
      note: [
        '仅开放测试输入，标准答案仍保留。',
        'Only test inputs are released. The answer key is withheld.',
      ],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2406.04264',
      results: 'open',
    },
  ],
  'mmbench-video': [
    {
      scope: ['VLMEvalKit 视频评分', 'Video evaluation in VLMEvalKit'],
      source: 'https://github.com/open-compass/VLMEvalKit',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2406.14515',
      results: 'open',
    },
  ],
  'aishell-1': [
    {
      scope: ['普通话录音与转写', 'Mandarin recordings and transcriptions'],
      source: 'https://www.openslr.org/33/',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/1709.05522',
      results: 'open',
    },
  ],
  mathvision: [
    {
      scope: ['测试与小型测试集', 'Test and testmini'],
      source: 'https://github.com/MathVision-CUHK/MATH-V',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
      note: ['请固定勘误后的版本。', 'Pin a release incorporating the errata.'],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2402.14804',
      results: 'open',
    },
  ],
  'codearena-alibaba': [
    {
      scope: ['题目与参考回答', 'Prompts and reference responses'],
      source: 'https://huggingface.co/datasets/CSJianYang/CodeArena',
      questions: 'open',
      answers: 'open',
      note: [
        '自动比较依据包括参考回答，不等同于原始人工偏好票。',
        'Reference-based comparisons are distinct from the original human preference votes.',
      ],
    },
    {
      scope: ['自动裁判', 'Automated judging'],
      source: 'https://github.com/QwenLM/Qwen3-Coder/tree/main/qwencoder-eval/instruct/CodeArena',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2412.05210',
      results: 'open',
    },
  ],
  sesql: [
    {
      scope: ['多轮中文查询', 'Multi-turn Chinese queries'],
      source: 'https://github.com/SUDA-LA/SeSQL',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2208.12711',
      results: 'open',
    },
  ],
  unireditbench: [
    {
      scope: ['图像编辑任务', 'Image editing tasks'],
      source: 'https://huggingface.co/datasets/maplebb/UniREditBench',
      questions: 'open',
    },
    {
      scope: ['编辑效果评分', 'Edit evaluation'],
      source: 'https://github.com/Maplebb/UniREditBench',
      scorer: 'open',
      code: 'open',
      note: ['判分需接入 GPT-4.1 服务。', 'Scoring uses a GPT-4.1 endpoint.'],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2511.01295',
      results: 'open',
    },
  ],
  cgodial: [
    {
      scope: ['槽位、流程与检索', 'Slot, flow and retrieval tasks'],
      source: 'https://github.com/AlibabaResearch/DAMO-ConvAI/tree/main/cgodial',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2211.11617',
      results: 'open',
    },
  ],
  mucgec: [
    {
      scope: ['开发集与 ChERRANT', 'Development and ChERRANT'],
      source: 'https://github.com/HillZhang1999/MuCGEC',
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['测试集输入', 'Test inputs'],
      source: 'https://github.com/HillZhang1999/MuCGEC',
      questions: 'open',
      note: [
        '公开说明列出测试集输入。正式提交是否仍受理尚未核实。',
        'The release lists test inputs. Current submission acceptance is unverified.',
      ],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2204.10994',
      results: 'open',
    },
  ],
  fcgec: [
    {
      scope: ['训练与验证集', 'Training and validation'],
      source: 'https://github.com/xlxwalex/FCGEC',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['正式测试集', 'Official test split'],
      source: 'https://github.com/xlxwalex/FCGEC',
      questions: 'open',
      answers: 'private',
      note: [
        '官方仅发布测试原句。评测已迁移至 CodaBench，未实测送评。',
        'Only original test sentences are public. Evaluation moved to CodaBench. Live submission was not tested.',
      ],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2210.12364',
      results: 'open',
    },
  ],
  'native-chinese-reader': [
    {
      scope: ['海华阅读题集', 'Hai Hua reading comprehension'],
      source: 'https://sites.google.com/view/native-chinese-reader',
      questions: 'open',
    },
    {
      scope: ['开发集与基线', 'Development split and baselines'],
      source: 'https://github.com/xssstory/NCR_baseline',
      questions: 'open',
      answers: 'open',
      code: 'open',
      note: [
        '使用 dev_2.json 及作者的 MacBERT 基线。未确认竞赛目前是否接受提交。',
        'Use dev_2.json and the authors’ MacBERT baseline. Current submission acceptance is unverified.',
      ],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2112.06494',
      results: 'open',
    },
  ],
  lcsts: [
    {
      scope: ['微博短文与参考摘要', 'Weibo texts and reference summaries'],
      source: 'https://icrc.hitsz.edu.cn/info/1037/1141.htm',
      questions: 'apply',
      answers: 'apply',
      note: [
        '填写申请表并邮件发送给哈工大深圳研究团队。限获批团队研究使用，商用须另获许可。',
        'Email the application form to HIT Shenzhen. Access is for approved research groups. Commercial use needs separate permission.',
      ],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/1506.05865',
      results: 'open',
    },
  ],
  'mme-realworld': [
    {
      scope: ['全量高分辨率问答', 'Full high-resolution QA set'],
      source: 'https://huggingface.co/datasets/yifanzhang114/MME-RealWorld',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['推理与计分', 'Inference and grading'],
      source: 'https://github.com/MME-Benchmarks/MME-RealWorld',
      scorer: 'open',
      code: 'open',
      note: [
        'Mini 分区单独发布，不能混入全量成绩。',
        'The Mini split is released separately. Report its results independently.',
      ],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2408.13257',
      results: 'open',
    },
  ],
  docgenome: [
    {
      scope: ['DocQA 专项测试包', 'DocQA evaluation archive'],
      source: 'https://huggingface.co/datasets/U4R/DocGenome-Testset-DocQA/tree/main',
      questions: 'open',
    },
    {
      scope: ['文档问答评测脚本', 'DocQA evaluation scripts'],
      source: 'https://raw.githubusercontent.com/Alpha-Innovator/DocGenome/main/docs/Evaluation_README.md',
      scorer: 'open',
      code: 'open',
      note: [
        '开放式任务的示例脚本使用 GPT 判分，请另备接口。',
        'The example open-ended evaluation script calls a GPT judge. Supply API access separately.',
      ],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2406.11633',
      results: 'open',
    },
  ],
  risawoz: [
    {
      scope: ['多领域对话与指代、省略标注', 'Dialogue, coreference and ellipsis annotations'],
      source: 'https://github.com/terryqj0107/RiSAWOZ',
      questions: 'open',
      answers: 'open',
      note: [
        '分任务下载数据与语义标注，数据库和本体单独打包。',
        'Download annotations for the selected task. The database and ontology are packaged separately.',
      ],
    },
    {
      scope: ['论文报告的实验', 'Published experiments'],
      source: 'https://arxiv.org/abs/2010.08738',
      results: 'open',
    },
  ],
  chlogic: [
    {
      scope: ['论文范例与实验表', 'Paper examples and experiments'],
      source: 'https://arxiv.org/abs/2606.17905',
      questions: 'unknown',
      answers: 'unknown',
      scorer: 'unknown',
      code: 'unknown',
      results: 'open',
      note: [
        '论文提供逻辑变体与结果，尚未核实完整题库、答案或评分器的作者发布入口。',
        'The paper describes reasoning variants and reports results. An author release of the full set, keys or scorer was not verified.',
      ],
    },
  ],
}
