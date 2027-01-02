// Side-by-side pages for benchmarks that readers mix up. Common facts come from
// the catalog. Each extra cell names its source, and the answer comes first.
// A slug is a public address. Do not rename one after release.
const c = (zh, en, ...urls) => ({ text: [zh, en], urls })

// The day these pages were last compared with their sources.
export const comparedOn = '2027-01-02'
const kimiCard = 'https://huggingface.co/moonshotai/Kimi-K3/blob/f831ab66814297da540d832a5235f8e904f29d06/README.md'
const closedBook = 'https://arxiv.org/html/2605.28721v1'
const toolAudit = 'https://arxiv.org/abs/2607.02577'
const autoAudit = 'https://arxiv.org/abs/2605.26079'
const epoch = (slug) => 'https://epoch.ai/benchmarks/' + slug + '/review'

// Smallest score gap, in points, that separates two models tested on the same
// items once each: 70% accuracy, 5% two-sided error, 80% power and a 0.5
// correlation between paired outcomes. An approximation for per-item pass/fail.
export const smallestGap = (items) => 100 * (1.959964 + 0.841621) * Math.sqrt((2 * 0.7 * 0.3 * (1 - 0.5)) / items)

export default [
  {
    slug: 'swe-bench-verified-vs-swe-bench-pro',
    ids: ['swe-bench-verified', 'swe-bench-pro'],
    question: ['现在看编程智能体能力，该信哪个？', 'Which one should you trust for coding agents now?'],
    answer: [
      '两个都不适合拿来给最强的几个模型排名。Verified 的测试缺陷多，还可能早被模型见过。Pro 的 v1 也被判定约三成有问题，修复后的 V2 更干净，但最强系统已经做到 99.4%。需要拉开差距时看 V2 里的 HARD-51，或者用自己仓库里的任务。',
      'Neither ranks the strongest models well. Verified has many faulty tests and may be in training data. About 30% of Pro v1 was judged broken. The repaired V2 is cleaner, but the best system already solves 99.4%. Use HARD-51 within V2, or tasks from your own repositories, to see real differences.',
    ],
    items: [500, 642],
    rows: [
      {
        label: ['题目来源', 'Where tasks come from'],
        cells: [
          c('12 个 Python 仓库的历史缺陷修复', 'Past bug fixes in 12 Python repositories', epoch('swe-bench-verified')),
          c(
            '11 个仓库，Go、Python、JavaScript 和 TypeScript',
            '11 repositories in Go, Python, JavaScript and TypeScript',
            'https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro',
          ),
        ],
      },
      {
        label: ['已知缺陷', 'Known defects'],
        cells: [
          c(
            'OpenAI 复核了 27.6% 的题，其中至少 59.4% 的测试会拒绝正确修复。这批题是挑模型常做错的来查，不能当成全集比例',
            'OpenAI reviewed 27.6% of the tasks. At least 59.4% of those had tests that reject correct fixes. They were chosen because models often failed them, so this is not a rate for the full set',
            'https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/',
          ),
          c(
            'v1：OpenAI 估计约 30% 有问题，人工标出 249 题。V2：731 题修复或移除了 480 题，剩 642 题。V2 还没有找到外部审查',
            'v1: OpenAI estimates about 30% are broken, with 249 labelled by engineers. V2: 480 of 731 tasks were repaired or removed, leaving 642. No external review of V2 was found',
            'https://openai.com/index/separating-signal-from-noise-coding-evaluations/',
            'https://arxiv.org/html/2610.24206v2',
          ),
        ],
      },
      {
        label: ['OpenAI 的态度', 'OpenAI’s position'],
        cells: [
          c('2026-02-23 起不再用它报告前沿模型', 'Stopped reporting it for frontier models on 2026-02-23', 'https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/'),
          c('2026-07-08 撤回对 v1 的推荐，次日发布 GPT-5.6 时仍列了 v1 分数', 'Withdrew its recommendation of v1 on 2026-07-08, then still listed a v1 score for GPT-5.6 the next day', 'https://openai.com/index/separating-signal-from-noise-coding-evaluations/', 'https://openai.com/index/gpt-5-6/'),
        ],
      },
      {
        label: ['目前最高水平', 'Current ceiling'],
        cells: [
          c('看官方榜，注意智能体框架不同', 'See the official board and mind harness differences', 'https://www.swebench.com/'),
          c('V2 全集 99.4%，HARD-51 98.0%（Claude Opus 5，Claude Code，出题团队自己运行）', '99.4% on full V2 and 98.0% on HARD-51 (Claude Opus 5 with Claude Code, run by the benchmark’s authors)', 'https://arxiv.org/html/2610.24206v2'),
        ],
      },
    ],
    choose: [
      ['和 2024、2025 年的旧报告对照：用 Verified，并写明测试清单的版本。', 'To compare with 2024 and 2025 reports, use Verified and state the test-list revision.'],
      ['给新模型或新智能体报公开成绩：用 Pro V2，同时报 HARD-51。', 'To publish results for a new model or agent, use Pro V2 and report HARD-51 as well.'],
      ['决定自己团队用哪个：两个都只当参考，另选自己仓库的任务来测。', 'To choose a tool for your team, treat both as background and test on tasks from your own repositories.'],
    ],
    avoid: [
      ['不要把 Pro v1 和 V2 的分数接在一起看进步，题目和判分都变了。', 'Do not read Pro v1 and V2 scores as one trend. Tasks and grading both changed.'],
      ['不要拿 Verified 的分数减去 Pro 的分数当难度差，运行框架和轮数常常也不同。', 'Do not read the gap between Verified and Pro as difficulty. Harnesses and turn limits often differ too.'],
    ],
  },
  {
    slug: 'browsecomp-vs-browsecomp-zh',
    ids: ['browsecomp', 'browsecomp-zh'],
    question: ['做中文搜索智能体，要不要单独测中文？', 'Does a Chinese search agent need its own test?'],
    answer: [
      '要。BrowseComp 只查英文网页，看不出中文搜索能力。但 BrowseComp-ZH 只有 289 题，模型不联网四次内也能答对六成，所以报中文成绩时要同时给不联网的分数，并注明用的是原版答案还是修订版。',
      'Yes. BrowseComp covers only English pages and says nothing about Chinese search. BrowseComp-ZH has just 289 questions, though, and a model without web access can hit about 60% in four tries. Report a closed-book score next to it and say whether you used the original or revised answers.',
    ],
    items: [1266, 289],
    rows: [
      {
        label: ['不联网能答对多少', 'Solved without web access'],
        cells: [
          c('最高 44.5%（MiniMax M2.5，四次中对一次就算）', 'Up to 44.5% (MiniMax M2.5, one hit in four tries)', closedBook),
          c('最高 62.0%（Kimi K2.6，四次中对一次就算）', 'Up to 62.0% (Kimi K2.6, one hit in four tries)', closedBook),
        ],
      },
      {
        label: ['答案修订', 'Answer corrections'],
        cells: [
          c('后续研究构建固定语料时，剔除了 55 道依赖谷歌地图或答案含糊的题', 'A later fixed-corpus study dropped 55 questions that needed Google Maps or had ambiguous answers', 'https://aclanthology.org/2026.acl-long.1023.pdf'),
          c('第三方修订版改了 24 题的答案，不是原作者发布', 'A third-party revision changed 24 answers. It is not from the original authors', 'https://github.com/AGI-Eval-Official/BrowseComp-ZH-revised'),
        ],
      },
      {
        label: ['出题方式', 'How questions were made'],
        cells: [
          c('先有答案再倒推问题，英文网页', 'Written backwards from a known answer, English pages', 'https://arxiv.org/abs/2504.12516'),
          c('中文原生出题，不是翻译', 'Written natively in Chinese, not translated', 'https://arxiv.org/abs/2504.19314'),
        ],
      },
    ],
    choose: [
      ['主要用户搜英文网页：BrowseComp，题多，能分辨更小的差距。', 'Your users mostly search English pages: BrowseComp, whose size resolves smaller gaps.'],
      ['主要用户搜中文网页：BrowseComp-ZH，再加一个近期出题的中文集交叉看。', 'Your users mostly search Chinese pages: BrowseComp-ZH, checked against a more recent Chinese set.'],
      ['担心模型背过答案：加测 LiveBrowseComp，论文里所有模型不联网都低于 2%。', 'You worry about memorised answers: add LiveBrowseComp, where every model in the paper stayed below 2% without web access.'],
    ],
    avoid: [
      ['不要把两边的正确率直接相减，当成中英文能力差距。题目不是互译的。', 'Do not subtract one accuracy from the other as a language gap. The questions are not translations of each other.'],
      ['不要用四次中对一次的分数和单次作答的分数比。', 'Do not compare best-of-four scores with single-attempt scores.'],
    ],
  },
  {
    slug: 'terminal-bench-2-1-vs-4-1',
    ids: ['terminal-bench', 'terminal-bench-4'],
    names: ['Terminal-Bench 2.1', 'Terminal-Bench 4.1'],
    question: ['几家都报 Terminal-Bench，分数为什么差这么多？', 'Why do Terminal-Bench scores differ so much between reports?'],
    answer: [
      '多半是版本不同。2.1 有 89 题，4.1 有 66 题，没有一道同名任务，4.1 也难得多。2026 年夏天 OpenAI、DeepSeek 和 Moonshot 报的都是 2.1，接近九成。Vals AI 现在用 4.1，最高约七成。先看版本号，再看运行框架和次数。',
      'Usually because the versions differ. Version 2.1 has 89 tasks and 4.1 has 66, with no task name in common, and 4.1 is much harder. OpenAI, DeepSeek and Moonshot all reported 2.1 in summer 2026, near 90%. Vals AI now uses 4.1, where the top is about 70%. Check the version first, then the harness and run count.',
    ],
    items: [89, 66],
    rows: [
      {
        label: ['同一时期的成绩', 'Typical recent scores'],
        cells: [
          c('GPT-5.6 Sol 88.8%，DeepSeek-V4-Pro-0813 87.9%，Kimi K3 88.3%，都是厂商自报', 'GPT-5.6 Sol 88.8%, DeepSeek-V4-Pro-0813 87.9% and Kimi K3 88.3%, all self-reported', 'https://openai.com/index/gpt-5-6/', 'https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813', kimiCard),
          c('GPT-6.3 Astra 71.72%，Vals AI 第三方运行，三次平均', 'GPT-6.3 Astra 71.72%, run by Vals AI and averaged over three runs', 'https://www.vals.ai/benchmarks/terminal-bench-4-1'),
        ],
      },
      {
        label: ['运行框架', 'Harness'],
        cells: [
          c('各家不同：DeepSeek 和 Moonshot 用自家框架，OpenAI 没有注明', 'Varies: DeepSeek and Moonshot use their own harness and OpenAI does not say', 'https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813', kimiCard),
          c('Vals AI 统一用 mini-swe-agent', 'Vals AI uses mini-swe-agent throughout', 'https://www.vals.ai/benchmarks/terminal-bench-4-1'),
        ],
      },
      {
        label: ['单题时限', 'Time limit'],
        cells: [
          c('按任务单独设置，多数在 10 分钟到 1 小时', 'Set per task, mostly 10 minutes to 1 hour', 'https://github.com/harbor-framework/terminal-bench-2-1/tree/12b7565679ce5006230b820666353673a133db93/tasks'),
          c('智能体统一 8 小时', 'A flat 8 hours for agents', 'https://www.tbench.ai/news/terminal-bench-4-0'),
        ],
      },
      {
        label: ['判分修正', 'Verifier fixes'],
        cells: [
          c('在 2.0 基础上修了二十多题，公告写 28，仓库写 26', 'Fixed over twenty tasks from 2.0. The announcement says 28 and the repository says 26', 'https://www.tbench.ai/news/terminal-bench-2-1', 'https://github.com/harbor-framework/terminal-bench-2-1/blob/12b7565679ce5006230b820666353673a133db93/README.md'),
          c('4.0 被查出 66 题里 30 题判分有缺陷。4.1 只改判分，旧结果重判，没有重跑', '30 of 66 tasks in 4.0 had scoring defects. Version 4.1 changed only verifiers and regraded old results without reruns', epoch('terminal-bench-4'), 'https://www.tbench.ai/news/terminal-bench-4-1'),
        ],
      },
    ],
    choose: [
      ['要和 2026 年夏天的厂商报告对照：用 2.1。', 'To line up with vendor reports from summer 2026, use 2.1.'],
      ['要区分现在的前沿模型：用 4.1，至少跑三次并报标准误。', 'To separate current frontier models, use 4.1 with at least three runs and a standard error.'],
      ['没有显卡：4.1 有 63 题的 CPU 数据集，报分时写明分母。', 'Without a GPU, 4.1 offers a 63-task CPU dataset. State the denominator.'],
    ],
    avoid: [
      ['不要说某个模型从 88% 跌到 70%，那是换了一套题。', 'Do not say a model fell from 88% to 70%. It took a different test.'],
      ['不要把 4.0 和 4.1 之间几分的变化当成模型进步，多数是判分程序变了。', 'Do not read a few points between 4.0 and 4.1 as progress. Most of it comes from the verifiers.'],
    ],
  },
  {
    slug: 'browsecomp-zh-vs-xbench-deepsearch',
    ids: ['browsecomp-zh', 'xbench-deepsearch'],
    question: ['测中文联网搜索，选哪一个？', 'Which one should you use for Chinese web search?'],
    answer: [
      '能跑两个就都跑。只选一个时，BrowseComp-ZH 题数近三倍，能分辨的差距更小，但题目公开较久，模型可能背过。xbench-DeepSearch 2510 是较新的一批，只有 100 题，一题就是一个百分点，单次差距小于 13 分左右时不要下结论。',
      'Run both if you can. If you must choose, BrowseComp-ZH has almost three times the questions and resolves smaller gaps, but it has been public longer and may be memorised. xbench-DeepSearch 2510 is a newer batch of only 100 questions, so each is worth one point. Do not draw conclusions from single-run gaps under about 13 points.',
    ],
    items: [289, 100],
    rows: [
      {
        label: ['题目更新', 'Refresh'],
        cells: [
          c('一次发布，原作者没有换过题。另有第三方修订 24 题答案', 'Released once with no new questions from the authors. A third party revised 24 answers', 'https://github.com/AGI-Eval-Official/BrowseComp-ZH-revised'),
          c('分批换题，公开的有 2505 和 2510 两批。没有找到更新的公开批次', 'Replaced in batches. The public ones are 2505 and 2510, and no newer public batch was found', 'https://huggingface.co/datasets/xbench/DeepSearch-2510'),
        ],
      },
      {
        label: ['同一系统的成绩', 'Same system on both'],
        cells: [
          c('Bathys 27B 78.20%，开发方自报', 'Bathys 27B 78.20%, self-reported', 'https://arxiv.org/pdf/2611.32660'),
          c('Bathys 27B 75.00%（2510），开发方自报', 'Bathys 27B 75.00% (2510), self-reported', 'https://arxiv.org/pdf/2611.32660'),
        ],
      },
      {
        label: ['不联网能答对多少', 'Solved without web access'],
        cells: [
          c('最高 62.0%（四次中对一次就算）', 'Up to 62.0% (one hit in four tries)', closedBook),
          c('没有找到公开数字，建议自己先测', 'No public figure was found. Measure it yourself first'),
        ],
      },
    ],
    choose: [
      ['要比较两个成绩接近的系统：BrowseComp-ZH，并重复几次。', 'To compare two close systems, use BrowseComp-ZH with repeats.'],
      ['担心答案已被背下：xbench-DeepSearch 2510，同时报不联网得分。', 'If memorised answers worry you, use xbench-DeepSearch 2510 and report closed-book accuracy.'],
      ['要看一次能搜全多少条，而不是找一个答案：两个都不合适，看 WideSearch。', 'If you need breadth of results, not one answer, neither fits. See WideSearch.'],
    ],
    avoid: [
      ['不要把 xbench 2505 和 2510 的分数混在一张表里。', 'Do not mix xbench 2505 and 2510 in one table.'],
      ['不要把两个基准的分数平均成一个中文搜索总分，题数和出题方式都不同。', 'Do not average the two into one Chinese search score. Size and question design differ.'],
    ],
  },
  {
    slug: 'osworld-verified-vs-osworld-2-1',
    ids: ['osworld-verified', 'osworld-2-1'],
    question: ['为什么 OSWorld 新旧版本的分数差很多？', 'Why do OSWorld scores differ so much between versions?'],
    answer: [
      '它们是两套题。OSWorld-Verified 修订了第一代的 369 道短任务，人两分钟左右能做完一题。OSWorld 2.1 是 108 道长流程任务，人要做约 1.6 小时。2.x 还有完成率和部分分两种口径，同一个模型能差三十多分，看到分数先问是哪一种。',
      'They are different tests. OSWorld-Verified revises 369 short first-generation tasks that take a person about two minutes. OSWorld 2.1 has 108 long workflows that take about 1.6 hours. The 2.x line also reports either full completion or partial credit, and one model can differ by over 30 points between them. Ask which one a score uses.',
    ],
    items: [369, 108],
    rows: [
      {
        label: ['人工中位耗时', 'Median human time'],
        cells: [
          c('约 2 分钟（第一代任务）', 'About 2 minutes (first-generation tasks)', 'https://arxiv.org/pdf/2606.29537'),
          c('约 1.6 小时', 'About 1.6 hours', 'https://arxiv.org/pdf/2606.29537'),
        ],
      },
      {
        label: ['计分口径', 'Scoring'],
        cells: [
          c('每题通过或不通过', 'Pass or fail per task', 'https://arxiv.org/pdf/2606.29537'),
          c('完成率为主，另有部分分。Claude Opus 4.8 在 2.0 上分别是 20.6% 和 54.8%', 'Full completion first, plus partial credit. On 2.0, Claude Opus 4.8 gets 20.6% and 54.8%', 'https://arxiv.org/pdf/2606.29537'),
        ],
      },
      {
        label: ['审查结果', 'Review findings'],
        cells: [
          c('模型自动审查 369 题，标出 60 题（16.3%）有重大问题，没有逐条人工确认', 'An automated model audit flagged 60 of 369 tasks (16.3%) as having major issues, without confirming each by hand', autoAudit),
          c('抽 50 题，36 题有错误，模型初筛后人工逐条确认', '36 of 50 sampled tasks had errors, flagged by a model and confirmed by people', epoch('osworld-2-1')),
        ],
      },
      {
        label: ['答案外泄风险', 'Leakage'],
        cells: [
          c('任务文件在公开仓库，有智能体中途从 GitHub 找到答案的记录', 'Task files sit in a public repository. Agents have been recorded fetching answers from GitHub mid-run', 'https://hamel.dev/blog/posts/benchmarks/'),
          c('任务文件要登录申请后下载', 'Task files need a sign-in and access request', 'https://huggingface.co/datasets/xlangai/osworld_v2_tasks'),
        ],
      },
      {
        label: ['厂商近期报告', 'Recent vendor reports'],
        cells: [
          c('Kimi K3 84.8', 'Kimi K3 84.8', kimiCard),
          c('MiniMax-M4 80.0（2.1），没有写口径', 'MiniMax-M4 80.0 on 2.1, metric not stated', 'https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf'),
        ],
      },
    ],
    choose: [
      ['检查基本的点击、输入和单个软件操作：OSWorld-Verified，便宜也快。', 'For basic clicking, typing and single-app work, use OSWorld-Verified. It is cheap and fast.'],
      ['检查能否独立完成跨软件的长任务：OSWorld 2.1，同时报完成率和部分分。', 'For long work across applications, use OSWorld 2.1 and report both completion and partial credit.'],
    ],
    avoid: [
      ['不要把 Verified 的八十多分和 2.1 的八十分当成同一水平。', 'Do not treat a score in the 80s on Verified and 80 on 2.1 as the same level.'],
      ['不要拿 2.0 和 2.1 的分数直接比，2.1 修过任务和判分。', 'Do not compare 2.0 and 2.1 directly. Version 2.1 fixed tasks and graders.'],
    ],
  },
  {
    slug: 'c-eval-vs-cmmlu',
    ids: ['ceval', 'cmmlu'],
    question: ['中文知识评测选哪个，现在还有意义吗？', 'Which Chinese knowledge test should you use, and does it still matter?'],
    answer: [
      '两个都已公开全部答案，只适合检查模型有没有明显退步，不适合给新模型排名。要选一个，CMMLU 从一开始就公开，口径统一。C-Eval 在 2025 年 7 月前答案保密，之后公开，前后的分数要分开看。',
      'Both now have public answers, so use them to catch clear regressions, not to rank new models. If you need one, CMMLU has been open from the start and is consistent over time. C-Eval kept answers private until July 2025, so separate scores from before and after.',
    ],
    items: [12342, 11582],
    rows: [
      {
        label: ['学科与题数', 'Subjects and size'],
        cells: [
          c('52 科，共 13,948 题，其中测试集 12,342 题', '52 subjects and 13,948 questions, 12,342 of them in the test set', 'https://arxiv.org/abs/2305.08322'),
          c('67 科，测试集 11,582 题。论文正文写 11,528，以表 1 和数据文件为准', '67 subjects and 11,582 test questions. The paper’s text says 11,528, but Table 1 and the files agree on 11,582', 'https://aclanthology.org/2024.findings-acl.671.pdf'),
        ],
      },
      {
        label: ['答案公开时间', 'When answers became public'],
        cells: [
          c('2025-07-27 公告公开。官方 README 的数据一节仍写不公开，前后矛盾', 'Announced on 2025-07-27. The data section of the official README still says they are withheld', 'https://github.com/hkust-nlp/ceval/blob/cba65ae93bcf189149ced9f66ae0c958201faed9/README.md'),
          c('2023 年发布时就公开', 'Public since release in 2023', 'https://aclanthology.org/2024.findings-acl.671.pdf'),
        ],
      },
      {
        label: ['错题估计', 'Estimated label errors'],
        cells: [
          c('没有找到官方估计', 'No official estimate was found'),
          c('作者抽查每科 5% 的题，估计约 2% 有误', 'The authors checked 5% of each subject and estimate about 2% are wrong', 'https://aclanthology.org/2024.findings-acl.671.pdf'),
        ],
      },
      {
        label: ['侧重', 'Emphasis'],
        cells: [
          c('考试题，从中学到职业资格，另有 C-Eval Hard 理科子集', 'Exam questions from middle school to professional licences, plus the C-Eval Hard science subset', 'https://github.com/hkust-nlp/ceval/blob/cba65ae93bcf189149ced9f66ae0c958201faed9/README.md'),
          c('除通用学科外，有十多科专门考中国国情', 'General subjects plus over a dozen specific to China', 'https://aclanthology.org/2024.findings-acl.671.pdf'),
        ],
      },
    ],
    choose: [
      ['训练过程中查退步：任选一个，固定提示词和示例数。', 'To catch regressions during training, pick either and fix the prompt and number of examples.'],
      ['看中国特有知识：CMMLU，单独看国情类科目。', 'For China-specific knowledge, use CMMLU and read those subjects separately.'],
      ['给前沿模型排名：都不合适，改用题目未公开或持续更新的评测。', 'To rank frontier models, neither fits. Use a test with private or refreshed questions.'],
    ],
    avoid: [
      ['不要因为差一两分就说谁更懂中文。两个集上万题，统计上能分辨，但错题率和提示词的影响更大。', 'Do not call one model better at Chinese over a point or two. With over 10,000 questions the gap may be statistically real, yet label errors and prompts move scores more.'],
      ['不要把 C-Eval 验证集和测试集的分数放在一起。', 'Do not mix C-Eval validation and test scores.'],
    ],
  },
  {
    slug: 'simpleqa-verified-vs-chinese-simpleqa',
    ids: ['simpleqa-verified', 'chinese-simpleqa'],
    question: ['中英文的事实问答分数能放在一起比吗？', 'Can English and Chinese factual QA scores be compared?'],
    answer: [
      '不能。两套题独立编写，主题和难度都不同，英文那套高十分不代表英文更少胡编。英文集有外部抽查，50 题里 5 题有问题，结论是可用。中文集没有找到同类审查，用之前先抽查几十题。',
      'No. The two sets were written independently, with different topics and difficulty. Ten points higher in English does not mean fewer errors in English. An outside review of the English set found 5 problems in 50 questions and accepted it. No similar review of the Chinese set was found, so spot-check a few dozen items first.',
    ],
    items: [1000, 3000],
    rows: [
      {
        label: ['题目来源', 'Origin'],
        cells: [
          c('从 OpenAI 的 SimpleQA 里筛选并复核 1,000 题', '1,000 questions filtered and re-checked from OpenAI’s SimpleQA', 'https://arxiv.org/abs/2509.07968'),
          c('模型先生成约 10,000 对问答，经人工和检索核对后留 3,000 题，覆盖 99 个子主题', 'A model drafted about 10,000 pairs. Human and retrieval checks kept 3,000 across 99 subtopics', 'https://arxiv.org/html/2411.07140'),
        ],
      },
      {
        label: ['外部审查', 'External review'],
        cells: [
          c('Epoch AI 抽 50 题，5 题有缺陷，低于两成门槛，判为合格', 'Epoch AI found 5 defects in 50 sampled questions, below its 20% limit, and verified it', epoch('simple-qa-verified')),
          c('没有找到公开的答案复核', 'No public re-check of the answers was found'),
        ],
      },
      {
        label: ['答案会不会过期', 'Can answers expire'],
        cells: [
          c('题目 2024 年就公开，要提防被训练进去', 'The questions have been public since 2024 and may be in training data', epoch('simple-qa-verified')),
          c('要求答案不随时间变化，截至 2023 年底可答', 'Answers must not change over time and be answerable as of the end of 2023', 'https://arxiv.org/html/2411.07140'),
        ],
      },
    ],
    choose: [
      ['比较几个模型的英文事实性：SimpleQA Verified，关闭搜索，报 F1 和弃答率。', 'To compare English factuality, use SimpleQA Verified with search off and report F1 and abstention.'],
      ['比较几个模型的中文事实性：Chinese SimpleQA，固定裁判模型。', 'To compare Chinese factuality, use Chinese SimpleQA with a fixed judge.'],
      ['想看同一个模型中英文差多少：自己找一批互译题，两套现成的都做不到。', 'To see how one model differs between languages, build a set of translated pairs. Neither set can show this.'],
    ],
    avoid: [
      ['不要把联网的分数和闭卷的分数放在一列。', 'Do not put web-assisted and closed-book scores in one column.'],
      ['不要只报正确率，不答和答错要分开。', 'Do not report accuracy alone. Separate wrong answers from abstentions.'],
    ],
  },
  {
    slug: 'mcp-atlas-vs-livemcpbench',
    ids: ['mcp-atlas', 'livemcpbench'],
    question: ['看 MCP 工具调用能力，该看哪个榜？', 'Which board shows MCP tool-use ability?'],
    answer: [
      '比较模型优先看 MCP-Atlas：题多，有私有题，判分有逐条要点。LiveMCPBench 更像真实场景，要自己从 527 个工具里找，但只有 95 题，同一配置重跑能差近 19 分，单次成绩不能用来排名。',
      'To compare models, prefer MCP-Atlas. It has more tasks, a private set and claim-level scoring. LiveMCPBench is closer to real use because agents search 527 tools themselves, but it has only 95 tasks and the same setup can vary by almost 19 points between runs. Do not rank on a single run.',
    ],
    items: [500, 95],
    rows: [
      {
        label: ['工具怎么给', 'How tools are offered'],
        cells: [
          c('每题给 6 到 37 个工具，含干扰项', '6 to 37 tools per task, including distractors', 'https://arxiv.org/html/2602.00933v3'),
          c('从 70 个服务器的 527 个工具里自己检索', 'Agents retrieve from 527 tools on 70 servers', 'https://arxiv.org/abs/2508.01780'),
        ],
      },
      {
        label: ['自动判分与专家不一致', 'Disagreement with experts'],
        cells: [
          c('13.5%，复核 89 条记录', '13.5% of 89 traces', toolAudit),
          c('30.5%，复核全部 95 题', '30.5% of all 95 tasks', toolAudit),
        ],
      },
      {
        label: ['重跑波动', 'Variation between runs'],
        cells: [
          c('同一审查没有给出多次重跑的范围', 'The same audit gives no rerun range'),
          c('23 次在 57.9% 到 76.8% 之间，标准差 5.4', '57.9% to 76.8% over 23 runs, standard deviation 5.4', toolAudit),
        ],
      },
      {
        label: ['私有题', 'Private tasks'],
        cells: [
          c('500 道，由 Scale 运行', '500, run by Scale', 'https://labs.scale.com/leaderboard/mcp_atlas'),
          c('没有，题目和标注都公开', 'None. Tasks and annotations are public', 'https://huggingface.co/datasets/ICIP/LiveMCPBench'),
        ],
      },
    ],
    choose: [
      ['给模型选型：MCP-Atlas，看 2026 年 4 月以后的成绩。', 'To select a model, use MCP-Atlas with scores from after April 2026.'],
      ['测工具检索或路由方案：LiveMCPBench，至少重跑五次报均值。', 'To test tool retrieval or routing, use LiveMCPBench and average at least five runs.'],
    ],
    avoid: [
      ['不要把两边的通过率放在一起比，任务和判分完全不同。', 'Do not compare pass rates across the two. Tasks and scoring are unrelated.'],
      ['那份审查只用了一个模型的轨迹，不要把 13.5% 和 30.5% 当成对所有模型都成立的误差率。', 'The audit used one model’s traces. Do not treat 13.5% and 30.5% as error rates for every model.'],
    ],
  },
  {
    slug: 'mteb-vs-c-mteb-vs-rteb',
    ids: ['mteb', 'c-mteb', 'rteb'],
    question: ['选中文向量模型，看哪个榜？', 'Which board helps you choose a Chinese embedding model?'],
    answer: [
      '先看 C-MTEB 里的检索子任务，它是三个里唯一以中文为主的。再看 RTEB，检查一个模型是不是只在常见公开题上高分，但它几乎不含中文。MTEB 总分混了多种任务和语言，不适合直接拿来选。最后用自己的文档测几十条查询再定。',
      'Start with the retrieval tasks in C-MTEB, the only one of the three built for Chinese. Then use RTEB to see whether a model does well only on public data, though it contains almost no Chinese. The overall MTEB score mixes many tasks and languages and should not decide the choice. Finish with a few dozen queries on your own documents.',
    ],
    rows: [
      {
        label: ['中文覆盖', 'Chinese coverage'],
        cells: [
          c('有中文任务，默认总榜不以中文为主', 'Has Chinese tasks, but the default board does not centre on them', 'https://github.com/embeddings-benchmark/mteb'),
          c('全部中文，6 类任务、35 个数据集', 'All Chinese, with 6 task types and 35 datasets', 'https://arxiv.org/abs/2309.07597'),
          c('没有专门的中文数据集，只有一个多语言任务含中文', 'No dedicated Chinese dataset. One multilingual task includes Chinese', 'https://github.com/embeddings-benchmark/mteb/blob/f980d60090d96f873da0c06c7dd8b6a12d8da4a9/mteb/benchmarks/benchmarks/rteb_benchmarks.py'),
        ],
      },
      {
        label: ['测什么', 'What it measures'],
        cells: [
          c('检索、分类、聚类、相似度等', 'Retrieval, classification, clustering, similarity and more', 'https://github.com/embeddings-benchmark/mteb'),
          c('检索、重排、分类、聚类、成对判断和相似度', 'Retrieval, reranking, classification, clustering, pair classification and similarity', 'https://arxiv.org/abs/2309.07597'),
          c('只测检索，偏法律、金融、代码和医疗', 'Retrieval only, mostly law, finance, code and healthcare', 'https://huggingface.co/blog/rteb'),
        ],
      },
      {
        label: ['私有数据', 'Private data'],
        cells: [
          c('没有', 'None', 'https://github.com/embeddings-benchmark/mteb'),
          c('没有', 'None', 'https://arxiv.org/abs/2309.07597'),
          c('13 个私有数据集。共同开发方 Voyage 能接触，榜单的私有列 2026 年 1 月起暂时撤下', '13 private datasets. Co-developer Voyage has access to them, and the private column has been off the board since January 2026', 'https://github.com/embeddings-benchmark/mteb/issues/3934'),
        ],
      },
      {
        label: ['已知问题', 'Known issues'],
        cells: [
          c('题目长期公开，高分可能来自针对性训练', 'Long public, so high scores may come from targeted training', 'https://huggingface.co/blog/rteb'),
          c('与 MTEB 相同，数据长期公开', 'Same as MTEB: the data has long been public', 'https://arxiv.org/abs/2309.07597'),
          c('一个代码任务里 1,998 篇文档有 1,856 篇存在重复副本，合并后一个模型从 0.678 升到 0.855', 'In one code task, 1,856 of 1,998 documents have duplicates. Merging them lifts one model from 0.678 to 0.855', 'https://hamel.dev/blog/posts/benchmarks/'),
        ],
      },
    ],
    choose: [
      ['中文知识库检索：C-MTEB 的检索和重排任务，加自己的文档。', 'Chinese knowledge-base search: the retrieval and reranking tasks in C-MTEB, plus your own documents.'],
      ['英文或欧洲语言的专业检索：RTEB 对应的语言或行业分组。', 'Specialist search in English or European languages: the matching RTEB language or domain group.'],
      ['分类、聚类等非检索用途：MTEB 里对应的任务，不看总分。', 'Classification or clustering: the matching MTEB task, not the overall score.'],
    ],
    avoid: [
      ['不要拿三个榜的总分互相比，任务组成不同。', 'Do not compare overall scores across the three. Their task mixes differ.'],
      ['厂商自报的 RTEB 私有分目前没法在公开榜上核对，引用时注明。', 'Private RTEB scores quoted by vendors cannot be checked on the public board now. Say so when citing them.'],
    ],
  },
  {
    slug: 'gaia-vs-browsecomp',
    ids: ['gaia', 'browsecomp'],
    question: ['通用智能体和搜索智能体，各该报哪个？', 'Which should a general agent report, and which a search agent?'],
    answer: [
      '通用智能体报 GAIA，它要读附件、算数、用多种工具。搜索智能体报 BrowseComp，它只考能不能找到难找的事实。GAIA 公开验证集只有 165 题，且有 27 题被指有缺陷，差十分以内很难说谁更好。',
      'General agents should report GAIA, which needs attachments, calculation and several tools. Search agents should report BrowseComp, which tests only whether they can find hard facts. GAIA’s public validation set has just 165 questions, 27 of them reported as defective, so gaps under ten points say little.',
    ],
    items: [165, 1266],
    rows: [
      {
        label: ['需要的能力', 'Skills needed'],
        cells: [
          c('搜索、读文件和图片、计算，分三个难度', 'Search, reading files and images, and calculation, at three levels', 'https://arxiv.org/abs/2311.12983'),
          c('在网页里反复查找和交叉验证', 'Persistent searching and cross-checking on the web', 'https://arxiv.org/abs/2504.12516'),
        ],
      },
      {
        label: ['题目缺陷', 'Defective questions'],
        cells: [
          c('第三方复核 165 题验证集，27 题有缺陷，改 9 题删 18 题。数据卡没有写是人工还是模型复核', 'A third party re-checked the 165 validation questions and found 27 defective, fixing 9 and removing 18. The card does not say whether people or models did it', 'https://huggingface.co/datasets/anivenu/gaia-verified'),
          c('后续研究剔除了 55 道含糊或依赖地图的题', 'A later study dropped 55 ambiguous or map-dependent questions', 'https://aclanthology.org/2026.acl-long.1023.pdf'),
        ],
      },
      {
        label: ['不联网能答对多少', 'Solved without web access'],
        cells: [
          c('没有找到可比的公开数字', 'No comparable public figure was found'),
          c('最高 44.5%（四次中对一次就算）', 'Up to 44.5% (one hit in four tries)', closedBook),
        ],
      },
      {
        label: ['答案是否公开', 'Are answers public'],
        cells: [
          c('验证集公开，测试集保密，只能通过官方榜提交', 'Public for validation. Test answers are withheld and scored through the official board', 'https://huggingface.co/datasets/gaia-benchmark/GAIA'),
          c('公开，加密存放以防被抓取', 'Public, stored encrypted to deter scraping', 'https://github.com/openai/simple-evals'),
        ],
      },
    ],
    choose: [
      ['产品要处理附件、表格和多步工具：GAIA，写明用验证集还是测试集。', 'Your product handles files, tables and multi-step tools: GAIA. State validation or test.'],
      ['产品是深度搜索或研究助手：BrowseComp，同时报不联网得分。', 'Your product is deep search or a research assistant: BrowseComp, with a closed-book score.'],
      ['只想比较检索器，不想受实时网页影响：BrowseComp-Plus。', 'You want to compare retrievers without live-web noise: BrowseComp-Plus.'],
    ],
    avoid: [
      ['不要把 GAIA 验证集的分数当测试集的分数，验证集答案早已公开。', 'Do not present GAIA validation scores as test scores. Validation answers have long been public.'],
      ['不要用 BrowseComp 的高分证明智能体会用工具，它不考文件和计算。', 'Do not cite a high BrowseComp score as proof of tool use. It does not test files or calculation.'],
    ],
  },
]
