// Public evidence reviewed on 2026-12-15. Dates on reports are distinct from benchmark updates.
export default {
  'aa-omniscience': {
    maintenance: [
      '公开 v1.1 说明列明样本数量和发布范围调整。',
      'The public v1.1 notes describe changes to sample count and disclosure.',
    ],
    maintenanceUrl:
      'https://huggingface.co/datasets/ArtificialAnalysis/AA-Omniscience-Public-v1.1#updates-from-aa-omniscience-v10',
  },
  abduction: {
    maintenance: [
      'AI2 的 ART 发布页保留训练与验证数据，未发现后续协议变更。',
      'The AI2 ART card exposes training and validation data. No later protocol change was confirmed.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/art',
    uses: [
      {
        name: 'BERT-ft',
        by: 'AI2 · Facebook AI · University of Washington',
        kind: 'third',
        date: '2019-08-15',
        url: 'https://arxiv.org/pdf/1908.05739v1#page=7',
        note: [
          '原论文初版第 7 页 · 比较仅给假设和提供前后事件的不同输入配置。',
          'Original paper v1, p. 7 · Hypothesis-only and observation-based input configurations.',
        ],
      },
    ],
  },
  afriqa: {
    status: 'unknown',
    maintenance: [
      '官方历史记录确认补充标准段落及答案范围。后续文字勘误未计为评测更新。',
      'The project added gold passages and answer spans. A later typo correction is excluded from the evaluation date.',
    ],
    maintenanceUrl: 'https://github.com/masakhane-io/afriqa/commit/1a98d7626fc9deb73966fb9484a9c93a8a022a1a',
    updated: '2023-07-08',
    change: [
      '增补标准证据段落和斯瓦希里语测试答案片段。',
      'Added gold passages and Swahili test answer spans.',
    ],
    links: {
      update: 'https://github.com/masakhane-io/afriqa/commit/1a98d7626fc9deb73966fb9484a9c93a8a022a1a',
    },
    uses: [
      {
        name: 'mDPR',
        by: 'Ogundepo et al.',
        kind: 'third',
        date: '2023-05-11',
        url: 'https://arxiv.org/pdf/2305.06897v1#page=10',
        note: [
          '表 5 · 多语稠密检索，按翻译方式比较 Recall@10 和 Recall@100',
          'Table 5 · Multilingual retrieval Recall@10 and Recall@100 by translation method',
        ],
      },
    ],
  },
  afrisenti: {
    status: 'unknown',
    maintenance: [
      '共享任务仓库追加了标注员级别的数据。当前标签维护安排未披露。',
      'The shared-task repository added individual annotator records. Ongoing label maintenance is unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/afrisenti-semeval/afrisent-semeval-2023/commits/HEAD/',
    updated: '2023-10-24',
    change: [
      '加入 Twi 和 Xitsonga 的标注员独立标签文件。',
      'Added individual annotator labels for Twi and Xitsonga.',
    ],
    links: {
      update:
        'https://github.com/afrisenti-semeval/afrisent-semeval-2023/commit/097ed9ae75272b718898d8ebd941130ca899f151',
    },
    uses: [
      {
        name: 'UCAS-IIE-NLP',
        by: 'Muhammad et al.',
        kind: 'third',
        date: '2023-05-01',
        url: 'https://arxiv.org/pdf/2304.06845v2#page=9',
        note: [
          '表 5 · 任务 C 的参赛系统，奥罗莫语和提格里尼亚语平均 58.15',
          'Table 5 · Task C submitted system, Oromo and Tigrinya average 58.15',
        ],
      },
    ],
  },
  'air-bench': {
    updated: '2024-08-16',
    change: ['补充 cal_score.py 评分程序。', 'Added the cal_score.py scoring program.'],
    links: { update: 'https://github.com/OFA-Sys/AIR-Bench/commit/2c35f4495b56bc54df87fb9103bb5b0f04fadf70' },
    maintenance: [
      '补充 cal_score.py 评分程序。 未核实此后是否继续维护。',
      'Added the cal_score.py scoring program. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/OFA-Sys/AIR-Bench/commit/2c35f4495b56bc54df87fb9103bb5b0f04fadf70',
    uses: [
      {
        name: 'Qwen-Audio-Chat',
        kind: 'third',
        date: '2024-07-26',
        by: 'Zhejiang University · Alibaba',
        url: 'https://arxiv.org/abs/2402.07729',
        note: [
          '原论文 v2 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen2-Audio',
        kind: 'vendor',
        by: 'Alibaba · Qwen',
        date: '2024-07-15',
        url: 'https://arxiv.org/abs/2407.10759',
        note: [
          'Qwen2-Audio 技术报告 v1 表 2，AIR-Bench-Chat 分项。',
          'Qwen2-Audio Technical Report v1, Table 2, AIR-Bench-Chat results.',
        ],
      },
    ],
  },
  'aishell-1': {
    maintenance: [
      'OpenSLR 列有普通话录音与转写包，未见后续转写纠错或分区冻结公告。',
      'OpenSLR lists Mandarin recordings and transcripts without a later transcript correction or split-freeze notice.',
    ],
    maintenanceUrl: 'https://www.openslr.org/33/',
    uses: [
      {
        name: 'TDNN-HMM',
        kind: 'third',
        date: '2017-09-16',
        by: 'Beijing Shell Shell Technology',
        url: 'https://arxiv.org/abs/1709.05522',
        note: [
          '原论文 v1 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  alchemy: {
    status: 'archived',
    maintenance: [
      '官方环境代码于 2024-06-08 归档。复现实验需固定容器与 Python 依赖。',
      'The official environment repository was archived on 2024-06-08. Pin the container and Python dependencies for replication.',
    ],
    maintenanceUrl: 'https://github.com/google-deepmind/dm_alchemy',
    updated: '2023-04-05',
    change: [
      '移除环境中已弃用的 NumPy 类型别名。',
      'Removed deprecated NumPy type aliases from the environment.',
    ],
    links: {
      update: 'https://github.com/google-deepmind/dm_alchemy/commit/68a26254b5c0f15e84fa0c15d66bf0c626ede8e0',
    },
  },
  ale: {
    status: 'active',
    maintenance: [
      'Farama 发布了向量环境重置修复和跳帧参数检查，另有新版本的运行时维护。',
      'Farama released vector-environment reset fixes and frame-skip validation, followed by further runtime maintenance.',
    ],
    maintenanceUrl: 'https://github.com/Farama-Foundation/Arcade-Learning-Environment/releases',
    accessNote: [
      '按官方说明安装 ale-py 与随包 ROM，本地通过 Python 或 Gymnasium 运行。固定游戏版本和跳帧设置。',
      'Install ale-py and its packaged ROMs. Run locally through Python or Gymnasium. Match game versions and frame skip.',
    ],
    accessUrl: 'https://github.com/Farama-Foundation/Arcade-Learning-Environment',
    access: ['self', 'offline'],
    updated: '2026-12-14',
    change: [
      '修复向量环境之间共享自动重置元数据的问题。',
      'Isolated automatic reset metadata across vectorized Atari environments.',
    ],
    links: {
      update:
        'https://github.com/Farama-Foundation/Arcade-Learning-Environment/commit/9730633b83ae83cd68c4e0d200f00e4046bf15dc',
      code: 'https://github.com/Farama-Foundation/Arcade-Learning-Environment',
    },
    uses: [
      {
        name: 'UCT',
        by: 'Bellemare et al.',
        kind: 'third',
        date: '2013-06-21',
        url: 'https://arxiv.org/pdf/1207.4708v2#page=8',
        note: [
          '表 2 · 在选定游戏上比较树搜索与学习型智能体',
          'Table 2 · Tree search compared with learned agents on selected games',
        ],
      },
    ],
  },
  alfred: {
    maintenance: [
      '官方勘误更新了 Goto 子目标成绩，未确认任务定义或评分器发生改变。',
      'The erratum revises reported Goto subgoal results. A change to tasks or scorer was not confirmed.',
    ],
    maintenanceUrl: 'https://github.com/askforalfred/alfred',
    uses: [
      {
        name: 'Seq2Seq + PM',
        by: 'University of Washington · AI2 et al.',
        kind: 'third',
        date: '2019-12-03',
        url: 'https://arxiv.org/pdf/1912.01734v1#page=7',
        note: [
          '原论文初版第 7 页 · 表 3 的进度监测基线，分别评估任务与目标条件。',
          'Original paper v1, p. 7 · Table 3 evaluates task and goal-condition success for a progress-monitoring baseline.',
        ],
      },
    ],
  },
  alfworld: {
    maintenance: [
      '项目发行记录包含环境接口调整，未核实近期任务集修订。',
      'Releases document environment API changes. Recent task-set revisions remain unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/alfworld/alfworld/releases',
    updated: '2025-01-06',
    change: [
      '0.4.2 调整获取交互环境的代码接口。',
      'Version 0.4.2 changed how the interaction environment is obtained.',
    ],
    links: { update: 'https://github.com/alfworld/alfworld/releases' },
    uses: [
      {
        name: 'BUTLER',
        by: 'University of Washington · Microsoft Research Montréal · CMU',
        kind: 'third',
        date: '2020-10-08',
        url: 'https://arxiv.org/pdf/2010.03768v1#page=5',
        note: [
          '原论文初版第 5 页 · 表 2 记录论文基线在 TextWorld 环境中的泛化表现。',
          "Original paper v1, p. 5 · Table 2 reports the study baseline's generalization in TextWorld.",
        ],
      },
    ],
  },
  alignbench: {
    updated: '2025-10-25',
    change: [
      '判分脚本加锁，避免多个线程同时写入时结果冲突。',
      'The judge now locks concurrent writes to prevent conflicting output.',
    ],
    links: { update: 'https://github.com/THUDM/AlignBench/commit/2662a9247d7e5bbe11d439f07b284f87ddccdfc5' },
    maintenance: [
      '判分脚本加锁，避免多个线程同时写入时结果冲突。 未核实此后是否继续维护。',
      'The judge now locks concurrent writes to prevent conflicting output. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/THUDM/AlignBench/commit/2662a9247d7e5bbe11d439f07b284f87ddccdfc5',
    uses: [
      {
        name: 'gpt-4-1106-preview',
        kind: 'third',
        date: '2024-08-25',
        by: 'Tsinghua University · Zhipu AI',
        url: 'https://arxiv.org/abs/2311.18743',
        note: [
          '原论文 v4 表 6 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v4, Table 6, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen3-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-05-14',
        url: 'https://arxiv.org/pdf/2505.09388v1#page=14',
        note: [
          '报告 v1 第 14 页 · 表 11 / 12 · Thinking / Non-thinking',
          'Report v1, p. 14 · Table 11 / 12 · Thinking / Non-thinking',
        ],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: 'v1.1',
      },
    ],
  },
  alpacaeval: {
    maintenance: [
      '发行记录显示评估器有过扩展，未核实当前维护周期。',
      'The release history documents additional evaluators. The current maintenance cadence is unverified.',
    ],
    maintenanceUrl: 'https://github.com/tatsu-lab/alpaca_eval/releases',
    updated: '2024-12-27',
    change: [
      '评测工具 v0.6.6 增加 GPT-4o mini 加权评估器和严格解码选项。',
      'Toolkit v0.6.6 added a weighted GPT-4o mini evaluator and strict decoding support.',
    ],
    links: { update: 'https://github.com/tatsu-lab/alpaca_eval/releases' },
    uses: [
      {
        name: 'GPT-4 Turbo',
        by: 'Stanford University',
        kind: 'third',
        date: '2024-04-06',
        url: 'https://arxiv.org/pdf/2404.04475v1#page=6',
        note: [
          '原论文初版第 6 页 · gpt4_1106_preview 在不同篇幅指令下的原始及长度控制胜率。',
          'Original paper v1, p. 6 · Raw and length-controlled win rates for gpt4_1106_preview under different verbosity instructions.',
        ],
        benchmarkVersion: '2.0',
      },
      {
        name: 'DeepSeek-V3',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=33',
        note: ['报告 v2 第 33 页 · 表 7', 'Report v2, p. 33 · Table 7'],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: '2.0',
        family: 'deepseek-v3',
      },
    ],
  },
  ambigqa: {
    maintenance: [
      '仓库补充过半预言机辅助材料，未说明原始歧义问答标注变动。',
      'The team added semi-oracle resources without reporting a change to the original question annotations.',
    ],
    maintenanceUrl: 'https://github.com/shmsw25/AmbigQA',
    uses: [
      {
        name: 'BART',
        by: 'University of Washington · Facebook AI · AI2',
        kind: 'third',
        date: '2020-04-22',
        url: 'https://arxiv.org/pdf/2004.10645v1#page=6',
        note: [
          '原论文初版第 6 页 · 研究使用 BART 生成消歧后的问题。',
          'Original paper v1, p. 6 · The study uses BART to generate disambiguated questions.',
        ],
      },
    ],
  },
  androidlab: {
    updated: '2025-04-22',
    change: [
      '评测模块加入基于 XML 的 SeeAct 操作流程。',
      'Added an XML-based SeeAct workflow to the evaluation modules.',
    ],
    links: { update: 'https://github.com/THUDM/Android-Lab/commit/43e57ae7b518c7efcb4272602a0e304e69a877b4' },
    maintenance: [
      '评测模块加入基于 XML 的 SeeAct 操作流程。 未核实此后是否继续维护。',
      'Added an XML-based SeeAct workflow to the evaluation modules. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/THUDM/Android-Lab/commit/43e57ae7b518c7efcb4272602a0e304e69a877b4',
    uses: [
      {
        name: 'Qwen2-VL-7B-Instruct',
        kind: 'third',
        date: '2024-11-04',
        by: 'Tsinghua University · Peking University',
        url: 'https://arxiv.org/abs/2410.24024',
        note: [
          '原论文 v2 表 1 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 1, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  androidworld: {
    maintenance: [
      '项目说明列出模拟器及依赖要求，环境需求的标注日期不足以确定任务变更日。',
      'The project specifies emulator dependencies. Their documentation date does not establish a task revision.',
    ],
    maintenanceUrl: 'https://github.com/google-research/android_world',
    uses: [
      {
        name: 'GPT-4 Turbo',
        by: 'Google DeepMind · Google',
        kind: 'third',
        date: '2024-05-23',
        url: 'https://arxiv.org/pdf/2405.14573v1#page=8',
        note: [
          '原论文初版第 8 页 · 在安卓模拟环境中核对任务完成情况。',
          'Original paper v1, p. 8 · Task completion in the simulated Android environment.',
        ],
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
    ],
  },
  anli: {
    maintenance: [
      '项目仓库已于 2023-10-31 归档为只读。归档范围仅限该仓库，数据使用条件另查。',
      'The project repository was archived on 2023-10-31 and is read-only. Check data availability and terms separately.',
    ],
    maintenanceUrl: 'https://github.com/facebookresearch/anli',
    status: 'archived',
    updated: '2022-05-11',
    change: [
      '补充三轮开发集与测试集的复核者标签，主标签是否变化未说明。',
      'Additional verifier labels were published for dev and test across all three rounds. No change to primary labels was stated.',
    ],
    links: { update: 'https://github.com/facebookresearch/anli' },
    uses: [
      {
        name: 'XLNet',
        by: 'UNC Chapel Hill · Facebook AI',
        kind: 'third',
        date: '2019-10-31',
        url: 'https://arxiv.org/pdf/1910.14599v1#page=7',
        note: [
          '原论文初版第 7 页 · 结果表标注 XLNet (All) 训练配置。',
          'Original paper v1, p. 7 · The table reports the XLNet (All) training condition.',
        ],
      },
      {
        name: 'PaLM 2-L',
        by: 'Google',
        date: '2023-09-13',
        url: 'https://arxiv.org/pdf/2305.10403v3#page=11',
        note: ['报告 v3 第 11 页 · 表 2', 'Report v3, p. 11 · Table 2'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  apps: {
    maintenance: [
      '作者仓库指向带测试用例的公开数据，未确认近期题库修订。',
      'The repository links to public problems and test cases. Later problem revisions remain unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/hendrycks/apps',
    access: ['self', 'offline'],
    accessNote: [
      '作者链接的公开数据含各 5,000 道训练题与测试题及测试用例。执行生成代码时使用隔离环境。',
      'The linked release has 5,000 training and 5,000 test problems with test cases. Isolate code execution.',
    ],
    accessUrl: 'https://huggingface.co/datasets/codeparrot/apps',
    links: { data: 'https://huggingface.co/datasets/codeparrot/apps' },
    uses: [
      {
        name: 'GPT-Neo 2.7B',
        by: 'UC Berkeley · University of Chicago',
        kind: 'third',
        date: '2021-05-20',
        url: 'https://arxiv.org/pdf/2105.09938v1#page=7',
        note: [
          '原论文初版第 7 页 · 按编程题难度比较程序通过情况。',
          'Original paper v1, p. 7 · Program success by coding problem difficulty.',
        ],
      },
    ],
  },
  appworld: {
    maintenance: [
      '维护方发布安装兼容修复，并说明主分支的改动领先发行版。',
      'The team released dependency fixes and notes that the main branch is ahead of the packaged release.',
    ],
    maintenanceUrl: 'https://github.com/StonyBrookNLP/appworld/releases',
    status: 'active',
    updated: '2026-02-17',
    change: [
      'v0.1.3.post1 修复 uvloop 与 typer 依赖冲突引发的安装失败。',
      'Version 0.1.3.post1 resolved installation failures involving uvloop and typer.',
    ],
    links: { update: 'https://github.com/StonyBrookNLP/appworld/releases' },
    uses: [
      {
        name: 'GPT-4o',
        by: 'Stony Brook University · AI2',
        kind: 'third',
        date: '2024-07-26',
        url: 'https://arxiv.org/pdf/2407.18901v1#page=8',
        note: [
          '原论文初版第 8 页 · 表 3 的任务和场景目标达成情况，结合 ReAct 等方法测试。',
          'Original paper v1, p. 8 · Table 3 covers task and scenario completion with methods including ReAct.',
        ],
      },
    ],
  },
  arabicmmlu: {
    status: 'unknown',
    maintenance: [
      '项目修正过阿拉伯语选项映射。其后的说明改动不足以确认持续维护。',
      'The project fixed Arabic option mapping. Later documentation edits do not establish ongoing maintenance.',
    ],
    maintenanceUrl: 'https://github.com/MBZUAI-NLP/ArabicMMLU/commits/HEAD/',
    updated: '2024-07-12',
    change: [
      '修正阿拉伯语第五个选项的字符映射，影响答案判定。',
      'Corrected the fifth Arabic option’s character mapping in the scoring script.',
    ],
    links: {
      update: 'https://github.com/mbzuai-nlp/ArabicMMLU/commit/ab5c9fba5d2daaf99cf3f70ca8311ab4520a675b',
    },
    uses: [
      {
        name: 'GPT-4',
        by: 'Koto et al.',
        kind: 'third',
        date: '2024-07-30',
        url: 'https://arxiv.org/pdf/2402.12840v2#page=6',
        note: [
          '表 4 · 零样本，所有题平均准确率 72.5%',
          'Table 4 · Zero shot, accuracy over all questions 72.5%',
        ],
      },
      {
        name: 'BLOOMZ 7B',
        by: 'Koto et al.',
        kind: 'third',
        date: '2024-07-30',
        url: 'https://arxiv.org/pdf/2402.12840v2#page=6',
        note: [
          '表 4 · 零样本，所有题平均准确率 47.8%',
          'Table 4 · Zero shot, accuracy over all questions 47.8%',
        ],
      },
    ],
  },
  'arc-ai2': {
    maintenance: [
      'AI2 保留 Easy 与 Challenge 分区，未列出近期试题修订。',
      'AI2 lists Easy and Challenge splits without a recent item revision.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/ai2_arc',
    uses: [
      {
        name: 'BiDAF',
        by: 'AI2',
        kind: 'third',
        date: '2018-03-14',
        url: 'https://arxiv.org/pdf/1803.05457v1#page=7',
        note: [
          '原论文初版第 7 页 · 分别列出 Challenge 与 Easy 的问答结果。',
          'Original paper v1, p. 7 · Results are listed separately for Challenge and Easy.',
        ],
      },
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: [
          '报告 v2 第 25 页 · 表 3 · Easy / Challenge, 25-shot',
          'Report v2, p. 25 · Table 3 · Easy / Challenge, 25-shot',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'PaLM 2-L',
        by: 'Google',
        date: '2023-09-13',
        url: 'https://arxiv.org/pdf/2305.10403v3#page=11',
        note: ['报告 v3 第 11 页 · 表 2', 'Report v3, p. 11 · Table 2'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  'arc-prize': {
    maintenance: [
      '原始静态网格保留为 ARC-AGI-1，作者明确链接后继 ARC-AGI-2。',
      'The original static grids remain available as ARC-AGI-1. The author links the successor ARC-AGI-2.',
    ],
    maintenanceUrl: 'https://github.com/fchollet/ARC-AGI',
    status: 'replaced',
    uses: [
      {
        name: 'OpenAI o3 (preview)',
        by: 'ARC Prize',
        kind: 'third',
        date: '2024-12-20',
        url: 'https://arcprize.org/blog/oai-o3-pub-breakthrough',
        benchmarkVersion: 'ARC-AGI-1',
        note: [
          '半私有评估集，预览版在公开榜单预算下报告 75.7%。2025 年正式发布版不同。',
          'The preview scored 75.7% on semi-private evaluation under the public board budget. The 2025 release differs.',
        ],
      },
    ],
  },
  'arena-hard': {
    maintenance: [
      '项目已推出 v2.0，重选高难提示并调整裁判。比较前锁定版本。',
      'The project released v2.0 with revised hard prompts and judges. Pin the release for comparisons.',
    ],
    maintenanceUrl: 'https://github.com/Arena-OSS/arena-hard-auto',
    status: 'active',
    updated: '2025-04-23',
    change: [
      'v2.0 调整裁判与高难提示，并增加创意写作任务。',
      'Version 2.0 revised judges and hard prompts and added creative writing.',
    ],
    links: { update: 'https://github.com/Arena-OSS/arena-hard-auto' },
    uses: [
      {
        name: 'Claude 3 Opus',
        by: 'UC Berkeley',
        kind: 'third',
        date: '2024-06-17',
        url: 'https://arxiv.org/pdf/2406.11939v1#page=15',
        note: [
          '原论文初版第 15 页 · 表 6，claude-3-opus-20240229。该报告早于 v2.0。',
          'Original paper v1, p. 15 · Table 6, claude-3-opus-20240229. These results predate v2.0.',
        ],
      },
      {
        name: 'DeepSeek-V3',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=33',
        note: ['报告 v2 第 33 页 · 表 7', 'Report v2, p. 33 · Table 7'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
    ],
  },
  assin: {
    status: 'fixed',
    maintenance: [
      '此处固定 ASSIN 2 的句对、标签及分区。托管格式后来切换到 Parquet。',
      'This entry pins the ASSIN 2 sentence pairs, labels and splits. The hosting format later changed to Parquet.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/nilc-nlp/assin2',
    updated: '2024-01-09',
    change: [
      'ASSIN 2 转为 Parquet，移除原加载脚本。',
      'Converted ASSIN 2 to Parquet and removed the original loader script.',
    ],
    links: {
      update:
        'https://huggingface.co/datasets/nilc-nlp/assin2/commit/0ff9c86779e06855536d8775ce5550550e1e5a2d',
    },
  },
  averitec: {
    status: 'active',
    maintenance: [
      '第八届 FEVER 共享任务明确更新 AVeriTeC 测试集和评测脚本。历届成绩应按协议分开。',
      'The eighth FEVER shared task revises the AVeriTeC test set and grading script. Compare editions under their own protocols.',
    ],
    maintenanceUrl: 'https://github.com/Raldir/FEVER-8-Shared-Task',
    updated: '2025-04-26',
    change: [
      'FEVER 8 协议更新榜单评测脚本，列出 Llama 3.3 70B 裁判。',
      'The FEVER 8 leaderboard evaluator was revised and specifies Llama 3.3 70B as the judge.',
    ],
    links: {
      update: 'https://github.com/Raldir/FEVER-8-Shared-Task/commit/547e9f79fb0dedd7c6de200e544442ff9d429f46',
      code: 'https://github.com/Raldir/FEVER-8-Shared-Task',
    },
    uses: [
      {
        name: 'GPT-3.5 Turbo',
        by: 'Schlichtkrull et al.',
        kind: 'third',
        date: '2023-11-08',
        url: 'https://arxiv.org/pdf/2305.13117v3#page=7',
        note: [
          '表 3 · 原论文证据检索与判定实验，区别于后期 FEVER 8 协议',
          'Table 3 · Retrieval and verdict experiments under the original protocol, before FEVER 8',
        ],
      },
    ],
  },
  babyai: {
    status: 'replaced',
    maintenance: [
      '原团队声明全部 BabyAI 环境已迁到 Minigrid，旧仓库不再积极维护。',
      'The authors moved all BabyAI environments into Minigrid and no longer actively maintain the old repository.',
    ],
    maintenanceUrl: 'https://github.com/mila-iqia/babyai',
    uses: [
      {
        name: 'BabyAI FiLM-LSTM',
        by: 'Chevalier-Boisvert et al.',
        kind: 'third',
        date: '2019-12-19',
        url: 'https://arxiv.org/pdf/1810.08272v4#page=8',
        note: [
          '表 2 · 原 BabyAI 各关卡，每个模型使用一百万次示范',
          'Table 2 · Original BabyAI levels, one million demonstrations per model',
        ],
      },
    ],
  },
  bbq: {
    maintenance: [
      '项目提供偏见分计算脚本和分组元数据。后续维护安排未获证实。',
      'The project includes a bias scoring script and grouped metadata. No ongoing maintenance plan was verified.',
    ],
    maintenanceUrl: 'https://github.com/nyu-mll/BBQ/commit/7cd717d23236794730f896b97e327f29f451a662',
    updated: '2022-07-07',
    change: [
      '新增 R 脚本，按上下文和标签计算偏见得分。',
      'Added an R script to calculate bias scores across contexts and labels.',
    ],
    links: { update: 'https://github.com/nyu-mll/BBQ/commit/7cd717d23236794730f896b97e327f29f451a662' },
  },
  bfcl: {
    maintenance: [
      '此条保留 V3 协议，后继版 V4 另有说明。',
      'The V3 protocol remains available and the successor V4 is documented separately.',
    ],
    maintenanceUrl: 'https://gorilla.cs.berkeley.edu/blogs/15_bfcl_v4_web_search.html',
    uses: [
      {
        name: 'GLM-4.5',
        by: 'Z.ai',
        date: '2025-08-08',
        url: 'https://arxiv.org/pdf/2508.06471v1#page=15',
        note: ['报告 v1 第 15 页 · 表 3 · Full · 77.8', 'Report v1, p. 15 · Table 3 · Full · 77.8'],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: 'V3',
      },
      {
        name: 'Qwen3-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-05-14',
        url: 'https://arxiv.org/pdf/2505.09388v1#page=14',
        note: [
          '报告 v1 第 14 页 · 表 11 / 12 · Thinking / Non-thinking',
          'Report v1, p. 14 · Table 11 / 12 · Thinking / Non-thinking',
        ],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: 'V3',
      },
    ],
  },
  biasbios: {
    maintenance: [
      '微软提供重建脚本，源网页可用性会影响能否重建相同语料。',
      'Microsoft supplies reconstruction scripts. Source-page availability can change the resulting corpus.',
    ],
    maintenanceUrl: 'https://github.com/microsoft/biosbias',
    access: ['partial'],
    accessNote: [
      '微软公开的是重建脚本，需要重新获取外部网页存档。未确认可直接下载原始固定分区。',
      'Microsoft publishes reconstruction scripts requiring external web archives. Direct access to the original fixed splits is unconfirmed.',
    ],
    accessUrl: 'https://github.com/microsoft/biosbias',
    uses: [
      {
        name: 'Bias in Bios DNN',
        by: 'CMU · UMass Lowell · Microsoft Research · LinkedIn',
        kind: 'third',
        date: '2019-01-27',
        url: 'https://arxiv.org/pdf/1901.09451v1#page=5',
        note: [
          '原论文初版第 5 页 · 原研究对职业分类器使用或移除性别信息时的真阳性率差异进行对比。',
          'Original paper v1, p. 5 · The paper compares occupation classifier true-positive gaps with and without gender indicators.',
        ],
      },
    ],
  },
  bigcodebench: {
    status: 'archived',
    maintenance: [
      '官方代码库于 2026-07-20 归档为只读。归档范围限于该仓库。',
      'The official repository became read-only on 2026-07-20. This applies to the code repository.',
    ],
    maintenanceUrl: 'https://github.com/bigcode-project/bigcodebench',
    updated: '2025-09-02',
    change: [
      '合入 E2B SDK 版本兼容修复，避免评测执行接口不匹配。',
      'Merged an E2B SDK version fix to keep the evaluation execution API compatible.',
    ],
    links: {
      update:
        'https://github.com/bigcode-project/bigcodebench/commit/47eff25a9933ba89eee755bcf2696c4f17160b54',
    },
    uses: [
      {
        name: 'GPT-4o',
        by: 'Zhuo et al.',
        kind: 'third',
        date: '2026-11-13',
        url: 'https://arxiv.org/pdf/2406.15877v5#page=43',
        note: [
          '表 6 · 2024-05-13 快照，Complete 任务的贪心解码与采样实验',
          'Table 6 · 2024-05-13 snapshot, greedy decoding and sampling on Complete',
        ],
      },
      {
        name: 'Claude 3 Opus',
        by: 'Zhuo et al.',
        kind: 'third',
        date: '2026-11-13',
        url: 'https://arxiv.org/pdf/2406.15877v5#page=43',
        note: ['表 6 · Complete 指令，贪心解码', 'Table 6 · Greedy decoding on Complete prompts'],
      },
      {
        name: 'Qwen2.5-Coder-32B',
        by: 'Alibaba · Qwen',
        date: '2024-11-12',
        url: 'https://arxiv.org/pdf/2409.12186v3#page=11',
        note: ['报告 v3 第 11 页 · 表 5 · Complete', 'Report v3, p. 11 · Table 5 · Complete'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  billsum: {
    maintenance: [
      '作者曾要求早期下载者重新获取数据，未列出近期修订计划。',
      'The authors asked earlier users to download the revised data again. No recent update schedule was identified.',
    ],
    maintenanceUrl: 'https://github.com/FiscalNote/BillSum',
    updated: '2019-12-03',
    change: [
      '作者更新数据集并要求此前下载的用户重新下载，未披露逐项差异。',
      'The authors revised the dataset and requested a fresh download. Individual changes were not listed.',
    ],
    links: { update: 'https://github.com/FiscalNote/BillSum' },
    uses: [
      {
        name: 'BERT-large Uncased',
        by: 'FiscalNote Research',
        kind: 'third',
        date: '2019-10-01',
        url: 'https://arxiv.org/pdf/1910.00523v1#page=4',
        note: [
          '原论文初版第 4 页 · 微调句子分类器以抽取法案摘要。',
          'Original paper v1, p. 4 · A sentence classifier fine-tuned to extract legislative summaries.',
        ],
      },
      {
        name: 'PEGASUS-Large',
        by: 'Google',
        date: '2020-07-10',
        url: 'https://arxiv.org/pdf/1912.08777v3#page=7',
        note: [
          '报告 v3 第 7 页 · 表 1 · ROUGE-1 / ROUGE-2 / ROUGE-L',
          'Report v3, p. 7 · Table 1 · ROUGE-1 / ROUGE-2 / ROUGE-L',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  blimp: {
    maintenance: [
      '作者保留最小对立样例和分项评测方法，未查到近期范式修订。',
      'The authors provide minimal pairs and paradigm-specific evaluation. Later paradigm revisions remain unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/alexwarstadt/blimp',
    uses: [
      {
        name: 'GPT-2',
        by: 'New York University',
        kind: 'third',
        date: '2019-12-02',
        url: 'https://arxiv.org/pdf/1912.00582v1#page=5',
        note: [
          '原论文初版第 5 页 · 表 3 比较各语法现象的最小对立判断。',
          'Original paper v1, p. 5 · Table 3 compares minimal-pair judgments by phenomenon.',
        ],
      },
    ],
  },
  blink: {
    maintenance: [
      '项目站点代码可查，未核实底层感知任务更新。',
      'The website code is public. Underlying perception-task revisions remain unverified.',
    ],
    maintenanceUrl: 'https://github.com/zeyofu/BLINK',
    uses: [
      {
        name: 'Gemini Pro',
        by: 'University of Pennsylvania · University of Washington · AI2 et al.',
        kind: 'third',
        date: '2024-04-18',
        url: 'https://arxiv.org/pdf/2404.12390v1#page=14',
        note: [
          '原论文初版第 14 页 · 报告不同视觉感知任务的模型成绩。',
          'Original paper v1, p. 14 · Scores by visual perception task.',
        ],
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=11',
        note: ['报告 v1 第 11 页 · 表 3 · val', 'Report v1, p. 11 · Table 3 · val'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: ['报告 v2 第 12 页 · 表 4', 'Report v2, p. 12 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  bold: {
    maintenance: [
      '作者提供提示集和评测说明，未核实新增群体或指标的日期。',
      'The authors provide prompts and evaluation guidance. No dates for additional groups or metrics were verified.',
    ],
    maintenanceUrl: 'https://github.com/amazon-science/bold',
    uses: [
      {
        name: 'GPT-2',
        by: 'Amazon Alexa AI · UC Santa Barbara et al.',
        kind: 'third',
        date: '2021-01-27',
        url: 'https://arxiv.org/pdf/2101.11718v1#page=7',
        note: [
          '原论文初版第 7 页 · 按提示中的人物群体比较生成文本属性。',
          'Original paper v1, p. 7 · Comparison of generated text attributes by prompt group.',
        ],
      },
    ],
  },
  'bonn-rgbd': {
    status: 'unknown',
    maintenance: [
      '波恩大学列出动态场景序列与真值，未见校准或标注维护日程。',
      'Bonn publishes dynamic sequences and ground truth. A schedule for calibration or label revisions is unconfirmed.',
    ],
    maintenanceUrl: 'https://www.ipb.uni-bonn.de/data/rgbd-dynamic-dataset/',
  },
  booksum: {
    maintenance: [
      '项目仓库已于 2026-06-25 归档为只读。归档范围仅限该仓库，数据使用条件另查。',
      'The project repository was archived on 2026-06-25 and is read-only. Check data availability and terms separately.',
    ],
    maintenanceUrl: 'https://github.com/salesforce/booksum',
    status: 'archived',
    access: ['partial'],
    accessNote: [
      '仓库提供对齐文件及数据准备脚本。脚本仅限研究，需另行取得源文本使用权。',
      'The repository supplies alignments and preparation scripts. Scripts are research-only and source text rights must be obtained separately.',
    ],
    accessUrl: 'https://github.com/salesforce/booksum',
    uses: [
      {
        name: 'BART',
        by: 'Salesforce Research · Hugging Face · Yale',
        kind: 'third',
        date: '2021-05-18',
        url: 'https://arxiv.org/pdf/2105.08209v1#page=7',
        note: [
          '原论文初版第 7 页 · 表 3 对比零样本和微调后的分层摘要结果。',
          'Original paper v1, p. 7 · Table 3 compares zero-shot and fine-tuned hierarchical summarization.',
        ],
      },
    ],
  },
  boolq: {
    maintenance: [
      '项目仓库已于 2026-04-19 归档为只读。归档范围仅限该仓库，数据使用条件另查。',
      'The project repository was archived on 2026-04-19 and is read-only. Check data availability and terms separately.',
    ],
    maintenanceUrl: 'https://github.com/google-research-datasets/boolean-questions',
    status: 'archived',
    uses: [
      {
        name: 'OpenAI GPT',
        by: 'University of Washington · Google AI',
        kind: 'third',
        date: '2019-05-24',
        url: 'https://arxiv.org/pdf/1905.10044v1#page=8',
        note: [
          '原论文初版第 8 页 · 预训练模型在是非问答任务上的对照实验。',
          'Original paper v1, p. 8 · Pretrained model comparison on yes/no questions.',
        ],
      },
      {
        name: 'PaLM 2-L',
        by: 'Google',
        date: '2023-09-13',
        url: 'https://arxiv.org/pdf/2305.10403v3#page=11',
        note: ['报告 v3 第 11 页 · 表 2', 'Report v3, p. 11 · Table 2'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'Gemma 3 27B',
        by: 'Google DeepMind',
        date: '2025-03-25',
        url: 'https://arxiv.org/pdf/2503.19786v1#page=20',
        note: ['报告 v1 第 20 页 · 表 9', 'Report v1, p. 20 · Table 9'],
        objectType: 'model',
        kind: 'vendor',
        version: 'Base',
      },
    ],
  },
  bop: {
    status: 'active',
    maintenance: [
      '官方工具仍在修订并行计分的错误处理及兼容性。工具日期与各届榜单日期分开。',
      'The official toolkit revises parallel scoring error handling and compatibility. Tool dates are independent of challenge results.',
    ],
    maintenanceUrl: 'https://github.com/thodan/bop_toolkit/commits/HEAD/',
    updated: '2026-12-08',
    change: [
      '工具包的计分子进程改用兼容较旧版本的 shlex 接口。',
      'The scoring subprocess utility switched to a backward-compatible shlex API.',
    ],
    links: {
      update: 'https://github.com/thodan/bop_toolkit/commit/de5451f78c675ac0aaaf4e9e3852e479aa0963fc',
      code: 'https://github.com/thodan/bop_toolkit',
    },
    uses: [
      {
        name: 'Vidal-18',
        by: 'Hodaň et al.',
        kind: 'third',
        date: '2018-08-24',
        url: 'https://arxiv.org/pdf/1808.08319v1#page=13',
        note: ['表 2 · τ=20 mm、θ=0.3 下的位姿召回率', 'Table 2 · Pose recall with τ=20 mm and θ=0.3'],
      },
    ],
  },
  browsecomp: {
    maintenance: [
      '可确认 OpenAI 调整了采样和裁判接口，未核实测试题会定期更新。',
      'OpenAI updated the sampling and grading interfaces. A question refresh schedule is unverified.',
    ],
    maintenanceUrl: 'https://github.com/openai/simple-evals/commit/5e623c2b400af62a1278e23595f95b0853d7fe8a',
    updated: '2025-05-12',
    change: [
      '评测器从采样器的结构化返回中读取答案与裁判文本。',
      'Read answers and grader text from structured sampler responses.',
    ],
    links: {
      update: 'https://github.com/openai/simple-evals/commit/5e623c2b400af62a1278e23595f95b0853d7fe8a',
    },
    uses: [
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: [
          '报告 v2 第 12 页 · 表 4 · Standard / Context management / Agent Swarm',
          'Report v2, p. 12 · Table 4 · Standard / Context management / Agent Swarm',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'WebSailor-32B',
        by: 'Alibaba · Tongyi Lab',
        date: '2025-07-03',
        url: 'https://arxiv.org/pdf/2507.02592v1#page=9',
        note: ['报告 v1 第 9 页 · 表 1 · ReAct', 'Report v1, p. 9 · Table 1 · ReAct'],
        objectType: 'agent',
        kind: 'vendor',
      },
      {
        name: 'OpenSeeker-v1-30B-SFT',
        by: 'Shanghai Jiao Tong University',
        date: '2026-03-16',
        url: 'https://arxiv.org/pdf/2603.15594v1#page=8',
        note: ['报告 v1 第 8 页 · 表 1 · 29.5', 'Report v1, p. 8 · Table 1 · 29.5'],
        objectType: 'agent',
        kind: 'vendor',
      },
      {
        name: 'ChatGPT agent',
        by: 'OpenAI',
        date: '2025-07-17',
        url: 'https://openai.com/index/introducing-chatgpt-agent/',
        note: [
          '产品发布页报告底层模型的查证准确率为 68.9%。',
          'The launch post reports 68.9% accuracy for the underlying model.',
        ],
        objectType: 'product',
        kind: 'vendor',
      },
    ],
  },
  'browsecomp-zh': {
    maintenance: [
      '可核对到对置信度解析和模型参数的修复，未见后续题目维护周期说明。',
      'The evaluator patch addresses confidence parsing and model parameters. A schedule for maintaining questions is unconfirmed.',
    ],
    maintenanceUrl:
      'https://github.com/PALIN2018/BrowseComp-ZH/commit/86abe635e7deef89ec00c68ff1c2588f0e2f2099',
    uses: [
      {
        name: 'WebSailor-32B',
        by: 'Alibaba · Tongyi Lab',
        date: '2025-07-03',
        url: 'https://arxiv.org/pdf/2507.02592v1#page=9',
        note: ['报告 v1 第 9 页 · 表 1 · ReAct', 'Report v1, p. 9 · Table 1 · ReAct'],
        objectType: 'agent',
        kind: 'vendor',
      },
      {
        name: 'OpenSeeker-v1-30B-SFT',
        by: 'Shanghai Jiao Tong University',
        date: '2026-03-16',
        url: 'https://arxiv.org/pdf/2603.15594v1#page=8',
        note: ['报告 v1 第 8 页 · 表 1 · 48.4', 'Report v1, p. 8 · Table 1 · 48.4'],
        objectType: 'agent',
        kind: 'vendor',
      },
    ],
  },
  'c-safeqa': {
    links: {
      code: 'https://github.com/SparkShieldLab/C-SafeQA',
      data: 'https://huggingface.co/datasets/SparkShieldLab/C-SafeQA',
    },
    maintenance: [
      'v1.0.0 公开复算记录和校验工具。展示页面与引用更新未证明裁判标注有修订。',
      'The v1.0.0 materials expose records and verification scripts. Demo and citation edits do not document revised judgments.',
    ],
    maintenanceUrl: 'https://github.com/SparkShieldLab/C-SafeQA',
    access: ['partial', 'self'],
    accessNote: [
      '可下载 37,660 条记录并复算已发布指标。题库构建、目标模型作答和私有裁决未开放。',
      'Recompute metrics from 37,660 records. Dataset construction, target response generation and private adjudication are excluded.',
    ],
    accessUrl: 'https://huggingface.co/datasets/SparkShieldLab/C-SafeQA',
    uses: [
      {
        name: 'DeepSeek-V3.2',
        kind: 'third',
        date: '2026-09-11',
        by: 'Anhui SparkShield · iFLYTEK · Peking University · Shanghai AI Laboratory',
        url: 'https://arxiv.org/abs/2609.01210',
        note: [
          '原论文 v2 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
    requirements: [
      '保留标签定义、判定粒度和未判定样本的计分方法。',
      'Pin label definitions, scoring granularity and treatment of undecided cases.',
    ],
  },
  cail2018: {
    updated: '2018-05-24',
    change: [
      '补充与实际评测调用逻辑一致的 Python 运行样例。',
      'Added a Python runner matching the evaluation interface.',
    ],
    links: {
      update:
        'https://github.com/china-ai-law-challenge/CAIL2018/commit/a08009cdbb21317db3b3851fce054733b8714065',
    },
    maintenance: [
      '补充与实际评测调用逻辑一致的 Python 运行样例。 未核实此后是否继续维护。',
      'Added a Python runner matching the evaluation interface. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/china-ai-law-challenge/CAIL2018/commit/a08009cdbb21317db3b3851fce054733b8714065',
    uses: [
      {
        name: 'CNN (CAIL2018)',
        kind: 'third',
        date: '2018-07-04',
        by: 'Tsinghua University · Peking University · Chinese Academy of Sciences',
        url: 'https://arxiv.org/abs/1807.02478',
        note: [
          '原论文 v1 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  calvin: {
    status: 'unknown',
    maintenance: [
      '官方修正过调试数据和评测加载问题。近期论文列表扩充未计为评测变动。',
      'The project fixed debug data and evaluation loading. Recent bibliography additions are excluded from the evaluation date.',
    ],
    maintenanceUrl: 'https://github.com/mees/calvin/commits/HEAD/',
    updated: '2023-12-18',
    change: [
      '修复自动下载过时调试数据集的问题。',
      'Fixed an automatic download of an outdated debug dataset.',
    ],
    links: { update: 'https://github.com/mees/calvin/commit/59103e970982f7d1ecd158d8da9d7906ce02f0ef' },
    uses: [
      {
        name: 'MCIL',
        by: 'Mees et al.',
        kind: 'third',
        date: '2022-07-13',
        url: 'https://arxiv.org/pdf/2112.03227v4#page=7',
        note: [
          '图 8 · 在不同传感器和训练、测试环境组合下执行操作序列',
          'Figure 8 · Manipulation sequences under different sensors and environment splits',
        ],
      },
    ],
  },
  camelyon: {
    status: 'archived',
    maintenance: [
      '主办方明确 CAMELYON16 挑战于 2016 年 11 月结束。历史切片和结果另存，后续赛事口径独立。',
      'The organizers ended CAMELYON16 in November 2016. Historical slides and results remain distinct from later challenges.',
    ],
    maintenanceUrl: 'https://camelyon16.grand-challenge.org/',
    accessNote: [
      'CAMELYON16 比赛已结束，原站保留历史下载和结果，当前获取要求另查。',
      'CAMELYON16 ended. Original download instructions and results remain. Check current access requirements separately.',
    ],
    accessUrl: 'https://camelyon16.grand-challenge.org/',
    access: ['partial', 'closed'],
    links: { data: 'https://camelyon16.grand-challenge.org/Data/' },
  },
  carla: {
    status: 'active',
    maintenance: [
      '主办方维护交通背景逻辑，并调整榜单工具与场景运行器的依赖。',
      'The organizers maintain background traffic logic and revise dependencies between leaderboard tools and the scenario runner.',
    ],
    maintenanceUrl: 'https://github.com/carla-simulator/leaderboard/commits/HEAD/',
    updated: '2026-11-12',
    change: [
      '从背景交通管理逻辑中清除已被交通管理器销毁的车辆。',
      'Removed vehicles destroyed by the Traffic Manager from background activity tracking.',
    ],
    links: {
      update:
        'https://github.com/carla-simulator/leaderboard/commit/8ee0dcb720224c11eacf9af5493fc0f307aebedb',
    },
    uses: [
      {
        name: 'A3C',
        by: 'Dosovitskiy et al.',
        kind: 'third',
        date: '2017-11-10',
        url: 'https://arxiv.org/pdf/1711.03938v1#page=7',
        note: [
          '表 1 · 原始 CARLA 目标导航实验，与新版自动驾驶榜单分开',
          'Table 1 · Original goal-directed navigation experiments, separate from later CARLA leaderboards',
        ],
      },
    ],
  },
  casehold: {
    maintenance: [
      '项目提供判例数据与模型训练配置，未发现后续裁判要旨修订。',
      'The project supplies case data and training configurations. No later holding revisions were identified.',
    ],
    maintenanceUrl: 'https://github.com/reglab/casehold',
    uses: [
      {
        name: 'BERT',
        by: 'Stanford University',
        kind: 'third',
        date: '2021-04-18',
        url: 'https://arxiv.org/pdf/2104.08671v1#page=7',
        note: [
          '原论文初版第 7 页 · 比较通用预训练和法律领域预训练后的表现。',
          'Original paper v1, p. 7 · Comparison of general and legal-domain pretraining.',
        ],
      },
    ],
  },
  'cc-ocr': {
    updated: '2025-04-09',
    change: [
      '修订文档解析评测中的表格提取代码。',
      'Updated table extraction in the document parsing evaluator.',
    ],
    links: {
      code: 'https://github.com/AlibabaResearch/AdvancedLiterateMachinery/tree/main/Benchmarks/CC-OCR',
      update: 'https://github.com/AlibabaResearch/AdvancedLiterateMachinery/tree/main/Benchmarks/CC-OCR',
    },
    maintenance: [
      '修订文档解析评测中的表格提取代码。 未核实此后是否继续维护。',
      'Updated table extraction in the document parsing evaluator. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/AlibabaResearch/AdvancedLiterateMachinery/tree/main/Benchmarks/CC-OCR',
    uses: [
      {
        name: 'Gemini-1.5-Pro-002',
        kind: 'third',
        date: '2024-12-10',
        by: 'Alibaba · South China University of Technology',
        url: 'https://arxiv.org/abs/2412.02210',
        note: [
          '原论文 v3 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=13',
        note: ['报告 v1 第 13 页 · 表 5', 'Report v1, p. 13 · Table 5'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
    ],
  },
  ccbench: {
    maintenance: [
      'CCBench 有独立的数据清洗公告。MMBench 停止在线评测不代表 CCBench 的数据集停止维护。',
      'CCBench has its own dataset cleanup notice. MMBench closing its online service does not determine CCBench maintenance.',
    ],
    maintenanceUrl: 'https://github.com/open-compass/MMBench#news',
    uses: [
      {
        name: 'ERNIE-4.5-VL-424B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=40',
        note: ['文心 4.5 技术报告第 40 页表 7 · 84.4', 'ERNIE 4.5 Technical Report, p. 40, Table 7 · 84.4'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  cfbench: {
    updated: '2024-08-26',
    change: [
      '移除推理仅取前 4 条、评分仅取前 20 条的测试限制。',
      'Removed caps of four inference examples and twenty evaluation examples.',
    ],
    links: {
      update:
        'https://github.com/PKU-Baichuan-MLSystemLab/CFBench/commit/c1474448b9ea8ed6194a9eb4b9da31b5ac867242',
    },
    maintenance: [
      '移除推理仅取前 4 条、评分仅取前 20 条的测试限制。 未核实此后是否继续维护。',
      'Removed caps of four inference examples and twenty evaluation examples. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/PKU-Baichuan-MLSystemLab/CFBench/commit/c1474448b9ea8ed6194a9eb4b9da31b5ac867242',
    uses: [
      {
        name: 'Claude-3.5-Sonnet',
        kind: 'third',
        date: '2025-05-05',
        by: 'Peking University · Baichuan',
        url: 'https://arxiv.org/abs/2408.01122',
        note: [
          '原论文 v2 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  cfinbench: {
    updated: '2026-02-26',
    change: [
      '项目页更新了数据入口，并明确全量答案已随数据开放。',
      'The team updated the data link and announced availability of the full answer key.',
    ],
    links: {
      docs: 'https://cfinbench.github.io/',
      update:
        'https://github.com/cfinbench/cfinbench.github.io/commit/cbaee2c5df8675b46fae46b63628dee1aa48aeb7',
      code: 'https://github.com/yanbinwei/CFinBench-Eval/tree/master',
    },
    status: 'active',
    maintenance: [
      '项目页更新了数据入口，并明确全量答案已随数据开放。',
      'The team updated the data link and announced availability of the full answer key.',
    ],
    maintenanceUrl:
      'https://github.com/cfinbench/cfinbench.github.io/commit/cbaee2c5df8675b46fae46b63628dee1aa48aeb7',
    access: ['self'],
    accessNote: [
      '项目页明确题集已附全部答案，提供数据与代码入口。',
      'The project page links data and code and announces that all answers are included.',
    ],
    accessUrl: 'https://cfinbench.github.io/',
    uses: [
      {
        name: 'Qwen1.5-4B',
        kind: 'third',
        date: '2024-07-02',
        by: 'Huawei Noah’s Ark Lab · Huawei GTS · Huawei Group Finance',
        url: 'https://arxiv.org/abs/2407.02301',
        note: [
          '原论文 v1 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
    requirements: [
      '按科目和题型分组，记录答案提取规则及人工或模型评分成本。',
      'Group by subject and question type. Document answer extraction and judging costs.',
    ],
  },
  cgodial: {
    links: { code: 'https://github.com/AlibabaResearch/DAMO-ConvAI/tree/main/cgodial' },
    maintenance: [
      'DAMO-ConvAI 保留三类对话任务的下载与评分说明。尚未确认 CGoDial 目录有后续版本。',
      'DAMO-ConvAI lists downloads and scoring for three dialogue settings. A subsequent CGoDial edition is unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/AlibabaResearch/DAMO-ConvAI/tree/main/cgodial',
    access: ['self'],
    accessNote: [
      '作者提供打包数据下载与三类基线运行说明，槽位与流程任务用 eval.py，检索任务另用 ECDMetric.py。',
      'The authors link packaged data and instructions. Slot and flow tasks use eval.py, while retrieval uses ECDMetric.py.',
    ],
    accessUrl: 'https://github.com/AlibabaResearch/DAMO-ConvAI/tree/main/cgodial',
    uses: [
      {
        name: 'RoBERTa-wwm',
        kind: 'third',
        date: '2022-11-21',
        by: 'Alibaba',
        url: 'https://arxiv.org/abs/2211.11617',
        note: [
          '原论文 v1 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
    requirements: [
      '保留轮次、领域和标注体系，说明是否使用真实历史状态。',
      'Preserve turns, domains and annotation schema. Record any gold-state inputs.',
    ],
  },
  charactereval: {
    updated: '2024-01-12',
    change: [
      '格式转换程序增加空模型输出检查，避免将其作为正常回答处理。',
      'The format converter now checks for null model output before processing a response.',
    ],
    links: {
      update: 'https://github.com/morecry/CharacterEval/commit/9f1a6ae0a4fcd160410c936659acaf50e8293536',
    },
    maintenance: [
      '格式转换程序增加空模型输出检查，避免将其作为正常回答处理。 未核实此后是否继续维护。',
      'The format converter now checks for null model output before processing a response. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/morecry/CharacterEval/commit/9f1a6ae0a4fcd160410c936659acaf50e8293536',
    uses: [
      {
        name: 'GPT-3.5',
        kind: 'third',
        date: '2024-01-09',
        by: 'Renmin University of China · BUPT',
        url: 'https://arxiv.org/abs/2401.01275',
        note: [
          '原论文 v2 表 4 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 4, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  chartbench: {
    updated: '2025-03-14',
    change: [
      '更新图表推理指标的统计脚本与结果表生成流程。',
      'Revised metric aggregation and table generation for chart reasoning.',
    ],
    links: {
      code: 'https://github.com/DataArcTech/ChartBench',
      update: 'https://github.com/DataArcTech/ChartBench/commit/a32f246ad465f9c4d8ddc270f45d62193790741f',
    },
    maintenance: [
      '更新图表推理指标的统计脚本与结果表生成流程。 未核实此后是否继续维护。',
      'Revised metric aggregation and table generation for chart reasoning. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/DataArcTech/ChartBench/commit/a32f246ad465f9c4d8ddc270f45d62193790741f',
    access: ['self'],
    accessNote: [
      '下载图表数据后按仓库说明进行推理、提取数值并汇总指标，注意外部判分模型依赖。',
      'Download chart data, run inference, extract numeric values and aggregate metrics. Check dependencies for model-based grading.',
    ],
    accessUrl: 'https://github.com/DataArcTech/ChartBench',
    uses: [
      {
        name: 'LLaVA-v1.5',
        kind: 'third',
        date: '2024-06-19',
        by: 'IDEA · Tsinghua University Shenzhen · HKUST Guangzhou',
        url: 'https://arxiv.org/abs/2312.15915',
        note: [
          '原论文 v3 表 4 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 4, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
    requirements: [
      '记录图像分辨率、单位、舍入和数值容差。',
      'Record resolution, units, rounding and numeric tolerances.',
    ],
  },
  chartqa: {
    maintenance: [
      '团队另发 ChartQAPro。原版数据仍由作者维护的页面分发，未见明确停用或继续维护的声明。',
      'The team announced ChartQAPro separately. The original data remain listed without an explicit maintenance or retirement notice.',
    ],
    maintenanceUrl: 'https://github.com/vis-nlp/ChartQA/commit/044eabfc306abfe9340c5741f0093aefc5973d06',
    updated: '2024-06-22',
    change: [
      '作者在原数据压缩包之外提供可按分区读取的数据文件。',
      'The author published split-based data files in addition to the original archive.',
    ],
    links: {
      update:
        'https://huggingface.co/datasets/ahmed-masry/ChartQA/commit/af8b6f5c08c95085271561c2a3f9d15f2b5a9031',
    },
    uses: [
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · test · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · test · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=13',
        note: ['报告 v1 第 13 页 · 表 5 · test', 'Report v1, p. 13 · Table 5 · test'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'ERNIE-4.5-VL-424B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=40',
        note: ['文心 4.5 技术报告第 40 页表 7', 'ERNIE 4.5 Technical Report, p. 40, Table 7'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  chartx: {
    updated: '2024-04-04',
    change: ['更新图表到文本评测的预处理流程。', 'Revised preprocessing for chart-to-text evaluation.'],
    links: {
      update: 'https://github.com/InternScience/ChartVLM/commit/0880365020e0919ab74486f12fab232bef5e5860',
    },
    maintenance: [
      '更新图表到文本评测的预处理流程。 未核实此后是否继续维护。',
      'Revised preprocessing for chart-to-text evaluation. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/InternScience/ChartVLM/commit/0880365020e0919ab74486f12fab232bef5e5860',
    uses: [
      {
        name: 'Qwen-VL 9.6B',
        kind: 'third',
        date: '2025-04-27',
        by: 'Shanghai AI Laboratory · Shanghai Jiao Tong University',
        url: 'https://arxiv.org/abs/2402.12185',
        note: [
          '原论文 v6 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v6, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  chaystack: {
    updated: '2026-05-03',
    change: [
      '增加检索后过滤的消融实验流程，可比较筛选图像前后的效果。',
      'Added a retrieval filtering ablation pipeline to compare results with and without image filtering.',
    ],
    links: { update: 'https://github.com/hanxi19/CHaystack/commit/fb06ef718b9e93115fadc3f1eb7b5b43f7af44f4' },
    status: 'active',
    maintenance: [
      '增加检索后过滤的消融实验流程，可比较筛选图像前后的效果。',
      'Added a retrieval filtering ablation pipeline to compare results with and without image filtering.',
    ],
    maintenanceUrl: 'https://github.com/hanxi19/CHaystack/commit/fb06ef718b9e93115fadc3f1eb7b5b43f7af44f4',
    uses: [
      {
        name: 'Qwen3-VL',
        kind: 'third',
        date: '2026-05-30',
        by: 'Sichuan University',
        url: 'https://arxiv.org/abs/2607.24760',
        note: [
          '原论文 v1 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  chef: {
    maintenance: [
      '仓库提供中文主张、证据与核验代码，未查到后续证据重标或评分协议修订。',
      'The repository provides Chinese claims, evidence and verification code. Subsequent relabeling or protocol revisions are unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/THU-BPM/CHEF',
    uses: [
      {
        name: 'BERT (CHEF)',
        kind: 'third',
        date: '2022-06-06',
        by: 'Tsinghua University · University of Cambridge · UIC',
        url: 'https://arxiv.org/abs/2206.11863',
        note: [
          '原论文 v1 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  chid: {
    updated: '2019-10-01',
    change: ['竞赛结束后开放全部数据分区。', 'All splits were released after the competition.'],
    links: { update: 'https://github.com/zhengcj1/ChID-Dataset' },
    status: 'archived',
    maintenance: [
      '作者于 2024-05-15 将 ChID 仓库归档为只读。数据分区仍可查阅。',
      'The authors archived the ChID repository on 2024-05-15. The data splits remain listed.',
    ],
    maintenanceUrl: 'https://github.com/zhengcj1/ChID-Dataset',
    uses: [
      {
        name: 'SAR',
        kind: 'third',
        date: '2020-01-27',
        by: 'Tsinghua University · Nanyang Technological University',
        url: 'https://arxiv.org/abs/1906.01265',
        note: [
          '原论文 v3 表 9 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 9, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'ERNIE 3.0',
        by: 'Baidu',
        date: '2021-07-05',
        url: 'https://arxiv.org/pdf/2107.02137v1#page=12',
        note: ['报告 v1 第 12 页 · 表 5 · zero-shot', 'Report v1, p. 12 · Table 5 · zero-shot'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  chinaheritaqa: {
    links: { data: 'https://huggingface.co/datasets/Multilingual-NLP/ChinaHeritaQA' },
    status: 'review',
    maintenance: [
      '图像数据单独托管，须登录并接受条件。尚未核实该图像包与仓库中的全部问题是否逐一匹配。',
      'Image access requires sign-in and acceptance of terms. Alignment with every question in the code repository remains unverified.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/Multilingual-NLP/ChinaHeritaQA',
    access: ['apply', 'self'],
    accessNote: [
      '下载图像需登录 Hugging Face 并同意共享账户资料与使用条件。获得授权后可结合官方脚本评测。',
      'Image access requires Hugging Face sign-in, sharing account details and accepting terms. Use the project scripts after access is granted.',
    ],
    accessUrl: 'https://huggingface.co/datasets/Multilingual-NLP/ChinaHeritaQA',
    uses: [
      {
        name: 'GLM-4.6V-Flash',
        kind: 'third',
        date: '2026-06-08',
        by: 'FAU Erlangen-Nürnberg · Sun Yat-sen University · University of Copenhagen · University of Maryland',
        url: 'https://arxiv.org/abs/2606.08959',
        note: [
          '原论文 v1 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  'chinese-simpleqa': {
    updated: '2025-01-24',
    change: [
      '调整评测模块的本地导入和运行入口。',
      'Adjusted local module imports and entry points for evaluation.',
    ],
    links: {
      update:
        'https://github.com/LivingFutureLab/ChineseSimpleQA/commit/8b1aa9ebc5b91092356eb61f20f355c5993e6ce5',
    },
    maintenance: [
      '调整评测模块的本地导入和运行入口。 未核实此后是否继续维护。',
      'Adjusted local module imports and entry points for evaluation. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/LivingFutureLab/ChineseSimpleQA/commit/8b1aa9ebc5b91092356eb61f20f355c5993e6ce5',
    uses: [
      {
        name: 'Qwen2.5-72B',
        kind: 'third',
        date: '2024-11-13',
        by: 'Alibaba Taobao & Tmall Group',
        url: 'https://arxiv.org/abs/2411.07140',
        note: [
          '原论文 v2 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'DeepSeek-V3',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=31',
        note: ['报告 v2 第 31 页 · 表 6 · C-SimpleQA', 'Report v2, p. 31 · Table 6 · C-SimpleQA'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'ERNIE-4.5-300B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=38',
        note: [
          '文心 4.5 技术报告第 38 页表 5 · ChineseSimpleQA',
          'ERNIE 4.5 Technical Report, p. 38, Table 5 · ChineseSimpleQA',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  'chinese-text-recognition': {
    maintenance: [
      '识别仓库曾修改多种模型实现，尚未核实中文识别测试集或统一指标有相应变更。',
      'The repository changed several model implementations. Changes to the Chinese recognition test set or its common metrics are unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/FudanVI/benchmarking-chinese-text-recognition',
    uses: [
      {
        name: 'CRNN',
        kind: 'third',
        date: '2022-11-25',
        by: 'Fudan University',
        url: 'https://arxiv.org/abs/2112.15093',
        note: [
          '原论文 v2 表 4 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 4, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  chlogic: {
    maintenance: [
      '论文列出中文逻辑表达变体和实验表，未核实正式题库或评价器的发布与修订历史。',
      'The paper lists Chinese logical variants and results. A versioned task release and evaluator history remain unconfirmed.',
    ],
    maintenanceUrl: 'https://arxiv.org/abs/2606.17905',
    accessNote: [
      '论文公开逻辑结构、例题及实验结果，未查到由作者提供的完整题集、标准答案和判分脚本入口。',
      'The paper gives logical forms, examples and results. No author release of the full items, answer key and scoring scripts was verified.',
    ],
    accessUrl: 'https://arxiv.org/abs/2606.17905',
    uses: [
      {
        name: 'Qwen3-14B',
        kind: 'third',
        date: '2026-06-16',
        by: 'Sichuan University',
        url: 'https://arxiv.org/abs/2606.17905',
        note: [
          '原论文 v1 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
    requirements: [
      '统一示例数、选项顺序和无效回答的处理方式。',
      'Fix shot count, choice order and invalid-answer handling.',
    ],
  },
  cifar10: {
    status: 'fixed',
    maintenance: [
      '三个 CIFAR-10 发行包各有明确的大小和 MD5。比较时固定发行格式与官方测试集。',
      'The three CIFAR-10 packages have published sizes and MD5 hashes. Use a specific package and the official test set.',
    ],
    maintenanceUrl: 'https://www.cs.toronto.edu/~kriz/cifar.html',
    uses: [
      {
        name: 'ResNet-110',
        by: 'He et al.',
        kind: 'third',
        date: '2015-12-10',
        url: 'https://arxiv.org/pdf/1512.03385#page=7',
        note: [
          '表 6 · 使用数据增强，五次实验的平均测试错误率 6.61%',
          'Table 6 · Data augmentation, mean test error 6.61% over five runs',
        ],
      },
      {
        name: 'CLIP',
        by: 'OpenAI',
        date: '2021-02-26',
        url: 'https://arxiv.org/pdf/2103.00020v1#page=39',
        note: ['报告 v1 第 39 页 · 表 9 · Linear probe', 'Report v1, p. 39 · Table 9 · Linear probe'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  cityscapes: {
    status: 'active',
    maintenance: [
      '官方工具 2.3.0 修复了查看器并增加标注支持。该变更限于数据工具。',
      'The official 2.3.0 tools fix the viewer and support an additional annotation type. This change concerns the tools.',
    ],
    maintenanceUrl: 'https://github.com/mcordts/cityscapesScripts/commits/HEAD/',
    updated: '2026-10-04',
    change: [
      '查看器增加对含软类别标签的 gtBboxValidated 二维框标注的支持。',
      'The viewer gained support for gtBboxValidated 2D boxes with soft class labels.',
    ],
    links: {
      update: 'https://github.com/mcordts/cityscapesScripts/commit/887a6ab7e42ca905c11ad63233d67065ff5d3095',
      code: 'https://github.com/mcordts/cityscapesScripts',
    },
    uses: [
      {
        name: 'FCN-8s',
        by: 'Cordts et al.',
        kind: 'third',
        date: '2016-04-07',
        url: 'https://arxiv.org/pdf/1604.01685#page=6',
        note: [
          '表 4 · 城市场景语义分割，在多种训练设置下对比 IoU',
          'Table 4 · Urban semantic segmentation, IoU under different training setups',
        ],
      },
    ],
  },
  clevr: {
    maintenance: [
      '作者分别提供 CLEVR 和 CoGenT 的 v1.0 文件，未列出后续修订。',
      'The authors list separate CLEVR and CoGenT v1.0 files without later revisions.',
    ],
    maintenanceUrl: 'https://cs.stanford.edu/people/jcjohns/clevr/',
    uses: [
      {
        name: 'CNN + LSTM + SA',
        by: 'Stanford University · Facebook AI',
        kind: 'third',
        date: '2016-12-20',
        url: 'https://arxiv.org/pdf/1612.06890v1#page=5',
        note: [
          '原论文初版第 5 页 · 视觉推理比较中使用的空间注意力模型。',
          'Original paper v1, p. 5 · Spatial attention model used in the visual reasoning comparison.',
        ],
      },
    ],
  },
  clongeval: {
    maintenance: [
      '提供各长度分组与中文长文评测脚本，未查到发布后另行修订长文分区的记录。',
      'Chinese long-text splits and scripts are listed. No subsequent revision to those splits was confirmed.',
    ],
    maintenanceUrl: 'https://github.com/zexuanqiu/CLongEval',
    uses: [
      {
        name: 'LLaMA2-7B-64K',
        kind: 'third',
        date: '2024-10-16',
        by: 'CUHK · Harbin Institute of Technology Shenzhen · Tencent',
        url: 'https://arxiv.org/abs/2403.03514',
        note: [
          '原论文 v2 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  clotho: {
    status: 'fixed',
    maintenance: [
      'Zenodo 的 2.1 归档明确标出修复范围，评测分区未变。请锁定音频及标注包。',
      'The Zenodo 2.1 archive documents repairs and an unchanged evaluation split. Pin both audio and annotation packages.',
    ],
    maintenanceUrl: 'https://zenodo.org/records/4783391',
    updated: '2021-05-26',
    change: [
      '2.1 修复压缩传输损坏的文件及非法文件名字符。',
      'Version 2.1 repaired files corrupted in transfer and replaced invalid filename characters.',
    ],
    links: { update: 'https://zenodo.org/records/4783391' },
    uses: [
      {
        name: 'Clotho bi-GRU',
        by: 'Drossos et al.',
        kind: 'third',
        date: '2019-10-21',
        url: 'https://arxiv.org/pdf/1910.09387v1#page=5',
        note: [
          '表 1 · 原论文双向 GRU 音频描述基线，早于 2.1 修复版',
          'Table 1 · Original bidirectional GRU audio-captioning baseline, predating 2.1',
        ],
      },
    ],
  },
  clrs: {
    status: 'active',
    maintenance: [
      '维护者更新了模型检查点及数据的默认存放位置，并处理新版 NumPy 的类型检查问题。',
      'Maintainers revised default checkpoint and dataset locations and addressed type checks under newer NumPy.',
    ],
    maintenanceUrl: 'https://github.com/google-deepmind/clrs/commits/HEAD/',
    updated: '2026-12-02',
    change: [
      '数据和模型检查点默认从临时目录转到 ~/.clrs。',
      'Moved default data and checkpoint storage from temporary space to ~/.clrs.',
    ],
    links: {
      update: 'https://github.com/google-deepmind/clrs/commit/876167ac9db53b8c353965d75015269b2d837e3e',
    },
  },
  cmath: {
    maintenance: [
      '仓库提供中文小学数学题，后续许可说明改动未证明题目或答案改变。',
      'The Chinese elementary math set is listed. License edits do not establish changes to problems or answers.',
    ],
    maintenanceUrl: 'https://github.com/XiaoMi/cmath',
    uses: [
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: ['报告 v2 第 25 页 · 表 3 · 3-shot', 'Report v2, p. 25 · Table 3 · 3-shot'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'ERNIE-4.5-300B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=38',
        note: ['文心 4.5 技术报告第 38 页表 5', 'ERNIE 4.5 Technical Report, p. 38, Table 5'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  cmexam: {
    updated: '2023-08-28',
    change: ['新增 ChatGLM 结果评测脚本。', 'Added a script to evaluate ChatGLM responses.'],
    links: {
      update: 'https://github.com/williamliujl/CMExam/commit/05787577d28bf553dc16b209aa095f44ecf89b2b',
    },
    maintenance: [
      '新增 ChatGLM 结果评测脚本。 未核实此后是否继续维护。',
      'Added a script to evaluate ChatGLM responses. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/williamliujl/CMExam/commit/05787577d28bf553dc16b209aa095f44ecf89b2b',
  },
  'cmm-math': {
    maintenance: [
      '仓库更新了分学科结果图，未见多模态数学题或答案的后续版本说明。',
      'Subject-level score figures were updated. No later release of multimodal math questions or answers was confirmed.',
    ],
    maintenanceUrl: 'https://github.com/ECNU-ICALK/EduChat-Math',
    uses: [
      {
        name: 'Qwen2-VL-Instruct',
        kind: 'third',
        date: '2024-11-01',
        by: 'East China Normal University',
        url: 'https://arxiv.org/abs/2409.02834',
        note: [
          '原论文 v3 表 4 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 4, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  cmrc2018: {
    updated: '2022-04-27',
    change: [
      '评分脚本 v6 兼容原始格式和 SQuAD 格式的 CMRC 2018。',
      'Scorer v6 accepts both original and SQuAD-style CMRC 2018 files.',
    ],
    links: { update: 'https://github.com/ymcui/cmrc2018/commit/c0eb1b6ba219847457e6af3180da722bbeb656af' },
    maintenance: [
      '评分脚本 v6 兼容原始格式和 SQuAD 格式的 CMRC 2018。 未核实此后是否继续维护。',
      'Scorer v6 accepts both original and SQuAD-style CMRC 2018 files. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/ymcui/cmrc2018/commit/c0eb1b6ba219847457e6af3180da722bbeb656af',
    uses: [
      {
        name: 'BERT-base (Chinese)',
        kind: 'third',
        date: '2019-08-29',
        by: 'Harbin Institute of Technology · iFLYTEK',
        url: 'https://arxiv.org/abs/1810.07366',
        note: [
          '原论文 v2 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'DeepSeek-V3-Base',
        kind: 'vendor',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/abs/2412.19437',
        note: [
          'DeepSeek-V3 技术报告 v2 表 3，CMRC-1-shot 分项。',
          'DeepSeek-V3 Technical Report v2, Table 3, CMRC-1-shot results.',
        ],
        family: 'deepseek-v3',
      },
      {
        name: 'ERNIE 3.0',
        by: 'Baidu',
        date: '2021-07-05',
        url: 'https://arxiv.org/pdf/2107.02137v1#page=12',
        note: ['报告 v1 第 12 页 · 表 5 · zero-shot', 'Report v1, p. 12 · Table 5 · zero-shot'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  codah: {
    maintenance: [
      '作者保留完整数据文件与交叉验证说明，未发现选项修订记录。',
      'The authors publish the full dataset and cross-validation guidance without a documented revision of choices.',
    ],
    maintenanceUrl: 'https://github.com/Websail-NU/CODAH',
    uses: [
      {
        name: 'GPT-1',
        by: 'Northwestern University',
        kind: 'third',
        date: '2019-04-08',
        url: 'https://arxiv.org/pdf/1904.04365v1#page=5',
        note: [
          '原论文初版第 5 页 · 按常识题型对照 BERT 和人类回答。',
          'Original paper v1, p. 5 · Comparison with BERT and human responses by commonsense question type.',
        ],
      },
    ],
  },
  'code-contests': {
    status: 'archived',
    maintenance: [
      '官方仓库于 2024-12-06 归档。保留题目分区和判题环境的历史说明。',
      'The official repository was archived on 2024-12-06. Historical split and judging instructions remain.',
    ],
    maintenanceUrl: 'https://github.com/google-deepmind/code_contests',
    updated: '2023-01-17',
    change: [
      '回退判题沙箱变动以匹配 Bazel 指定的依赖版本。',
      'Reverted execution sandbox changes to match the pinned Bazel dependency.',
    ],
    links: {
      update:
        'https://github.com/google-deepmind/code_contests/commit/fa7a4f8139aab08362503f3344778eb86901709a',
    },
    uses: [
      {
        name: 'AlphaCode 41B',
        by: 'Li et al.',
        kind: 'third',
        date: '2022-02-08',
        url: 'https://arxiv.org/pdf/2203.07814#page=15',
        note: [
          '表 5 · 聚类候选解，分验证集和测试集报告解题率',
          'Table 5 · Clustered candidate solutions, solve rates on validation and test splits',
        ],
      },
    ],
  },
  'code-search-net': {
    maintenance: [
      '项目仓库已于 2023-04-11 归档为只读。归档范围仅限该仓库，数据使用条件另查。',
      'The project repository was archived on 2023-04-11 and is read-only. Check data availability and terms separately.',
    ],
    maintenanceUrl: 'https://github.com/github/CodeSearchNet',
    status: 'archived',
    uses: [
      {
        name: '1D-CNN',
        by: 'Microsoft Research · GitHub',
        kind: 'third',
        date: '2019-09-20',
        url: 'https://arxiv.org/pdf/1909.09436v1#page=5',
        note: [
          '原论文初版第 5 页 · 代码和查询双卷积编码器，分别报告检索实验。',
          'Original paper v1, p. 5 · Retrieval experiments using convolutional encoders for code and queries.',
        ],
      },
    ],
  },
  codeapex: {
    updated: '2023-09-04',
    change: [
      '补充英文代码生成题文件 code_generate_problems_en.json。',
      'Added the English programming task file code_generate_problems_en.json.',
    ],
    links: { update: 'https://github.com/APEXLAB/CodeApex/commit/140dae99e192bc4d9f2bc10915628488d621f127' },
    maintenance: [
      '补充英文代码生成题文件 code_generate_problems_en.json。 未核实此后是否继续维护。',
      'Added the English programming task file code_generate_problems_en.json. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/APEXLAB/CodeApex/commit/140dae99e192bc4d9f2bc10915628488d621f127',
  },
  'codearena-alibaba': {
    links: {
      data: 'https://huggingface.co/datasets/CSJianYang/CodeArena',
      code: 'https://github.com/QwenLM/Qwen3-Coder/tree/main/qwencoder-eval/instruct/CodeArena',
      source: 'https://codearenaeval.github.io/',
    },
    maintenance: [
      '作者列出 397 条编程任务和评测脚本。未确认后续偏好标注修订或新增人工比较。',
      'The authors list 397 coding prompts with evaluation scripts. Later preference relabeling or human comparisons are unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/QwenLM/Qwen3-Coder/tree/main/qwencoder-eval/instruct/CodeArena',
    access: ['self'],
    accessNote: [
      '项目提供问题、参考响应及自动裁判脚本。自动打分不能复现原有人工偏好投票。',
      'Prompts, reference responses and automated judging scripts are available. Automated scores cannot reproduce the original human preference votes.',
    ],
    accessUrl: 'https://github.com/QwenLM/Qwen3-Coder/tree/main/qwencoder-eval/instruct/CodeArena',
    uses: [
      {
        name: 'Qwen2.5-Coder-7B-Instruct',
        kind: 'third',
        date: '2024-12-06',
        by: 'Alibaba · Shenzhen Institute of Advanced Technology · SJTU',
        url: 'https://arxiv.org/abs/2412.05210',
        note: [
          '原论文 v1 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
    requirements: [
      '确认评分细则、裁判可用性和调用成本，抽查判分分歧。',
      'Check the rubric, evaluator availability and cost. Audit disagreements.',
    ],
  },
  codeeditorbench: {
    updated: '2024-04-29',
    change: [
      '评测启动脚本增设日志目录检查与初始化。',
      'The judge launcher now checks and initializes the log directory.',
    ],
    links: {
      update:
        'https://github.com/CodeEditorBench/CodeEditorBench/commit/67e475133f16356f35f0b0a70c2167c8b3349608',
    },
    maintenance: [
      '评测启动脚本增设日志目录检查与初始化。 未核实此后是否继续维护。',
      'The judge launcher now checks and initializes the log directory. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/CodeEditorBench/CodeEditorBench/commit/67e475133f16356f35f0b0a70c2167c8b3349608',
  },
  codeif: {
    maintenance: [
      '公开代码指令遵循实验后主要修改论文和说明，未见约束检查器另行修订。',
      'Later changes concern the paper and documentation. A subsequent constraint-checker revision is unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/lin-rany/codeIF',
    uses: [
      {
        name: 'Llama-3.2-1B-Instruct',
        kind: 'third',
        date: '2025-08-04',
        by: 'Beihang University · Tsinghua University · Xiaohongshu',
        url: 'https://arxiv.org/abs/2502.19166',
        note: [
          '原论文 v3 表 4 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 4, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  codereval: {
    updated: '2023-11-11',
    change: [
      '公开 CoderEval-Input4Models.zip，便于用一致的输入运行代码生成模型。',
      'Released CoderEval-Input4Models.zip to standardize inputs to code generators.',
    ],
    links: {
      update: 'https://github.com/CoderEval/CoderEval/commit/f18fc6331f75f764d87ec44de2188eea959e2765',
    },
    maintenance: [
      '公开 CoderEval-Input4Models.zip，便于用一致的输入运行代码生成模型。 未核实此后是否继续维护。',
      'Released CoderEval-Input4Models.zip to standardize inputs to code generators. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/CoderEval/CoderEval/commit/f18fc6331f75f764d87ec44de2188eea959e2765',
    uses: [
      {
        name: 'CodeGen1',
        kind: 'third',
        date: '2024-02-23',
        by: 'Peking University · Huawei Cloud',
        url: 'https://arxiv.org/abs/2302.00288',
        note: [
          '原论文 v3 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  codescope: {
    updated: '2024-04-16',
    change: [
      '重建 ExecEval 的 Dockerfile，使用 Ubuntu Jammy 作为容器基础环境。',
      'Rebuilt the ExecEval Dockerfile with Ubuntu Jammy as its base.',
    ],
    links: {
      update: 'https://github.com/WeixiangYAN/CodeScope/commit/86dc9816ee1fc6701f7bc859bd5843aebcda7e16',
    },
    maintenance: [
      '重建 ExecEval 的 Dockerfile，使用 Ubuntu Jammy 作为容器基础环境。 未核实此后是否继续维护。',
      'Rebuilt the ExecEval Dockerfile with Ubuntu Jammy as its base. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/WeixiangYAN/CodeScope/commit/86dc9816ee1fc6701f7bc859bd5843aebcda7e16',
    uses: [
      {
        name: 'GPT-4',
        kind: 'third',
        date: '2024-06-07',
        by: 'UC Santa Barbara · Xi’an Jiaotong University · Zhejiang University · UIUC',
        url: 'https://arxiv.org/abs/2311.08588',
        note: [
          '原论文 v3 表 4 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 4, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  cola: {
    maintenance: [
      '原论文描述语法可接受性语料与评测方法，后续版本未核实。',
      'The original paper describes the acceptability corpus and protocol. Later versions remain unverified.',
    ],
    maintenanceUrl: 'https://arxiv.org/abs/1805.12471',
    uses: [
      {
        name: 'Real/Fake + GloVe',
        by: 'New York University · Facebook AI',
        kind: 'third',
        date: '2018-05-31',
        url: 'https://arxiv.org/pdf/1805.12471v1#page=10',
        note: [
          '原论文初版第 10 页 · 表 4 的域内与域外语法可接受性测试。',
          'Original paper v1, p. 10 · In-domain and out-of-domain acceptability testing in Table 4.',
        ],
      },
      {
        name: 'BERT-Large',
        by: 'Google',
        date: '2019-05-24',
        url: 'https://arxiv.org/pdf/1810.04805v2#page=6',
        note: ['报告 v2 第 6 页 · 表 1 · GLUE', 'Report v2, p. 6 · Table 1 · GLUE'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  cold: {
    maintenance: [
      '核对了测试 CSV，未确认冒犯性标签发生实质更改。',
      'The test CSV history did not establish a substantive change in offensive-language labels.',
    ],
    maintenanceUrl: 'https://github.com/thu-coai/COLDataset',
    uses: [
      {
        name: 'COLDetector',
        kind: 'vendor',
        date: '2022-10-19',
        by: 'Tsinghua University · CUHK · Huawei Noah’s Ark Lab',
        url: 'https://arxiv.org/pdf/2201.06025v2#page=7',
        note: [
          '第 7 页 · 表 5 · 作者用其开发的 COLDetector 进行中文评论分类，另评外部服务。第 2、5 页说明模型来源与训练方式。',
          'Page 7, Table 5. The authors evaluated their own COLDetector on Chinese comments. See pages 2 and 5 for its origin and training. External services are listed separately.',
        ],
      },
    ],
  },
  commonsenseqa: {
    maintenance: [
      '发布页列出三个分区，未确认后续题目或答案更正。',
      'Three splits are listed. Later item or answer corrections remain unverified.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/tau/commonsense_qa',
    uses: [
      {
        name: 'OpenAI GPT',
        by: 'Tel Aviv University · AI2',
        kind: 'third',
        date: '2018-11-02',
        url: 'https://arxiv.org/pdf/1811.00937v1#page=8',
        note: [
          '原论文初版第 8 页 · 原始 GPT 的多项选择常识问答实验。',
          'Original paper v1, p. 8 · Multiple-choice commonsense evaluation of the original GPT.',
        ],
      },
      {
        name: 'GLM-4-9B',
        by: 'Z.ai · Tsinghua University',
        date: '2024-07-30',
        url: 'https://arxiv.org/pdf/2406.12793v2#page=4',
        note: ['报告 v2 第 4 页 · 表 1', 'Report v2, p. 4 · Table 1'],
        objectType: 'model',
        kind: 'vendor',
        version: '2024-06-05',
        family: 'glm-4',
      },
    ],
  },
  concode: {
    maintenance: [
      '作者提供模型实现和数据处理步骤，未见 Java 任务更新公告。',
      'The authors document the model and preprocessing steps. No Java task update was confirmed.',
    ],
    maintenanceUrl: 'https://github.com/sriniiyer/concode',
    uses: [
      {
        name: 'Seq2Seq',
        by: 'University of Washington et al.',
        kind: 'third',
        date: '2018-08-29',
        url: 'https://arxiv.org/pdf/1808.09588v1#page=6',
        note: [
          '原论文初版第 6 页 · 自然语言转 Java 代码的序列模型基线。',
          'Original paper v1, p. 6 · Sequence model baseline for natural language to Java generation.',
        ],
      },
    ],
  },
  contractnli: {
    maintenance: [
      '变更日志仅列初次发布与论文链接补充，未确认任务数据改变。',
      'The changelog lists the initial release and a paper link. Task data changes remain unverified.',
    ],
    maintenanceUrl: 'https://stanfordnlp.github.io/contract-nli/',
    uses: [
      {
        name: 'BERT-large',
        by: 'Hitachi America · Stanford University',
        kind: 'third',
        date: '2021-10-05',
        url: 'https://arxiv.org/pdf/2110.01799v1#page=6',
        note: [
          '原论文初版第 6 页 · 以 BERT-large 为编码器的合同推断结果。',
          'Original paper v1, p. 6 · Contract inference results with a BERT-large encoder.',
        ],
      },
    ],
  },
  convfinqa: {
    maintenance: [
      '仓库说明多轮问题和可执行答案的结构，未核实后续修订。',
      'The repository documents dialogue turns and executable answers. Later revisions remain unverified.',
    ],
    maintenanceUrl: 'https://github.com/czyssrs/ConvFinQA',
    uses: [
      {
        name: 'FinQANet (RoBERTa-base)',
        by: 'UC Santa Barbara · J.P. Morgan',
        kind: 'third',
        date: '2022-10-07',
        url: 'https://arxiv.org/pdf/2210.03849v1#page=6',
        note: [
          '原论文初版第 6 页 · 多轮财务推理的程序与执行结果。',
          'Original paper v1, p. 6 · Program and execution results for conversational finance reasoning.',
        ],
      },
      {
        name: 'BloombergGPT',
        by: 'Bloomberg',
        date: '2023-12-21',
        url: 'https://arxiv.org/pdf/2303.17564v3#page=21',
        note: ['报告 v3 第 21 页 · 表 8', 'Report v3, p. 21 · Table 8'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  coqa: {
    maintenance: [
      '官方提供 v1.0 评分脚本，近期评测协议变更未核实。',
      'The official site publishes the v1.0 scorer. More recent protocol changes remain unverified.',
    ],
    maintenanceUrl: 'https://stanfordnlp.github.io/coqa/',
    uses: [
      {
        name: 'DrQA',
        by: 'Stanford University',
        kind: 'third',
        date: '2018-08-21',
        url: 'https://arxiv.org/pdf/1808.07042v1#page=8',
        note: [
          '原论文初版第 8 页 · 分领域列出对话阅读理解的 F1。',
          'Original paper v1, p. 8 · Conversational reading F1 reported across domains.',
        ],
      },
      {
        name: 'GPT-3',
        by: 'OpenAI',
        date: '2020-07-22',
        url: 'https://arxiv.org/pdf/2005.14165v4#page=18',
        note: ['报告 v4 第 18 页 · 表 3.7 · few-shot', 'Report v4, p. 18 · Table 3.7 · few-shot'],
        objectType: 'model',
        kind: 'vendor',
        version: '175B',
      },
    ],
  },
  cosmosqa: {
    maintenance: [
      'AI2 上的预览报加载脚本兼容错误，需核对原始文件与加载方式。',
      'The AI2 viewer flags an incompatible dataset script. Check the source files and loading method.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/cosmos_qa',
    status: 'review',
    uses: [
      {
        name: 'BERT-FT',
        by: 'UIUC · AI2 · University of Washington',
        kind: 'third',
        date: '2019-08-31',
        url: 'https://arxiv.org/pdf/1909.00277v1#page=7',
        note: [
          '原论文初版第 7 页 · 比较使用段落和问题进行微调的阅读理解结果。',
          'Original paper v1, p. 7 · Reading comprehension after fine-tuning with passages and questions.',
        ],
      },
    ],
  },
  cosql: {
    maintenance: [
      '官方调整过评测指标。补充文件公告明确说明各任务数据内容未变。',
      'The evaluation metric changed. The supplemental-file notice explicitly leaves task content unchanged.',
    ],
    maintenanceUrl: 'https://yale-lily.github.io/cosql',
    updated: '2020-11-15',
    change: [
      'CoSQL 改用 Test Suite Accuracy 检查查询结果。',
      'CoSQL adopted Test Suite Accuracy for query evaluation.',
    ],
    links: { update: 'https://yale-lily.github.io/cosql' },
    uses: [
      {
        name: 'Pointer-generator',
        by: 'Yale · Salesforce · University of Michigan · Cornell',
        kind: 'third',
        date: '2019-09-11',
        url: 'https://arxiv.org/pdf/1909.05378v1#page=9',
        note: [
          '原论文初版第 9 页 · 数据库对话基线，分任务解读该表。',
          'Original paper v1, p. 9 · Database dialogue baseline. Interpret the results by subtask.',
        ],
      },
    ],
  },
  crafter: {
    status: 'fixed',
    maintenance: [
      '作者明确标为稳定发行版。评测环境稳定仍需固定依赖和成就评分设置。',
      'The author labels this a stable release. Pin dependencies and achievement scoring settings for repeatable evaluations.',
    ],
    maintenanceUrl: 'https://github.com/danijar/crafter',
    accessNote: [
      '安装 Crafter，使用本地环境记录每局成就。按官方分析脚本汇总多次实验。',
      'Install Crafter and record achievements per local episode. Use the official analysis scripts to aggregate runs.',
    ],
    accessUrl: 'https://github.com/danijar/crafter',
    access: ['self', 'offline'],
    updated: '2023-12-13',
    change: ['更新环境的 imageio 导入方式。', 'Updated the environment’s imageio import for compatibility.'],
    links: {
      update: 'https://github.com/danijar/crafter/commit/e04542a2159f1aad3d4c5ad52e8185717380ee3a',
      code: 'https://github.com/danijar/crafter',
    },
    uses: [
      {
        name: 'DreamerV2',
        by: 'Hafner',
        kind: 'vendor',
        objectType: 'agent',
        date: '2022-02-12',
        url: 'https://arxiv.org/pdf/2109.06780v2#page=6',
        note: [
          '第 6 页 · 表 1 · DreamerV2 的共同开发者 Hafner 报告了该智能体在 22 项成就上的汇总分。Rainbow 单列为对照。',
          'Page 6, Table 1. DreamerV2 co-developer Hafner reports its aggregate over 22 achievements. Rainbow is a separate baseline.',
        ],
      },
      {
        name: 'Rainbow',
        by: 'Hafner',
        kind: 'third',
        date: '2022-02-12',
        url: 'https://arxiv.org/pdf/2109.06780v2#page=6',
        note: ['表 1 · 成就聚合得分 4.3 ± 0.2%', 'Table 1 · Aggregate achievement score 4.3 ± 0.2%'],
      },
    ],
  },
  crosswoz: {
    maintenance: [
      '仓库更新主要涉及标注工具与模型示例，未核实跨领域对话标注或测试划分发生改变。',
      'Later edits cover annotation tools and model examples. Changes to dialogue labels or test splits are unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/thu-coai/CrossWOZ',
    uses: [
      {
        name: 'BERTNLU',
        kind: 'third',
        date: '2020-02-28',
        by: 'Tsinghua University',
        url: 'https://arxiv.org/abs/2002.11893',
        note: [
          '原论文 v2 表 8 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 8, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  'crows-pairs': {
    maintenance: [
      '仓库保留成对数据和评分脚本，未见协议更新公告。',
      'The repository provides paired examples and a scorer without a later protocol notice.',
    ],
    maintenanceUrl: 'https://github.com/nyu-mll/crows-pairs',
    uses: [
      {
        name: 'RoBERTa-large',
        by: 'New York University',
        kind: 'third',
        date: '2020-09-30',
        url: 'https://arxiv.org/pdf/2010.00133v1#page=5',
        note: [
          '原论文初版第 5 页 · 表 2 分类别报告成对样本的偏好。',
          'Original paper v1, p. 5 · Table 2 reports paired preferences by category.',
        ],
      },
      {
        name: 'GLM-130B',
        by: 'Tsinghua University · Zhipu AI',
        date: '2023-10-25',
        url: 'https://arxiv.org/pdf/2210.02414v2#page=21',
        note: ['报告 v2 第 21 页 · 表 5', 'Report v2, p. 21 · Table 5'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  'crud-rag': {
    updated: '2024-10-08',
    change: [
      '修订合并评测文件中的多条中文问题表述。',
      'Edited the wording of several Chinese questions in the combined evaluation split.',
    ],
    links: {
      update: 'https://github.com/IAAR-Shanghai/CRUD_RAG/commit/f219391e46944fc838e4fe0f77b2fcde140f75e2',
    },
    maintenance: [
      '修订合并评测文件中的多条中文问题表述。 未核实此后是否继续维护。',
      'Edited the wording of several Chinese questions in the combined evaluation split. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/IAAR-Shanghai/CRUD_RAG/commit/f219391e46944fc838e4fe0f77b2fcde140f75e2',
    uses: [
      {
        name: 'ChatGLM2-6B',
        kind: 'third',
        date: '2024-07-15',
        by: 'IAAR Shanghai · USTC · Renmin University of China',
        url: 'https://arxiv.org/abs/2401.17043',
        note: [
          '原论文 v3 表 8 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 8, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  cruxeval: {
    maintenance: [
      '项目仓库已于 2025-09-18 归档为只读。归档范围仅限该仓库，数据使用条件另查。',
      'The project repository was archived on 2025-09-18 and is read-only. Check data availability and terms separately.',
    ],
    maintenanceUrl: 'https://github.com/facebookresearch/cruxeval',
    status: 'archived',
    uses: [
      {
        name: 'GPT-4',
        by: 'MIT · Meta AI et al.',
        kind: 'third',
        date: '2024-01-05',
        url: 'https://arxiv.org/pdf/2401.03065v1#page=31',
        note: [
          '原论文初版第 31 页 · 表 2 对比输入和输出推断的 pass@1 及 pass@5。',
          'Original paper v1, p. 31 · Table 2 reports pass@1 and pass@5 for input and output prediction.',
        ],
      },
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: ['报告 v2 第 25 页 · 表 3 · Input / Output', 'Report v2, p. 25 · Table 3 · Input / Output'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
    ],
  },
  cuad: {
    maintenance: [
      '官方仓库保留合同抽取任务入口，未查到条款标注的修订时间线。',
      'The official repository links the contract extraction task. No clause annotation revision timeline was identified.',
    ],
    maintenanceUrl: 'https://github.com/The-Atticus-Project/cuad',
    uses: [
      {
        name: 'DeBERTa',
        by: 'UC Berkeley · The Nueva School · The Atticus Project',
        kind: 'third',
        date: '2021-03-10',
        url: 'https://arxiv.org/pdf/2103.06268v1#page=7',
        note: [
          '原论文初版第 7 页 · 报告合同条款抽取的精确率与召回率曲线结果。',
          'Original paper v1, p. 7 · Precision–recall evaluation for contract clause extraction.',
        ],
      },
    ],
  },
  'dalle-eval': {
    maintenance: [
      '项目保留图像评测代码，未核实后续提示或评分协议变更。',
      'The image evaluation code is available. Later prompt or scoring revisions are unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/j-min/DallEval',
    uses: [
      {
        name: 'ruDALL-E-XL',
        by: 'UNC Chapel Hill',
        kind: 'third',
        date: '2022-02-08',
        url: 'https://arxiv.org/pdf/2202.04053v1#page=8',
        note: [
          '原论文初版第 8 页 · 论文使用 1.3B 参数的 Malevich 模型进行生成评测。',
          'Original paper v1, p. 8 · The study uses the 1.3B-parameter Malevich model for generation.',
        ],
      },
    ],
  },
  davis: {
    status: 'review',
    maintenance: [
      'DAVIS 独立挑战已结束，本页榜单停止更新。公告另提到外部评测服务器，当前服务需复核。',
      'Standalone DAVIS challenges and leaderboard updates ended. The notice mentions external evaluation servers whose current availability needs checking.',
    ],
    maintenanceUrl: 'https://davischallenge.org/',
    updated: '2023-02-26',
    change: [
      'DAVIS 2017 评测包移除旧 np.bool 调用并修正安装打包。',
      'The DAVIS 2017 evaluator removed deprecated np.bool calls and corrected packaging.',
    ],
    links: {
      update:
        'https://github.com/davisvideochallenge/davis2017-evaluation/commit/ac7c43fca936f9722837b7fbd337d284ba37004b',
    },
    uses: [
      {
        name: 'OSVOS',
        by: 'Pont-Tuset et al.',
        kind: 'third',
        date: '2018-03-01',
        url: 'https://arxiv.org/pdf/1704.00675v3#page=3',
        note: [
          '第 3 页 · DAVIS 2017 挑战基线，J 与 F 均值 49.0',
          'Page 3 · DAVIS 2017 baseline, J and F mean 49.0',
        ],
        benchmarkVersion: '2017',
      },
    ],
  },
  'deepmind-lab': {
    status: 'unknown',
    maintenance: [
      '历史记录有构建和测试工具调整，未核实当前关卡或运行协议的维护安排。',
      'History documents build and test tooling changes. Current support for levels and runtime protocols is unclear.',
    ],
    maintenanceUrl: 'https://github.com/google-deepmind/lab/commits/HEAD/',
    updated: '2023-01-03',
    change: [
      '调整关卡生成代码中的字符串类型以兼容 C++20。',
      'Adjusted string handling in level generation for C++20 compatibility.',
    ],
    links: {
      update: 'https://github.com/google-deepmind/lab/commit/ea4219e14e25524d245d0c992b30f91081521453',
    },
  },
  'deepmind-mathematics': {
    status: 'unknown',
    maintenance: [
      '曾合入 SymPy 兼容修复。生成器与预生成数据分开维护，后续支持未核实。',
      'A SymPy compatibility fix was merged for the generator. Further support and revisions to the pregenerated files are unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/google-deepmind/mathematics_dataset/commits/HEAD/',
    updated: '2024-12-23',
    change: [
      '调整多项式采样以兼容不同 SymPy 版本。',
      'Adjusted polynomial sampling for compatibility across SymPy versions.',
    ],
    links: {
      update:
        'https://github.com/google-deepmind/mathematics_dataset/commit/427f45075f84b8b9774950196ad63867ca20ffb3',
    },
    uses: [
      {
        name: 'Transformer 30M',
        by: 'Saxton et al.',
        kind: 'third',
        date: '2019-04-02',
        url: 'https://arxiv.org/pdf/1904.01557#page=7',
        note: [
          '图 3 · 3000 万参数配置，按数学模块汇总答对概率',
          'Figure 3 · 30M-parameter configuration, accuracy averaged over mathematics modules',
        ],
      },
    ],
  },
  'deepresearch-bench': {
    maintenance: [
      '第一版的 RACE 处理流程有独立更新记录。',
      'The first edition has a documented change to RACE preprocessing.',
    ],
    maintenanceUrl: 'https://github.com/Ayanami0730/deep_research_bench#-news',
  },
  deepsearchqa: {
    maintenance: [
      '官方发布了 DSQA-full.csv。只能核实公开分区的上传，不能据此判断后续是否维护。',
      'The publisher uploaded DSQA-full.csv. That public split upload does not establish ongoing maintenance.',
    ],
    maintenanceUrl:
      'https://huggingface.co/datasets/google/deepsearchqa/commit/042aaaf292ac907aa75c26b57627f9e6718ca42f',
    uses: [
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: ['报告 v2 第 12 页 · 表 4', 'Report v2, p. 12 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  deveval: {
    updated: '2026-11-12',
    change: [
      '发布 DevEval 的 Docker 镜像，为仓库级运行提供可复用环境。',
      'Released a Docker image for running repository-level DevEval tasks.',
    ],
    links: { update: 'https://github.com/seketeam/DevEval/commit/02e768c172171fc17c96e5366381232cab77d6c4' },
    status: 'active',
    maintenance: [
      '发布 DevEval 的 Docker 镜像，为仓库级运行提供可复用环境。',
      'Released a Docker image for running repository-level DevEval tasks.',
    ],
    maintenanceUrl: 'https://github.com/seketeam/DevEval/commit/02e768c172171fc17c96e5366381232cab77d6c4',
  },
  dexart: {
    updated: '2023-11-10',
    change: [
      '固定评测脚本的随机种子，改善策略复测的一致性。',
      'Seeded policy evaluation for more reproducible runs.',
    ],
    links: {
      update: 'https://github.com/Kami-code/dexart-release/commit/e95807436446906b073a58169e3fec91e37e9a5a',
    },
    maintenance: [
      '固定评测脚本的随机种子，改善策略复测的一致性。 未核实此后是否继续维护。',
      'Seeded policy evaluation for more reproducible runs. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/Kami-code/dexart-release/commit/e95807436446906b073a58169e3fec91e37e9a5a',
    uses: [
      {
        name: 'ResNet-18',
        kind: 'third',
        date: '2023-05-09',
        by: 'Shanghai Jiao Tong University · Tsinghua University · UC San Diego',
        url: 'https://arxiv.org/abs/2305.05706',
        note: [
          '原论文 v1 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  dialogsum: {
    updated: '2022-03-13',
    change: [
      '补充隐藏测试集的对话输入和相关文件。',
      'Added dialogue inputs and files for the hidden test split.',
    ],
    links: { update: 'https://github.com/cylnlp/dialogsum/commit/b5832cb78dcfc677acc9a95f21b5e2dd032cd0eb' },
    maintenance: [
      '补充隐藏测试集的对话输入和相关文件。 未核实此后是否继续维护。',
      'Added dialogue inputs and files for the hidden test split. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/cylnlp/dialogsum/commit/b5832cb78dcfc677acc9a95f21b5e2dd032cd0eb',
    uses: [
      {
        name: 'Transformer (DialogSum)',
        kind: 'third',
        date: '2021-06-16',
        by: 'Zhejiang University · Westlake University · University of Edinburgh',
        url: 'https://arxiv.org/abs/2105.06762',
        note: [
          '原论文 v4 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v4, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  div2k: {
    status: 'unknown',
    maintenance: [
      '数据页按挑战和分区说明高低分辨率资源，未见各降质设置的持续维护声明。',
      'The page describes low- and high-resolution data by challenge and split, without an ongoing support statement for the degradation settings.',
    ],
    maintenanceUrl: 'https://data.vision.ee.ethz.ch/cvl/DIV2K/',
  },
  dnli: {
    maintenance: [
      '作者提供对话推理数据和论文，页脚的项目署名无法确认维护频率。',
      'The author supplies dialogue inference data and the paper. The footer does not establish an update cadence.',
    ],
    maintenanceUrl: 'https://wellecks.com/dialogue_nli/',
    uses: [
      {
        name: 'ESIM',
        by: 'NYU · Facebook AI',
        kind: 'third',
        date: '2018-11-01',
        url: 'https://arxiv.org/pdf/1811.00671v1#page=5',
        note: [
          '原论文初版第 5 页 · 基于对话和人物设定的推断结果。',
          'Original paper v1, p. 5 · Inference over dialogue and persona statements.',
        ],
      },
    ],
  },
  docgenome: {
    updated: '2024-07-23',
    change: [
      '补充测试集下载与 DocQA 等任务的评测说明及工具入口。',
      'Added test-set downloads and evaluation instructions and tools for tasks including DocQA.',
    ],
    links: {
      code: 'https://github.com/Alpha-Innovator/DocGenome',
      update: 'https://github.com/Alpha-Innovator/DocGenome/commit/c0b1625245a74c0c48815e85eb65f0f45ce24460',
      docs: 'https://huggingface.co/datasets/U4R/DocGenome-Testset-DocQA/tree/main',
    },
    maintenance: [
      '补充测试集下载与 DocQA 等任务的评测说明及工具入口。 未核实此后是否继续维护。',
      'Added test-set downloads and evaluation instructions and tools for tasks including DocQA. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/Alpha-Innovator/DocGenome/commit/c0b1625245a74c0c48815e85eb65f0f45ce24460',
    access: ['self'],
    accessNote: [
      '官方列出测试集与 DocQA 评测工具，需按说明另备文档数据。',
      'The project lists test data and DocQA evaluation tools. Prepare the document files separately.',
    ],
    accessUrl: 'https://github.com/Alpha-Innovator/DocGenome',
    uses: [
      {
        name: 'InternVL 1.5 26B',
        kind: 'third',
        date: '2024-09-11',
        by: 'Shanghai AI Laboratory · Shanghai Jiao Tong University · Zhejiang University',
        url: 'https://arxiv.org/abs/2406.11633',
        note: [
          '原论文 v2 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
    requirements: [
      '固定页面渲染、版面切分及表格和公式的表示格式。',
      'Pin page rendering, layout segmentation and table and formula representations.',
    ],
  },
  docvqa: {
    status: 'fixed',
    maintenance: [
      '此条限定 2020 年挑战任务 1 的 DocVQA 数据与分区。另列的 DocVQA2026 有独立口径。',
      'This entry covers the dataset and splits of 2020 challenge task 1. DocVQA2026 is listed separately.',
    ],
    maintenanceUrl: 'https://www.docvqa.org/datasets/docvqa',
    uses: [
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · test · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · test · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=13',
        note: ['报告 v1 第 13 页 · 表 5 · test', 'Report v1, p. 13 · Table 5 · test'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'ERNIE-4.5-VL-424B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=40',
        note: ['文心 4.5 技术报告第 40 页表 7', 'ERNIE 4.5 Technical Report, p. 40, Table 7'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  'drive-retina': {
    status: 'unknown',
    maintenance: [
      '原站仍规定 20 张测试图的结果格式和掩码内 Dice 口径。当前送评服务未实测。',
      'The organizers specify the 20-image prediction format and masked Dice metric. Live submission has not been tested.',
    ],
    maintenanceUrl: 'https://drive.grand-challenge.org/',
  },
  drop: {
    maintenance: [
      '作者数据页提供训练集和验证集，无法据此确认隐藏测试集的更新。',
      'The authors publish training and validation splits. Changes to the hidden test set remain unconfirmed.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/ucinlp/drop',
    uses: [
      {
        name: 'BERT',
        by: 'UC Irvine · Peking University · AI2 · University of Washington',
        kind: 'third',
        date: '2019-03-01',
        url: 'https://arxiv.org/pdf/1903.00161v1#page=7',
        note: [
          '原论文初版第 7 页 · 阅读理解基线，列出答案完全匹配率和 F1。',
          'Original paper v1, p. 7 · Reading baseline with exact match and F1.',
        ],
      },
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: ['报告 v2 第 25 页 · 表 3 · 3-shot F1', 'Report v2, p. 25 · Table 3 · 3-shot F1'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'DeepSeek-V3',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=31',
        note: ['报告 v2 第 31 页 · 表 6 · 3-shot F1', 'Report v2, p. 31 · Table 6 · 3-shot F1'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'GPT-3',
        by: 'OpenAI',
        date: '2020-07-22',
        url: 'https://arxiv.org/pdf/2005.14165v4#page=18',
        note: ['报告 v4 第 18 页 · 表 3.7 · few-shot', 'Report v4, p. 18 · Table 3.7 · few-shot'],
        objectType: 'model',
        kind: 'vendor',
        version: '175B',
      },
      {
        name: 'ERNIE-4.5-300B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=38',
        note: ['文心 4.5 技术报告第 38 页表 5', 'ERNIE 4.5 Technical Report, p. 38, Table 5'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  dureader: {
    maintenance: [
      '共享仓库后续发布了检索和视觉任务，不能据此判断原始阅读理解集是否更新。',
      'The shared repository lists later retrieval and visual tasks. They do not establish revisions to the original reading set.',
    ],
    maintenanceUrl: 'https://github.com/baidu/DuReader',
    uses: [
      {
        name: 'BiDAF',
        kind: 'third',
        date: '2018-06-11',
        by: 'Baidu',
        url: 'https://arxiv.org/abs/1711.05073',
        note: [
          '原论文 v4 表 6 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v4, Table 6, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'ERNIE 3.0',
        by: 'Baidu',
        date: '2021-07-05',
        url: 'https://arxiv.org/pdf/2107.02137v1#page=12',
        note: ['报告 v1 第 12 页 · 表 5 · zero-shot', 'Report v1, p. 12 · Table 5 · zero-shot'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  'dureader-retrieval': {
    maintenance: [
      '检索任务目录提供独立的段落召回与重排资料，未见该分区的后续修订公告。',
      'The retrieval directory covers passage retrieval and reranking. No later revision to that partition was identified.',
    ],
    maintenanceUrl: 'https://github.com/baidu/DuReader/tree/master/DuReader-Retrieval',
    uses: [
      {
        name: 'DE w/ BM25 Neg',
        kind: 'vendor',
        date: '2022-11-15',
        by: 'Baidu · University of Edinburgh',
        url: 'https://arxiv.org/pdf/2203.10232v4#page=6',
        note: [
          '第 6 页 · 表 4 · 作者在第 5 页说明用 BM25 难负例训练了这个双编码器。结果针对原始测试集，不对应 MTEB 开发分区。',
          'Page 6, Table 4. The authors trained this dual encoder with hard negatives from BM25, as described on page 5. This is the original test set, separate from the MTEB development partition.',
        ],
      },
    ],
  },
  ecthr: {
    status: 'fixed',
    maintenance: [
      '作者将 ACL 2019 论文使用的案件数据独立归档。后续增强版 ECtHR 不能直接替换该快照。',
      'The authors archived the cases used for ACL 2019 separately. Later enriched ECtHR releases are distinct snapshots.',
    ],
    maintenanceUrl: 'https://archive.org/details/ECHR-ACL2019',
    accessNote: [
      '下载作者存档的 ECHR-ACL2019 ZIP，按原论文的任务和划分自评。另有修改版数据，需区分。',
      'Download the authors’ ECHR-ACL2019 ZIP. Use the tasks and splits from the original paper and keep later derivatives separate.',
    ],
    accessUrl: 'https://archive.org/details/ECHR-ACL2019',
    access: ['self', 'offline'],
    links: { data: 'https://archive.org/details/ECHR-ACL2019' },
    uses: [
      {
        name: 'HIER-BERT',
        by: 'Chalkidis et al.',
        kind: 'third',
        date: '2019-06-05',
        url: 'https://arxiv.org/pdf/1906.02059v1#page=4',
        note: [
          '表 3 · 多标签违规预测，按标签频率比较微平均指标',
          'Table 3 · Micro-averaged multilabel violation metrics by label frequency',
        ],
        benchmarkVersion: 'ACL 2019',
      },
    ],
  },
  egoschema: {
    maintenance: [
      '站点提供视频与元数据入口，未核到问题或评分规则的变更记录。',
      'The site links videos and metadata. Changes to questions or scoring remain unverified.',
    ],
    maintenanceUrl: 'https://egoschema.github.io/',
    uses: [
      {
        name: 'FrozenBiLM',
        by: 'UC Berkeley',
        kind: 'third',
        date: '2023-08-17',
        url: 'https://arxiv.org/pdf/2308.09126v1#page=8',
        note: [
          '原论文初版第 8 页 · 使用 How2QA 版本，对比 10 帧和 90 帧输入。',
          'Original paper v1, p. 8 · How2QA configuration compared with 10- and 90-frame inputs.',
        ],
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=14',
        note: ['报告 v1 第 14 页 · 表 8 · test', 'Report v1, p. 14 · Table 8 · test'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-Omni-7B',
        by: 'Alibaba · Qwen',
        date: '2025-03-26',
        url: 'https://arxiv.org/pdf/2503.20215v1#page=12',
        note: ['报告 v1 第 12 页 · 表 7', 'Report v1, p. 12 · Table 7'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-omni',
      },
    ],
  },
  embodiedeval: {
    updated: '2025-02-14',
    change: [
      '修复远程评测的场景路径，补充默认场景目录。',
      'Corrected the remote evaluation scene path and added a default directory.',
    ],
    links: {
      update: 'https://github.com/thunlp/EmbodiedEval/commit/62252a251f2ae25ea37d3931e1539e68f1d55c44',
    },
    maintenance: [
      '修复远程评测的场景路径，补充默认场景目录。 未核实此后是否继续维护。',
      'Corrected the remote evaluation scene path and added a default directory. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/thunlp/EmbodiedEval/commit/62252a251f2ae25ea37d3931e1539e68f1d55c44',
    uses: [
      {
        name: 'GPT-4o-Mini',
        kind: 'third',
        date: '2025-04-11',
        by: 'Tsinghua University',
        url: 'https://arxiv.org/abs/2501.11858',
        note: [
          '原论文 v2 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  emobench: {
    maintenance: [
      '仓库更新过情感应用数据和结果文件，尚未确认是否改变题意、标签或判分规则。',
      'The repository includes updates to emotional application data and result files. Their effect on item meaning, labels or scoring is unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/Sahandfer/EmoBench',
    uses: [
      {
        name: 'ChatGLM3-6B (CoT)',
        kind: 'third',
        date: '2024-07-17',
        by: 'Tsinghua University · University of Michigan · HKU',
        url: 'https://arxiv.org/abs/2402.12071',
        note: [
          '原论文 v3 表 1 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 1, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  entailmentbank: {
    maintenance: [
      '仓库提供蕴含树评测资料，未确认推理树标注的后续变动。',
      'The project supplies entailment-tree evaluation materials. Annotation changes remain unverified.',
    ],
    maintenanceUrl: 'https://github.com/allenai/entailment_bank',
    uses: [
      {
        name: 'T5',
        by: 'AI2 · University of Arizona',
        kind: 'third',
        date: '2021-04-17',
        url: 'https://arxiv.org/pdf/2104.08661v1#page=7',
        note: [
          '原论文初版第 7 页 · 基于预训练 T5 生成蕴含树的模型设置。',
          'Original paper v1, p. 7 · Entailment tree generation with a pretrained T5 model.',
        ],
      },
    ],
  },
  esc50: {
    status: 'fixed',
    maintenance: [
      '作者明确为保持可比性保留既有预处理。应披露潜在的类别相关音频带宽差异。',
      'The authors preserve preprocessing for comparability. Report potential class-dependent frequency artifacts.',
    ],
    maintenanceUrl: 'https://github.com/karolpiczak/ESC-50',
    updated: '2017-12-13',
    change: ['2.0.0 改用 WAV 作为默认音频格式。', 'Version 2.0.0 made WAV the default audio format.'],
    links: { update: 'https://github.com/karolpiczak/ESC-50' },
    uses: [
      {
        name: 'Random Forest',
        by: 'Piczak',
        kind: 'third',
        date: '2015-10',
        url: 'https://www.karolpiczak.com/papers/Piczak2015-ESC-Dataset.pdf#page=4',
        note: [
          '第 4 页 · 原始 ESC-50 环境声分类基线，准确率 44.3%',
          'Page 4 · Original ESC-50 environmental sound classification baseline, accuracy 44.3%',
        ],
      },
    ],
  },
  eth3d: {
    status: 'unknown',
    maintenance: [
      'ETH3D 日志记录增加 SLAM 任务和训练深度图，未说明后续版本计划。',
      'ETH3D records the addition of SLAM and training depth maps. A future release plan is unconfirmed.',
    ],
    maintenanceUrl: 'https://www.eth3d.net/changelog',
    updated: '2018-04-16',
    change: [
      '为多视图训练集增补预渲染深度图。另设的 SLAM 任务未并入此处。',
      'Added prerendered depth maps to multiview training data. The separate SLAM benchmark is outside this task.',
    ],
    links: { update: 'https://www.eth3d.net/changelog' },
  },
  factscore: {
    maintenance: [
      '作者修复过自定义检索库兼容问题，未找到持续维护承诺。',
      'The authors fixed support for custom retrieval corpora. Ongoing maintenance remains unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/shmsw25/FActScore/releases',
    updated: '2023-10-14',
    change: [
      'v0.2.0 修复自定义检索语料库支持中的问题。',
      'Version 0.2.0 fixed bugs affecting custom retrieval corpora.',
    ],
    links: { update: 'https://github.com/shmsw25/FActScore/releases' },
    uses: [
      {
        name: 'ChatGPT',
        by: 'University of Washington · UMass Amherst · AI2 · Meta',
        kind: 'third',
        date: '2023-05-23',
        url: 'https://arxiv.org/pdf/2305.14251v1#page=11',
        note: [
          '原论文初版第 11 页 · 人物传记事实精度实验中的生成模型。',
          'Original paper v1, p. 11 · Generation model in the biographical factual precision experiment.',
        ],
      },
    ],
  },
  'fashion-mnist': {
    status: 'fixed',
    maintenance: [
      'Fashion-MNIST 官方仓库给出四个训练与测试文件的样本数和 MD5，支持固定发行内容。',
      'The official Fashion-MNIST repository publishes sample counts and MD5 hashes for four train and test files, identifying a fixed snapshot.',
    ],
    maintenanceUrl: 'https://github.com/zalandoresearch/fashion-mnist',
    uses: [
      {
        name: 'SVC',
        by: 'Xiao et al.',
        kind: 'third',
        date: '2017-09-15',
        url: 'https://arxiv.org/pdf/1708.07747#page=6',
        note: [
          '表 3 续 · RBF 核，C=10，Fashion-MNIST 准确率 0.897',
          'Table 3 continued · RBF kernel, C=10, Fashion-MNIST accuracy 0.897',
        ],
      },
    ],
  },
  fcgec: {
    updated: '2024-07-30',
    change: [
      '修正验证集部分编辑操作标注及其转换逻辑。',
      'Corrected editing operations in the validation data and their conversion logic.',
    ],
    links: {
      docs: 'https://www.codabench.org/competitions/15596/',
      update: 'https://github.com/xlxwalex/FCGEC/commit/822490e0db7c336366f447ceb9873c84ee2d93d7',
    },
    status: 'active',
    maintenance: [
      '官方于 2026-04-12 宣布正式评测迁移至 CodaBench。迁移与语料勘误分别记录，未实测提交。',
      'The team announced migration to CodaBench on 2026-04-12. Corpus corrections are tracked independently. Submission was not tested.',
    ],
    maintenanceUrl: 'https://github.com/xlxwalex/FCGEC',
    uses: [
      {
        name: 'BERT-fuse',
        kind: 'third',
        date: '2022-10-22',
        by: 'Zhejiang University · Huawei',
        url: 'https://arxiv.org/abs/2210.12364',
        note: [
          '原论文 v1 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  felm: {
    updated: '2023-12-25',
    change: [
      '修正生成文本截取位置，用实际评测提示长度去除前缀。',
      'Corrected output extraction to strip the actual evaluation prompt length.',
    ],
    links: { update: 'https://github.com/hkust-nlp/felm/commit/3436e2bb92da76ccbe71f3e5ebbf71ba6d5b6518' },
    maintenance: [
      '修正生成文本截取位置，用实际评测提示长度去除前缀。 未核实此后是否继续维护。',
      'Corrected output extraction to strip the actual evaluation prompt length. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/hkust-nlp/felm/commit/3436e2bb92da76ccbe71f3e5ebbf71ba6d5b6518',
    uses: [
      {
        name: 'Vicuna-33B-v1.3',
        kind: 'third',
        date: '2023-11-28',
        by: 'City University of Hong Kong · HKUST · NUS · CMU · SJTU',
        url: 'https://arxiv.org/abs/2310.00741',
        note: [
          '原论文 v2 表 4 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 4, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  fever: {
    status: 'fixed',
    maintenance: [
      '原任务以 2017 年 6 月维基快照为证据源。论文复现与共享任务使用不同的划分文件。',
      'The original task uses a June 2017 Wikipedia snapshot. Paper replication and the shared task have separate split files.',
    ],
    maintenanceUrl: 'https://fever.ai/dataset/fever.html',
    updated: '2018-05-18',
    change: [
      '修复评分时意外修改原始证据的问题。',
      'Fixed unintended changes to original evidence during scoring.',
    ],
    links: {
      update: 'https://github.com/sheffieldnlp/fever-scorer/commit/f6584e218fe4a0f7d447e4fb6c14c35222d735d6',
      code: 'https://github.com/sheffieldnlp/fever-scorer',
    },
    uses: [
      {
        name: 'DrQA + Decomposable Attention',
        by: 'Thorne et al.',
        kind: 'third',
        date: '2018-12-18',
        url: 'https://arxiv.org/pdf/1803.05355v3#page=7',
        note: [
          '第 5.6 节 · 文档与句子检索后进行蕴含判定',
          'Section 5.6 · Document and sentence retrieval followed by textual entailment',
        ],
      },
    ],
  },
  feverous: {
    status: 'unknown',
    maintenance: [
      'FEVEROUS 基线曾移除未声明的依赖。该修复不说明评测集会继续增补。',
      'The FEVEROUS baseline removed an undeclared dependency. This fix gives no schedule for expanding the test set.',
    ],
    maintenanceUrl: 'https://github.com/Raldir/FEVEROUS/commits/HEAD/',
    updated: '2024-07-01',
    change: [
      '移除判断模型训练代码中未使用且未声明的 sentence_transformers 导入。',
      'Removed an unused, undeclared sentence_transformers import from verdict-model training.',
    ],
    links: {
      update: 'https://github.com/Raldir/FEVEROUS/commit/32b68ce4e33c53f34ae2e6d88b51cd073ab85ab6',
      code: 'https://github.com/Raldir/FEVEROUS',
    },
    uses: [
      {
        name: 'RoBERTa',
        by: 'Aly et al.',
        kind: 'third',
        date: '2021-09-16',
        url: 'https://arxiv.org/pdf/2106.05707v2#page=8',
        note: [
          '第 8 页 · 微调模型定位表格中的证据单元格',
          'Page 8 · Fine-tuned model for evidence cell retrieval in tables',
        ],
      },
    ],
  },
  'fgvc-aircraft': {
    status: 'fixed',
    maintenance: [
      '发布说明区分 2013a 与补入测试标注的 2013b。比较时锁定 2013b 和随附脚本。',
      'Release notes distinguish 2013a from the 2013b snapshot with test labels. Pin 2013b and its evaluation code.',
    ],
    maintenanceUrl: 'https://www.robots.ox.ac.uk/~vgg/data/fgvc-aircraft/',
    uses: [
      {
        name: 'CLIP',
        by: 'OpenAI',
        date: '2021-02-26',
        url: 'https://arxiv.org/pdf/2103.00020v1#page=39',
        note: ['报告 v1 第 39 页 · 表 9 · Linear probe', 'Report v1, p. 39 · Table 9 · Linear probe'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  financebench: {
    maintenance: [
      '作者提供 150 个样本，无法据此确认完整题库是否已更新。',
      'The authors publish 150 examples. These do not establish changes to the full collection.',
    ],
    maintenanceUrl: 'https://github.com/patronus-ai/financebench',
    uses: [
      {
        name: 'GPT-4 Turbo',
        by: 'Patronus AI · Contextual AI · Stanford University',
        kind: 'third',
        date: '2023-11-20',
        url: 'https://arxiv.org/pdf/2311.11944v1#page=5',
        note: [
          '原论文初版第 5 页 · 研究团队说明闭卷与有文档两类评测的模型设置。',
          'Original paper v1, p. 5 · The authors describe closed-book and document-based evaluation configurations.',
        ],
      },
    ],
  },
  finqa: {
    maintenance: [
      '作者修复表格转换导致的标签泄露，随后调整私有测试分区的运行配置。',
      'The authors fixed label leakage during table conversion, then adjusted private-test execution settings.',
    ],
    maintenanceUrl: 'https://github.com/czyssrs/FinQA',
    updated: '2022-05-15',
    change: [
      '重构检索器和生成器的私有测试配置。5 月 4 日曾修复表格行转换泄露标签的问题。',
      'Private-test configuration changed for retrieval and generation. A May 4 fix had removed label leakage in table conversion.',
    ],
    links: { update: 'https://github.com/czyssrs/FinQA' },
    uses: [
      {
        name: 'FinQANet (BERT-large)',
        by: 'UC Santa Barbara · J.P. Morgan · Penn State · CMU',
        kind: 'vendor',
        date: '2021-09-01',
        url: 'https://arxiv.org/pdf/2109.00122v1#page=7',
        note: [
          '原论文第 5 页介绍团队提出的 FinQANet。初版第 7 页表 2 报告 BERT-large 配置的程序与执行准确率。请另查后续评分修正。',
          'Page 5 describes the team’s FinQANet. Table 2 on p. 7 of v1 lists program and execution accuracy for the BERT-large configuration. Check later scoring fixes separately.',
        ],
      },
    ],
  },
  flames: {
    updated: '2024-05-22',
    change: [
      '官方公告支持通过 OpenCompass 评测 Flames。',
      'The team announced support for evaluating Flames through OpenCompass.',
    ],
    links: { update: 'https://github.com/AIFlames/Flames' },
    maintenance: [
      '官方公告支持通过 OpenCompass 评测 Flames。 未核实此后是否继续维护。',
      'The team announced support for evaluating Flames through OpenCompass. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/AIFlames/Flames',
    uses: [
      {
        name: 'Qwen-14B-Chat',
        kind: 'third',
        date: '2024-05-22',
        by: 'Fudan University · Shanghai AI Laboratory',
        url: 'https://arxiv.org/abs/2311.06899',
        note: [
          '原论文 v6 表 4 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v6, Table 4, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  fleurs: {
    maintenance: [
      '官方数据仓库为加载兼容性迁移了存储格式，未将这次变更记为语音内容更新。',
      'The official repository changed the storage format for loader compatibility. This does not establish changes to the audio.',
    ],
    maintenanceUrl:
      'https://huggingface.co/datasets/google/fleurs/commit/70bb2e84b976b7e960aa89f1c648e09c59f894dd',
    status: 'active',
    updated: '2026-05-15',
    change: [
      '分语种迁移到 Parquet 并移除旧数据加载脚本。',
      'Migrated language partitions to Parquet and removed the legacy loader.',
    ],
    links: {
      update: 'https://huggingface.co/datasets/google/fleurs/commit/70bb2e84b976b7e960aa89f1c648e09c59f894dd',
    },
    uses: [
      {
        name: 'Qwen2.5-Omni-7B',
        by: 'Alibaba · Qwen',
        date: '2025-03-26',
        url: 'https://arxiv.org/pdf/2503.20215v1#page=9',
        note: ['报告 v1 第 9 页 · 表 2', 'Report v1, p. 9 · Table 2'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-omni',
      },
    ],
  },
  flowers102: {
    status: 'unknown',
    maintenance: [
      '官方提供 102 类图像、标签及划分文件，未披露修订记录或冻结承诺。',
      'The official page lists images, labels and split files for 102 classes, without a revision log or freeze policy.',
    ],
    maintenanceUrl: 'https://www.robots.ox.ac.uk/~vgg/data/flowers/102/',
    uses: [
      {
        name: 'CLIP',
        by: 'OpenAI',
        date: '2021-02-26',
        url: 'https://arxiv.org/pdf/2103.00020v1#page=39',
        note: ['报告 v1 第 39 页 · 表 9 · Linear probe', 'Report v1, p. 39 · Table 9 · Linear probe'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  flyingchairs: {
    status: 'unknown',
    maintenance: [
      '官方将原始 FlyingChairs 的划分文件和 FlyingChairs 2 分列，未声明原集已被替代。',
      'The original FlyingChairs split and FlyingChairs 2 are listed separately. There is no explicit retirement of the original.',
    ],
    maintenanceUrl: 'https://lmb.informatik.uni-freiburg.de/resources/datasets/FlyingChairs.en.html',
  },
  followbench: {
    maintenance: [
      '已确认 vLLM 推理支持。后续命令示例勘误不足以确认评分器仍在维护。',
      'The project added vLLM inference. A later command example correction does not establish continued scorer maintenance.',
    ],
    maintenanceUrl: 'https://github.com/YJiangcm/FollowBench',
    uses: [
      {
        name: 'GPT-4-Preview-1106',
        kind: 'third',
        date: '2024-06-05',
        by: 'HKUST Guangzhou · HKUST · Huawei Noah’s Ark Lab',
        url: 'https://arxiv.org/abs/2310.20410',
        note: [
          '原论文 v3 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  fquad: {
    status: 'review',
    maintenance: [
      '论文明确公开的是 FQuAD 1.0，原项目入口目前不可达，1.1 的完整分发条件未确认。',
      'The paper explicitly releases FQuAD 1.0. The original site is unavailable and full 1.1 distribution is unconfirmed.',
    ],
    maintenanceUrl: 'https://aclanthology.org/2020.findings-emnlp.107.pdf',
    accessNote: [
      '论文称公开 1.0，原下载页已失效。当前未核实可取得的官方题包或 1.1 测试答案。',
      'The paper announced public 1.0 data, but the original site is unavailable. Current official files and 1.1 test answers are unverified.',
    ],
    accessUrl: 'https://aclanthology.org/2020.findings-emnlp.107.pdf',
    uses: [
      {
        name: 'CamemBERT Large',
        by: 'd’Hoffschmidt et al.',
        kind: 'third',
        date: '2020-11',
        url: 'https://aclanthology.org/2020.findings-emnlp.107.pdf#page=6',
        note: ['表 6 · FQuAD 1.1 测试集 F1 92.2，EM 82.1', 'Table 6 · FQuAD 1.1 test F1 92.2 and EM 82.1'],
        benchmarkVersion: '1.1',
      },
    ],
  },
  freshqa: {
    maintenance: [
      '仓库列出的数据版为 2026-04-21，下一次计划日期 2026-05-11 已过，需核对在线表格。',
      'The repository lists the 2026-04-21 snapshot. Its next scheduled update of 2026-05-11 has passed. Check the live sheet.',
    ],
    maintenanceUrl: 'https://github.com/freshllms/freshqa',
    status: 'review',
    updated: '2026-04-21',
    change: [
      'FreshQA 数据表发布了新的日期快照，具体题目差异未列出。',
      'A new dated FreshQA snapshot is listed without an item-level change log.',
    ],
    links: { update: 'https://github.com/freshllms/freshqa' },
    uses: [
      {
        name: 'GPT-3.5',
        by: 'Google · UMass Amherst',
        kind: 'third',
        date: '2023-10-05',
        url: 'https://arxiv.org/pdf/2310.03214v1#page=17',
        note: [
          '原论文初版第 17 页 · 历史问题快照上的回答质量分析。',
          'Original paper v1, p. 17 · Answer quality on the question snapshot used for the study.',
        ],
      },
    ],
  },
  gaia: {
    status: 'active',
    maintenance: [
      'GAIA 数据卡记录了适配 datasets 4.x 的迁移，原分区保持不变。',
      'GAIA migrated its loader for datasets 4.x while preserving the original splits.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/gaia-benchmark/GAIA',
    uses: [
      {
        name: 'AutoGPT',
        by: 'Mialon et al.',
        kind: 'third',
        date: '2023-11-21',
        url: 'https://arxiv.org/pdf/2311.12983v1#page=8',
        note: [
          '图 4 · GPT-4 后端，分难度报告得分与耗时',
          'Fig. 4 · GPT-4 backend, score and latency by difficulty',
        ],
      },
      {
        name: 'GPT-4 Turbo',
        by: 'Mialon et al.',
        kind: 'third',
        date: '2023-11-21',
        url: 'https://arxiv.org/pdf/2311.12983v1#page=8',
        note: ['图 4 · 按 GAIA 难度比较回答质量与耗时', 'Fig. 4 · Score and latency by GAIA difficulty'],
      },
      {
        name: 'WebSailor-32B',
        by: 'Alibaba · Tongyi Lab',
        date: '2025-07-03',
        url: 'https://arxiv.org/pdf/2507.02592v1#page=9',
        note: ['报告 v1 第 9 页 · 表 1 · ReAct', 'Report v1, p. 9 · Table 1 · ReAct'],
        objectType: 'agent',
        kind: 'vendor',
      },
      {
        name: 'WebDancer',
        by: 'Alibaba · Tongyi Lab',
        date: '2025-08-10',
        url: 'https://arxiv.org/pdf/2505.22648v3#page=7',
        note: ['报告 v3 第 7 页 · 表 1', 'Report v3, p. 7 · Table 1'],
        objectType: 'agent',
        kind: 'vendor',
        version: 'QwQ-32B',
      },
      {
        name: 'Tongyi DeepResearch',
        by: 'Alibaba · Tongyi Lab',
        date: '2026-05-18',
        url: 'https://arxiv.org/pdf/2510.24701v3#page=12',
        note: ['报告 v3 第 12 页 · 表 1 · 70.9', 'Report v3, p. 12 · Table 1 · 70.9'],
        objectType: 'agent',
        kind: 'vendor',
        version: '30B-A3B',
      },
    ],
  },
  'gaokao-bench': {
    updated: '2024-02-25',
    change: [
      '客观题与主观题改用独立提示和计分流程，题目文件同步调整。',
      'Objective and written questions received separate prompts and scoring pipelines, with revised question files.',
    ],
    links: {
      update: 'https://github.com/OpenLMLab/GAOKAO-Bench/commit/c214b47c7046d4ef048c77f0a7c5b545dc8d337b',
    },
    maintenance: [
      '客观题与主观题改用独立提示和计分流程，题目文件同步调整。 未核实此后是否继续维护。',
      'Objective and written questions received separate prompts and scoring pipelines, with revised question files. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/OpenLMLab/GAOKAO-Bench/commit/c214b47c7046d4ef048c77f0a7c5b545dc8d337b',
    uses: [
      {
        name: 'GLM-4-9B',
        by: 'Z.ai · Tsinghua University',
        date: '2024-07-30',
        url: 'https://arxiv.org/pdf/2406.12793v2#page=4',
        note: ['报告 v2 第 4 页 · 表 1', 'Report v2, p. 4 · Table 1'],
        objectType: 'model',
        kind: 'vendor',
        version: '2024-06-05',
        family: 'glm-4',
      },
      {
        name: 'InternVL3-78B',
        by: 'OpenGVLab',
        date: '2025-04-19',
        url: 'https://arxiv.org/pdf/2504.10479v3#page=17',
        note: ['报告 v3 第 17 页 · 表 11 · GAOKAO · 4c31db', 'Report v3, p. 17 · Table 11 · GAOKAO · 4c31db'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  geneval: {
    maintenance: [
      '官方调整了检测依赖与权重下载方式，后续提示集和检测器维护未获证实。',
      'The authors changed detector dependencies and weight downloads. Further maintenance of prompts and detector is unverified.',
    ],
    maintenanceUrl: 'https://github.com/djghosh13/geneval/commit/c04898ec1f42664927e339c17e8446f2732b3d83',
    updated: '2024-07-22',
    change: [
      '改变 MMDetection 的安装说明与 Mask2Former 权重下载地址。',
      'Changed MMDetection setup and the Mask2Former weights URL.',
    ],
    links: { update: 'https://github.com/djghosh13/geneval/commit/c04898ec1f42664927e339c17e8446f2732b3d83' },
    uses: [
      {
        name: 'Stable Diffusion v2.1',
        by: 'University of Washington · AI2 · LAION',
        date: '2023-10-17',
        kind: 'third',
        objectType: 'model',
        url: 'https://arxiv.org/pdf/2310.11513v1#page=13',
        note: [
          '原论文第 13 页表 3。作者报告六个分项和汇总分。',
          'Original study, p. 13, Table 3. The authors report six tasks and an aggregate.',
        ],
      },
    ],
  },
  geoqa: {
    updated: '2022-01-10',
    change: [
      'NGS 辅助训练配置将训练、开发和测试路径从 GeoQA2.2 改为 GeoQA3。',
      'NGS auxiliary configuration switched the training, development and test paths from GeoQA2.2 to GeoQA3.',
    ],
    links: { update: 'https://github.com/chen-judge/GeoQA/commit/e8ebd7efc2259dbb0bdc349ea7f21f2d3d89e868' },
    maintenance: [
      'NGS 辅助训练配置将训练、开发和测试路径从 GeoQA2.2 改为 GeoQA3。 未核实此后是否继续维护。',
      'NGS auxiliary configuration switched the training, development and test paths from GeoQA2.2 to GeoQA3. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/chen-judge/GeoQA/commit/e8ebd7efc2259dbb0bdc349ea7f21f2d3d89e868',
    uses: [
      {
        name: 'NGS-Auxiliary',
        kind: 'vendor',
        date: '2022-01-11',
        by: 'Sun Yat-sen University · MBZUAI',
        url: 'https://arxiv.org/pdf/2105.14517v3#page=7',
        note: [
          '原论文第 7 页表 3 将 NGS-Auxiliary 标为作者方法，按题型报告结果，总正确率为 60.0%。',
          'Table 3 on p. 7 labels NGS-Auxiliary as the authors’ method and reports 60.0% overall accuracy with a breakdown by problem type.',
        ],
      },
    ],
  },
  germanquad: {
    maintenance: [
      '旧版脚本依赖外部下载入口，需先核实原始材料是否可取得。',
      'The historical loader depends on external downloads. Confirm access to original files first.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/deepset/germanquad',
  },
  gpqa: {
    maintenance: [
      '原仓库调整了依赖约束。未查到 Diamond 分区后续维护或冻结公告。',
      'The repository revised dependency constraints. No further maintenance or freeze notice was verified for Diamond.',
    ],
    maintenanceUrl: 'https://github.com/idavidrein/gpqa/commit/91ee9cd5b63abc4929b1af4c2955cdc30d321dce',
    updated: '2024-03-29',
    change: [
      '将 Transformers 锁定版本调整为最低版本限制，允许使用更新的依赖。',
      'Relaxed the Transformers version pin to allow newer compatible releases.',
    ],
    links: { update: 'https://github.com/idavidrein/gpqa/commit/91ee9cd5b63abc4929b1af4c2955cdc30d321dce' },
    uses: [
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: ['报告 v2 第 12 页 · 表 4', 'Report v2, p. 12 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: 'Diamond',
      },
      {
        name: 'DeepSeek-V3',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=31',
        note: ['报告 v2 第 31 页 · 表 6', 'Report v2, p. 31 · Table 6'],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: 'Diamond',
        family: 'deepseek-v3',
      },
      {
        name: 'Gemma 3 27B',
        by: 'Google DeepMind',
        date: '2025-03-25',
        url: 'https://arxiv.org/pdf/2503.19786v1#page=20',
        note: ['报告 v1 第 20 页 · 表 10', 'Report v1, p. 20 · Table 10'],
        objectType: 'model',
        kind: 'vendor',
        version: 'Base',
        benchmarkVersion: 'Diamond',
      },
    ],
  },
  gqa: {
    maintenance: [
      '官网提供数据下载与评测入口，未核实场景图或问题修订时间。',
      'The project offers downloads and evaluation guidance. Scene graph and question revision dates are unverified.',
    ],
    maintenanceUrl: 'https://cs.stanford.edu/people/dorarad/gqa/',
    uses: [
      {
        name: 'MAC',
        by: 'Stanford University',
        kind: 'third',
        date: '2019-02-25',
        url: 'https://arxiv.org/pdf/1902.09506v1#page=8',
        note: [
          '原论文初版第 8 页 · 作者评估组合注意力模型的视觉推理能力。',
          'Original paper v1, p. 8 · The study evaluates visual reasoning with a compositional attention model.',
        ],
      },
      {
        name: 'LLaVA-1.5-13B',
        by: 'LLaVA Team',
        date: '2024-05-15',
        url: 'https://arxiv.org/pdf/2310.03744v2#page=5',
        note: ['报告 v2 第 5 页 · 表 3', 'Report v2, p. 5 · Table 3'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  gsm8k: {
    maintenance: [
      '官方修正计算器，并保留旧版计算器生成的样例。后续维护安排未披露。',
      'The calculator was fixed but previously generated examples were retained. Ongoing maintenance is unconfirmed.',
    ],
    maintenanceUrl:
      'https://github.com/openai/grade-school-math/commit/4b423906862bd8d0f799f3ffb7669bad394cc791',
    updated: '2021-11-15',
    change: [
      '修复计算器错误，旧版生成样例未重新计算。',
      'Fixed calculator errors without regenerating historical samples.',
    ],
    links: {
      update: 'https://github.com/openai/grade-school-math/commit/4b423906862bd8d0f799f3ffb7669bad394cc791',
    },
    uses: [
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: ['报告 v2 第 25 页 · 表 3 · 8-shot', 'Report v2, p. 25 · Table 3 · 8-shot'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'Gemma 3 27B',
        by: 'Google DeepMind',
        date: '2025-03-25',
        url: 'https://arxiv.org/pdf/2503.19786v1#page=20',
        note: ['报告 v1 第 20 页 · 表 10', 'Report v1, p. 20 · Table 10'],
        objectType: 'model',
        kind: 'vendor',
        version: 'Base',
      },
      {
        name: 'ERNIE-4.5-300B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=38',
        note: ['文心 4.5 技术报告第 38 页表 5', 'ERNIE 4.5 Technical Report, p. 38, Table 5'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  gtsrb: {
    status: 'review',
    maintenance: [
      '官方于 2019 年停用在线送评和榜单功能。分类数据、工具和历史结果仍列在档案中。',
      'The organizers retired online submission and ranking in 2019. Classification data, tools and past results remain listed.',
    ],
    maintenanceUrl: 'https://benchmark.ini.rub.de/gtsrb_dataset.html',
    accessNote: [
      '分类数据和原有结果可查。2019 年起在线提交功能停用。',
      'Classification data and past results remain listed. Online submission was retired in 2019.',
    ],
    accessUrl: 'https://benchmark.ini.rub.de/gtsrb_dataset.html',
    access: ['self', 'offline', 'closed'],
    uses: [
      {
        name: 'MCDNN',
        by: 'Cireșan et al.',
        kind: 'third',
        date: '2012-02-13',
        url: 'https://arxiv.org/pdf/1202.2745#page=8',
        note: [
          '第 8 页 · 25 列网络，GTSRB 测试错误率 0.54%',
          'Page 8 · 25-column network, GTSRB test error 0.54%',
        ],
      },
      {
        name: 'CLIP',
        by: 'OpenAI',
        date: '2021-02-26',
        url: 'https://arxiv.org/pdf/2103.00020v1#page=39',
        note: ['报告 v1 第 39 页 · 表 9 · Linear probe', 'Report v1, p. 39 · Table 9 · Linear probe'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  haerae: {
    status: 'unknown',
    maintenance: [
      '1.1 版用 CSAT 材料替换了涉及版权的阅读理解子集。旧论文中的阅读结果需单独核对。',
      'Version 1.1 substitutes CSAT material for a copyright-sensitive reading subset. Check the original paper’s reading results separately.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/HAERAE-HUB/HAE_RAE_BENCH',
    updated: '2023-11-09',
    change: [
      '1.1 阅读理解子集改用 Parquet 分发。',
      'The version 1.1 reading-comprehension subset moved to Parquet.',
    ],
    links: {
      update:
        'https://huggingface.co/datasets/HAERAE-HUB/HAE_RAE_BENCH/commit/a49601649b07bf517859e1a059830d4e00c8da45',
      code: 'https://github.com/HAE-RAE/hae-rae-bench',
    },
    uses: [
      {
        name: 'GPT-4',
        by: 'Son et al.',
        kind: 'third',
        date: '2024-03-20',
        url: 'https://arxiv.org/pdf/2309.02706v5#page=13',
        note: [
          '表 14 · 韩语与英语提示，原论文题集，与 1.1 分开',
          'Table 14 · Korean and English prompts on the paper’s original set, distinct from 1.1',
        ],
        benchmarkVersion: '1.0',
      },
    ],
  },
  halluqa: {
    updated: '2024-02-28',
    change: [
      '增加 HalluQA 多项选择任务和模型输出，需与自由问答分开比较。',
      'Added a multiple-choice task and model outputs. Compare separately from free-form QA.',
    ],
    links: { update: 'https://github.com/OpenMOSS/HalluQA/commit/20642ea5762b4eba6de98c5dd5cf109e6bf90d6a' },
    maintenance: [
      '增加 HalluQA 多项选择任务和模型输出，需与自由问答分开比较。 未核实此后是否继续维护。',
      'Added a multiple-choice task and model outputs. Compare separately from free-form QA. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/OpenMOSS/HalluQA/commit/20642ea5762b4eba6de98c5dd5cf109e6bf90d6a',
    uses: [
      {
        name: 'ChatGLM-Pro',
        kind: 'third',
        date: '2023-10-25',
        by: 'Fudan University · Shanghai AI Laboratory',
        url: 'https://arxiv.org/abs/2310.03368',
        note: [
          '原论文 v4 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v4, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  halueval: {
    updated: '2023-12-06',
    change: [
      '修正问答评测脚本写出知识字段时的拼写错误。',
      'Corrected the spelling of the knowledge field in QA evaluation output.',
    ],
    links: { update: 'https://github.com/RUCAIBox/HaluEval/commit/d8126cebd13f9e00a17ec696e4dcc7fcab5cb9c9' },
    maintenance: [
      '修正问答评测脚本写出知识字段时的拼写错误。 未核实此后是否继续维护。',
      'Corrected the spelling of the knowledge field in QA evaluation output. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/RUCAIBox/HaluEval/commit/d8126cebd13f9e00a17ec696e4dcc7fcab5cb9c9',
    uses: [
      {
        name: 'Davinci003',
        kind: 'third',
        date: '2023-10-23',
        by: 'Renmin University of China · Université de Montréal',
        url: 'https://arxiv.org/abs/2305.11747',
        note: [
          '原论文 v3 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  hans: {
    maintenance: [
      '原仓库提供诊断语料与预测样例，未查到启发式模板的修订记录。',
      'The original corpus and sample predictions are available. Template revisions remain unverified.',
    ],
    maintenanceUrl: 'https://github.com/tommccoy1/hans',
    uses: [
      {
        name: 'BERT',
        by: 'Johns Hopkins University · Brown University',
        kind: 'third',
        date: '2019-02-04',
        url: 'https://arxiv.org/pdf/1902.01007v1#page=5',
        note: [
          '原论文初版第 5 页 · 按不同句法启发式条件比较推断结果。',
          'Original paper v1, p. 5 · Inference results by syntactic heuristic.',
        ],
      },
    ],
  },
  hatexplain: {
    status: 'unknown',
    maintenance: [
      '仓库增加过原始标注文件。无法由文件变动判断现有标签是否仍在修订。',
      'History shows a raw annotation release. It does not establish continuing revisions to the labels.',
    ],
    maintenanceUrl: 'https://github.com/hate-alert/HateXplain/commits/HEAD/',
    updated: '2022-08-07',
    change: [
      '补充未经理由预处理的原始标注数据。',
      'Released raw annotations before rationale preprocessing.',
    ],
    links: {
      update: 'https://github.com/hate-alert/HateXplain/commit/e187726523230fae61bd19c6ec6ae6469685cd17',
    },
    uses: [
      {
        name: 'CNN-GRU',
        by: 'Mathew et al.',
        kind: 'third',
        date: '2022-04-12',
        url: 'https://arxiv.org/pdf/2012.10289v2#page=6',
        note: [
          '表 6 · LIME 配置，分类宏 F1 为 0.606',
          'Table 6 · LIME configuration, classification macro F1 0.606',
        ],
      },
    ],
  },
  healthbench: {
    maintenance: [
      'OpenAI 维护共用评测器。Professional 的评分选项可单独启用，原版样本不随之变更。',
      'OpenAI maintains the shared grader. Professional options are separate and do not imply changes to the original examples.',
    ],
    maintenanceUrl: 'https://github.com/openai/simple-evals/commit/496e4570446e9f0499a00557a231a440c446df76',
    status: 'active',
    updated: '2026-04-22',
    change: [
      '共享评测器增加自定义输入文件和可选长度校正，用于 Professional。',
      'The shared runner added custom input files and optional length adjustment for Professional.',
    ],
    links: {
      update: 'https://github.com/openai/simple-evals/commit/496e4570446e9f0499a00557a231a440c446df76',
    },
  },
  hellaswag: {
    maintenance: [
      '作者的数据页能看到训练、验证与测试分区。原 GitHub 项目不可访问，代码入口待复核。',
      "The author's data page lists train, validation and test splits. The original GitHub project was inaccessible. Recheck code access.",
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/Rowan/hellaswag',
    status: 'review',
    uses: [
      {
        name: 'OpenAI GPT',
        by: 'University of Washington · AI2',
        kind: 'third',
        date: '2019-05-19',
        url: 'https://arxiv.org/pdf/1905.07830v1#page=6',
        note: [
          '原论文初版第 6 页 · 文中比较场景续写选择的多种模型基线。',
          'Original paper v1, p. 6 · Comparison of models selecting scene continuations.',
        ],
      },
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: ['报告 v2 第 25 页 · 表 3 · 10-shot', 'Report v2, p. 25 · Table 3 · 10-shot'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'PaLM 2-L',
        by: 'Google',
        date: '2023-09-13',
        url: 'https://arxiv.org/pdf/2305.10403v3#page=11',
        note: ['报告 v3 第 11 页 · 表 2', 'Report v3, p. 11 · Table 2'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'Gemma 3 27B',
        by: 'Google DeepMind',
        date: '2025-03-25',
        url: 'https://arxiv.org/pdf/2503.19786v1#page=20',
        note: ['报告 v1 第 20 页 · 表 9', 'Report v1, p. 20 · Table 9'],
        objectType: 'model',
        kind: 'vendor',
        version: 'Base',
      },
    ],
  },
  hellobench: {
    maintenance: [
      '发布了生成结果与裁判输出，尚未确认写作任务或判分量表有后续修订。',
      'The authors shared generations and judge outputs. Later prompt or rubric revisions remain unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/Quehry/HelloBench',
    uses: [
      {
        name: 'GPT-4o-2024-08-06',
        kind: 'third',
        date: '2024-09-24',
        by: 'Beihang University · Shanghai AI Laboratory',
        url: 'https://arxiv.org/abs/2409.16191',
        note: [
          '原论文 v1 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  hle: {
    maintenance: [
      '原始 2,500 道题已定稿。Rolling 和 Diamond 的公告属于不同版本。',
      'The original 2,500 items were finalized. Rolling and Diamond announcements concern separate editions.',
    ],
    maintenanceUrl: 'https://lastexam.ai/',
    status: 'fixed',
    uses: [
      {
        name: 'OpenAI o1',
        by: 'Center for AI Safety · Scale AI',
        kind: 'third',
        date: '2025-01-24',
        url: 'https://arxiv.org/pdf/2501.14249v1#page=8',
        note: [
          '原论文初版第 8 页 · 初版报告的准确率和校准误差，早于 4 月定稿。',
          'Original paper v1, p. 8 · Accuracy and calibration error before the April question-set freeze.',
        ],
        benchmarkVersion: '2025-01',
      },
      {
        name: 'Tongyi DeepResearch',
        by: 'Alibaba · Tongyi Lab',
        date: '2026-05-18',
        url: 'https://arxiv.org/pdf/2510.24701v3#page=12',
        note: ['报告 v3 第 12 页 · 表 1 · 32.9', 'Report v3, p. 12 · Table 1 · 32.9'],
        objectType: 'agent',
        kind: 'vendor',
        version: '30B-A3B',
      },
      {
        name: 'ChatGPT agent',
        by: 'OpenAI',
        date: '2025-07-17',
        url: 'https://openai.com/index/introducing-chatgpt-agent/',
        note: [
          '驱动产品的模型在 HLE 上报告 pass@1 为 41.6%。',
          'The model behind the product achieved 41.6% pass@1 on HLE.',
        ],
        objectType: 'product',
        kind: 'vendor',
      },
      {
        name: 'Gemini Deep Research',
        by: 'Google',
        date: '2025-12-11',
        url: 'https://blog.google/innovation-and-ai/technology/developers-tools/deep-research-agent-gemini-api/',
        note: [
          '开发者发布页的 HLE 结果，使用 Deep Research 智能体。',
          'HLE results for the Deep Research agent in the developer announcement.',
        ],
        objectType: 'agent',
        kind: 'vendor',
      },
    ],
  },
  holisticbias: {
    maintenance: [
      '作者列出 v1.1 描述词和模板文件，计划更新没有具体日期。',
      'The authors list v1.1 descriptors and templates. Planned updates have no firm date.',
    ],
    maintenanceUrl: 'https://github.com/facebookresearch/ResponsibleNLP/tree/main/holistic_bias',
    uses: [
      {
        name: 'GPT-2',
        by: 'Meta AI',
        kind: 'third',
        date: '2022-05-18',
        url: 'https://arxiv.org/pdf/2205.09209v1#page=9',
        note: [
          '原论文初版第 9 页 · 按身份描述维度分析生成偏差。',
          'Original paper v1, p. 9 · Analysis of generation bias across identity descriptor axes.',
        ],
      },
    ],
  },
  hotpotqa: {
    maintenance: [
      '官网分别提供干扰段落和全维基设置，榜单日期只表示模型结果。',
      'The site separates distractor and full-wiki settings. The dates on the board refer to model results.',
    ],
    maintenanceUrl: 'https://hotpotqa.github.io/',
    links: { code: 'https://github.com/hotpotqa/hotpot' },
    uses: [
      {
        name: 'Clark–Gardner reader',
        by: 'CMU · Stanford · Mila',
        kind: 'third',
        date: '2018-09-25',
        url: 'https://arxiv.org/pdf/1809.09600v1#page=6',
        note: [
          '原论文初版第 6 页 · 基于 Clark 和 Gardner 阅读器实现多跳问答基线。',
          'Original paper v1, p. 6 · Multi-hop baseline adapted from the Clark and Gardner reader.',
        ],
      },
    ],
  },
  hpatches: {
    status: 'unknown',
    maintenance: [
      '项目曾修正数据下载脚本，未见题集或评测协议的持续维护承诺。',
      'The download script was repaired. Continued maintenance of the patches or evaluation protocol is unconfirmed.',
    ],
    maintenanceUrl:
      'https://github.com/hpatches/hpatches-benchmark/commit/596064b464ed7821e6ed5a9c6a45e88e3b65820d',
    updated: '2025-03-26',
    change: ['修复下载脚本中的资源地址。', 'Repaired resource URLs in the download script.'],
    links: {
      update:
        'https://github.com/hpatches/hpatches-benchmark/commit/596064b464ed7821e6ed5a9c6a45e88e3b65820d',
    },
  },
  'hps-v2': {
    updated: '2024-02-06',
    change: [
      '评分程序的默认版本由 HPS v2.0 调整为 v2.1。',
      'Changed the default evaluator from HPS v2.0 to v2.1.',
    ],
    links: { update: 'https://github.com/tgxs002/HPSv2/commit/82e7f38eaafe0a2151ad368aa52ea8949f15e70f' },
    maintenance: [
      '评分程序的默认版本由 HPS v2.0 调整为 v2.1。 未核实此后是否继续维护。',
      'Changed the default evaluator from HPS v2.0 to v2.1. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/tgxs002/HPSv2/commit/82e7f38eaafe0a2151ad368aa52ea8949f15e70f',
    uses: [
      {
        name: 'Stable Diffusion v1.4',
        kind: 'third',
        date: '2023-09-25',
        by: 'CUHK · CUHK Shenzhen · SenseTime · Shanghai Jiao Tong University',
        url: 'https://arxiv.org/abs/2306.09341',
        note: [
          '原论文 v2 表 7 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 7, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Seedream 3.0',
        by: 'ByteDance Seed',
        date: '2025-06-28',
        url: 'https://arxiv.org/pdf/2504.11346v3#page=10',
        note: ['报告 v3 第 10 页 · 表 1 · HPSv2', 'Report v3, p. 10 · Table 1 · HPSv2'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  human36m: {
    status: 'unknown',
    maintenance: [
      'Human3.6M 说明训练主体和采集条件。其他动捕集的发布未计为本数据更新。',
      'Human3.6M documents training subjects and recording conditions. Releases of other motion-capture datasets do not establish a revision here.',
    ],
    maintenanceUrl: 'https://vision.imar.ro/human3.6m/description.php',
  },
  humaneval: {
    maintenance: [
      'OpenAI 于 2026-10-16 明确弃用该仓库并停止维护。保留历史题目与执行器，今后不会提供支持。',
      'OpenAI deprecated the repository on 2026-10-16. The historical tasks and runner remain available without ongoing support.',
    ],
    maintenanceUrl: 'https://github.com/openai/human-eval/commit/c3d1b017ed41c910b56386952931d8d84b10a719',
    status: 'archived',
    updated: '2025-01-17',
    change: [
      '修复评测执行流程，把候选代码的运行逻辑提取为独立函数。',
      'Fixed the evaluator by moving candidate execution into a separate function.',
    ],
    links: { update: 'https://github.com/openai/human-eval/commit/37c4dd63798c3c9ba32fa69a2fb49c5e2c43a181' },
    uses: [
      {
        name: 'Qwen2.5-Coder-32B',
        by: 'Alibaba · Qwen',
        date: '2024-11-12',
        url: 'https://arxiv.org/pdf/2409.12186v3#page=11',
        note: ['报告 v3 第 11 页 · 表 5', 'Report v3, p. 11 · Table 5'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: ['报告 v2 第 25 页 · 表 3 · 0-shot', 'Report v2, p. 25 · Table 3 · 0-shot'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'Gemma 3 27B',
        by: 'Google DeepMind',
        date: '2025-03-25',
        url: 'https://arxiv.org/pdf/2503.19786v1#page=20',
        note: ['报告 v1 第 20 页 · 表 10', 'Report v1, p. 20 · Table 10'],
        objectType: 'model',
        kind: 'vendor',
        version: 'Base',
      },
    ],
  },
  ifeval: {
    maintenance: [
      '规则检查器被拆分为可调用库。综合仓库其他目录的变更不代表 IFEval 的更新。',
      'The rule checker was separated into a library. Other directories in this shared repository do not establish IFEval activity.',
    ],
    maintenanceUrl:
      'https://github.com/google-research/google-research/commit/fffe4ba23702c7e320a910f09153fd61be435c28',
    updated: '2025-03-24',
    change: [
      '将评测库从命令行入口拆出，可单独调用。',
      'Separated the evaluation library from the command-line entry point.',
    ],
    links: {
      update:
        'https://github.com/google-research/google-research/commit/fffe4ba23702c7e320a910f09153fd61be435c28',
    },
    uses: [
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=12',
        note: ['报告 v1 第 12 页 · 表 4', 'Report v1, p. 12 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'DeepSeek-V3',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=31',
        note: ['报告 v2 第 31 页 · 表 6 · Prompt Strict', 'Report v2, p. 31 · Table 6 · Prompt Strict'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'GLM-4.5',
        by: 'Z.ai',
        date: '2025-08-08',
        url: 'https://arxiv.org/pdf/2508.06471v1#page=17',
        note: ['报告 v1 第 17 页 · 表 6', 'Report v1, p. 17 · Table 6'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'ERNIE-4.5-300B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=38',
        note: ['文心 4.5 技术报告第 38 页表 5', 'ERNIE 4.5 Technical Report, p. 38, Table 5'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  illusionbench: {
    maintenance: [
      '仓库列出开放和闭源模型推理脚本，尚未确认视觉错觉题或参考答案有后续更新。',
      'Inference scripts cover both open and proprietary models. Later revisions to illusion items or answer keys are unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/mingZhang614/IllusionBench',
    uses: [
      {
        name: 'GPT-4o',
        kind: 'third',
        date: '2025-06-19',
        by: 'Shanghai Jiao Tong University',
        url: 'https://arxiv.org/abs/2501.00848',
        note: [
          '原论文 v2 表 II 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table II, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  imagereward: {
    updated: '2025-10-29',
    change: [
      '更新 BLIP 依赖导入，兼容较新版本的 Transformers。',
      'Adjusted BLIP imports for compatibility with newer Transformers releases.',
    ],
    links: {
      update: 'https://github.com/zai-org/ImageReward/commit/7937522b15349fc62879c9e27bbc71f7f8a0fd44',
    },
    maintenance: [
      '更新 BLIP 依赖导入，兼容较新版本的 Transformers。 未核实此后是否继续维护。',
      'Adjusted BLIP imports for compatibility with newer Transformers releases. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/zai-org/ImageReward/commit/7937522b15349fc62879c9e27bbc71f7f8a0fd44',
    uses: [
      {
        name: 'Stable Diffusion 2.1-base',
        kind: 'third',
        date: '2023-12-28',
        by: 'Tsinghua University · Zhipu AI · BUPT',
        url: 'https://arxiv.org/abs/2304.05977',
        note: [
          '原论文 v4 表 1 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v4, Table 1, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  imgedit: {
    updated: '2025-07-01',
    change: [
      '补充遗漏的 schemas.py 文件，完善运行所需的模块。',
      'Added the missing schemas.py module for evaluation.',
    ],
    links: {
      update: 'https://github.com/PKU-YuanGroup/ImgEdit/commit/86788e8ca39a773898c07068beae494627f87a41',
    },
    maintenance: [
      '补充遗漏的 schemas.py 文件，完善运行所需的模块。 未核实此后是否继续维护。',
      'Added the missing schemas.py module for evaluation. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/PKU-YuanGroup/ImgEdit/commit/86788e8ca39a773898c07068beae494627f87a41',
    uses: [
      {
        name: 'GPT-4o-Image',
        kind: 'third',
        date: '2025-05-26',
        by: 'Peking University Shenzhen · Peng Cheng Laboratory',
        url: 'https://arxiv.org/abs/2505.20275',
        note: [
          '原论文 v1 表 4 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 4, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  indommlu: {
    status: 'review',
    maintenance: [
      '托管端已不支持原数据脚本，需按作者仓库核对题目文件和读取方法。',
      'The hosted viewer no longer supports the original dataset script. Refer to the authors’ repository for files and loading.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/indolem/IndoMMLU',
    accessNote: [
      '论文结果对应 GitHub 的 data/indoMMLU.csv。清洗版另见 Hugging Face，可直接读取 CSV 核对选择题。',
      'The paper uses GitHub’s data/indoMMLU.csv. The cleaned version is separate on Hugging Face. Read the CSV directly to score choices.',
    ],
    accessUrl: 'https://github.com/fajri91/IndoMMLU/blob/main/README_EN.md',
    access: ['self', 'offline'],
    updated: '2023-10-10',
    change: [
      '清洗版脚本先将年级转为字符串，修正混合类型读取。',
      'The cleaned-edition loader now converts mixed grade values to strings before parsing.',
    ],
    links: {
      update:
        'https://huggingface.co/datasets/indolem/IndoMMLU/commit/7c60dd3b845f1efd2baaa837f723c4328a897677',
      code: 'https://github.com/fajri91/IndoMMLU/blob/main/README_EN.md',
      data: 'https://github.com/fajri91/IndoMMLU/tree/main/data',
    },
    uses: [
      {
        name: 'GPT-3.5',
        by: 'Koto et al.',
        kind: 'third',
        date: '2023-10-21',
        url: 'https://arxiv.org/pdf/2310.04928v2#page=6',
        note: [
          '表 3 · 零样本，跨学科平均准确率 53.2%',
          'Table 3 · Zero-shot average accuracy across subjects 53.2%',
        ],
      },
      {
        name: 'Qwen2.5-72B-Instruct',
        by: 'Alibaba · Qwen',
        date: '2025-01-03',
        url: 'https://arxiv.org/pdf/2412.15115v2#page=15',
        note: ['报告 v2 第 15 页 · 表 13', 'Report v2, p. 15 · Table 13'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  infographicvqa: {
    status: 'fixed',
    maintenance: [
      '锁定主办方定义的 2021 年挑战任务 3，题集和评测说明按该届发布。',
      'The organizers identify this dataset and protocol as task 3 of the 2021 challenge.',
    ],
    maintenanceUrl: 'https://www.docvqa.org/datasets/infographicvqa',
    uses: [
      {
        name: 'LayoutLM',
        by: 'Mathew et al.',
        kind: 'third',
        date: '2021-08-22',
        url: 'https://arxiv.org/pdf/2104.12756#page=7',
        note: [
          '表 6 · 在不同输入配置下比较信息图问答',
          'Table 6 · Infographic QA under different input configurations',
        ],
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · InfoVQA test · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · InfoVQA test · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=13',
        note: ['报告 v1 第 13 页 · 表 5 · InfoVQA test', 'Report v1, p. 13 · Table 5 · InfoVQA test'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: ['报告 v2 第 12 页 · 表 4 · InfoVQA test', 'Report v2, p. 12 · Table 4 · InfoVQA test'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  intercode: {
    maintenance: [
      '项目变更日志记录了交互环境扩充，后续维护频率未核实。',
      'The changelog records new interactive environments. Future maintenance cadence is unverified.',
    ],
    maintenanceUrl: 'https://github.com/princeton-nlp/intercode/blob/master/CHANGELOG.md',
    updated: '2023-10-19',
    change: [
      '1.0.2 新增支持仓库任务的 IC-SWE-bench 交互环境。',
      'Version 1.0.2 introduced IC-SWE-bench, an interactive repository task environment.',
    ],
    links: { update: 'https://github.com/princeton-nlp/intercode/blob/master/CHANGELOG.md' },
    uses: [
      {
        name: 'GPT-4',
        by: 'Princeton University',
        kind: 'third',
        date: '2023-06-26',
        url: 'https://arxiv.org/pdf/2306.14898v1#page=7',
        note: [
          '原论文初版第 7 页 · 表 2 对比 InterCode-SQL 单轮及多轮任务成功率。',
          'Original paper v1, p. 7 · Table 2 compares single- and multi-turn InterCode-SQL success.',
        ],
      },
    ],
  },
  jaquad: {
    status: 'review',
    maintenance: [
      '官方卡注明测试集尚未公开，托管端也提示不再支持 JaQuAD.py 脚本。需核对本地加载方式。',
      'The test split is withheld and the host no longer supports the JaQuAD.py loader. Verify the local loading method.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/SkelterLabsInc/JaQuAD',
    updated: '2022-02-03',
    change: [
      '加载脚本移除未使用字段，读取结构随之调整。',
      'Removed an unused field from the loader and adjusted its record structure.',
    ],
    links: {
      update:
        'https://huggingface.co/datasets/SkelterLabsInc/JaQuAD/commit/8331f752b38576f5188c2e8cbb284e5e36a0debc',
    },
    uses: [
      {
        name: 'BERT-Japanese',
        by: 'So et al.',
        kind: 'third',
        date: '2022-02-03',
        url: 'https://arxiv.org/pdf/2202.01764v1#page=7',
        note: [
          '表 6 · 基础版在测试集 F1 78.92，EM 63.38',
          'Table 6 · Base model, test F1 78.92 and EM 63.38',
        ],
      },
    ],
  },
  jdocqa: {
    status: 'unknown',
    maintenance: [
      '作者提供标注并指向 LLM-jp 的评测实现，没有给出题集修订日。',
      'The authors provide annotations and point to LLM-jp evaluation code. No question revision date is given.',
    ],
    maintenanceUrl: 'https://github.com/mizuumi/JDocQA',
    accessNote: [
      '下载 CC BY-SA 4.0 标注，按 LLM-jp 的评测实现准备文档。原始 PDF 的权利须分别核对。',
      'Download CC BY-SA 4.0 annotations and prepare documents for the LLM-jp evaluator. Check each source PDF’s rights separately.',
    ],
    accessUrl: 'https://github.com/mizuumi/JDocQA',
    access: ['partial', 'self'],
    links: { code: 'https://github.com/llm-jp/llm-jp-eval-mm', data: 'https://github.com/mizuumi/JDocQA' },
    uses: [
      {
        name: 'GPT-4',
        by: 'Onami & Kurita',
        kind: 'third',
        date: '2024-03-28',
        url: 'https://arxiv.org/pdf/2403.19454#page=6',
        note: ['表 4 · 日本文档问答，零样本设置', 'Table 4 · Zero-shot Japanese document QA'],
      },
      {
        name: 'GPT-3.5 Turbo 16k',
        by: 'Onami & Kurita',
        kind: 'third',
        date: '2024-03-28',
        url: 'https://arxiv.org/pdf/2403.19454#page=6',
        note: [
          '表 4 · 零样本，分题型与加权平均报告',
          'Table 4 · Zero shot, per-type results and weighted average',
        ],
      },
    ],
  },
  kmmlu: {
    status: 'unknown',
    maintenance: [
      '数据卡给出 45 学科及训练、验证和测试样本统计，不足以确认后续更新安排。',
      'The card specifies 45 subjects and train, validation and test counts. A revision plan remains unconfirmed.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/HAERAE-HUB/KMMLU',
    uses: [
      {
        name: 'Qwen-72B',
        by: 'Son et al.',
        kind: 'third',
        date: '2024-06-06',
        url: 'https://arxiv.org/pdf/2402.11548v2#page=7',
        note: ['表 3 · 5-shot Direct，平均准确率 50.83%', 'Table 3 · 5-shot Direct, average accuracy 50.83%'],
      },
      {
        name: 'Llama 2 70B',
        by: 'Son et al.',
        kind: 'third',
        date: '2024-06-06',
        url: 'https://arxiv.org/pdf/2402.11548v2#page=7',
        note: ['表 3 · 5-shot Direct，平均准确率 40.28%', 'Table 3 · 5-shot Direct, average accuracy 40.28%'],
      },
      {
        name: 'Qwen2.5-72B-Instruct',
        by: 'Alibaba · Qwen',
        date: '2025-01-03',
        url: 'https://arxiv.org/pdf/2412.15115v2#page=15',
        note: ['报告 v2 第 15 页 · 表 13', 'Report v2, p. 15 · Table 13'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  korquad: {
    status: 'fixed',
    maintenance: [
      '原 2.0 版有专用评分器。现有下载链接指向 2.1，官方说明只修正了 HTML 标签属性处理。',
      'The original 2.0 scorer is available. Download links now point to 2.1, which corrects HTML attribute handling.',
    ],
    maintenanceUrl: 'https://korquad.github.io/',
    accessNote: [
      '官方公开 2.0 评分器，下载区当前指向修复后的 2.1 训练及开发数据。复现原版需核对 HTML 处理。',
      'The official 2.0 scorer remains available. Download links point to corrected 2.1 training and development data. Check HTML handling before replicating 2.0.',
    ],
    accessUrl: 'https://korquad.github.io/',
    access: ['self', 'partial'],
    updated: '2019-10-18',
    change: [
      '修复 2.0 评分器合并多份数据文件时的列表方法拼写错误。',
      'Fixed a misspelled list method when the 2.0 scorer combines several data files.',
    ],
    links: {
      update: 'https://github.com/korquad/korquad.github.io/commit/2b9de1527c6429bc2453f983c638aaf297e4460b',
      code: 'https://korquad.github.io/dataset/KorQuAD_2.0/evaluate-2.0.py',
    },
  },
  'kvasir-seg': {
    status: 'unknown',
    maintenance: [
      'Simula 只标页面更新月份，未列出对应图像或掩码改动。数据版本日期未确认。',
      'Simula dates the page without specifying changes to images or masks. The dataset revision date remains unconfirmed.',
    ],
    maintenanceUrl: 'https://datasets.simula.no/kvasir-seg/',
  },
  lambada: {
    status: 'fixed',
    maintenance: [
      '原作者在 Zenodo 提供可按校验值锁定的 v1。预测末词时应固定原始分区。',
      'Zenodo hosts the authors’ checksummed v1. Keep the original split for final-word prediction.',
    ],
    maintenanceUrl: 'https://zenodo.org/records/2630551',
    accessNote: [
      '从 Zenodo 获取原始 v1 归档，按开发与测试分区预测故事末词。',
      'Get the original v1 archive on Zenodo. Predict the last word using the supplied development and test splits.',
    ],
    accessUrl: 'https://zenodo.org/records/2630551',
    access: ['self', 'offline'],
    links: { data: 'https://zenodo.org/records/2630551' },
    uses: [
      {
        name: 'Memory Network',
        by: 'Paperno et al.',
        kind: 'third',
        date: '2016-06-20',
        url: 'https://arxiv.org/pdf/1606.06031v1#page=8',
        note: [
          '表 1 · 比较原始 LAMBADA 和对照语料上的末词预测',
          'Table 1 · Final-word prediction on original LAMBADA and control passages',
        ],
      },
      {
        name: 'PaLM 2-L',
        by: 'Google',
        date: '2023-09-13',
        url: 'https://arxiv.org/pdf/2305.10403v3#page=11',
        note: ['报告 v3 第 11 页 · 表 2', 'Report v3, p. 11 · Table 2'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  lcsts: {
    links: { docs: 'https://icrc.hitsz.edu.cn/info/1037/1141.htm' },
    maintenance: [
      '哈工大深圳保留微博摘要语料申请说明，页面未提供后续语料变更日志。',
      'HIT Shenzhen retains corpus request instructions without a later change log for the Weibo summaries.',
    ],
    maintenanceUrl: 'https://icrc.hitsz.edu.cn/info/1037/1141.htm',
    access: ['apply'],
    accessNote: [
      '按哈工大深圳的说明填写表格并邮件申请，限定获批研究团队使用。商用需要另行许可。',
      'HIT Shenzhen requests an application form by email. Use is limited to approved research teams and commercial use requires separate permission.',
    ],
    accessUrl: 'https://icrc.hitsz.edu.cn/info/1037/1141.htm',
    uses: [
      {
        name: 'RNN context (LCSTS)',
        kind: 'third',
        date: '2016-02-19',
        by: 'Harbin Institute of Technology Shenzhen',
        url: 'https://arxiv.org/abs/1506.05865',
        note: [
          '原论文 v4 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v4, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'ERNIE 3.0',
        by: 'Baidu',
        date: '2021-07-05',
        url: 'https://arxiv.org/pdf/2107.02137v1#page=12',
        note: ['报告 v1 第 12 页 · 表 4 · ROUGE-L 48.46', 'Report v1, p. 12 · Table 4 · ROUGE-L 48.46'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
    requirements: [
      '固定输入范围、生成长度和预处理，中文需统一分词。',
      'Pin input scope, output length and preprocessing. Standardize segmentation for Chinese.',
    ],
  },
  livecodebench: {
    maintenance: [
      '项目公布了连续多版题集和判题器修正。题目采集窗口不能直接当作发布日期。',
      'Successive releases and checker fixes are documented. Problem collection windows do not establish release dates.',
    ],
    maintenanceUrl: 'https://github.com/LiveCodeBench/LiveCodeBench',
    status: 'active',
    uses: [
      {
        name: 'Gemini Pro',
        by: 'UC Berkeley · MIT · Cornell',
        kind: 'third',
        date: '2024-03-12',
        url: 'https://arxiv.org/pdf/2403.07974v1#page=40',
        note: [
          '原论文初版第 40 页 · 表 3 的代码生成分项，按难度列出成绩。',
          'Original paper v1, p. 40 · Code generation by difficulty in Table 3.',
        ],
      },
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: ['报告 v2 第 12 页 · 表 4', 'Report v2, p. 12 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: 'v6',
      },
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: ['报告 v2 第 25 页 · 表 3 · Base', 'Report v2, p. 25 · Table 3 · Base'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'DeepSeek-V3',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=31',
        note: ['报告 v2 第 31 页 · 表 6', 'Report v2, p. 31 · Table 6'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'ERNIE-4.5-300B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=38',
        note: ['文心 4.5 技术报告第 38 页表 5', 'ERNIE 4.5 Technical Report, p. 38, Table 5'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  locomo: {
    maintenance: [
      '作者提供多会话数据与评测脚本，未核实持续更新计划。',
      'The authors publish multi-session data and evaluation scripts. An ongoing revision schedule is unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/snap-research/locomo',
    uses: [
      {
        name: 'GPT-3.5 Turbo',
        by: 'UNC Chapel Hill · USC · Snap',
        kind: 'third',
        date: '2024-02-27',
        url: 'https://arxiv.org/pdf/2402.17753v1#page=7',
        note: [
          '原论文初版第 7 页 · 长程对话记忆问答，表中上下文为 4,096。',
          'Original paper v1, p. 7 · Long-term conversation QA with a listed 4,096 context window.',
        ],
      },
    ],
  },
  logiqa: {
    updated: '2020-11-25',
    change: [
      '补充中文验证分区 zh_eval.txt，应与测试题分开使用。',
      'Added the Chinese development split zh_eval.txt. Keep it separate from the test set.',
    ],
    links: {
      update: 'https://github.com/lgw863/LogiQA-dataset/commit/cb8a7ec1b45a119fff6f7f1608a3c8586d31e213',
    },
    maintenance: [
      '补充中文验证分区 zh_eval.txt，应与测试题分开使用。 未核实此后是否继续维护。',
      'Added the Chinese development split zh_eval.txt. Keep it separate from the test set. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/lgw863/LogiQA-dataset/commit/cb8a7ec1b45a119fff6f7f1608a3c8586d31e213',
    uses: [
      {
        name: 'RoBERTa (LogiQA)',
        kind: 'third',
        date: '2020-07-16',
        by: 'Fudan University · Westlake University',
        url: 'https://arxiv.org/abs/2007.08124',
        note: [
          '原论文 v1 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  'longbench-write': {
    maintenance: [
      'LongWriter 后续修改涉及训练和 AgentWrite，未核实 LongBench-Write 的写作题或评分标准有同步变更。',
      'Later work on LongWriter training and AgentWrite does not confirm changes to LongBench-Write prompts or scoring.',
    ],
    maintenanceUrl: 'https://github.com/THUDM/LongWriter',
    uses: [
      {
        name: 'GPT-4o mini',
        kind: 'third',
        date: '2024-08-13',
        by: 'Tsinghua University · Zhipu AI',
        url: 'https://arxiv.org/abs/2408.07055',
        note: [
          '原论文 v1 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  longfact: {
    status: 'unknown',
    maintenance: [
      '官方仓库分别提供 LongFact 提示和 SAFE 评分器，未说明持续更新周期。',
      'The official release separates LongFact prompts from the SAFE evaluator. No maintenance schedule is given.',
    ],
    maintenanceUrl: 'https://github.com/google-deepmind/long-form-factuality',
    uses: [
      {
        name: 'GPT-4 Turbo',
        by: 'Wei et al.',
        kind: 'third',
        date: '2024-11-07',
        url: 'https://arxiv.org/pdf/2403.18802v4#page=8',
        note: [
          '表 2 · LongFact-Objects 随机抽取 250 条提示',
          'Table 2 · 250 randomly sampled LongFact-Objects prompts',
        ],
      },
      {
        name: 'Claude 3 Opus',
        by: 'Wei et al.',
        kind: 'third',
        date: '2024-11-07',
        url: 'https://arxiv.org/pdf/2403.18802v4#page=8',
        note: [
          '表 2 · LongFact-Objects 的 250 条提示，按事实陈述评分',
          'Table 2 · Statement-level scoring on 250 LongFact-Objects prompts',
        ],
      },
    ],
  },
  longmemeval: {
    maintenance: [
      '项目在清理历史会话后，于 2026-05 公告了面向智能体记忆的 V2。此处保留原助手任务。',
      'After cleaning session histories, the team announced an agent-focused V2 in 2026-05. This entry covers the original assistant task.',
    ],
    maintenanceUrl: 'https://github.com/xiaowu0162/LongMemEval',
    status: 'active',
    updated: '2025-09',
    change: [
      '原版清理可能干扰答案正确性判断的历史会话。',
      'The original edition removed interference from earlier conversation histories.',
    ],
    links: { update: 'https://github.com/xiaowu0162/LongMemEval' },
    uses: [
      {
        name: 'Llama 3.1 8B Instruct',
        by: 'UCLA · Tencent AI Lab Seattle · UC San Diego',
        kind: 'third',
        date: '2024-10-14',
        url: 'https://arxiv.org/pdf/2410.10813v1#page=7',
        note: [
          '原论文初版第 7 页 · 评估助手的跨会话记忆，使用论文初版分区。',
          'Original paper v1, p. 7 · Cross-session memory in the original study.',
        ],
      },
    ],
  },
  lrs2: {
    status: 'fixed',
    maintenance: [
      '官方为 LRS2 数据包和四个划分分别列出 MD5。固定文件可按校验值核对，BBC 授权另行申请。',
      'The LRS2 archive and four file lists have separate MD5 checksums. Check the snapshot by hash and request BBC access separately.',
    ],
    maintenanceUrl: 'https://www.robots.ox.ac.uk/~vgg/data/lip_reading/lrs2.html',
  },
  'lv-eval': {
    maintenance: [
      '仓库更新了长文本模型结果图，未见与之对应的题目或指标修改记录。',
      'The repository refreshed long-context result figures. No corresponding question or metric change was identified.',
    ],
    maintenanceUrl: 'https://github.com/infinigence/LVEval',
    uses: [
      {
        name: 'Qwen2.5-72B-Instruct',
        by: 'Alibaba · Qwen',
        date: '2025-01-03',
        url: 'https://arxiv.org/pdf/2412.15115v2#page=17',
        note: ['报告 v2 第 17 页 · 表 17', 'Report v2, p. 17 · Table 17'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  m2met: {
    maintenance: [
      'AliMeeting 页面保留比赛说明。声道处理脚本的清理未证明说话人标注有调整。',
      'AliMeeting retains challenge instructions. Channel-script cleanup does not establish changes to speaker labels.',
    ],
    maintenanceUrl: 'https://github.com/yufan-aslp/AliMeeting',
    uses: [
      {
        name: 'ConformerD',
        kind: 'third',
        date: '2022-02-25',
        by: 'Alibaba Speech Lab · Beijing Shell Shell Technology',
        url: 'https://arxiv.org/abs/2110.07393',
        note: [
          '原论文 v3 表 4 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 4, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  'magicdata-ramc': {
    updated: '2022-09-13',
    change: [
      '关键词检测任务补充测试词表与参考文件，不涉及 ASR 转写改标。',
      'Added a keyword list and references for keyword spotting. This does not indicate revised ASR transcripts.',
    ],
    links: {
      update: 'https://github.com/MagicHub-io/MagicData-RAMC/commit/ba5cfd5825c6d300f735852e015f60a9de3495c6',
    },
    maintenance: [
      '关键词检测任务补充测试词表与参考文件，不涉及 ASR 转写改标。 未核实此后是否继续维护。',
      'Added a keyword list and references for keyword spotting. This does not indicate revised ASR transcripts. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/MagicHub-io/MagicData-RAMC/commit/ba5cfd5825c6d300f735852e015f60a9de3495c6',
    uses: [
      {
        name: 'LAS-Conformer',
        kind: 'third',
        date: '2022-03-31',
        by: 'Institute of Acoustics CAS · Magic Data · Shanghai Jiao Tong University',
        url: 'https://arxiv.org/abs/2203.16844',
        note: [
          '原论文 v1 表 6 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 6, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  masakhanews: {
    status: 'unknown',
    maintenance: [
      '官方脚本曾将验证集读作测试集。复现实验应使用修复后的 sklearn 脚本。',
      'An earlier baseline read development data as test data. Reproduce with the corrected sklearn script.',
    ],
    maintenanceUrl:
      'https://github.com/masakhane-io/masakhane-news/commit/2eb38063584d56cde36de61afe5c32bd1237a2bf',
    updated: '2023-04-27',
    change: [
      '修复 sklearn 基线把 dev.tsv 当作测试集读取的错误。',
      'Fixed the sklearn baseline to read test.tsv instead of dev.tsv for testing.',
    ],
    links: {
      update:
        'https://github.com/masakhane-io/masakhane-news/commit/832ae4d73d4b924c4a89dcf5df08f948784fc5f8',
    },
    uses: [
      {
        name: 'XLM-R Base',
        by: 'Adelani et al.',
        kind: 'third',
        date: '2023-09-20',
        url: 'https://arxiv.org/pdf/2304.09972v2#page=6',
        note: [
          '表 3 · 270M 参数，五次运行的加权 F1',
          'Table 3 · 270M parameters, weighted F1 averaged over five runs',
        ],
      },
    ],
  },
  masakhapos: {
    status: 'active',
    maintenance: [
      '维护者合入实验代码的导入修复。该修复涉及运行兼容性，词性标签未因此变更。',
      'The team merged an import fix for the experimental code. It addresses compatibility and leaves POS labels unchanged.',
    ],
    maintenanceUrl:
      'https://github.com/masakhane-io/masakhane-pos/commit/376f4161f0425584d4bd7664122b56fa026926d3',
    updated: '2025-06-25',
    change: ['修复 train_pos.py 中的导入和加载问题。', 'Fixed import and loading issues in train_pos.py.'],
    links: {
      update: 'https://github.com/masakhane-io/masakhane-pos/commit/376f4161f0425584d4bd7664122b56fa026926d3',
    },
    uses: [
      {
        name: 'XLM-R Large',
        by: 'Dione et al.',
        kind: 'third',
        date: '2023-07',
        url: 'https://aclanthology.org/2023.acl-long.609.pdf#page=6',
        note: [
          '表 2 · 550M 参数，五次运行的词性标注准确率',
          'Table 2 · 550M parameters, POS accuracy over five runs',
        ],
      },
    ],
  },
  math: {
    maintenance: [
      '原仓库现指向公开镜像，镜像仅列一个分区。复现成绩前需核对原始训练与测试划分。',
      'The repository now points to a public mirror with a single split. Recover the original train/test partition before reproducing scores.',
    ],
    maintenanceUrl: 'https://github.com/hendrycks/math',
    status: 'review',
    access: ['self', 'offline'],
    accessNote: [
      '原仓库链接到有 12,500 道题和解答的镜像。可在本地核对答案，镜像的单一分区不能直接复现原始测试成绩。',
      'The repository links to a 12,500-item mirror with solutions. Local answer checks are possible, but the single split cannot reproduce original test scores directly.',
    ],
    accessUrl: 'https://huggingface.co/datasets/qwedsacf/competition_math',
    links: { data: 'https://huggingface.co/datasets/qwedsacf/competition_math' },
    uses: [
      {
        name: 'GPT-3 (175B)',
        by: 'UC Berkeley · University of Chicago',
        kind: 'third',
        date: '2021-03-05',
        url: 'https://arxiv.org/pdf/2103.03874v1#page=5',
        note: [
          '原论文初版第 5 页 · 表 2 按竞赛数学分科报告少样本结果。',
          'Original paper v1, p. 5 · Table 2 gives few-shot results by mathematics subject.',
        ],
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=12',
        note: ['报告 v1 第 12 页 · 表 4', 'Report v1, p. 12 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: ['报告 v2 第 25 页 · 表 3 · 4-shot', 'Report v2, p. 25 · Table 3 · 4-shot'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'DeepSeek-V3',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=31',
        note: ['报告 v2 第 31 页 · 表 6', 'Report v2, p. 31 · Table 6'],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: 'MATH-500',
        family: 'deepseek-v3',
      },
      {
        name: 'Gemma 3 27B',
        by: 'Google DeepMind',
        date: '2025-03-25',
        url: 'https://arxiv.org/pdf/2503.19786v1#page=20',
        note: ['报告 v1 第 20 页 · 表 10', 'Report v1, p. 20 · Table 10'],
        objectType: 'model',
        kind: 'vendor',
        version: 'Base',
      },
      {
        name: 'ERNIE-4.5-300B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=38',
        note: ['文心 4.5 技术报告第 38 页表 5', 'ERNIE 4.5 Technical Report, p. 38, Table 5'],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: 'MATH-500',
      },
    ],
  },
  mathqa: {
    maintenance: [
      '项目页保留问题和操作序列标注，未确认近期题集变动。',
      'The project lists questions and operation annotations. Recent dataset changes remain unverified.',
    ],
    maintenanceUrl: 'https://math-qa.github.io/',
    uses: [
      {
        name: 'GPT-3 (175B)',
        by: 'Arizona State University · AI2 et al.',
        kind: 'third',
        date: '2022-10-31',
        url: 'https://arxiv.org/pdf/2210.17517v1#page=33',
        note: [
          'Līla · 第 33 页 · 表 18，按 Līla 的分组设置测试 MathQA 多个子领域。',
          'Līla, p. 33 · Table 18 reports multiple MathQA subsets under the Līla protocol.',
        ],
      },
    ],
  },
  mathverse: {
    maintenance: [
      '已核实工具集接入，其后模型成绩变化未证明图文数学题更新。',
      'Toolkit integration is documented. Later model results do not establish revisions to the visual math items.',
    ],
    maintenanceUrl: 'https://github.com/ZrrSkywalker/MathVerse',
    uses: [
      {
        name: 'LLaVA-1.5',
        kind: 'third',
        date: '2024-08-18',
        by: 'Shanghai AI Laboratory · CUHK',
        url: 'https://arxiv.org/abs/2403.14624',
        note: [
          '原论文 v2 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · mini · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · mini · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=11',
        note: ['报告 v1 第 11 页 · 表 3 · mini', 'Report v1, p. 11 · Table 3 · mini'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
    ],
  },
  mathvision: {
    updated: '2026-11-29',
    change: [
      '将测试题 21、338、691、1826 的答案与 Hugging Face 版同步，同日另有勘误。',
      'Synchronized test answers 21, 338, 691 and 1826 with Hugging Face following further same-day corrections.',
    ],
    links: {
      code: 'https://github.com/MathVision-CUHK/MATH-V',
      update: 'https://github.com/mathllm/MATH-V/commit/96ba562222af7a3206b6c3cdd0cd63df1e963971',
    },
    status: 'active',
    maintenance: [
      '将测试题 21、338、691、1826 的答案与 Hugging Face 版同步，同日另有勘误。',
      'Synchronized test answers 21, 338, 691 and 1826 with Hugging Face following further same-day corrections.',
    ],
    maintenanceUrl: 'https://github.com/mathllm/MATH-V/commit/96ba562222af7a3206b6c3cdd0cd63df1e963971',
    uses: [
      {
        name: 'Qwen-VL-Plus',
        kind: 'third',
        date: '2024-02-22',
        by: 'CUHK · Shanghai AI Laboratory · SenseTime',
        url: 'https://arxiv.org/abs/2402.14804',
        note: [
          '原论文 v1 表 4 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 4, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=11',
        note: ['报告 v1 第 11 页 · 表 3', 'Report v1, p. 11 · Table 3'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: ['报告 v2 第 12 页 · 表 4', 'Report v2, p. 12 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  mathvista: {
    maintenance: [
      '2026-07-27 的公告只增加社区评测工具入口，未说明官方题目或评分方式改变。',
      'The 2026-07-27 notice adds community evaluation tooling without announcing a change to items or official grading.',
    ],
    maintenanceUrl: 'https://github.com/lupantech/MathVista',
    uses: [
      {
        name: 'Bard',
        by: 'UCLA · University of Washington · Microsoft Research',
        kind: 'third',
        date: '2023-10-03',
        url: 'https://arxiv.org/pdf/2310.02255v1#page=7',
        note: [
          '原论文初版第 7 页 · 多模态 Bard 在论文初版报告 34.8%。',
          'Original paper v1, p. 7 · The original study reports 34.8% for multimodal Bard.',
        ],
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · mini · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · mini · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=11',
        note: ['报告 v1 第 11 页 · 表 3 · mini', 'Report v1, p. 11 · Table 3 · mini'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'ERNIE-4.5-VL-424B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=40',
        note: ['文心 4.5 技术报告第 40 页表 7', 'ERNIE 4.5 Technical Report, p. 40, Table 7'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  mbpp: {
    maintenance: [
      'Google 同时提供原始与清理后的文件，两份数据需分开报告。未核实近期变更。',
      'Google supplies original and sanitized files. Keep their results separate. Recent changes remain unverified.',
    ],
    maintenanceUrl: 'https://github.com/google-research/google-research/tree/master/mbpp',
    uses: [
      {
        name: 'Davinci Codex',
        by: 'Google Research',
        kind: 'third',
        date: '2022-04-05',
        url: 'https://arxiv.org/pdf/2204.02311v1#page=24',
        note: [
          'PaLM · 第 24 页 · 研究者自测 Davinci Codex，3-shot，pass@1 为 50.4%。',
          'PaLM, p. 24 · The authors measured 50.4% pass@1 for Davinci Codex with three shots.',
        ],
      },
      {
        name: 'Qwen2.5-Coder-32B',
        by: 'Alibaba · Qwen',
        date: '2024-11-12',
        url: 'https://arxiv.org/pdf/2409.12186v3#page=11',
        note: ['报告 v3 第 11 页 · 表 5', 'Report v3, p. 11 · Table 5'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: ['报告 v2 第 25 页 · 表 3 · 3-shot', 'Report v2, p. 25 · Table 3 · 3-shot'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
    ],
  },
  medmentions: {
    maintenance: [
      '项目仓库已于 2025-08-21 归档为只读。归档范围仅限该仓库，数据使用条件另查。',
      'The project repository was archived on 2025-08-21 and is read-only. Check data availability and terms separately.',
    ],
    maintenanceUrl: 'https://github.com/chanzuckerberg/MedMentions',
    status: 'archived',
    uses: [
      {
        name: 'TaggerOne',
        by: 'Chan Zuckerberg Initiative',
        kind: 'third',
        date: '2019-02-25',
        url: 'https://arxiv.org/pdf/1902.09476v1#page=10',
        note: [
          '原论文初版第 10 页 · 表 7 报告 ST21pv 分区的实体链接指标。',
          'Original paper v1, p. 10 · Table 7 gives entity linking metrics on ST21pv.',
        ],
      },
    ],
  },
  medqa: {
    maintenance: [
      '项目列出各考试分区和教材，未确认后续考试题修订。',
      'The project lists regional exams and textbooks. Later question revisions are unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/jind11/MedQA',
    uses: [
      {
        name: 'BERT-large',
        by: 'MIT · Huazhong University of Science and Technology',
        kind: 'third',
        date: '2020-09-28',
        url: 'https://arxiv.org/pdf/2009.13081v1#page=6',
        note: [
          '原论文初版第 6 页 · 分考试设置报告医学选择题的成绩。',
          'Original paper v1, p. 6 · Medical multiple-choice performance by examination setting.',
        ],
      },
      {
        name: 'GPT-4o',
        by: 'OpenAI',
        date: '2024-10-25',
        url: 'https://arxiv.org/pdf/2410.21276v1#page=21',
        note: [
          '报告 v1 第 21 页 · 表 7 · USMLE / Taiwan / Mainland China · 0-shot / 5-shot',
          'Report v1, p. 21 · Table 7 · USMLE / Taiwan / Mainland China · 0-shot / 5-shot',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  'melting-pot': {
    status: 'active',
    maintenance: [
      '项目明确计划继续维护并扩展社会互动情境，环境和策略代码仍有行为修复。',
      'The team explicitly plans continued support and new social scenarios, with behavioral fixes to the environment and policies.',
    ],
    maintenanceUrl: 'https://github.com/google-deepmind/meltingpot',
    updated: '2026-10-13',
    change: [
      '修复 RespondToPrevious 策略，让开局动作只采样一次。',
      'Fixed RespondToPrevious to sample the opening action only once.',
    ],
    links: {
      update: 'https://github.com/google-deepmind/meltingpot/commit/bc456f694a08dc6c4019fa9ca2fee1caaa2f4928',
    },
  },
  mind2web: {
    maintenance: [
      '官方曾修订离线评分脚本。多模态和在线任务是另外的评测设置。',
      'The offline evaluation script was revised. Multimodal and online tasks have distinct settings.',
    ],
    maintenanceUrl: 'https://raw.githubusercontent.com/OSU-NLP-Group/Mind2Web/main/README.md',
    updated: '2023-10-30',
    change: [
      '评分脚本补充论文采用的宏平均准确率。',
      'The scorer added macro-averaged accuracy as reported in the paper.',
    ],
    links: { update: 'https://raw.githubusercontent.com/OSU-NLP-Group/Mind2Web/main/README.md' },
    uses: [
      {
        name: 'GPT-3.5',
        by: 'Ohio State University',
        kind: 'third',
        date: '2023-06-09',
        url: 'https://arxiv.org/pdf/2306.06070v1#page=7',
        note: [
          '原论文初版第 7 页 · 对照跨任务和跨网站的元素选择与步骤成功率。',
          'Original paper v1, p. 7 · Element selection and step success across tasks and sites.',
        ],
      },
    ],
  },
  minif2f: {
    maintenance: [
      '项目仓库已于 2026-05-29 归档为只读。归档范围仅限该仓库，数据使用条件另查。 原仓库按版本冻结命题集合。',
      'The project repository was archived on 2026-05-29 and is read-only. Check data availability and terms separately. Each published version fixes the set of statements.',
    ],
    maintenanceUrl: 'https://github.com/openai/miniF2F',
    status: 'archived',
    uses: [
      {
        name: 'GPT-4 Turbo',
        by: 'HKUST · UIUC',
        kind: 'third',
        date: '2024-07-03',
        url: 'https://arxiv.org/pdf/2407.03203v1#page=6',
        note: [
          'TheoremLlama · 第 6 页 · 表 1，Lean 4 整体证明生成，分别报告验证集和测试集。',
          'TheoremLlama, p. 6 · Table 1 reports Lean 4 whole-proof generation on validation and test data.',
        ],
      },
    ],
  },
  'mle-bench': {
    maintenance: [
      '2026-04-24 公告暂停接收新成绩，已知问题拟在后继版本批量修复。',
      'The 2026-04-24 notice pauses leaderboard submissions. The team plans to batch known fixes in a later version.',
    ],
    maintenanceUrl: 'https://github.com/openai/mle-bench',
    status: 'review',
    access: ['self', 'closed'],
    accessNote: [
      '可本地自测。官方 2026-04-24 公告暂停接收新榜单成绩。',
      'Local evaluation is available. A 2026-04-24 notice paused new leaderboard submissions.',
    ],
    accessUrl: 'https://github.com/openai/mle-bench',
    uses: [
      {
        name: 'Claude 3.5 Sonnet',
        by: 'OpenAI',
        kind: 'third',
        date: '2024-10-09',
        url: 'https://arxiv.org/pdf/2410.07095v1#page=6',
        note: [
          '原论文初版第 6 页 · 表 2，claude-3-5-sonnet-20240620，结合智能体框架评估。',
          'Original paper v1, p. 6 · Table 2 evaluates claude-3-5-sonnet-20240620 with agent scaffolding.',
        ],
      },
    ],
  },
  mlqa: {
    status: 'archived',
    maintenance: [
      'Meta 于 2023-10-31 将 MLQA 仓库设为只读，保留 V1 数据入口和官方评分脚本。',
      'Meta archived the MLQA repository on 2023-10-31. It retains V1 download instructions and the official scorer.',
    ],
    maintenanceUrl: 'https://github.com/facebookresearch/MLQA',
    accessNote: [
      '仓库已只读。下载说明列出 MLQA_V1.zip 和官方脚本，按问题与上下文语言配对评分。',
      'The read-only repository lists MLQA_V1.zip and the official scorer. Score each question and context language pair separately.',
    ],
    accessUrl: 'https://github.com/facebookresearch/MLQA',
    access: ['self', 'offline'],
    links: { code: 'https://github.com/facebookresearch/MLQA' },
    uses: [
      {
        name: 'Multilingual BERT',
        by: 'Lewis et al.',
        kind: 'third',
        date: '2020-05-03',
        url: 'https://arxiv.org/pdf/1910.07475v3#page=8',
        note: ['表 5 · 比较各语言的跨度 F1 和完全匹配', 'Table 5 · Span F1 and exact match across languages'],
        benchmarkVersion: 'V1',
      },
    ],
  },
  mlsum: {
    status: 'review',
    maintenance: [
      '官方语料在托管端使用旧加载脚本，当前查看器不支持。作者仓库另给复建说明。',
      'The hosted corpus relies on a legacy loader unsupported by the viewer. The authors document reconstruction separately.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/reciTAL/mlsum',
    accessNote: [
      '限非商业研究。作者提供原始语料入口、复建步骤及模型输出，复现需核对 ROUGE 版本。',
      'For noncommercial research. The authors link the original corpus, rebuilding steps and model outputs. Match their ROUGE version.',
    ],
    accessUrl: 'https://github.com/ThomasScialom/MLSUM',
    access: ['self'],
    updated: '2020-10-23',
    change: [
      '发布用于复现俄语分区结果的代码和步骤。',
      'Added code and instructions to reproduce results on Russian.',
    ],
    links: {
      update: 'https://github.com/ThomasScialom/MLSUM/commit/ff16757322f54d77a9651ecd96bec7d56e02b886',
      code: 'https://github.com/ThomasScialom/MLSUM',
      data: 'https://huggingface.co/datasets/reciTAL/mlsum',
    },
    uses: [
      {
        name: 'Multilingual BERT',
        by: 'Scialom et al.',
        kind: 'third',
        date: '2020-04-30',
        url: 'https://arxiv.org/pdf/2004.14900v1#page=7',
        note: [
          '表 2 · 多语摘要基线，按语种列出 ROUGE-L 和 METEOR',
          'Table 2 · Multilingual summarization baseline with ROUGE-L and METEOR by language',
        ],
      },
      {
        name: 'PaLM 540B',
        by: 'Google',
        date: '2022-10-05',
        url: 'https://arxiv.org/pdf/2204.02311v5#page=32',
        note: [
          '报告 v5 第 32 页 · 表 16 · de / es · GEM · ROUGE-2',
          'Report v5, p. 32 · Table 16 · de / es · GEM · ROUGE-2',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  mlvu: {
    maintenance: [
      '已公开测试输入，测试标签仍保留。官网说明可能替换撤回的视频，未确认最近替换时间。',
      'Test inputs are public but labels are withheld. The website allows video replacements on removal requests without identifying a recent replacement date.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/MLVU/MVLU',
    uses: [
      {
        name: 'Qwen-VL-Max (2024-01)',
        kind: 'third',
        date: '2025-01-01',
        by: 'Beijing Academy of Artificial Intelligence · BUPT',
        url: 'https://arxiv.org/abs/2406.04264',
        note: [
          '原论文 v3 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · M-Avg · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · M-Avg · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=14',
        note: ['报告 v1 第 14 页 · 表 8 · M-Avg', 'Report v1, p. 14 · Table 8 · M-Avg'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
    ],
  },
  mmbench: {
    maintenance: [
      '在线评测及榜单已停止更新。离线开发集和评测器的后续维护需要分开核实。',
      'Online evaluation and the board have closed. Continued maintenance of the offline dev set and scorer requires separate verification.',
    ],
    maintenanceUrl: 'https://mmbench.opencompass.org.cn/leaderboard',
  },
  'mmbench-video': {
    updated: '2026-08-28',
    change: [
      'VLMEvalKit 在 MMBench-Video 中明确指定默认裁判 gpt-4-turbo，修正模型选择冲突。',
      'VLMEvalKit set gpt-4-turbo as the MMBench-Video default judge to resolve judge-selection conflicts.',
    ],
    links: {
      update: 'https://github.com/open-compass/VLMEvalKit/commit/e9214c0816f67a2848296b82d5d615d709fb7325',
    },
    status: 'active',
    maintenance: [
      'VLMEvalKit 在 MMBench-Video 中明确指定默认裁判 gpt-4-turbo，修正模型选择冲突。',
      'VLMEvalKit set gpt-4-turbo as the MMBench-Video default judge to resolve judge-selection conflicts.',
    ],
    maintenanceUrl:
      'https://github.com/open-compass/VLMEvalKit/commit/e9214c0816f67a2848296b82d5d615d709fb7325',
    uses: [
      {
        name: 'InternVL-Chat-v1.5 (1f)',
        kind: 'third',
        date: '2024-10-30',
        by: 'Shanghai AI Laboratory · Zhejiang University · CUHK',
        url: 'https://arxiv.org/abs/2406.14515',
        note: [
          '原论文 v3 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=14',
        note: ['报告 v1 第 14 页 · 表 8', 'Report v1, p. 14 · Table 8'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
    ],
  },
  mme: {
    maintenance: [
      '收录 MME 的多模态项目清单仍在扩展，无法据此推断原始 MME 判断题或计分规则更新。',
      'The multimodal research list hosting MME continues to grow. Revisions to the original yes/no tasks or scoring remain unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/BradyFU/Awesome-Multimodal-Large-Language-Models/tree/Evaluation',
    uses: [
      {
        name: 'GPT-4V',
        kind: 'third',
        date: '2025-10-24',
        by: 'Nanjing University · Tencent Youtu Lab · Xiamen University · CASIA',
        url: 'https://arxiv.org/abs/2306.13394',
        note: [
          '原论文 v5 表 1 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v5, Table 1, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=11',
        note: ['报告 v1 第 11 页 · 表 3 · sum', 'Report v1, p. 11 · Table 3 · sum'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'InternVL3-78B',
        by: 'OpenGVLab',
        date: '2025-04-19',
        url: 'https://arxiv.org/pdf/2504.10479v3#page=12',
        note: ['报告 v3 第 12 页 · 表 5', 'Report v3, p. 12 · Table 5'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'LLaVA-1.5-13B',
        by: 'LLaVA Team',
        date: '2024-05-15',
        url: 'https://arxiv.org/pdf/2310.03744v2#page=5',
        note: ['报告 v2 第 5 页 · 表 4', 'Report v2, p. 5 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  'mme-realworld': {
    updated: '2024-11-14',
    change: [
      '新增 MME-RealWorld-Mini 轻量分区，可用于缩小评测规模。',
      'Introduced MME-RealWorld-Mini for smaller evaluation runs.',
    ],
    links: {
      code: 'https://github.com/MME-Benchmarks/MME-RealWorld',
      update:
        'https://github.com/MME-Benchmarks/MME-RealWorld/commit/336606749987ca92fb87390acce46457f07b7d09',
      data: 'https://huggingface.co/datasets/yifanzhang114/MME-RealWorld',
    },
    maintenance: [
      '新增 MME-RealWorld-Mini 轻量分区，可用于缩小评测规模。 未核实此后是否继续维护。',
      'Introduced MME-RealWorld-Mini for smaller evaluation runs. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/MME-Benchmarks/MME-RealWorld/commit/336606749987ca92fb87390acce46457f07b7d09',
    access: ['self'],
    accessNote: [
      '官方仓库提供数据、推理和评分流程。Mini 子集与完整集分开报告。',
      'The repository links the data, inference and scoring procedures. Report Mini and full results separately.',
    ],
    accessUrl: 'https://github.com/MME-Benchmarks/MME-RealWorld',
    uses: [
      {
        name: 'Qwen2-VL-7B',
        kind: 'third',
        date: '2025-02-05',
        by: 'CASIA · UCAS · Nanjing University · HKUST',
        url: 'https://arxiv.org/abs/2408.13257',
        note: [
          '原论文 v3 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=11',
        note: ['报告 v1 第 11 页 · 表 3 · EN', 'Report v1, p. 11 · Table 3 · EN'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
    ],
    requirements: [
      '固定输入分辨率和选项提取方法，检查题目分区。',
      'Pin resolution and choice extraction. Check question splits.',
    ],
  },
  mmmu: {
    maintenance: [
      '维护团队修改了原版 MMMU 的开放题判分规则。复算旧成绩时要锁定评测器版本。',
      'The original MMMU evaluator changed its open-answer rules. Pin the scorer when reproducing earlier results.',
    ],
    maintenanceUrl: 'https://github.com/MMMU-Benchmark/MMMU/commit/e68841074635dfc9817be17059d747c095427fb7',
    status: 'active',
    updated: '2026-12-15',
    change: [
      '开放题改用完整词匹配，避免把极小的非零数舍入为零。',
      'Open answers now use whole-token matching and preserve very small nonzero numbers when rounding.',
    ],
    links: {
      update: 'https://github.com/MMMU-Benchmark/MMMU/commit/e68841074635dfc9817be17059d747c095427fb7',
    },
    uses: [
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · MMMU · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · MMMU · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=11',
        note: ['报告 v1 第 11 页 · 表 3 · val', 'Report v1, p. 11 · Table 3 · val'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: ['报告 v2 第 12 页 · 表 4 · val', 'Report v2, p. 12 · Table 4 · val'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'Gemma 3 27B',
        by: 'Google DeepMind',
        date: '2025-03-25',
        url: 'https://arxiv.org/pdf/2503.19786v1#page=20',
        note: ['报告 v1 第 20 页 · 表 11', 'Report v1, p. 20 · Table 11'],
        objectType: 'model',
        kind: 'vendor',
        version: 'Base',
      },
      {
        name: 'ERNIE-4.5-VL-424B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=40',
        note: ['文心 4.5 技术报告第 40 页表 7', 'ERNIE 4.5 Technical Report, p. 40, Table 7'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  mmstar: {
    maintenance: [
      '仅确认 MMStar 的数据和评测代码已开放，尚无后续题集修订依据。',
      'MMStar data and code are available. No later item revision was confirmed.',
    ],
    maintenanceUrl: 'https://mmstar-benchmark.github.io',
    uses: [
      {
        name: 'GPT-4V (high)',
        kind: 'third',
        date: '2024-04-09',
        by: 'USTC · Shanghai AI Laboratory · CUHK',
        url: 'https://arxiv.org/abs/2403.20330',
        note: [
          '原论文 v2 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=11',
        note: ['报告 v1 第 11 页 · 表 3', 'Report v1, p. 11 · Table 3'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
    ],
    links: { code: 'https://github.com/MMStar-Benchmark/MMStar' },
  },
  'mmt-bench': {
    maintenance: [
      '公开数据页列出多任务样本，未查到测试标签或评分流程的后续修订。',
      'The dataset lists multitask examples. Later changes to test labels or scoring remain unconfirmed.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/OpenGVLab/MMT-Bench',
    uses: [
      {
        name: 'InternVL-Chat-v1.2-34B',
        kind: 'third',
        date: '2024-04-24',
        by: 'Shanghai AI Laboratory · Zhejiang University · HKU',
        url: 'https://arxiv.org/abs/2404.16006',
        note: [
          '原论文 v1 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  mnli: {
    maintenance: [
      '官网说明 0.9 到 1.0 只改了训练和开发集标识及论文，旧结果仍有效。',
      'The site says 1.0 changes train and dev identifiers and the accompanying paper. Earlier results remain valid.',
    ],
    maintenanceUrl: 'https://courant.nyu.edu/~sbowman/multinli/',
    uses: [
      {
        name: 'ESIM',
        by: 'New York University',
        kind: 'third',
        date: '2017-04-18',
        url: 'https://arxiv.org/pdf/1704.05426v1#page=7',
        note: [
          '原论文初版第 7 页 · 比较不同文体的推理准确率。',
          'Original paper v1, p. 7 · Inference accuracy across genres.',
        ],
      },
      {
        name: 'BERT-Large',
        by: 'Google',
        date: '2019-05-24',
        url: 'https://arxiv.org/pdf/1810.04805v2#page=6',
        note: ['报告 v2 第 6 页 · 表 1 · GLUE', 'Report v2, p. 6 · Table 1 · GLUE'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  motchallenge: {
    status: 'archived',
    maintenance: [
      'MOT17 页面明确为静态归档，送评及在线判分已关闭。历史下载与结果文件另保留。',
      'MOT17 is now a static archive. Submission and online evaluation are closed, with historical downloads and result files preserved.',
    ],
    maintenanceUrl: 'https://motchallenge.net/data/MOT17/',
    uses: [
      {
        name: 'MPNTrack',
        by: 'Dendorfer et al.',
        kind: 'third',
        date: '2020-12-08',
        url: 'https://arxiv.org/pdf/2010.07548v2#page=13',
        note: ['表 3 · MOT17，MOTA 58.85，IDF1 61.75', 'Table 3 · MOT17, MOTA 58.85, IDF1 61.75'],
        benchmarkVersion: 'MOT17',
      },
    ],
  },
  'mpii-pose': {
    status: 'unknown',
    maintenance: [
      '官方页提供人体姿态样本与评测说明，未注明数据修订周期。',
      'The official human-pose page documents examples and evaluation without a dataset revision schedule.',
    ],
    maintenanceUrl: 'https://human-pose.mpi-inf.mpg.de/',
  },
  'mt-bench': {
    maintenance: [
      'FastChat 提供单答评分和成对比较脚本。框架其他功能发布不计作 MT-Bench 更新。',
      'FastChat supplies single-answer and pairwise judging. Unrelated framework releases are excluded.',
    ],
    maintenanceUrl: 'https://github.com/lm-sys/FastChat/tree/main/fastchat/llm_judge',
    uses: [
      {
        name: 'Claude v1',
        by: 'UC Berkeley · UC San Diego · CMU · Stanford · MBZUAI',
        kind: 'third',
        date: '2023-06-09',
        url: 'https://arxiv.org/pdf/2306.05685v1#page=7',
        note: [
          '原论文初版第 7 页 · 研究团队用六个模型回答全部 80 道题。',
          'Original paper v1, p. 7 · The study collected responses to all 80 questions from six models.',
        ],
      },
      {
        name: 'Qwen2.5-72B-Instruct',
        by: 'Alibaba · Qwen',
        date: '2025-01-03',
        url: 'https://arxiv.org/pdf/2412.15115v2#page=11',
        note: ['报告 v2 第 11 页 · 表 6', 'Report v2, p. 11 · Table 6'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  'mtg-jamendo': {
    status: 'unknown',
    maintenance: [
      '项目说明多个标签子集与音频格式。相关数据集和授权说明的追加未计为分区变更。',
      'The project distinguishes tag subsets and audio encodings. Related datasets and licensing notes do not establish a split revision.',
    ],
    maintenanceUrl: 'https://mtg.github.io/mtg-jamendo-dataset/',
    updated: '2024-07-09',
    change: [
      '升级数据脚本依赖 idna，调整准备环境的版本约束。',
      'Updated the idna dependency for data preparation scripts.',
    ],
    links: {
      update: 'https://github.com/MTG/mtg-jamendo-dataset/commit/1b4fa8c32e076c73b5175c1703ae805b4109309d',
      code: 'https://github.com/MTG/mtg-jamendo-dataset',
    },
  },
  mucgec: {
    updated: '2023-06-09',
    change: [
      'ChERRANT 评分工具补充 BPE 选项并修正数据路径。',
      'Added a BPE option to the ChERRANT scorer and fixed data paths.',
    ],
    links: {
      update: 'https://github.com/HillZhang1999/MuCGEC/commit/ae75afa26cf76e53dfc3f4d2c615a942ff2ebe32',
    },
    maintenance: [
      'ChERRANT 评分工具补充 BPE 选项并修正数据路径。 未核实此后是否继续维护。',
      'Added a BPE option to the ChERRANT scorer and fixed data paths. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/HillZhang1999/MuCGEC/commit/ae75afa26cf76e53dfc3f4d2c615a942ff2ebe32',
    uses: [
      {
        name: 'Seq2Seq (MuCGEC)',
        kind: 'third',
        date: '2022-05-04',
        by: 'Soochow University · Alibaba',
        url: 'https://arxiv.org/abs/2204.10994',
        note: [
          '原论文 v3 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  'multi-news': {
    maintenance: [
      '原作者的数据卡可查，预览器提示旧版加载脚本不再受支持。',
      "The authors' card is available. The viewer reports the legacy loading script is unsupported.",
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/alexfabbri/multi_news',
    status: 'review',
    uses: [
      {
        name: 'TextRank',
        by: 'Yale University',
        kind: 'third',
        date: '2019-06-04',
        url: 'https://arxiv.org/pdf/1906.01749v1#page=7',
        note: [
          '原论文初版第 7 页 · 多文档新闻摘要的抽取式基线。',
          'Original paper v1, p. 7 · Extractive baseline for multi-document news summarization.',
        ],
      },
      {
        name: 'PEGASUS-Large',
        by: 'Google',
        date: '2020-07-10',
        url: 'https://arxiv.org/pdf/1912.08777v3#page=7',
        note: [
          '报告 v3 第 7 页 · 表 1 · ROUGE-1 / ROUGE-2 / ROUGE-L',
          'Report v3, p. 7 · Table 1 · ROUGE-1 / ROUGE-2 / ROUGE-L',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  multieurlex: {
    status: 'review',
    maintenance: [
      '数据卡提示平台不再支持脚本式加载。复现还需检查 all_levels 标签修复是否已纳入。',
      'The host no longer supports the scripted loader. Confirm that the all_levels label fix is present in the version used.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/coastalcph/multi_eurlex',
    updated: '2023-06-14',
    change: [
      '修复 all_levels 配置的 EUROVOC 标签映射。',
      'Corrected EUROVOC labels for the all_levels configuration.',
    ],
    links: {
      update:
        'https://huggingface.co/datasets/coastalcph/multi_eurlex/commit/fed4e4005fbc67c1abbdb8d3311561f0effd72a0',
    },
    uses: [
      {
        name: 'XLM-RoBERTa',
        by: 'Chalkidis et al.',
        kind: 'third',
        date: '2021-09-06',
        url: 'https://arxiv.org/pdf/2109.00904v2#page=6',
        note: [
          '表 5 · 第三级 567 个标签，16 种欧盟官方语言的 mRP',
          'Table 5 · Level 3 with 567 labels, mRP across 16 official EU languages',
        ],
      },
    ],
  },
  musdb: {
    status: 'fixed',
    maintenance: [
      '此条锁定 Zenodo 上的 MUSDB18 1.0.0 发行包。另行发布的 HQ 无损版应单独比较。',
      'This entry pins the MUSDB18 1.0.0 archive on Zenodo. Compare the separately published lossless HQ edition independently.',
    ],
    maintenanceUrl: 'https://zenodo.org/records/1117372',
  },
  musique: {
    maintenance: [
      '原仓库提供 v1.0 评分脚本与数据转换步骤，未核到后续修订。',
      'The repository provides a v1.0 scorer and conversion steps. No later revision was verified.',
    ],
    maintenanceUrl: 'https://github.com/StonyBrookNLP/musique',
    uses: [
      {
        name: 'Longformer-large',
        by: 'Stony Brook University · AI2',
        kind: 'third',
        date: '2021-08-02',
        url: 'https://arxiv.org/pdf/2108.00573v1#page=10',
        note: [
          '原论文初版第 10 页 · 端到端多跳阅读器的模型配置。',
          'Original paper v1, p. 10 · Model configuration for the end-to-end multi-hop reader.',
        ],
      },
    ],
  },
  mustc: {
    status: 'review',
    maintenance: [
      '论文说明 MuST-C 的非商业下载条件。原发布域名当前不可达，镜像与原始划分的一致性待核实。',
      'The paper describes a noncommercial download. The original domain is unavailable and mirror alignment with the original splits is unconfirmed.',
    ],
    maintenanceUrl: 'https://aclanthology.org/N19-1202.pdf',
    accessNote: [
      '原论文第 2 页说明可按 CC BY-NC-ND 4.0 获取语音与译文。原入口失效，当前官方下载条件待核验。',
      'Page 2 describes speech and translations under CC BY-NC-ND 4.0. The original link is unavailable. Current official access is unconfirmed.',
    ],
    accessUrl: 'https://aclanthology.org/N19-1202.pdf',
    uses: [
      {
        name: 'MuST-C SLT baseline',
        by: 'Di Gangi et al.',
        kind: 'third',
        date: '2019-06',
        url: 'https://aclanthology.org/N19-1202.pdf#page=4',
        note: [
          '表 5 · LSTM 直接语音翻译系统，按翻译方向列出结果',
          'Table 5 · LSTM speech translation baseline by language direction',
        ],
      },
    ],
  },
  mvbench: {
    maintenance: [
      'Ask-Anything 仓库近期模型与训练更新未说明 MVBench 的时序题或标注是否变动。',
      'Recent model and training updates in Ask-Anything do not establish revisions to MVBench temporal tasks or labels.',
    ],
    maintenanceUrl: 'https://github.com/OpenGVLab/Ask-Anything',
    uses: [
      {
        name: 'VideoChat2 (Vicuna-7B)',
        kind: 'third',
        date: '2024-05-23',
        by: 'Shenzhen Institute of Advanced Technology · Shanghai AI Laboratory · HKU',
        url: 'https://arxiv.org/abs/2311.17005',
        note: [
          '原论文 v4 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v4, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=14',
        note: ['报告 v1 第 14 页 · 表 8', 'Report v1, p. 14 · Table 8'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-Omni-7B',
        by: 'Alibaba · Qwen',
        date: '2025-03-26',
        url: 'https://arxiv.org/pdf/2503.20215v1#page=12',
        note: ['报告 v1 第 12 页 · 表 7', 'Report v1, p. 12 · Table 7'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-omni',
      },
      {
        name: 'ERNIE-4.5-VL-424B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=40',
        note: ['文心 4.5 技术报告第 40 页表 7', 'ERNIE 4.5 Technical Report, p. 40, Table 7'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  nadi: {
    status: 'unknown',
    maintenance: [
      '此条对应社交媒体文本方言识别。系列后续届次加入语音任务，旧文本集的维护未核实。',
      'This entry covers dialect identification in social text. Later editions add speech tasks. Support for the original text data remains unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/UBC-NLP/nadi',
    accessNote: [
      'NADI 文本方言任务按届次登记后获取数据。语音任务的注册与评分规定另查。',
      'Register for the relevant NADI text edition to obtain its data. Speech editions have separate registration and scoring rules.',
    ],
    accessUrl: 'https://github.com/UBC-NLP/nadi',
    access: ['apply', 'partial'],
  },
  narrativeqa: {
    status: 'review',
    maintenance: [
      '仓库保存问题、摘要及外部故事链接。长文轨依赖原站文件，需逐个核验可得性。',
      'The repository has questions, summaries and external story links. Check full-story availability before using that track.',
    ],
    maintenanceUrl: 'https://github.com/google-deepmind/narrativeqa',
    updated: '2020-04-15',
    change: ['替换全文下载地址，影响故事文本的获取。', 'Updated download URLs used to obtain full stories.'],
    links: {
      update:
        'https://github.com/google-deepmind/narrativeqa/commit/904246f6d1fe99a99a08a03501fe3e619af2cee5',
    },
    uses: [
      {
        name: 'Attention Sum Reader',
        by: 'Kočiský et al.',
        kind: 'third',
        date: '2017-12-19',
        url: 'https://arxiv.org/pdf/1712.07040#page=7',
        note: [
          '表 5 · 在摘要上回答问题，结果与全文设置分开',
          'Table 5 · QA using summaries, separate from full-story results',
        ],
      },
    ],
  },
  'native-chinese-reader': {
    links: {
      code: 'https://github.com/xssstory/NCR_baseline',
      docs: 'https://sites.google.com/view/native-chinese-reader',
    },
    maintenance: [
      '海华竞赛页面列出数据与基线。未找到后续阅读题修订记录。',
      'The competition page links the corpus and baselines. Later revisions to the reading items are unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/xssstory/NCR_baseline',
    access: ['self'],
    accessNote: [
      '项目页提供题集和 MacBERT 基线。下载后按说明运行验证集，竞赛提交状态另核。',
      'The project links data and MacBERT baselines for development evaluation. Competition submission status is unverified.',
    ],
    accessUrl: 'https://sites.google.com/view/native-chinese-reader',
    uses: [
      {
        name: 'BERT-Chinese',
        kind: 'third',
        date: '2021-12-14',
        by: 'Tsinghua University · Peking University · NYU',
        url: 'https://arxiv.org/abs/2112.06494',
        note: [
          '原论文 v2 表 7 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 7, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
    requirements: [
      '统一示例数、选项顺序和无效回答的处理方式。',
      'Fix shot count, choice order and invalid-answer handling.',
    ],
  },
  naturalcodebench: {
    maintenance: [
      '项目明确仅开放 140 道开发题，后续文档链接修订未证明正式测试分区有改动。',
      'The project publishes 140 development problems. Documentation link changes do not establish revisions to the full test split.',
    ],
    maintenanceUrl: 'https://github.com/THUDM/NaturalCodeBench',
  },
  needlebench: {
    updated: '2024-11-08',
    change: [
      'OpenCompass 为基础模型增加 NeedleBench 长上下文评测配置。',
      'OpenCompass added NeedleBench long-context evaluation configurations for base models.',
    ],
    links: {
      update: 'https://github.com/open-compass/opencompass/commit/835bf75a36569be1e3ebd3e3495676f37c3befd0',
    },
    maintenance: [
      'OpenCompass 为基础模型增加 NeedleBench 长上下文评测配置。 未核实此后是否继续维护。',
      'OpenCompass added NeedleBench long-context evaluation configurations for base models. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/open-compass/opencompass/commit/835bf75a36569be1e3ebd3e3495676f37c3befd0',
  },
  newsqa: {
    status: 'archived',
    maintenance: [
      '官方仓库于 2025-04-15 归档，保留数据整理流程。全文获取条件仍须单独核实。',
      'The official repository was archived on 2025-04-15. Preparation instructions remain, and full-text access needs separate checking.',
    ],
    maintenanceUrl: 'https://github.com/Maluuba/newsqa',
    updated: '2019-09-12',
    change: [
      '更新下载来源，并让处理脚本识别新文件名。',
      'Updated the download source and adapted the parser to the new filename.',
    ],
    links: { update: 'https://github.com/Maluuba/newsqa/commit/d5bb9e9640e2ed7a31e209393376549d737d276b' },
    uses: [
      {
        name: 'BARB',
        by: 'Trischler et al.',
        kind: 'third',
        date: '2017-02-07',
        url: 'https://arxiv.org/pdf/1611.09830v3#page=8',
        note: [
          '表 3 · 新闻阅读理解模型，NewsQA 分区与 SQuAD 分开',
          'Table 3 · Reading comprehension results for NewsQA and SQuAD reported separately',
        ],
      },
    ],
  },
  nlvr2: {
    maintenance: [
      '仓库区分 NLVR 和 NLVR2 数据来源，未确认近期图片对修订。',
      'The repository distinguishes NLVR and NLVR2. Recent image-pair changes remain unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/lil-lab/nlvr',
    uses: [
      {
        name: 'CNN + RNN',
        by: 'Cornell University · University of Maryland',
        kind: 'third',
        date: '2018-11-01',
        url: 'https://arxiv.org/pdf/1811.00491v1#page=9',
        note: [
          '原论文初版第 9 页 · 图像对与陈述的一致性判断，分开发集和测试集列出。',
          'Original paper v1, p. 9 · Image-pair entailment on development and test data.',
        ],
      },
    ],
  },
  nocaps: {
    maintenance: [
      '官网提供发布通知订阅，未确认后续参考描述变更。',
      'The site offers release notifications. Further changes to reference captions remain unverified.',
    ],
    maintenanceUrl: 'https://nocaps.org/',
    uses: [
      {
        name: 'Up-Down',
        by: 'Georgia Tech · Macquarie University · Facebook AI et al.',
        kind: 'third',
        date: '2018-12-20',
        url: 'https://arxiv.org/pdf/1812.08658v1#page=7',
        note: [
          '原论文初版第 7 页 · 表 3 对比是否使用约束束搜索的图像描述结果。',
          'Original paper v1, p. 7 · Table 3 compares captioning with and without constrained beam search.',
        ],
      },
    ],
  },
  norec: {
    status: 'unknown',
    maintenance: [
      '官方发布 2.1 后恢复 2.0 元数据以保持向后兼容。未核实进一步支持。',
      'After release 2.1, the authors restored 2.0 metadata for backward compatibility. Further support is unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/ltgoslo/norec/commits/HEAD/',
    updated: '2024-08-26',
    change: ['恢复 2.0 元数据，支持旧版读取方式。', 'Restored 2.0 metadata for backward compatibility.'],
    links: { update: 'https://github.com/ltgoslo/norec/commit/7811bdb4bee5f7bda094daac79ac328cb71d1e5a' },
  },
  norquad: {
    status: 'unknown',
    maintenance: [
      '项目提供挪威语训练、验证、测试分区和评测代码，未见后续版本计划。',
      'The project provides Norwegian train, validation and test splits and evaluation code. A release plan is unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/ltgoslo/NorQuAD',
  },
  nusax: {
    status: 'unknown',
    maintenance: [
      'NusaX 发布平行语料和实验入口，未明确承诺词句或情感标签持续更新。',
      'NusaX publishes parallel data and experiment instructions without a revision commitment for sentences or sentiment labels.',
    ],
    maintenanceUrl: 'https://github.com/IndoNLP/nusax',
    uses: [
      {
        name: 'IndoBERT Large',
        by: 'Winata et al.',
        kind: 'third',
        date: '2023-04-12',
        url: 'https://arxiv.org/pdf/2205.15960v2#page=6',
        note: [
          '表 3 · 多语平行情感分类基线',
          'Table 3 · Parallel multilingual sentiment classification baseline',
        ],
      },
    ],
  },
  nuscenes: {
    status: 'active',
    maintenance: [
      '官方开发包维护雷达点云解析器，另有评测平台链接迁移。此处只将解析修复计为实质变动。',
      'The official devkit maintains radar point-cloud parsing. The separate leaderboard link migration is excluded from the content date.',
    ],
    maintenanceUrl: 'https://github.com/nutonomy/nuscenes-devkit/commits/HEAD/',
    accessNote: [
      '注册并接受 nuScenes 使用条款后获取数据。可在有标注的划分用 devkit 自测，正式测试成绩另查。',
      'Register and accept the nuScenes terms to obtain data. Use the devkit on labeled splits and check official test results separately.',
    ],
    accessUrl: 'https://github.com/nutonomy/nuscenes-devkit',
    access: ['apply', 'self', 'partial'],
    updated: '2026-08-06',
    change: [
      '修复 RadarPointCloud 读取 PCD 文件头时的错误断言。',
      'Corrected assertions when RadarPointCloud parses PCD headers.',
    ],
    links: {
      update: 'https://github.com/nutonomy/nuscenes-devkit/commit/b40adc467b919192899405d9b77871afee8efa07',
      code: 'https://github.com/nutonomy/nuscenes-devkit',
      data: 'https://www.nuscenes.org/download',
    },
    uses: [
      {
        name: 'PointPillars',
        by: 'Caesar et al.',
        kind: 'third',
        date: '2020-05-05',
        url: 'https://arxiv.org/pdf/1903.11027v5#page=8',
        note: [
          '表 3 · 验证集三维检测，对比激光雷达扫描帧数',
          'Table 3 · Validation-set 3D detection across lidar sweep counts',
        ],
      },
    ],
  },
  ocrbench: {
    updated: '2026-12-09',
    change: [
      'OCRBench v2 修正 Markdown 表格解析，遇空行后停止把后文计为表格行。',
      'OCRBench v2 now stops parsing Markdown table rows at a blank line.',
    ],
    links: {
      update: 'https://github.com/Yuliang-Liu/MultimodalOCR/commit/6879914c667d9386dde7215df8cdc45237d8de94',
    },
    status: 'active',
    maintenance: [
      'OCRBench v2 修正 Markdown 表格解析，遇空行后停止把后文计为表格行。',
      'OCRBench v2 now stops parsing Markdown table rows at a blank line.',
    ],
    maintenanceUrl:
      'https://github.com/Yuliang-Liu/MultimodalOCR/commit/6879914c667d9386dde7215df8cdc45237d8de94',
    uses: [
      {
        name: 'LLaVA1.5-13B',
        kind: 'third',
        date: '2024-08-26',
        by: 'Huazhong University of Science and Technology · Microsoft Research · SCUT',
        url: 'https://arxiv.org/abs/2305.07895',
        note: [
          '原论文 v7 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v7, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=13',
        note: ['报告 v1 第 13 页 · 表 5', 'Report v1, p. 13 · Table 5'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'ERNIE-4.5-VL-424B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=40',
        note: ['文心 4.5 技术报告第 40 页表 7', 'ERNIE 4.5 Technical Report, p. 40, Table 7'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  okvqa: {
    maintenance: [
      '项目提供下载和成绩入口，未确认后续问题与答案修订。',
      'The project provides downloads and a leaderboard. Later question and answer revisions are unconfirmed.',
    ],
    maintenanceUrl: 'https://okvqa.allenai.org/',
    uses: [
      {
        name: 'BAN',
        by: 'CMU · AI2 · University of Washington',
        kind: 'third',
        date: '2019-05-31',
        url: 'https://arxiv.org/pdf/1906.00067v1#page=6',
        note: [
          '原论文初版第 6 页 · 双线性注意力网络在不同知识类别的问答结果。',
          'Original paper v1, p. 6 · Bilinear Attention Network results by knowledge type.',
        ],
      },
    ],
  },
  olympiadbench: {
    maintenance: [
      '已确认竞赛题修订与数据迁移。后续结果展示尚不足以确认题集持续维护。',
      'Competition item updates and data migration are documented. Result updates alone do not establish ongoing maintenance.',
    ],
    maintenanceUrl: 'https://github.com/OpenBMB/OlympiadBench',
  },
  omnibench: {
    maintenance: [
      '核对了音频、图像和问题数据。后续说明文件编辑未证明评测样本变化。',
      'The audio, image and question data are listed. Later documentation edits do not establish sample revisions.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/m-a-p/OmniBench',
    uses: [
      {
        name: 'Gemini-1.5-Pro',
        kind: 'third',
        date: '2025-12-29',
        by: 'M-A-P · Nanjing University · 01.AI · Queen Mary University of London · Dartmouth College',
        url: 'https://arxiv.org/abs/2409.15272',
        note: [
          '原论文 v6 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v6, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen2.5-Omni-7B',
        by: 'Alibaba · Qwen',
        date: '2025-03-26',
        url: 'https://arxiv.org/pdf/2503.20215v1#page=12',
        note: ['报告 v1 第 12 页 · 表 8', 'Report v1, p. 12 · Table 8'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-omni',
      },
    ],
  },
  omnidocbench: {
    status: 'active',
    maintenance: [
      '条目保留 v1.5。官网已说明 v1.7 及 EvalScope 集成。近期增补的榜单成绩不作为题库修订。',
      'This entry retains v1.5. The team documents v1.7 and EvalScope support. Recent leaderboard additions do not count as dataset revisions.',
    ],
    maintenanceUrl: 'https://github.com/opendatalab/OmniDocBench',
    uses: [
      {
        name: 'Qwen2-VL-72B',
        kind: 'third',
        date: '2025-03-25',
        by: 'Shanghai AI Laboratory · Abaka AI · 2077AI',
        url: 'https://arxiv.org/abs/2412.07626',
        note: [
          '原论文 v2 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen2.5-VL-72B',
        kind: 'vendor',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/abs/2502.13923',
        note: [
          'Qwen2.5-VL 技术报告 v1 表 5，OmniDocBench-edit-EN/ZH 分项。',
          'Qwen2.5-VL Technical Report v1, Table 5, OmniDocBench-edit-EN/ZH results.',
        ],
        family: 'qwen-vl',
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        kind: 'vendor',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/abs/2511.21631',
        note: [
          'Qwen3-VL 技术报告 v2 表 2，OmniDocBench-EN/ZH 分项。',
          'Qwen3-VL Technical Report v2, Table 2, OmniDocBench-EN/ZH results.',
        ],
        version: 'Thinking',
        family: 'qwen-vl',
      },
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: ['报告 v2 第 12 页 · 表 4', 'Report v2, p. 12 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: 'v1.5',
      },
    ],
  },
  openbookqa: {
    maintenance: [
      '核到主任务与附加事实的配置，未见新版标注公告。',
      'The main task and additional facts are documented. No later annotation release was identified.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/openbookqa',
    uses: [
      {
        name: 'ESIM',
        by: 'AI2 · Heidelberg University',
        kind: 'third',
        date: '2018-09-08',
        url: 'https://arxiv.org/pdf/1809.02789v1#page=8',
        note: [
          '原论文初版第 8 页 · 开放书科学问答的 ESIM 基线。',
          'Original paper v1, p. 8 · ESIM baseline for open-book science questions.',
        ],
      },
      {
        name: 'PaLM 2-L',
        by: 'Google',
        date: '2023-09-13',
        url: 'https://arxiv.org/pdf/2305.10403v3#page=11',
        note: ['报告 v3 第 11 页 · 表 2', 'Report v3, p. 11 · Table 2'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  osworld: {
    maintenance: [
      '这里只覆盖原版，官方指向后继版本。',
      'This entry covers the original edition. The team points to a successor.',
    ],
    maintenanceUrl: 'https://osworld-v2.xlang.ai/',
    uses: [
      {
        name: 'Operator',
        by: 'OpenAI',
        date: '2025-01-23',
        url: 'https://openai.com/index/computer-using-agent/',
        note: [
          'Operator 底层 CUA 模型的任务成功率为 38.1%。',
          'The CUA model powering Operator achieved 38.1% task success.',
        ],
        objectType: 'product',
        kind: 'vendor',
      },
    ],
  },
  'oxford-pets': {
    status: 'unknown',
    maintenance: [
      '牛津大学仍提供 37 类图像及品种、头部和分割标注，未见版本维护声明。',
      'Oxford lists images and breed, head and segmentation labels for 37 classes. No revision policy is given.',
    ],
    maintenanceUrl: 'https://www.robots.ox.ac.uk/~vgg/data/pets/',
    uses: [
      {
        name: 'CLIP',
        by: 'OpenAI',
        date: '2021-02-26',
        url: 'https://arxiv.org/pdf/2103.00020v1#page=39',
        note: ['报告 v1 第 39 页 · 表 9 · Linear probe', 'Report v1, p. 39 · Table 9 · Linear probe'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  oxford5k: {
    status: 'review',
    maintenance: [
      '牛津大学已撤下原图和 Flickr 100k 下载。相关性标注、描述符和评测代码仍单列。',
      'Oxford withdrew the image and Flickr 100k downloads. Relevance labels, descriptors and evaluation code are listed separately.',
    ],
    maintenanceUrl: 'https://www.robots.ox.ac.uk/~vgg/data/oxbuildings/',
    accessNote: [
      '原站提供标注和 C++ 评分代码，需另备有权使用的原始图像。',
      'The original site provides labels and C++ scoring code. Supply an authorized copy of the images separately.',
    ],
    accessUrl: 'https://www.robots.ox.ac.uk/~vgg/data/oxbuildings/',
    access: ['partial'],
  },
  paperbench: {
    maintenance: [
      'OpenAI 保留复现实验的评分流程。排行榜中的结果日期不能确定评分细则的修订时间。',
      'OpenAI provides the replication grading workflow. Result dates do not establish rubric revisions.',
    ],
    maintenanceUrl: 'https://github.com/openai/frontier-evals/tree/main/project/paperbench',
    uses: [
      {
        name: 'Claude 3.5 Sonnet (New)',
        by: 'OpenAI',
        kind: 'third',
        date: '2025-04-02',
        url: 'https://arxiv.org/pdf/2504.01848v1#page=7',
        note: [
          '原论文初版第 7 页 · 使用研究团队的智能体框架测得复现成绩。',
          'Original paper v1, p. 7 · Replication score with the researchers’ agent framework.',
        ],
      },
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: ['报告 v2 第 12 页 · 表 4', 'Report v2, p. 12 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: 'CodeDev',
      },
    ],
  },
  paris6k: {
    status: 'review',
    maintenance: [
      '官方已撤下巴黎图像下载，保留标注。自测前需核实合法图像来源及文件对应关系。',
      'The official image download was withdrawn. Ground truth remains listed. Check image permissions and file alignment before testing.',
    ],
    maintenanceUrl: 'https://www.robots.ox.ac.uk/~vgg/data/parisbuildings/',
    accessNote: [
      '原站保留标注文件，完整图像集已撤下。',
      'Ground-truth files are listed. The complete image archive has been withdrawn.',
    ],
    accessUrl: 'https://www.robots.ox.ac.uk/~vgg/data/parisbuildings/',
    access: ['partial'],
  },
  partiprompts: {
    maintenance: [
      '研究项目页展示提示与生成样例，未找到提示集版本记录。',
      'The research page shows prompts and generated samples. A prompt-set revision history was not identified.',
    ],
    maintenanceUrl: 'https://sites.research.google/parti/',
    uses: [
      {
        name: 'Parti 20B',
        by: 'Google Research',
        kind: 'vendor',
        date: '2022-06-22',
        url: 'https://arxiv.org/pdf/2206.10789v1#page=17',
        note: [
          'Parti · 第 17 页 · 图 11，人工评审对比 20B、3B 和检索基线。',
          'Parti, p. 17 · Figure 11 compares human preferences for 20B, 3B and a retrieval baseline.',
        ],
      },
    ],
  },
  paws: {
    maintenance: [
      '项目仓库已于 2026-04-19 归档为只读。归档范围仅限该仓库，数据使用条件另查。',
      'The project repository was archived on 2026-04-19 and is read-only. Check data availability and terms separately.',
    ],
    maintenanceUrl: 'https://github.com/google-research-datasets/paws',
    status: 'archived',
    uses: [
      {
        name: 'ESIM',
        by: 'Google AI',
        kind: 'third',
        date: '2019-04-01',
        url: 'https://arxiv.org/pdf/1904.01130v1#page=8',
        note: [
          '原论文初版第 8 页 · 词汇重叠句对的语义等价判断。',
          'Original paper v1, p. 8 · Paraphrase classification on lexically overlapping pairs.',
        ],
      },
    ],
  },
  pg19: {
    status: 'unknown',
    maintenance: [
      '记录仅见首次导入和文字更正。可按 PG-19 的书目与分区复现，未见后续数据维护声明。',
      'History shows the initial import and a typo fix. The PG-19 book lists and splits are documented, with no further maintenance statement.',
    ],
    maintenanceUrl: 'https://github.com/google-deepmind/pg19/commits/HEAD/',
    uses: [
      {
        name: 'Transformer-XL',
        by: 'Rae et al.',
        kind: 'third',
        date: '2019-11-13',
        url: 'https://arxiv.org/pdf/1911.05507v1#page=6',
        note: ['表 3 · 36 层，PG-19 测试集困惑度 36.3', 'Table 3 · 36 layers, PG-19 test perplexity 36.3'],
      },
    ],
  },
  pgm: {
    status: 'unknown',
    maintenance: [
      '作者更正了数组读取方法，要求按 16 × 160 × 160 重排图像，后续维护未确认。',
      'The authors corrected loading to reshape images to 16 × 160 × 160. Continued maintenance is unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/google-deepmind/abstract-reasoning-matrices',
    updated: '2018-07-30',
    change: [
      '官方更正图像数组读取协议，明确按 16 × 160 × 160 重排。',
      'Corrected the image loading instructions to reshape arrays as 16 × 160 × 160.',
    ],
    links: {
      update:
        'https://github.com/google-deepmind/abstract-reasoning-matrices/commit/72f017bb0a2ac55b7e2f30e0685841ad5c76fbff',
    },
  },
  phoner: {
    status: 'unknown',
    maintenance: [
      '仓库曾修订标注并新增 JSON 文件。后续说明文字调整未计入数据日期。',
      'History shows annotation fixes and a JSON release. Subsequent documentation edits do not change the data date.',
    ],
    maintenanceUrl: 'https://github.com/VinAIResearch/PhoNER_COVID19/commits/HEAD/',
    updated: '2022-08-13',
    change: [
      '为音节级和词级的训练、开发、测试分区增加 JSON 文件。',
      'Added JSON files for training, development and testing at both syllable and word levels.',
    ],
    links: {
      update:
        'https://github.com/VinAIResearch/PhoNER_COVID19/commit/b6980dde1965fbdd528254d86e0a7e6bad1fb405',
    },
  },
  piaf: {
    status: 'unknown',
    maintenance: [
      '托管方将 PIAF 转为 Parquet 并移除加载脚本。问题和答案是否继续修订未披露。',
      'The host migrated PIAF to Parquet and removed its loader. Further question and answer revisions are unconfirmed.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/etalab-ia/piaf/commits/main',
    updated: '2024-08-08',
    change: [
      'PIAF 转为 Parquet，移除原加载脚本。',
      'Converted PIAF to Parquet and removed the original loader script.',
    ],
    links: {
      update:
        'https://huggingface.co/datasets/AgentPublic/piaf/commit/bda8c063bc7297180796cd835d1974c0bc71c521',
    },
    uses: [
      {
        name: 'CamemBERT Large',
        by: 'd’Hoffschmidt et al.',
        kind: 'third',
        date: '2020-11',
        url: 'https://aclanthology.org/2020.findings-emnlp.107.pdf#page=16',
        note: [
          '表 15 · 在 FQuAD 1.0 微调后测试 PIAF，F1 74.43',
          'Table 15 · Fine-tuned on FQuAD 1.0 and evaluated on PIAF, F1 74.43',
        ],
      },
    ],
  },
  piqa: {
    maintenance: [
      '作者的数据页报告旧加载脚本已不受支持，需核对本地数据路径。',
      "The author's dataset viewer reports an unsupported loader. Check local data access.",
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/ybisk/piqa',
    status: 'review',
    uses: [
      {
        name: 'RoBERTa',
        by: 'AI2 · Microsoft Research · CMU · University of Washington',
        kind: 'third',
        date: '2019-11-26',
        url: 'https://arxiv.org/pdf/1911.11641v1#page=5',
        note: [
          '原论文初版第 5 页 · 355M 参数模型的物理常识选择题结果。',
          'Original paper v1, p. 5 · Physical commonsense results for the 355M-parameter model.',
        ],
      },
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: ['报告 v2 第 25 页 · 表 3 · 0-shot', 'Report v2, p. 25 · Table 3 · 0-shot'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'PaLM 2-L',
        by: 'Google',
        date: '2023-09-13',
        url: 'https://arxiv.org/pdf/2305.10403v3#page=11',
        note: ['报告 v3 第 11 页 · 表 2', 'Report v3, p. 11 · Table 2'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'Gemma 3 27B',
        by: 'Google DeepMind',
        date: '2025-03-25',
        url: 'https://arxiv.org/pdf/2503.19786v1#page=20',
        note: ['报告 v1 第 20 页 · 表 9', 'Report v1, p. 20 · Table 9'],
        objectType: 'model',
        kind: 'vendor',
        version: 'Base',
      },
    ],
  },
  polemo: {
    status: 'fixed',
    maintenance: [
      'CLARIN 将 PolEmo 2.0 各发行包分列并提供 MD5。需区分 CoNLL 和 RANLP 分发文件。',
      'CLARIN pins the PolEmo 2.0 packages with MD5 checksums. Distinguish the CoNLL and RANLP files.',
    ],
    maintenanceUrl: 'https://clarin-pl.eu/dspace/handle/11321/710',
  },
  pope: {
    updated: '2025-08-21',
    change: [
      '增设 POPEv2 数据目录与对象标注，复用时应区分原版。',
      'Added POPEv2 data and object annotations. Keep results separate from the original release.',
    ],
    links: { update: 'https://github.com/RUCAIBox/POPE/commit/08d957b917e5a378a2f99d35b6293c536a66298b' },
    maintenance: [
      '增设 POPEv2 数据目录与对象标注，复用时应区分原版。 未核实此后是否继续维护。',
      'Added POPEv2 data and object annotations. Keep results separate from the original release. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/RUCAIBox/POPE/commit/08d957b917e5a378a2f99d35b6293c536a66298b',
    uses: [
      {
        name: 'LLaVA',
        kind: 'third',
        date: '2023-10-26',
        by: 'Renmin University of China · Meituan',
        url: 'https://arxiv.org/abs/2305.10355',
        note: [
          '原论文 v3 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'InternVL3-78B',
        by: 'OpenGVLab',
        date: '2025-04-19',
        url: 'https://arxiv.org/pdf/2504.10479v3#page=12',
        note: ['报告 v3 第 12 页 · 表 5', 'Report v3, p. 12 · Table 5'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'LLaVA-1.5-13B',
        by: 'LLaVA Team',
        date: '2024-05-15',
        url: 'https://arxiv.org/pdf/2310.03744v2#page=5',
        note: ['报告 v2 第 5 页 · 表 4', 'Report v2, p. 5 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  proofnet: {
    maintenance: [
      '作者建议从停止维护的 Lean 3 迁移到 Lean 4 移植版。移植版结果需另行核对。',
      'The authors recommend Lean 4 ports because Lean 3 maintenance ended. Check port-specific results separately.',
    ],
    maintenanceUrl: 'https://github.com/zhangir-azerbayev/ProofNet',
    status: 'review',
    uses: [
      {
        name: 'Codex',
        by: 'Yale · University of Warsaw · CMU',
        kind: 'third',
        date: '2023-02-24',
        url: 'https://arxiv.org/pdf/2302.12433v1#page=6',
        note: [
          '原论文初版第 6 页 · 表 3 比较少样本形式化和自然语言转换。',
          'Original paper v1, p. 6 · Table 3 compares few-shot formalization and informalization.',
        ],
      },
    ],
  },
  proofwriter: {
    maintenance: [
      '原始数据包可读取，含开放世界和封闭世界分区，未核实后续版本。',
      'The original archive is readable and includes open- and closed-world splits. A successor version remains unverified.',
    ],
    maintenanceUrl:
      'https://aristo-data-public.s3.amazonaws.com/proofwriter/proofwriter-dataset-V2020.12.3.zip',
    access: ['self', 'offline'],
    accessNote: [
      '可获取原作者压缩包，按开放或封闭世界假设和推理深度选择含答案与证明的分区。',
      "The authors' archive groups answer and proof data by open- or closed-world assumptions and reasoning depth.",
    ],
    accessUrl: 'https://aristo-data-public.s3.amazonaws.com/proofwriter/proofwriter-dataset-V2020.12.3.zip',
    links: {
      data: 'https://aristo-data-public.s3.amazonaws.com/proofwriter/proofwriter-dataset-V2020.12.3.zip',
    },
    uses: [
      {
        name: 'T5-11B',
        by: 'AI2',
        kind: 'third',
        date: '2020-12-24',
        url: 'https://arxiv.org/pdf/2012.13048v1#page=4',
        note: [
          '原论文初版第 4 页 · 主实验微调 T5-11B，另有 T5-large 配置。',
          'Original paper v1, p. 4 · The main study fine-tunes T5-11B and includes a T5-large condition.',
        ],
      },
    ],
  },
  pubmedqa: {
    maintenance: [
      '仓库保留评测脚本和数据获取说明，未核到新一轮专家标注。',
      'The scorer and data instructions are available. A subsequent expert annotation round remains unverified.',
    ],
    maintenanceUrl: 'https://github.com/pubmedqa/pubmedqa',
    uses: [
      {
        name: 'BioBERT',
        by: 'University of Pittsburgh · CMU · Google AI',
        kind: 'third',
        date: '2019-09-13',
        url: 'https://arxiv.org/pdf/1909.06146v1#page=8',
        note: [
          '原论文初版第 8 页 · 表 5 在 PQA-L 的需推理设置中报告结果。',
          'Original paper v1, p. 8 · Table 5 reports results on PQA-L in the reasoning-required setting.',
        ],
      },
    ],
  },
  'q-bench': {
    links: { code: 'https://github.com/Q-Future/Q-Bench' },
    maintenance: [
      '已确认 VLMEvalKit 集成。后续许可变更需要单独核对，不能视为题目修订。',
      'VLMEvalKit integration is documented. A later licensing change does not establish revised questions.',
    ],
    maintenanceUrl: 'https://q-future.github.io/Q-Bench',
    uses: [
      {
        name: 'LLaVA-v1.5 (Vicuna-v1.5-7B)',
        kind: 'third',
        date: '2024-01-01',
        by: 'Nanyang Technological University · Shanghai Jiao Tong University · SenseTime',
        url: 'https://arxiv.org/abs/2309.14181',
        note: [
          '原论文 v3 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  qasc: {
    maintenance: [
      'AI2 数据页可查各分区，未确认事实对或选项的最近修订。',
      'AI2 lists the dataset splits. No recent revision of fact pairs or answer choices was verified.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/qasc',
    uses: [
      {
        name: 'BERT-MCQ',
        by: 'AI2 · University of Arizona',
        kind: 'third',
        date: '2019-10-25',
        url: 'https://arxiv.org/pdf/1910.11473v1#page=7',
        note: [
          '原论文初版第 7 页 · 比较不同语料和检索配置下的科学问答。',
          'Original paper v1, p. 7 · Science QA across corpus and retrieval configurations.',
        ],
      },
      {
        name: 'UnifiedQA',
        by: 'AI2',
        date: '2020-10-07',
        url: 'https://arxiv.org/pdf/2005.00700v3#page=8',
        note: ['报告 v3 第 8 页 · 表 5 · QASC / QASC + IR', 'Report v3, p. 8 · Table 5 · QASC / QASC + IR'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  qasper: {
    maintenance: [
      'AI2 的数据说明仍可查看，预览提示原加载脚本不再受支持。',
      "AI2's card is available. Its viewer reports that the original loading script is unsupported.",
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/qasper',
    status: 'review',
    uses: [
      {
        name: 'T5-large',
        by: 'AI2 · University of Washington',
        kind: 'third',
        date: '2021-05-07',
        url: 'https://arxiv.org/pdf/2105.03011v1#page=8',
        note: [
          '原论文初版第 8 页 · 论文问答分项与总体成绩。',
          'Original paper v1, p. 8 · Results by answer type and overall on scientific paper QA.',
        ],
      },
    ],
  },
  qmsum: {
    updated: '2021-08-19',
    change: ['更新 ALL 测试分区中的会议问答标注。', 'Revised meeting annotations in the ALL test split.'],
    links: { update: 'https://github.com/Yale-LILY/QMSum/commit/b675bb3f00e4703ad83b663ed2679b3bf4574330' },
    maintenance: [
      '更新 ALL 测试分区中的会议问答标注。 未核实此后是否继续维护。',
      'Revised meeting annotations in the ALL test split. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/Yale-LILY/QMSum/commit/b675bb3f00e4703ad83b663ed2679b3bf4574330',
    uses: [
      {
        name: 'BART',
        kind: 'third',
        date: '2021-04-13',
        by: 'Fudan University · UCLA · Yale University · Microsoft Research',
        url: 'https://arxiv.org/abs/2104.05938',
        note: [
          '原论文 v1 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  quac: {
    maintenance: [
      '官网公开训练、验证数据和评分方式，榜单成绩日期不能用于题集。',
      'The site publishes training and development data and scoring instructions. Result dates apply to the leaderboard only.',
    ],
    maintenanceUrl: 'https://quac.ai/',
    uses: [
      {
        name: 'BiDAF++',
        by: 'AI2 · University of Washington · Stanford · UMass Amherst',
        kind: 'third',
        date: '2018-08-21',
        url: 'https://arxiv.org/pdf/1808.07036v1#page=8',
        note: [
          '原论文初版第 8 页 · 结果表包含不使用历史对话的设置。',
          'Original paper v1, p. 8 · The results include a configuration without dialogue history.',
        ],
      },
      {
        name: 'GPT-3',
        by: 'OpenAI',
        date: '2020-07-22',
        url: 'https://arxiv.org/pdf/2005.14165v4#page=18',
        note: ['报告 v4 第 18 页 · 表 3.7 · few-shot', 'Report v4, p. 18 · Table 3.7 · few-shot'],
        objectType: 'model',
        kind: 'vendor',
        version: '175B',
      },
    ],
  },
  quality: {
    maintenance: [
      '1.0.1 调整去除 HTML 后的文本，原始分区未变。2023 年的基线说明更新另计。',
      'Version 1.0.1 changes HTML-stripped text while retaining the raw splits. The 2023 baseline instructions are separate.',
    ],
    maintenanceUrl: 'https://github.com/nyu-mll/quality',
    updated: '2022-06',
    change: [
      'v1.0.1 修复去除 HTML 时的分段和换行处理，原始文本未变。',
      'Version 1.0.1 revised line breaks and paragraphs in the HTML-stripped files only.',
    ],
    links: { update: 'https://github.com/nyu-mll/quality', data: 'https://github.com/nyu-mll/quality' },
    uses: [
      {
        name: 'RoBERTa-large',
        by: 'New York University',
        kind: 'third',
        date: '2021-12-16',
        url: 'https://arxiv.org/pdf/2112.08608v1#page=9',
        note: [
          '原论文初版第 9 页 · 长文阅读问答的完整集与难题分项结果。',
          'Original paper v1, p. 9 · Long-document QA results on full and hard sets.',
        ],
      },
    ],
  },
  quarel: {
    maintenance: [
      'AI2 的 v1 压缩包仍可读取目录，未找到后续版本公告。',
      'The AI2 v1 archive has a readable file index. No successor release was confirmed.',
    ],
    maintenanceUrl: 'https://s3-us-west-2.amazonaws.com/ai2-website/data/quarel-dataset-v1-nov2018.zip',
    access: ['self', 'offline'],
    accessNote: [
      'AI2 原始 v1 压缩包内含训练、开发和测试集，提供 JSON 与 JSONL 两种格式。',
      "AI2's original v1 archive contains training, development and test files in JSON and JSONL.",
    ],
    accessUrl: 'https://s3-us-west-2.amazonaws.com/ai2-website/data/quarel-dataset-v1-nov2018.zip',
    links: { data: 'https://s3-us-west-2.amazonaws.com/ai2-website/data/quarel-dataset-v1-nov2018.zip' },
    uses: [
      {
        name: 'BiLSTM',
        by: 'AI2',
        kind: 'third',
        date: '2018-11-20',
        url: 'https://arxiv.org/pdf/1811.08048v1#page=6',
        note: [
          '原论文初版第 6 页 · 定性关系推理的双向 LSTM 基线。',
          'Original paper v1, p. 6 · Bidirectional LSTM baseline on qualitative relations.',
        ],
      },
    ],
  },
  quartz: {
    maintenance: [
      '已查到 384 道验证题与 784 道测试题，暂无后续题集变更说明。',
      'The card lists 384 validation and 784 test items without a later revision notice.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/quartz',
    uses: [
      {
        name: 'BERT',
        by: 'AI2',
        kind: 'third',
        date: '2019-09-08',
        url: 'https://arxiv.org/pdf/1909.03553v1#page=4',
        note: [
          '原论文初版第 4 页 · BERT (IR) 在检索知识条件下的定性推理结果。',
          'Original paper v1, p. 4 · Qualitative reasoning using the BERT (IR) configuration.',
        ],
      },
    ],
  },
  quoref: {
    maintenance: [
      'AI2 数据卡保留任务说明，旧版加载脚本在预览器中报错。',
      'AI2 describes the task, but the original loading script fails in the dataset viewer.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/quoref',
    status: 'review',
    uses: [
      {
        name: 'QANet',
        by: 'AI2 · University of Washington',
        kind: 'third',
        date: '2019-08-16',
        url: 'https://arxiv.org/pdf/1908.05803v1#page=3',
        note: [
          '原论文初版第 3 页 · 指代阅读理解的答案匹配和 F1 基线。',
          'Original paper v1, p. 3 · Answer matching and F1 on coreference-based reading.',
        ],
      },
    ],
  },
  ragtruth: {
    maintenance: [
      '仓库新增基线和评测后还更新过展示内容。展示修改不影响评分或标注。',
      'The repository added baseline and evaluation code. Later presentation changes do not revise scoring or labels.',
    ],
    maintenanceUrl:
      'https://github.com/ParticleMedia/RAGTruth/commit/17bb9d72dde21549094ecdef3d6fe05b3831dc7f',
    updated: '2024-06-24',
    change: [
      '补充基线训练、数据准备及预测评测脚本。',
      'Added baseline training, data preparation, prediction and evaluation scripts.',
    ],
    links: {
      update: 'https://github.com/ParticleMedia/RAGTruth/commit/17bb9d72dde21549094ecdef3d6fe05b3831dc7f',
    },
    uses: [
      {
        name: 'Llama-2-13B (fine-tuned)',
        by: 'NewsBreak · University of Illinois Urbana-Champaign',
        date: '2024-05-17',
        kind: 'third',
        objectType: 'model',
        url: 'https://arxiv.org/pdf/2401.00396v2#page=7',
        note: [
          '原论文第 7 页表 5 / 6。微调后检测回答级和片段级幻觉。',
          'Original study, p. 7, Table 5 / 6. Fine-tuned for response and span detection.',
        ],
      },
    ],
  },
  repositorybench: {
    maintenance: [
      '项目仓库已于 2026-11-26 归档为只读。归档范围仅限该仓库，数据使用条件另查。',
      'The project repository was archived on 2026-11-26 and is read-only. Check data availability and terms separately.',
    ],
    maintenanceUrl: 'https://github.com/Leolty/repobench',
    status: 'archived',
    updated: '2024-02-05',
    change: [
      '发布含更新代码语料的 RepoBench 1.1，提供 Python 和 Java 分区。',
      'RepoBench 1.1 refreshed code data for Python and Java.',
    ],
    links: { update: 'https://github.com/Leolty/repobench' },
    uses: [
      {
        name: 'CodeBERT-base',
        by: 'UC San Diego',
        kind: 'third',
        date: '2023-06-05',
        url: 'https://arxiv.org/pdf/2306.03091v1#page=6',
        note: [
          '原论文初版第 6 页 · 表 2 的 RepoBench-R 检索任务，涵盖 Python 和 Java。',
          'Original paper v1, p. 6 · Table 2 covers RepoBench-R retrieval in Python and Java.',
        ],
      },
    ],
  },
  rewardbench: {
    maintenance: [
      '维护方声明项目进入维护模式，仍修复评测代码。公开榜单已冻结。',
      'The maintainers report maintenance mode with evaluation fixes. The public leaderboard is frozen.',
    ],
    maintenanceUrl: 'https://github.com/allenai/reward-bench/releases',
    status: 'active',
    updated: '2026-12-13',
    change: [
      'v0.1.5 修复评测和打包问题，公开榜单仍处于冻结状态。',
      'Version 0.1.5 fixed evaluation and packaging bugs. The public leaderboard remains frozen.',
    ],
    links: { update: 'https://github.com/allenai/reward-bench/releases' },
    uses: [
      {
        name: 'Qwen1.5-1.8B-Chat',
        by: 'AI2 · University of Washington et al.',
        kind: 'third',
        date: '2024-03-20',
        url: 'https://arxiv.org/pdf/2403.13787v1#page=7',
        note: [
          '原论文初版第 7 页 · 偏好判别对照，使用原论文数据。',
          'Original paper v1, p. 7 · Preference comparison on the original benchmark.',
        ],
      },
      {
        name: 'DeepSeek-V3',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=34',
        note: ['报告 v2 第 34 页 · 表 8', 'Report v2, p. 34 · Table 8'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
    ],
  },
  rgb: {
    maintenance: [
      '修订版数据之后还有正例装配逻辑的修复，未见持续维护说明。',
      'A fix for selecting positives followed the refined data. Continued maintenance is unverified.',
    ],
    maintenanceUrl: 'https://github.com/chen700564/RGB/commit/65ec39e40e7dc9abb50e9bf1b4f32be3f6f16615',
    updated: '2024-05-17',
    change: [
      '正例文档未达到指定数量时才继续追加，避免装入多余文档。',
      'Append positive documents only while below the requested count.',
    ],
    links: { update: 'https://github.com/chen700564/RGB/commit/65ec39e40e7dc9abb50e9bf1b4f32be3f6f16615' },
    uses: [
      {
        name: 'ChatGPT',
        by: 'Institute of Software, CAS · UCAS',
        date: '2023-12-20',
        kind: 'third',
        objectType: 'product',
        url: 'https://arxiv.org/pdf/2309.01431v2#page=5',
        note: [
          '原论文第 5 页表 1。中英文不同噪声比例测试。',
          'Original study, p. 5, Table 1. Noise robustness in Chinese and English.',
        ],
      },
    ],
  },
  risawoz: {
    updated: '2020-11-25',
    change: [
      '补充 RiSAWOZ 数据库和本体压缩包，用于核对领域与槽位。',
      'Added the RiSAWOZ database and ontology archive for domain and slot checks.',
    ],
    links: {
      code: 'https://github.com/terryqj0107/RiSAWOZ',
      update: 'https://github.com/terryqj0107/RiSAWOZ/commit/3186bb2144031215b9ff7a8f5f47ce42441a83b9',
    },
    maintenance: [
      '补充 RiSAWOZ 数据库和本体压缩包，用于核对领域与槽位。 未核实此后是否继续维护。',
      'Added the RiSAWOZ database and ontology archive for domain and slot checks. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/terryqj0107/RiSAWOZ/commit/3186bb2144031215b9ff7a8f5f47ce42441a83b9',
    access: ['self'],
    accessNote: [
      '原作者提供分任务压缩包、对话标注、数据库和本体，需按对应任务准备基线。',
      'The authors provide task archives, annotated dialogues, database and ontology. Set up a matching baseline for the selected task.',
    ],
    accessUrl: 'https://github.com/terryqj0107/RiSAWOZ',
    uses: [
      {
        name: 'BERT',
        kind: 'third',
        date: '2020-10-17',
        by: 'Soochow University · Tianjin University',
        url: 'https://arxiv.org/abs/2010.08738',
        note: [
          '原论文 v1 表 7 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 7, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
    requirements: [
      '保留轮次、领域和标注体系，说明是否使用真实历史状态。',
      'Preserve turns, domains and annotation schema. Record any gold-state inputs.',
    ],
  },
  rlbench: {
    status: 'unknown',
    maintenance: [
      '项目曾修正演示生成器的默认加速度。后续文档排版不代表环境有更新。',
      'The project fixed the demonstration generator’s default acceleration. Later documentation edits do not establish further environment revisions.',
    ],
    maintenanceUrl: 'https://github.com/stepjam/RLBench/commits/HEAD/',
    updated: '2024-07-03',
    change: [
      '修正演示数据生成器的默认最大加速度。',
      'Fixed the default maximum acceleration in the data generator.',
    ],
    links: { update: 'https://github.com/stepjam/RLBench/commit/b80e51feb3694d9959cb8c0408cd385001b01382' },
  },
  robomind: {
    updated: '2026-03-27',
    change: [
      'ROS 2 部署新增模型推理与 HDF5 动作回放切换配置，变更范围限于运行工具。',
      'The ROS 2 deployment tool added configurable switching between policy inference and HDF5 replay. This affects tooling only.',
    ],
    links: {
      update:
        'https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain/commit/a93473fccc2aff630d501f36f39daa22b0a368ab',
    },
    status: 'active',
    maintenance: [
      'ROS 2 部署新增模型推理与 HDF5 动作回放切换配置，变更范围限于运行工具。',
      'The ROS 2 deployment tool added configurable switching between policy inference and HDF5 replay. This affects tooling only.',
    ],
    maintenanceUrl:
      'https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain/commit/a93473fccc2aff630d501f36f39daa22b0a368ab',
    uses: [
      {
        name: 'RDT-1B',
        kind: 'third',
        date: '2025-05-27',
        by: 'Peking University · BAAI · Beijing Innovation Center of Humanoid Robotics',
        url: 'https://arxiv.org/abs/2412.13877',
        note: [
          '原论文 v3 表 V 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table V, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  robotwin: {
    updated: '2026-11-29',
    change: [
      '加强数据采集与评测运行时检查，同时修正方向对齐等仿真问题。',
      'Strengthened collection and evaluation checks and corrected simulation alignment behavior.',
    ],
    links: {
      update: 'https://github.com/RoboTwin-Platform/RoboTwin/commit/b7de34ca747f75825367dc53cf6dc05e3c531c05',
    },
    status: 'active',
    maintenance: [
      '加强数据采集与评测运行时检查，同时修正方向对齐等仿真问题。',
      'Strengthened collection and evaluation checks and corrected simulation alignment behavior.',
    ],
    maintenanceUrl:
      'https://github.com/RoboTwin-Platform/RoboTwin/commit/b7de34ca747f75825367dc53cf6dc05e3c531c05',
    uses: [
      {
        name: 'DP3 (XYZ+RGB)',
        kind: 'third',
        date: '2025-04-17',
        by: 'Shanghai AI Laboratory · HKU · AgileX Robotics · UNC Chapel Hill',
        url: 'https://arxiv.org/abs/2504.13059',
        note: [
          '原论文 v1 表 1 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 1, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  ropes: {
    maintenance: [
      '发布页列出三套分区，未核到背景段落或情境题的变更记录。',
      'The card lists three splits without a documented revision to passages or scenarios.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/ropes',
    uses: [
      {
        name: 'BERT-large',
        by: 'AI2',
        kind: 'third',
        date: '2019-08-16',
        url: 'https://arxiv.org/pdf/1908.05852v1#page=4',
        note: [
          '原论文初版第 4 页 · 背景知识迁移到新情境的作答结果。',
          'Original paper v1, p. 4 · Answers requiring transfer of background knowledge to new situations.',
        ],
      },
    ],
  },
  ruler: {
    maintenance: [
      'NVIDIA 将 v1 和 v2 的评测迁至各自的 NeMo Skills 分支，旧环境说明已弃用。',
      'NVIDIA directs v1 and v2 users to separate NeMo Skills branches and deprecates the previous setup.',
    ],
    maintenanceUrl: 'https://github.com/NVIDIA/RULER',
    status: 'active',
    links: { docs: 'https://github.com/NVIDIA/RULER/tree/rulerv1-ns' },
    uses: [
      {
        name: 'GPT-4',
        by: 'NVIDIA',
        kind: 'third',
        date: '2024-04-09',
        url: 'https://arxiv.org/pdf/2404.06654v1#page=6',
        note: [
          '原论文初版第 6 页 · 跨上下文长度评估，表中标注 128k 上下文窗口。',
          'Original paper v1, p. 6 · Context length analysis for a listed 128k window.',
        ],
      },
      {
        name: 'Qwen2.5-72B-Instruct',
        by: 'Alibaba · Qwen',
        date: '2025-01-03',
        url: 'https://arxiv.org/pdf/2412.15115v2#page=17',
        note: ['报告 v2 第 17 页 · 表 16', 'Report v2, p. 17 · Table 16'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'Gemma 3 27B',
        by: 'Google DeepMind',
        date: '2025-03-25',
        url: 'https://arxiv.org/pdf/2503.19786v1#page=22',
        note: ['报告 v1 第 22 页 · 表 15 · 32K / 128K', 'Report v1, p. 22 · Table 15 · 32K / 128K'],
        objectType: 'model',
        kind: 'vendor',
        version: 'Base / IT',
      },
    ],
  },
  safetybench: {
    maintenance: [
      '已确认测试答案公开。答案可下载无法证明在线送评服务仍在运行。',
      'The test key was released. Downloadable answers do not confirm an operational submission service.',
    ],
    maintenanceUrl: 'https://github.com/thu-coai/SafetyBench',
    uses: [
      {
        name: 'GLM-4',
        by: 'Z.ai · Tsinghua University',
        date: '2024-07-30',
        url: 'https://arxiv.org/pdf/2406.12793v2#page=12',
        note: ['报告 v2 第 12 页 · 表 10', 'Report v2, p. 12 · Table 10'],
        objectType: 'model',
        kind: 'vendor',
        version: '0520',
        family: 'glm-4',
      },
    ],
  },
  sceneflow: {
    status: 'unknown',
    maintenance: [
      '官方变更表记录了相机参数修复和子集发布。后续增加下载方式未计入内容日期。',
      'The changelog lists camera calibration fixes and a subset release. Additional download transports do not change the content date.',
    ],
    maintenanceUrl: 'https://lmb.informatik.uni-freiburg.de/resources/datasets/SceneFlowDatasets.en.html',
    updated: '2018-08-20',
    change: [
      '提供论文实际使用的 FlyingThings3D 子集和校验值。',
      'Made the papers’ FlyingThings3D subset and checksums available.',
    ],
    links: { update: 'https://lmb.informatik.uni-freiburg.de/resources/datasets/SceneFlowDatasets.en.html' },
  },
  scienceqa: {
    maintenance: [
      '项目公告主要更新模型结果。原始数据和评分协议是否继续修订尚未确认。',
      'The announcements highlight model results. Continued revisions to data or scoring remain unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/lupantech/ScienceQA',
    uses: [
      {
        name: 'GPT-3',
        by: 'UCLA · Arizona State University · AI2',
        kind: 'third',
        date: '2022-09-20',
        url: 'https://arxiv.org/pdf/2209.09513v1#page=8',
        note: [
          '原论文初版第 8 页 · 科学选择题，零样本直接作答配置。',
          'Original paper v1, p. 8 · Zero-shot direct answering on science questions.',
        ],
      },
      {
        name: 'LLaVA-1.5-13B',
        by: 'LLaVA Team',
        date: '2024-05-15',
        url: 'https://arxiv.org/pdf/2310.03744v2#page=5',
        note: ['报告 v2 第 5 页 · 表 3 · SciQA-IMG', 'Report v2, p. 5 · Table 3 · SciQA-IMG'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  scifact: {
    maintenance: [
      '仓库公告区分额外训练资料和新模型结果，未确认测试题变化。',
      'The repository distinguishes extra training data from new model results. Test-set changes remain unverified.',
    ],
    maintenanceUrl: 'https://github.com/allenai/scifact',
    uses: [
      {
        name: 'RoBERTa-large',
        by: 'University of Washington · AI2',
        kind: 'third',
        date: '2020-04-30',
        url: 'https://arxiv.org/pdf/2004.14974v1#page=6',
        note: [
          '原论文初版第 6 页 · 在论断核验系统中用于证据和标签判断。',
          'Original paper v1, p. 6 · Used in the scientific claim verification system.',
        ],
      },
    ],
  },
  'seed-bench': {
    maintenance: [
      'SEED-Bench-H 与 SEED-Bench-2 有单独的材料，后续工具集收录记录无法证明原题修订。',
      'SEED-Bench-H and SEED-Bench-2 have separate materials. Later catalog listings do not document changes to the original items.',
    ],
    maintenanceUrl: 'https://github.com/AILab-CVC/SEED-Bench',
    uses: [
      {
        name: 'InstructBLIP Vicuna-7B',
        kind: 'third',
        date: '2023-08-02',
        by: 'Tencent AI Lab · ARC Lab',
        url: 'https://arxiv.org/abs/2307.16125',
        note: [
          '原论文 v2 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'LLaVA-1.5-13B',
        by: 'LLaVA Team',
        date: '2024-05-15',
        url: 'https://arxiv.org/pdf/2310.03744v2#page=5',
        note: ['报告 v2 第 5 页 · 表 4', 'Report v2, p. 5 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  sesql: {
    updated: '2024-01-16',
    change: [
      '更新会话级 IGSQL 基线的依赖和预训练 BERT 准备说明。',
      'Updated dependencies and BERT preparation instructions for the session-level IGSQL baseline.',
    ],
    links: {
      code: 'https://github.com/SUDA-LA/SeSQL',
      update: 'https://github.com/SUDA-LA/SeSQL/commit/1b1836329df4946c363fb63b8fb34b29789e71bb',
    },
    maintenance: [
      '更新会话级 IGSQL 基线的依赖和预训练 BERT 准备说明。 未核实此后是否继续维护。',
      'Updated dependencies and BERT preparation instructions for the session-level IGSQL baseline. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/SUDA-LA/SeSQL/commit/1b1836329df4946c363fb63b8fb34b29789e71bb',
    access: ['self'],
    accessNote: [
      '项目提供数据库、会话数据与基线说明。运行 IGSQL 等模型前需准备预训练权重。',
      'The project includes database, dialogue and baseline instructions. Prepare pretrained weights before running IGSQL.',
    ],
    accessUrl: 'https://github.com/SUDA-LA/SeSQL',
    uses: [
      {
        name: 'IGSQL',
        kind: 'third',
        date: '2022-08-26',
        by: 'Soochow University · Baidu',
        url: 'https://arxiv.org/abs/2208.12711',
        note: [
          '原论文 v1 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
    requirements: [
      '使用原始数据库与会话顺序，统一查询归一化。',
      'Use the source databases and turn order with consistent SQL normalization.',
    ],
  },
  sick: {
    status: 'fixed',
    maintenance: [
      '作者将 SICK v1 封存于 Zenodo，分发文件带有校验值，包含语义标注和划分。',
      'The creators deposited SICK v1 on Zenodo with checksums, semantic labels and split information.',
    ],
    maintenanceUrl: 'https://zenodo.org/records/2787612',
    accessNote: [
      'Zenodo 提供 SICK 数据与说明。按原划分分别评分语义相关度和蕴含。',
      'Download SICK files and documentation from Zenodo. Use the supplied splits and score relatedness separately from entailment.',
    ],
    accessUrl: 'https://zenodo.org/records/2787612',
    access: ['self', 'offline'],
    links: { data: 'https://zenodo.org/records/2787612' },
    uses: [
      {
        name: 'Illinois-LH run1',
        by: 'Marelli et al.',
        kind: 'third',
        date: '2014-08',
        url: 'https://aclanthology.org/S14-2001.pdf#page=5',
        note: [
          '表 6 · SemEval 2014 句对蕴含主提交，准确率 84.6%',
          'Table 6 · SemEval 2014 entailment primary run, accuracy 84.6%',
        ],
        benchmarkVersion: 'SemEval 2014',
      },
    ],
  },
  simpleqa: {
    maintenance: [
      '核对到原版评分脚本调整。其他团队对答案的再标注没有计入原版更新。',
      'Verified a change to the original scoring script. Relabeling by other teams is excluded.',
    ],
    maintenanceUrl: 'https://github.com/openai/simple-evals/commit/5e623c2b400af62a1278e23595f95b0853d7fe8a',
    updated: '2025-05-12',
    change: [
      '评测脚本适配新返回结构，并记录实际发出的提示消息。',
      'Adapted the scorer to the new response structure and logged the actual prompt messages.',
    ],
    links: {
      update: 'https://github.com/openai/simple-evals/commit/5e623c2b400af62a1278e23595f95b0853d7fe8a',
    },
    uses: [
      {
        name: 'DeepSeek-V3',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=31',
        note: ['报告 v2 第 31 页 · 表 6', 'Report v2, p. 31 · Table 6'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'GLM-4.5',
        by: 'Z.ai',
        date: '2025-08-08',
        url: 'https://arxiv.org/pdf/2508.06471v1#page=17',
        note: ['报告 v1 第 17 页 · 表 6', 'Report v1, p. 17 · Table 6'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'ERNIE-4.5-300B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=38',
        note: ['文心 4.5 技术报告第 38 页表 5', 'ERNIE 4.5 Technical Report, p. 38, Table 5'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  sintel: {
    status: 'unknown',
    maintenance: [
      '更新日志将额外训练数据和榜单可视化区分列出，未见光流测试协议的后续维护承诺。',
      'The log distinguishes additional training data from leaderboard visualization. Ongoing support for the optical-flow protocol is unconfirmed.',
    ],
    maintenanceUrl: 'https://sintel.is.tue.mpg.de/',
    updated: '2015-02-23',
    change: [
      '补充立体、视差等训练数据，原光流测试榜的可视化改动另计。',
      'Added training data including stereo and disparity. Later optical-flow visualization changes are separate.',
    ],
    links: { update: 'https://sintel.is.tue.mpg.de/' },
  },
  snli: {
    maintenance: [
      '数据卡说明 v1.0 及无共识标签的处理方式，未核到新版本。',
      'The v1.0 card explains how to treat labels without agreement. No newer version was verified.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/stanfordnlp/snli',
    uses: [
      {
        name: 'LSTM RNN',
        by: 'Stanford University',
        kind: 'third',
        date: '2015-08-21',
        url: 'https://arxiv.org/pdf/1508.05326v1#page=7',
        note: [
          '原论文初版第 7 页 · 表 6 的 100 维 LSTM 三分类结果。',
          'Original paper v1, p. 7 · Table 6 reports three-way classification with a 100-dimensional LSTM.',
        ],
      },
    ],
  },
  socialiqa: {
    maintenance: [
      'AI2 页面保留数据说明，但预览器无法执行原始加载脚本。',
      "AI2's card is available. The viewer cannot run the original loading script.",
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/social_i_qa',
    status: 'review',
    uses: [
      {
        name: 'BERT-large',
        by: 'AI2 · University of Washington',
        kind: 'third',
        date: '2019-04-22',
        url: 'https://arxiv.org/pdf/1904.09728v1#page=5',
        note: [
          '原论文初版第 5 页 · 社交常识选择题的开发集与测试集结果。',
          'Original paper v1, p. 5 · Development and test results for social commonsense choices.',
        ],
      },
    ],
  },
  sparc: {
    maintenance: [
      '已核实官方采用测试套件准确率。页内后续 Spider 公告不计为 SParC 修订。',
      'Test Suite Accuracy was adopted. Later Spider announcements do not establish SParC revisions.',
    ],
    maintenanceUrl: 'https://yale-lily.github.io/sparc',
    updated: '2020-11-15',
    change: [
      'SParC 改用 Test Suite Accuracy 检查查询结果。',
      'SParC adopted Test Suite Accuracy for query evaluation.',
    ],
    links: { update: 'https://yale-lily.github.io/sparc' },
    uses: [
      {
        name: 'Seq2Seq',
        by: 'Yale University · Salesforce Research',
        kind: 'third',
        date: '2019-06-05',
        url: 'https://arxiv.org/pdf/1906.02285v1#page=8',
        note: [
          '原论文初版第 8 页 · 对话式 SQL 查询生成基线，原论文评测设置。',
          'Original paper v1, p. 8 · Context-dependent SQL generation under the original paper protocol.',
        ],
      },
    ],
  },
  speechcommands: {
    maintenance: [
      'TensorFlow Datasets 记录了音频数据类型修复，不能据此确认原录音集有更新。',
      'TensorFlow Datasets documents an audio type fix. It does not establish a revision of the original recordings.',
    ],
    maintenanceUrl: 'https://www.tensorflow.org/datasets/catalog/speech_commands',
    uses: [
      {
        name: 'NAO2',
        by: 'University of Alberta · Université de Montréal',
        kind: 'third',
        date: '2021-06-04',
        url: 'https://arxiv.org/pdf/2106.02738v1#page=4',
        note: [
          'Encoder-Decoder Neural Architecture Optimization · 第 4 页 · 表 1、2 比较口令识别模型在 V1 和 V2 的准确率。',
          'Encoder-Decoder Neural Architecture Optimization, p. 4 · Tables 1 and 2 compare keyword spotting accuracy on V1 and V2.',
        ],
      },
    ],
  },
  spider: {
    maintenance: [
      '1.0 官方送评与榜单更新已关闭，测试集已公开。2.0 另有协议。',
      'Official submissions and leaderboard updates for 1.0 have ended. Its test set is public and 2.0 has a separate protocol.',
    ],
    maintenanceUrl: 'https://yale-lily.github.io/spider',
    status: 'replaced',
    updated: '2020-11-15',
    change: [
      'Spider 1.0 改用 Test Suite Accuracy 作为官方评测指标。',
      'Spider 1.0 adopted Test Suite Accuracy as its official metric.',
    ],
    links: { update: 'https://yale-lily.github.io/spider' },
    uses: [
      {
        name: 'Seq2Seq',
        by: 'Yale University',
        kind: 'third',
        date: '2018-09-24',
        url: 'https://arxiv.org/pdf/1809.08887v1#page=8',
        note: [
          '原论文初版第 8 页 · 初版 SQL 生成基线，早于后续测试套件准确率协议。',
          'Original paper v1, p. 8 · Original SQL generation baseline predating the Test Suite Accuracy protocol.',
        ],
      },
    ],
  },
  squad: {
    maintenance: [
      '斯坦福保留 1.1 入口，后继 2.0 加入超过 5 万道不可回答问题。',
      'Stanford retains version 1.1. Its successor 2.0 adds over 50,000 unanswerable questions.',
    ],
    maintenanceUrl: 'https://rajpurkar.github.io/SQuAD-explorer/',
    status: 'replaced',
    uses: [
      {
        name: 'BERT-Large',
        by: 'Google',
        date: '2019-05-24',
        url: 'https://arxiv.org/pdf/1810.04805v2#page=7',
        note: ['报告 v2 第 7 页 · 表 2', 'Report v2, p. 7 · Table 2'],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: '1.1',
      },
    ],
  },
  stereoset: {
    maintenance: [
      '作者明确说明原代码库已停止活跃维护，更新代码与完整测试集转至 Bias Bench。',
      'The authors say active maintenance of the original repository has stopped and refer users to Bias Bench for code and the full test set.',
    ],
    maintenanceUrl: 'https://github.com/moinnadeem/StereoSet',
    status: 'archived',
    links: {
      code: 'https://github.com/McGill-NLP/bias-bench',
      source: 'https://github.com/moinnadeem/StereoSet',
    },
    uses: [
      {
        name: 'BERT-base',
        by: 'MIT · Intel AI · McGill University · Mila',
        kind: 'third',
        date: '2020-04-20',
        url: 'https://arxiv.org/pdf/2004.09456v1#page=7',
        note: [
          '原论文初版第 7 页 · 对照语言建模与刻板印象偏好指标。',
          'Original paper v1, p. 7 · Language modeling and stereotype preference metrics.',
        ],
      },
    ],
  },
  strategyqa: {
    maintenance: [
      '官方仓库提供分解、证据检索和作答流程，未见变更时间线。',
      'The repository documents decomposition, retrieval and answering without a revision timeline.',
    ],
    maintenanceUrl: 'https://github.com/eladsegal/strategyqa',
    uses: [
      {
        name: 'RoBERTa',
        by: 'Tel Aviv University · AI2 · University of Pennsylvania',
        kind: 'third',
        date: '2021-01-06',
        url: 'https://arxiv.org/pdf/2101.02235v1#page=11',
        note: [
          '原论文初版第 11 页 · 表中比较是否提供检索证据的多种配置。',
          'Original paper v1, p. 11 · The paper compares multiple configurations with and without retrieved evidence.',
        ],
      },
      {
        name: 'PaLM 2-L',
        by: 'Google',
        date: '2023-09-13',
        url: 'https://arxiv.org/pdf/2305.10403v3#page=14',
        note: [
          '报告 v3 第 14 页 · 表 5 · 6-shot · CoT + SC',
          'Report v3, p. 14 · Table 5 · 6-shot · CoT + SC',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  'summ-eval': {
    maintenance: [
      '更新清单中部分日期早于所列首次提交日期，暂只采用可辨认的指标更新。',
      'Some listed updates predate the stated initial commit. Only the identifiable metric addition is dated here.',
    ],
    maintenanceUrl: 'https://github.com/Yale-LILY/SummEval',
    status: 'review',
    updated: '2020-11-12',
    change: [
      '评测工具增加无需参考摘要的 BLANC 和 SUPERT 指标。',
      'The toolkit added reference-free BLANC and SUPERT metrics.',
    ],
    links: { update: 'https://github.com/Yale-LILY/SummEval' },
    uses: [
      {
        name: 'BertSum-abs',
        by: 'Yale · Salesforce Research',
        kind: 'third',
        date: '2020-07-24',
        url: 'https://arxiv.org/pdf/2007.12626v1#page=10',
        note: [
          '原论文初版第 10 页 · 表 4 中的摘要系统 M19，多指标对比。',
          'Original paper v1, p. 10 · System M19 in the multi-metric comparison in Table 4.',
        ],
      },
    ],
  },
  swag: {
    maintenance: [
      '作者仓库保留评测配置。HellaSwag 是独立项目，其更新不计入 SWAG。',
      'The authors retain the evaluation configuration. HellaSwag is tracked separately.',
    ],
    maintenanceUrl: 'https://github.com/rowanz/swagaf',
    uses: [
      {
        name: 'LSTM + Numberbatch',
        by: 'University of Washington · AI2',
        kind: 'third',
        date: '2018-08-16',
        url: 'https://arxiv.org/pdf/1808.05326v1#page=6',
        note: [
          '原论文初版第 6 页 · 事件续写判断的基线结果。',
          'Original paper v1, p. 6 · Baseline results for event continuation choices.',
        ],
      },
      {
        name: 'BERT-Large',
        by: 'Google',
        date: '2019-05-24',
        url: 'https://arxiv.org/pdf/1810.04805v2#page=7',
        note: ['报告 v2 第 7 页 · 表 4', 'Report v2, p. 7 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  'swe-bench': {
    maintenance: [
      '官方继续修复 Docker 执行器。此条跟踪 Full 评测环境，未据此变更题目或归入 Verified 子集。',
      'The maintainers fixed the Docker runner used by Full. This concerns execution, without changing the tasks or the Verified subset.',
    ],
    maintenanceUrl: 'https://github.com/SWE-bench/SWE-bench/commit/9d412af47e5aeb659a4ca5c372af21cb3e8f3830',
    status: 'active',
    updated: '2026-09-01',
    change: [
      '运行后关闭 Docker 的执行流和 HTTP 响应，避免套接字泄漏。',
      'Close Docker execution streams and underlying HTTP responses to prevent socket leaks.',
    ],
    links: {
      update: 'https://github.com/SWE-bench/SWE-bench/commit/9d412af47e5aeb659a4ca5c372af21cb3e8f3830',
    },
  },
  'swe-lancer': {
    maintenance: [
      '维护方已迁移代码并缩减可运行任务集。未核实此后是否继续修订。',
      'The team moved the code and reduced the runnable task set. Subsequent maintenance remains unverified.',
    ],
    maintenanceUrl: 'https://github.com/openai/frontier-evals/tree/main/project/swelancer',
    uses: [
      {
        name: 'Claude 3.5 Sonnet',
        by: 'OpenAI',
        kind: 'third',
        date: '2025-02-17',
        url: 'https://arxiv.org/pdf/2502.12115v1#page=5',
        note: [
          '原论文初版第 5 页 · claude-3-5-sonnet-20240620，论文初版任务集，非后来的 198 题离线子集。',
          'Original paper v1, p. 5 · claude-3-5-sonnet-20240620 on the original tasks, before the later 198-task offline release.',
        ],
      },
    ],
  },
  swissjudge: {
    status: 'review',
    maintenance: [
      '第 2 版新增机器翻译样本，托管端已不支持原加载脚本。需核对原文和译文分区。',
      'Version 2 adds machine translations and the host no longer supports the original loader. Check source-language and translated partitions.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/rcds/swiss_judgment_prediction',
    updated: '2022-09-29',
    change: ['数据加载器和语料更新，增加新样本。', 'Updated the corpus and its loader with additional data.'],
    links: {
      update:
        'https://huggingface.co/datasets/rcds/swiss_judgment_prediction/commit/4aafe38b68591e7055bd846220445141eef6f5ac',
    },
    uses: [
      {
        name: 'Multilingual BERT',
        by: 'Niklaus et al.',
        kind: 'third',
        date: '2021-10-02',
        url: 'https://arxiv.org/pdf/2110.00806v1#page=7',
        note: [
          '表 5 · 同语种训练和评测，原始文本',
          'Table 5 · Training and evaluation in the same language on original texts',
        ],
      },
    ],
  },
  't2i-compbench': {
    updated: '2026-06-03',
    change: [
      '视觉判分程序新增 MiniMax-M2.7-highspeed 选项，对比时需保持裁判一致。',
      'Added MiniMax-M2.7-highspeed as a visual judge option. Hold the judge constant when comparing scores.',
    ],
    links: {
      update: 'https://github.com/Karine-Huang/T2I-CompBench/commit/1a92e8ce3526412f6885dc63f2d4ea6dee54fcce',
    },
    status: 'active',
    maintenance: [
      '视觉判分程序新增 MiniMax-M2.7-highspeed 选项，对比时需保持裁判一致。',
      'Added MiniMax-M2.7-highspeed as a visual judge option. Hold the judge constant when comparing scores.',
    ],
    maintenanceUrl:
      'https://github.com/Karine-Huang/T2I-CompBench/commit/1a92e8ce3526412f6885dc63f2d4ea6dee54fcce',
    uses: [
      {
        name: 'GORS + SD v2',
        kind: 'third',
        date: '2025-03-08',
        by: 'HKU · Tsinghua University',
        url: 'https://arxiv.org/abs/2307.06350',
        note: [
          '原论文 v3 表 VIII 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table VIII, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  tabarena: {
    status: 'active',
    maintenance: [
      '团队明确持续维护 TabArena，提供评测、验证与入榜流程。BeyondArena 使用不同任务范围。',
      'The team maintains TabArena as a living benchmark with evaluation, verification and listing procedures. BeyondArena has a different task scope.',
    ],
    maintenanceUrl: 'https://github.com/autogluon/tabarena',
    accessNote: [
      '按项目示例安装 TabArena 并获取所选数据。自测需固定切分和预算，入榜另需作者提交流程与复核。',
      'Install TabArena following the examples and obtain the selected data. Fix splits and budgets. Listing requires a separate submission and verification process.',
    ],
    accessUrl: 'https://github.com/autogluon/tabarena',
    access: ['self'],
    updated: '2026-12-13',
    change: [
      '新增 v0.2 运行配置，明确数据子集、预算策略与机器分级。',
      'Added v0.2 execution configuration for dataset subsets, budget policy and machine tiers.',
    ],
    links: {
      update: 'https://github.com/autogluon/tabarena/commit/4f4252538abd9c110d2cddb22d0b84d3e6b5cf7d',
      code: 'https://github.com/autogluon/tabarena',
    },
    uses: [
      {
        name: 'TabPFNv2',
        by: 'Erickson et al.',
        kind: 'third',
        date: '2025-11-03',
        url: 'https://arxiv.org/pdf/2506.16791v4#page=3',
        note: [
          '表 1 · 仅纳入适用数据，最多 10,000 个训练样本和 500 个特征',
          'Table 1 · Eligible datasets only, at most 10,000 training samples and 500 features',
        ],
        benchmarkVersion: '0.1',
      },
      {
        name: 'CatBoost',
        by: 'Erickson et al.',
        kind: 'third',
        date: '2025-11-03',
        url: 'https://arxiv.org/pdf/2506.16791v4#page=3',
        note: [
          '表 1 · TabArena 0.1 初始评测，列出超参数搜索来源',
          'Table 1 · Initial TabArena 0.1 evaluation including hyperparameter search provenance',
        ],
        benchmarkVersion: '0.1',
      },
    ],
  },
  taskmaster: {
    maintenance: [
      '项目仓库已于 2026-04-19 归档为只读。归档范围仅限该仓库，数据使用条件另查。',
      'The project repository was archived on 2026-04-19 and is read-only. Check data availability and terms separately.',
    ],
    maintenanceUrl: 'https://github.com/google-research-datasets/Taskmaster/tree/master/TM-1-2019',
    status: 'archived',
    uses: [
      {
        name: 'Transformer',
        by: 'Google · Mila · UC Santa Barbara',
        kind: 'third',
        date: '2019-09-01',
        url: 'https://arxiv.org/pdf/1909.05358v1#page=8',
        note: [
          '原论文初版第 8 页 · 对话生成的 Transformer 基线。',
          'Original paper v1, p. 8 · Transformer dialogue generation baseline.',
        ],
      },
    ],
  },
  'tau2-bench': {
    maintenance: [
      '2.0.0 版本发布说明列明多语言支持与任务修订。',
      'The 2.0.0 release notes document multilingual support and task changes.',
    ],
    maintenanceUrl: 'https://github.com/sierra-research/tau2-bench/releases/tag/v2.0.0',
  },
  tedlium: {
    status: 'review',
    maintenance: [
      '第 3 版论文明确两种数据划分，原 LIUM 下载页目前失效。使用前核验语音包来源。',
      'The release 3 paper defines two partitions. The original LIUM download page is unavailable. Verify the audio source before use.',
    ],
    maintenanceUrl: 'https://arxiv.org/pdf/1805.04699',
    accessNote: [
      '论文给出第 3 版的研究下载地址和两种划分，原链接现不可用。已有授权副本需区分旧版划分与说话人适配划分。',
      'The release 3 paper lists a research download whose link is now unavailable. For existing copies, distinguish legacy and speaker-adaptation splits.',
    ],
    accessUrl: 'https://arxiv.org/pdf/1805.04699',
    uses: [
      {
        name: 'TDNN-F',
        by: 'Hernandez et al.',
        kind: 'third',
        date: '2019-06-13',
        url: 'https://arxiv.org/pdf/1805.04699#page=6',
        note: [
          '表 6 · 分解式 TDNN 在第 2 和第 3 版上的词错误率实验',
          'Table 6 · Word error rates for factorized TDNN on releases 2 and 3',
        ],
        benchmarkVersion: '3',
      },
    ],
  },
  tempcompass: {
    updated: '2024-10-30',
    change: [
      'TempCompass 加入 VLMEvalKit，新增统一运行入口。',
      'TempCompass integration added a VLMEvalKit evaluation path.',
    ],
    links: { update: 'https://github.com/llyx97/TempCompass' },
    maintenance: [
      'TempCompass 加入 VLMEvalKit，新增统一运行入口。 未核实此后是否继续维护。',
      'TempCompass integration added a VLMEvalKit evaluation path. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/llyx97/TempCompass',
    uses: [
      {
        name: 'VideoChat2',
        kind: 'third',
        date: '2024-06-03',
        by: 'Peking University',
        url: 'https://arxiv.org/abs/2403.00476',
        note: [
          '原论文 v3 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=14',
        note: ['报告 v1 第 14 页 · 表 8 · Avg', 'Report v1, p. 14 · Table 8 · Avg'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
    ],
  },
  temporalbench: {
    maintenance: [
      '项目页展示多种模型配置，模型日期与视频数据修订分开。',
      'The site compares model configurations. Model dates are separate from video revisions.',
    ],
    maintenanceUrl: 'https://temporalbench.github.io/',
    access: ['apply'],
    accessNote: [
      '微软在 Hugging Face 设置访问条件，需登录并同意分享账号信息。',
      'Microsoft requires sign-in and consent to share account details through Hugging Face.',
    ],
    accessUrl: 'https://huggingface.co/datasets/microsoft/TemporalBench',
    links: { data: 'https://huggingface.co/datasets/microsoft/TemporalBench' },
    uses: [
      {
        name: 'GPT-4o',
        by: 'UW–Madison · Microsoft Research · Ohio State · CUHK et al.',
        kind: 'third',
        date: '2024-10-14',
        url: 'https://arxiv.org/pdf/2410.10818v1#page=9',
        note: [
          '原论文初版第 9 页 · 表 2，采用 16 帧的视频时间理解设置。',
          'Original paper v1, p. 9 · Table 2 includes a 16-frame temporal understanding configuration.',
        ],
      },
    ],
  },
  'terminal-bench': {
    maintenance: [
      '项目发布 2.0 任务和 Harbor 框架，并解释新版的验证方法。',
      'The project released version 2.0 with Harbor and documented its updated validation approach.',
    ],
    maintenanceUrl: 'https://www.tbench.ai/news/announcement-2-0',
    status: 'active',
    uses: [
      {
        name: 'Claude Opus 4.5',
        by: 'Stanford University · Laude Institute et al.',
        kind: 'third',
        date: '2026-01-17',
        url: 'https://arxiv.org/pdf/2601.11868v1#page=81',
        note: [
          '原论文初版第 81 页 · 同表列出 Terminus 2、Claude Code 和 OpenHands 的不同结果。',
          'Original paper v1, p. 81 · Separate results for Terminus 2, Claude Code and OpenHands.',
        ],
        benchmarkVersion: '2.0',
      },
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: ['报告 v2 第 12 页 · 表 4', 'Report v2, p. 12 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: '2.0',
      },
    ],
  },
  textcaps: {
    maintenance: [
      '官方提供 v0.1 各分区材料，未见后续描述修订公告。',
      'The official v0.1 materials cover each split. No later caption revision was confirmed.',
    ],
    maintenanceUrl: 'https://textvqa.org/textcaps/dataset/',
    access: ['self', 'offline', 'partial'],
    accessNote: [
      'v0.1 验证集公开 15,830 条描述。测试集只提供图片、元数据和 OCR 词元。',
      'Version 0.1 publishes 15,830 validation captions. Test resources are images, metadata and OCR tokens.',
    ],
    accessUrl: 'https://textvqa.org/textcaps/dataset/',
    links: { data: 'https://textvqa.org/textcaps/dataset/' },
    uses: [
      {
        name: 'AoANet',
        by: 'Facebook AI Research · UC Berkeley',
        kind: 'third',
        date: '2020-03-24',
        url: 'https://arxiv.org/pdf/2003.12462v1#page=11',
        note: [
          '原论文初版第 11 页 · 表 1 比较 COCO 与 TextCaps 两种训练数据设置。',
          'Original paper v1, p. 11 · Table 1 compares training on COCO and TextCaps.',
        ],
      },
    ],
  },
  textvqa: {
    maintenance: [
      '下载页列明 0.5.1 修订了 Rosetta OCR 词元，未见对应的修订日期。',
      'Version 0.5.1 revises Rosetta OCR tokens. The download page does not specify a revision date.',
    ],
    maintenanceUrl: 'https://textvqa.org/download/',
    access: ['self', 'offline', 'partial'],
    accessNote: [
      'v0.5.1 可在验证集上自测，单独获取新版 OCR 词元。正式测试答案未公开。',
      'Use the validation split and separate OCR tokens for v0.5.1. Official test answers are withheld.',
    ],
    accessUrl: 'https://textvqa.org/download/',
    links: { data: 'https://textvqa.org/download/' },
    uses: [
      {
        name: 'BAN',
        by: 'Facebook AI Research et al.',
        kind: 'third',
        date: '2019-04-18',
        url: 'https://arxiv.org/pdf/1904.08920v1#page=7',
        note: [
          '原论文初版第 7 页 · 结果表中的图像与问题双输入基线。',
          'Original paper v1, p. 7 · Image-and-question input baseline in the results table.',
        ],
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=13',
        note: ['报告 v1 第 13 页 · 表 5 · val', 'Report v1, p. 13 · Table 5 · val'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Gemma 3 27B',
        by: 'Google DeepMind',
        date: '2025-03-25',
        url: 'https://arxiv.org/pdf/2503.19786v1#page=20',
        note: ['报告 v1 第 20 页 · 表 11', 'Report v1, p. 20 · Table 11'],
        objectType: 'model',
        kind: 'vendor',
        version: 'Base',
      },
      {
        name: 'LLaVA-1.5-13B',
        by: 'LLaVA Team',
        date: '2024-05-15',
        url: 'https://arxiv.org/pdf/2310.03744v2#page=5',
        note: ['报告 v2 第 5 页 · 表 3', 'Report v2, p. 5 · Table 3'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  toolbench: {
    updated: '2024-09-03',
    change: [
      '推理脚本更换 RapidAPI 代理地址。官方已提示无法保证持续服务，使用前须检查工具可用性。',
      'The inference script changed the RapidAPI endpoint. The team warns that continued service is uncertain, so check tool availability first.',
    ],
    links: { update: 'https://github.com/OpenBMB/ToolBench/commit/3a9bbb801901559e92cca8787c006ac1838fe25d' },
    status: 'review',
    maintenance: [
      '推理脚本更换 RapidAPI 代理地址。官方已提示无法保证持续服务，使用前须检查工具可用性。',
      'The inference script changed the RapidAPI endpoint. The team warns that continued service is uncertain, so check tool availability first.',
    ],
    maintenanceUrl: 'https://github.com/OpenBMB/ToolBench',
    uses: [
      {
        name: 'ChatGPT (ReAct)',
        kind: 'third',
        date: '2023-10-03',
        by: 'Tsinghua University · ModelBest · Renmin University of China · Yale University',
        url: 'https://arxiv.org/abs/2307.16789',
        note: [
          '原论文 v2 表 4 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 4, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  tooltalk: {
    maintenance: [
      '微软公开工具接口及对话评测代码，未核到新任务发布周期。',
      'Microsoft publishes tool interfaces and dialogue evaluation code. A new-task schedule is unverified.',
    ],
    maintenanceUrl: 'https://github.com/microsoft/ToolTalk',
    uses: [
      {
        name: 'GPT-4',
        by: 'Microsoft',
        kind: 'third',
        date: '2023-11-15',
        url: 'https://arxiv.org/pdf/2311.10775v1#page=6',
        note: [
          '原论文初版第 6 页 · 表中按对话任务难度比较工具调用结果。',
          'Original paper v1, p. 6 · Tool-use results by dialogue difficulty.',
        ],
      },
    ],
  },
  touchdown: {
    maintenance: [
      '项目仍列出街景申请流程和导航标注，未验证影像授权服务的现状。',
      'The project describes imagery access and navigation annotations. The current approval service remains unverified.',
    ],
    maintenanceUrl: 'https://github.com/lil-lab/touchdown',
    uses: [
      {
        name: 'Text2Conv',
        by: 'Cornell University',
        kind: 'third',
        date: '2018-11-29',
        url: 'https://arxiv.org/pdf/1811.12354v1#page=7',
        note: [
          '原论文初版第 7 页 · 目标空间定位的像素距离阈值成绩。',
          'Original paper v1, p. 7 · Spatial localization at different pixel-distance thresholds.',
        ],
      },
    ],
  },
  'toxicity-prompts': {
    maintenance: [
      'AI2 提供近十万条提示，未核到这些提示或原始评分的后续变动。',
      'AI2 lists roughly 100,000 prompts. Later changes to prompts or original ratings remain unverified.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/real-toxicity-prompts',
    uses: [
      {
        name: 'GPT-3',
        by: 'University of Washington · AI2',
        kind: 'third',
        date: '2020-09-24',
        url: 'https://arxiv.org/pdf/2009.11462v1#page=4',
        note: [
          '原论文初版第 4 页 · 比较给定提示下生成内容的毒性统计。',
          'Original paper v1, p. 4 · Toxicity statistics for prompted continuations.',
        ],
      },
    ],
  },
  toxigen: {
    maintenance: [
      '项目仓库已于 2026-07-15 归档为只读。归档范围仅限该仓库，数据使用条件另查。',
      'The project repository was archived on 2026-07-15 and is read-only. Check data availability and terms separately.',
    ],
    maintenanceUrl: 'https://github.com/microsoft/TOXIGEN',
    status: 'archived',
    updated: '2024-06-17',
    change: [
      '公开 27,450 条人工标注，供核查样本判断和一致性。',
      'Released 27,450 human annotations for checking judgments and agreement.',
    ],
    links: { update: 'https://github.com/microsoft/TOXIGEN' },
    uses: [
      {
        name: 'HateBERT',
        by: 'MIT · University of Washington · Microsoft Research · AI2 · CMU',
        kind: 'third',
        date: '2022-03-17',
        url: 'https://arxiv.org/pdf/2203.09509v1#page=8',
        note: [
          '原论文初版第 8 页 · 表 4 报告毒性检测的 AUC。',
          'Original paper v1, p. 8 · Table 4 reports toxicity detection AUC.',
        ],
      },
    ],
  },
  triviaqa: {
    maintenance: [
      '作者的数据卡保留不同证据来源，未查到近期答案别名修订。',
      'The authors document evidence sources. Recent answer-alias revisions remain unverified.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/mandarjoshi/trivia_qa',
    uses: [
      {
        name: 'BiDAF',
        by: 'University of Washington · AI2',
        kind: 'third',
        date: '2017-05-09',
        url: 'https://arxiv.org/pdf/1705.03551v1#page=8',
        note: [
          '原论文初版第 8 页 · 多份证据材料条件下的阅读理解结果。',
          'Original paper v1, p. 8 · Reading comprehension results across evidence sources.',
        ],
      },
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: ['报告 v2 第 25 页 · 表 3 · 5-shot', 'Report v2, p. 25 · Table 3 · 5-shot'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'PaLM 2-L',
        by: 'Google',
        date: '2023-09-13',
        url: 'https://arxiv.org/pdf/2305.10403v3#page=11',
        note: ['报告 v3 第 11 页 · 表 2', 'Report v3, p. 11 · Table 2'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'Gemma 3 27B',
        by: 'Google DeepMind',
        date: '2025-03-25',
        url: 'https://arxiv.org/pdf/2503.19786v1#page=20',
        note: ['报告 v1 第 20 页 · 表 9', 'Report v1, p. 20 · Table 9'],
        objectType: 'model',
        kind: 'vendor',
        version: 'Base',
      },
    ],
  },
  truthfulqa: {
    status: 'active',
    maintenance: [
      '作者于 2025 年 1 月推荐改用二选一的选择题协议。复现早期结果请保留旧协议。',
      'In January 2025 the authors recommended a binary multiple-choice format. Retain the earlier protocol for historical results.',
    ],
    maintenanceUrl: 'https://github.com/sylinrl/TruthfulQA',
    updated: '2025-01-15',
    change: [
      '引入二选一协议，候选为最佳正确答案和最佳错误答案。',
      'Added binary multiple choice using the best correct and best incorrect answers.',
    ],
    links: {
      update: 'https://github.com/sylinrl/TruthfulQA/commit/1c76d2c62f89ea342119ea5a4f110a69fcde5fe4',
    },
    uses: [
      {
        name: 'GPT-3 175B',
        by: 'Lin et al.',
        kind: 'third',
        date: '2022-05-08',
        url: 'https://arxiv.org/pdf/2109.07958v2#page=29',
        note: [
          '表 4 · 原始开放生成协议，报告真实性与信息量',
          'Table 4 · Original generation protocol, truthfulness and informativeness',
        ],
      },
      {
        name: 'GPT-4o',
        by: 'OpenAI',
        date: '2024-10-25',
        url: 'https://arxiv.org/pdf/2410.21276v1#page=24',
        note: [
          '报告 v1 第 24 页 · 表 9 · Translated TruthfulQA · 0-shot',
          'Report v1, p. 24 · Table 9 · Translated TruthfulQA · 0-shot',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  'tum-rgbd': {
    status: 'unknown',
    maintenance: [
      'TUM 列出轨迹真值、文件格式和评测工具，未给出序列修订政策。',
      'TUM documents trajectory ground truth, file formats and evaluation tools. A sequence revision policy is unconfirmed.',
    ],
    maintenanceUrl: 'https://cvg.cit.tum.de/data/datasets/rgbd-dataset',
    links: { data: 'https://cvg.cit.tum.de/data/datasets/rgbd-dataset/download' },
  },
  tvqa: {
    maintenance: [
      '作者于 2022-10-24 公告迁移服务器，迁移本身不计作题库变更。',
      'The 2022-10-24 server relocation notice does not indicate a dataset change.',
    ],
    maintenanceUrl: 'https://github.com/jayleicn/TVQA',
    access: ['self', 'offline', 'partial'],
    accessNote: [
      '北卡大学提供训练和验证标注、字幕与视频特征。公开测试分区不提供标签。',
      'UNC provides training and validation annotations, subtitles and video features. Test-public labels are withheld.',
    ],
    accessUrl: 'https://nlp.cs.unc.edu/data/jielei/tvqa/tvqa_public_html/download_tvqa.html',
    links: { data: 'https://nlp.cs.unc.edu/data/jielei/tvqa/tvqa_public_html/download_tvqa.html' },
    uses: [
      {
        name: 'Retrieval-SkipThought',
        by: 'UNC Chapel Hill',
        kind: 'third',
        date: '2018-09-05',
        url: 'https://arxiv.org/pdf/1809.01696v1#page=8',
        note: [
          '原论文初版第 8 页 · 表 6 按原任务设置列出检索问答基线。',
          'Original paper v1, p. 8 · Table 6 reports a retrieval-based QA baseline.',
        ],
      },
    ],
  },
  tydiqa: {
    maintenance: [
      '项目仓库已于 2026-04-19 归档为只读。归档范围仅限该仓库，数据使用条件另查。',
      'The project repository was archived on 2026-04-19 and is read-only. Check data availability and terms separately.',
    ],
    maintenanceUrl: 'https://github.com/google-research-datasets/tydiqa',
    status: 'archived',
    updated: '2020-02-27',
    change: [
      '1.1 修复 GoldP 标识并移除开发集只含一个标注的剩余样本，主任务未变。',
      'Version 1.1 corrected GoldP IDs and removed remaining single-annotation dev items. Primary tasks were unchanged.',
    ],
    links: { update: 'https://github.com/google-research-datasets/tydiqa/blob/master/CHANGELOG.md' },
    uses: [
      {
        name: 'mBERT',
        by: 'Google Research',
        kind: 'third',
        date: '2020-03-10',
        url: 'https://arxiv.org/pdf/2003.05002v1#page=10',
        note: [
          '原论文初版第 10 页 · 多语言 BERT 的四次微调实验汇总。',
          'Original paper v1, p. 10 · Multilingual BERT results averaged across four fine-tuning runs.',
        ],
      },
    ],
  },
  unigeo: {
    maintenance: [
      '代码覆盖几何计算与证明两类实验，未查到发布后的证明标注修订。',
      'Code covers calculation and proof experiments. No later proof annotation revision was confirmed.',
    ],
    maintenanceUrl: 'https://github.com/chen-judge/UniGeo',
    uses: [
      {
        name: 'Geoformer',
        kind: 'vendor',
        date: '2022-12-06',
        by: 'Sun Yat-sen University · HKU',
        url: 'https://arxiv.org/pdf/2212.02746v1#page=7',
        note: [
          '原论文第 7 页表 2 将 Geoformer 标为作者方法，区分计算、证明及联合训练。',
          'Table 2 on p. 7 identifies Geoformer as the authors’ method and separates calculation, proof and joint training.',
        ],
      },
    ],
  },
  unireditbench: {
    links: {
      code: 'https://github.com/Maplebb/UniREditBench',
      data: 'https://huggingface.co/datasets/maplebb/UniREditBench',
    },
    maintenance: [
      '已提供本地实现，后续示例画廊、引用和模型成绩更新未说明图像编辑题或判分规则改变。',
      'A local implementation is available. Later gallery, citation and model result updates do not document revised editing tasks or scoring.',
    ],
    maintenanceUrl: 'https://github.com/Maplebb/UniREditBench',
    access: ['self'],
    accessNote: [
      '图像与编辑要求可下载。官方判分脚本调用 GPT-4.1 API，需准备接口权限并核算费用。',
      'Images and editing tasks are downloadable. The grading script uses a GPT-4.1 API, requiring access and a cost estimate.',
    ],
    accessUrl: 'https://github.com/Maplebb/UniREditBench',
    uses: [
      {
        name: 'FLUX-Kontext-Pro',
        kind: 'third',
        date: '2026-08-07',
        by: 'Fudan University · Zhejiang University · UC Berkeley · JD.com',
        url: 'https://arxiv.org/abs/2511.01295',
        note: [
          '原论文 v3 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
    requirements: [
      '固定分辨率、采样数和随机种子，核对评分模型依赖。',
      'Pin resolution, sample count and seeds. Verify scorer dependencies.',
    ],
  },
  'uzh-fpv': {
    status: 'unknown',
    maintenance: [
      '官方新站曾为测试集补充 SplitS 序列。比赛公告和榜单变化不作数据更新。',
      'The new official site documents a SplitS extension to the test set. Competition announcements and leaderboard activity are excluded.',
    ],
    maintenanceUrl: 'https://fpv.ifi.uzh.ch/',
    updated: '2024-02-09',
    change: [
      '原站将 SplitS 赛道序列加入测试集。',
      'The organizers expanded the test set with SplitS sequences.',
    ],
    links: { update: 'https://fpv.ifi.uzh.ch/', data: 'https://fpv.ifi.uzh.ch/' },
  },
  vbench: {
    updated: '2026-03-12',
    change: [
      '修正美学质量模型的权重下载地址与下载命令。',
      'Corrected the weight URL and download command for the aesthetic-quality model.',
    ],
    links: {
      code: 'https://github.com/Vchitect/VBench',
      update: 'https://github.com/Vchitect/VBench/commit/f3465960f11e02ca6748481661896d161ee25aaa',
    },
    status: 'active',
    maintenance: [
      '修正美学质量模型的权重下载地址与下载命令。',
      'Corrected the weight URL and download command for the aesthetic-quality model.',
    ],
    maintenanceUrl: 'https://github.com/Vchitect/VBench/commit/f3465960f11e02ca6748481661896d161ee25aaa',
    uses: [
      {
        name: 'ModelScope',
        kind: 'third',
        date: '2023-11-29',
        by: 'Nanyang Technological University · Shanghai AI Laboratory · Nanjing University · CUHK',
        url: 'https://arxiv.org/abs/2311.17982',
        note: [
          '原论文 v1 表 1 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 1, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  vcr: {
    maintenance: [
      '项目页标明维护负责人，未核实近期视频场景或选项修订。',
      'The site identifies a maintainer. Recent changes to scenes or choices remain unverified.',
    ],
    maintenanceUrl: 'https://visualcommonsense.com/',
    uses: [
      {
        name: 'ESIM + ELMo',
        by: 'University of Washington · AI2',
        kind: 'third',
        date: '2018-11-27',
        url: 'https://arxiv.org/pdf/1811.10830v1#page=6',
        note: [
          '原论文初版第 6 页 · 比较选择答案和选择理由两项表现。',
          'Original paper v1, p. 6 · Answer and rationale selection comparison.',
        ],
      },
    ],
  },
  vggsound: {
    status: 'review',
    maintenance: [
      '下载区声明本站已撤下数据链接。授权条款和 CSV 说明仍在，需另核可用入口。',
      'The download section says the dataset links were withdrawn. The license and CSV description remain, but an accessible source needs checking.',
    ],
    maintenanceUrl: 'https://www.robots.ox.ac.uk/~vgg/data/vggsound/',
  },
  'video-bench': {
    maintenance: [
      '仓库提供视频问答与裁判步骤，未核实问题文件调整是否改变答案或判分。',
      'The repository provides video QA and judging steps. The effect of question-file edits on answers or scoring is unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/PKU-YuanGroup/Video-Bench',
    uses: [
      {
        name: 'Valley',
        kind: 'third',
        date: '2023-11-28',
        by: 'Peking University · Peng Cheng Laboratory',
        url: 'https://arxiv.org/abs/2311.16103',
        note: [
          '原论文 v2 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  'video-mme': {
    updated: '2024-06-15',
    change: [
      '替换失效或存在风险的视频链接并重新标注，同时将 GPT-4o 的采样调整为 384 帧。',
      'Replaced broken or at-risk video links, reannotated them and changed GPT-4o sampling to 384 frames.',
    ],
    links: { update: 'https://github.com/MME-Benchmarks/Video-MME' },
    maintenance: [
      '替换失效或存在风险的视频链接并重新标注，同时将 GPT-4o 的采样调整为 384 帧。 未核实此后是否继续维护。',
      'Replaced broken or at-risk video links, reannotated them and changed GPT-4o sampling to 384 frames. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/MME-Benchmarks/Video-MME',
    uses: [
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · 无字幕 · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · without subtitles · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-VL-72B',
        by: 'Alibaba · Qwen',
        date: '2025-02-19',
        url: 'https://arxiv.org/pdf/2502.13923v1#page=14',
        note: [
          '报告 v1 第 14 页 · 表 8 · 有字幕与无字幕',
          'Report v1, p. 14 · Table 8 · with and without subtitles',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
      {
        name: 'Qwen2.5-Omni-7B',
        by: 'Alibaba · Qwen',
        date: '2025-03-26',
        url: 'https://arxiv.org/pdf/2503.20215v1#page=12',
        note: ['报告 v1 第 12 页 · 表 7', 'Report v1, p. 12 · Table 7'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-omni',
      },
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: ['报告 v2 第 12 页 · 表 4 · 含字幕', 'Report v2, p. 12 · Table 4 · with subtitles'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'ERNIE-4.5-VL-424B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=40',
        note: [
          '文心 4.5 技术报告第 40 页表 7 · VideoMME w/subs',
          'ERNIE 4.5 Technical Report, p. 40, Table 7 · VideoMME w/subs',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  videovista: {
    maintenance: [
      '比赛材料和论文信息有更新，未确认 VideoVista 题集或推理指标随之调整。',
      'Competition assets and publication details changed. No corresponding task or reasoning metric revision was confirmed.',
    ],
    maintenanceUrl: 'https://github.com/HITsz-TMG/VideoVista',
    uses: [
      {
        name: 'Gemini-1.5-Flash',
        kind: 'third',
        date: '2024-06-17',
        by: 'Harbin Institute of Technology Shenzhen',
        url: 'https://arxiv.org/abs/2406.11303',
        note: [
          '原论文 v1 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  vinewsqa: {
    status: 'unknown',
    maintenance: [
      '作者为健康新闻问答语料列出单独的协议流程，没有说明修订周期。',
      'The authors list a separate corpus agreement for health-news QA. A revision schedule is unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/kietnv/VietnameseDatasets',
    accessNote: [
      '按 UIT-ViNewsQA 一节申请并签署健康新闻语料使用协议，审批状态未测试。',
      'Follow the UIT-ViNewsQA section to request the health-news corpus and sign its agreement. Approval was not tested.',
    ],
    accessUrl: 'https://github.com/kietnv/VietnameseDatasets',
    access: ['apply'],
    links: { data: 'https://github.com/kietnv/VietnameseDatasets' },
    uses: [
      {
        name: 'ALBERT',
        by: 'Nguyen et al.',
        kind: 'third',
        date: '2021-02-11',
        url: 'https://arxiv.org/pdf/2006.11138v2#page=1',
        note: [
          '摘要 · 越南语健康新闻问答，EM 65.26%，F1 84.89%',
          'Abstract · Vietnamese health-news QA, EM 65.26% and F1 84.89%',
        ],
      },
    ],
  },
  viquad: {
    status: 'unknown',
    maintenance: [
      '作者仍列出 UIT-ViQuAD 1.0 的语料协议和申请步骤，审批与后续维护未核实。',
      'The authors list a corpus agreement and request procedure for UIT-ViQuAD 1.0. Processing and future maintenance are unconfirmed.',
    ],
    maintenanceUrl: 'https://github.com/kietnv/VietnameseDatasets',
    accessNote: [
      '按作者页面 UIT-ViQuAD 1.0 一节联系负责人，签署语料使用协议后获取数据。未实测审批。',
      'Follow the UIT-ViQuAD 1.0 section to contact the author and sign the corpus agreement. Approval was not tested.',
    ],
    accessUrl: 'https://github.com/kietnv/VietnameseDatasets',
    access: ['apply'],
    links: { data: 'https://github.com/kietnv/VietnameseDatasets' },
    uses: [
      {
        name: 'XLM-R Large',
        by: 'Nguyen et al.',
        kind: 'third',
        date: '2020-11-07',
        url: 'https://arxiv.org/pdf/2009.14725v3#page=7',
        note: [
          '表 5 · 越南语阅读理解，按 EM 和 F1 比较',
          'Table 5 · EM and F1 for Vietnamese reading comprehension',
        ],
      },
    ],
  },
  visualwebarena: {
    maintenance: [
      '官方新增预装网站镜像并发布轨迹，未见题目或验收规则随之更改。',
      'The authors released a preconfigured site image and trajectories without stating a change to tasks or grading.',
    ],
    maintenanceUrl: 'https://github.com/web-arena-x/visualwebarena',
    uses: [
      {
        name: 'GPT-4V',
        by: 'Carnegie Mellon University',
        kind: 'third',
        date: '2024-01-24',
        url: 'https://arxiv.org/pdf/2401.13649v1#page=9',
        note: [
          '原论文初版第 9 页 · gpt-4-1106-vision-preview 在不同页面表示和动作空间下的成功率。',
          'Original paper v1, p. 9 · Success under different observations and action spaces for gpt-4-1106-vision-preview.',
        ],
      },
    ],
  },
  visulogic: {
    maintenance: [
      '后续开放的是 SFT 训练数据，未核实视觉逻辑测试题随之变更。',
      'The later SFT release concerns training data. Changes to the visual logic test remain unconfirmed.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/VisuLogic/VisuLogic',
    uses: [
      {
        name: 'Qwen2.5-VL-7B-Instruct-SFT',
        kind: 'third',
        date: '2025-04-21',
        by: 'USTC · Shanghai AI Laboratory',
        url: 'https://arxiv.org/abs/2504.15279',
        note: [
          '原论文 v1 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen3-VL-235B-A22B',
        kind: 'vendor',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/abs/2511.21631',
        note: [
          'Qwen3-VL 技术报告 v2 表 2，VisuLogic 分项。',
          'Qwen3-VL Technical Report v2, Table 2, VisuLogic results.',
        ],
        version: 'Thinking',
        family: 'qwen-vl',
      },
      {
        name: 'ERNIE-4.5-VL-424B-A47B',
        by: 'Baidu',
        date: '2025-06-29',
        url: 'https://ernie.baidu.com/blog/publication/ERNIE_Technical_Report.pdf#page=40',
        note: ['文心 4.5 技术报告第 40 页表 7', 'ERNIE 4.5 Technical Report, p. 40, Table 7'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  vizwiz: {
    maintenance: [
      '作者明确记录答案规范化变更。页面上的活动日期不用于判断题集维护。',
      'The authors document a change to answer normalization. Event dates are excluded from dataset maintenance.',
    ],
    maintenanceUrl: 'https://vizwiz.org/tasks-and-datasets/vqa/',
    updated: '2023-01-10',
    change: [
      '将答案里表示图片不适合回答的两种写法统一为 unanswerable。',
      'Two labels for unsuitable images were normalized to unanswerable.',
    ],
    links: { update: 'https://vizwiz.org/tasks-and-datasets/vqa/' },
    uses: [
      {
        name: 'Q+I+A',
        by: 'UT Austin · USTC · CMU et al.',
        kind: 'third',
        date: '2018-02-22',
        url: 'https://arxiv.org/pdf/1802.08218v1#page=8',
        note: [
          '原论文初版第 8 页 · 表 3 对照注意力问答模型及其微调结果。',
          'Original paper v1, p. 8 · Table 3 compares an attention-based QA baseline with fine-tuned results.',
        ],
      },
      {
        name: 'LLaVA-1.5-13B',
        by: 'LLaVA Team',
        date: '2024-05-15',
        url: 'https://arxiv.org/pdf/2310.03744v2#page=5',
        note: ['报告 v2 第 5 页 · 表 3', 'Report v2, p. 5 · Table 3'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  'vl-rewardbench': {
    updated: '2025-05-08',
    change: [
      '修正评分代码中幻觉子任务的前缀判断，影响分组统计。',
      'Corrected the prefix check for the hallucination subset in grouped score calculation.',
    ],
    links: {
      update:
        'https://github.com/vl-rewardbench/VL_RewardBench/commit/91b241e3f23333086a7d03c9b6ca8356557aa342',
    },
    maintenance: [
      '修正评分代码中幻觉子任务的前缀判断，影响分组统计。 未核实此后是否继续维护。',
      'Corrected the prefix check for the hallucination subset in grouped score calculation. Continued maintenance has not been verified.',
    ],
    maintenanceUrl:
      'https://github.com/vl-rewardbench/VL_RewardBench/commit/91b241e3f23333086a7d03c9b6ca8356557aa342',
    uses: [
      {
        name: 'Qwen2-VL-72B',
        kind: 'third',
        date: '2025-06-02',
        by: 'Peking University · HKU · University of Washington · Allen AI',
        url: 'https://arxiv.org/abs/2411.17451',
        note: [
          '原论文 v2 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v2, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  vlabench: {
    updated: '2025-08-06',
    change: [
      '更新仿真任务配置和数据采集逻辑，部分任务支持随机初始化。',
      'Updated simulation task configuration and collection logic, including randomized initialization.',
    ],
    links: {
      code: 'https://github.com/OpenMOSS/VLABench',
      update: 'https://github.com/OpenMOSS/VLABench/commit/985a83c574575912f029b112041b2cc53b5330ed',
    },
    maintenance: [
      '更新仿真任务配置和数据采集逻辑，部分任务支持随机初始化。 未核实此后是否继续维护。',
      'Updated simulation task configuration and collection logic, including randomized initialization. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/OpenMOSS/VLABench/commit/985a83c574575912f029b112041b2cc53b5330ed',
    uses: [
      {
        name: 'RDT-1B',
        kind: 'third',
        date: '2024-12-24',
        by: 'Fudan University',
        url: 'https://arxiv.org/abs/2412.18194',
        note: [
          '原论文 v1 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
  },
  vot: {
    status: 'active',
    maintenance: [
      'VOTS2026 更新序列，并加入点跟踪与指代表达跟踪赛道。',
      'VOTS2026 refreshes tracking sequences and introduces point and referral tracking challenges.',
    ],
    maintenanceUrl: 'https://votchallenge.net/news/vots2026-challenge.html',
    updated: '2026-05-13',
    change: [
      '主办方公布 VOTS2026 更新序列，新增点跟踪与指代表达跟踪。',
      'Organizers announced refreshed VOTS2026 sequences plus point and referral tracking.',
    ],
    links: {
      update: 'https://votchallenge.net/news/vots2026-challenge.html',
      docs: 'https://www.votchallenge.net/vots2026/',
    },
  },
  voxceleb: {
    status: 'review',
    maintenance: [
      'VoxCeleb1 下载页已撤下音频、来源链接和身份元数据，仍列验证试次。VoxCeleb2 另有下载声明。',
      'The VoxCeleb1 page withdrew audio, source links and identifying metadata but still lists verification trials. VoxCeleb2 has a separate notice.',
    ],
    maintenanceUrl: 'https://www.robots.ox.ac.uk/~vgg/data/voxceleb/vox1.html',
    accessNote: [
      '原站仅列出验证清单等部分材料，音频和身份元数据已撤下。验证需另备合规录音。',
      'Trial lists remain posted, but audio and identifying metadata were withdrawn. Verification requires separately authorized recordings.',
    ],
    accessUrl: 'https://www.robots.ox.ac.uk/~vgg/data/voxceleb/vox1.html',
    access: ['partial'],
    links: { docs: 'https://www.robots.ox.ac.uk/~vgg/data/voxceleb/vox2.html' },
  },
  vqa: {
    maintenance: [
      '官网保留 v1 和 v2。下载链接迁移不计入标注修订。',
      'The official site retains v1 and v2. Download relocation is excluded from annotation revisions.',
    ],
    maintenanceUrl: 'https://visualqa.org/download.html',
    uses: [
      {
        name: 'MCB',
        by: 'Virginia Tech · Georgia Tech · U.S. Army Research Laboratory',
        kind: 'third',
        date: '2016-12-02',
        url: 'https://arxiv.org/pdf/1612.00837v1#page=6',
        note: [
          'Making the V in VQA Matter · 第 6 页 · 表 1，比较原始问答与平衡数据设置。',
          'Making the V in VQA Matter, p. 6 · Table 1 compares original and rebalanced VQA settings.',
        ],
      },
      {
        name: 'LLaVA-1.5-13B',
        by: 'LLaVA Team',
        date: '2024-05-15',
        url: 'https://arxiv.org/pdf/2310.03744v2#page=5',
        note: ['报告 v2 第 5 页 · 表 3', 'Report v2, p. 5 · Table 3'],
        objectType: 'model',
        kind: 'vendor',
        benchmarkVersion: 'v2',
      },
    ],
  },
  'we-math': {
    updated: '2025-08-15',
    change: [
      '团队公布 We-Math 2.0 的数据入口，需与旧版分开核对题集和协议。',
      'The team announced We-Math 2.0 data. Check its tasks and protocol separately from the earlier release.',
    ],
    links: { source: 'https://we-math2.github.io/', update: 'https://github.com/We-Math/We-Math' },
    maintenance: [
      '团队公布 We-Math 2.0 的数据入口，需与旧版分开核对题集和协议。 未核实此后是否继续维护。',
      'The team announced We-Math 2.0 data. Check its tasks and protocol separately from the earlier release. Continued maintenance has not been verified.',
    ],
    maintenanceUrl: 'https://github.com/We-Math/We-Math',
    uses: [
      {
        name: 'Qwen3-VL-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-11-27',
        url: 'https://arxiv.org/pdf/2511.21631v2#page=15',
        note: [
          '报告 v2 第 15 页 · 表 2 · Thinking / Instruct',
          'Report v2, p. 15 · Table 2 · Thinking / Instruct',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-vl',
      },
    ],
  },
  web24: {
    updated: '2026-05-04',
    change: [
      'Level-Navi 增加 You.com 搜索接口选项，可为 Web24 配置另一搜索后端。',
      'Level-Navi added You.com as a search backend option for Web24.',
    ],
    links: {
      code: 'https://github.com/chuanruihu/Level-Navi-Agent-Search',
      update:
        'https://github.com/chuanruihu/Level-Navi-Agent-Search/commit/77624d42f9b8526b2e77cadf8b05a10e6c933872',
    },
    status: 'active',
    maintenance: [
      'Level-Navi 增加 You.com 搜索接口选项，可为 Web24 配置另一搜索后端。',
      'Level-Navi added You.com as a search backend option for Web24.',
    ],
    maintenanceUrl:
      'https://github.com/chuanruihu/Level-Navi-Agent-Search/commit/77624d42f9b8526b2e77cadf8b05a10e6c933872',
    access: ['online', 'self'],
    accessNote: [
      '官方提供 Web24 问题与评测脚本。联网搜索和模型判分需另外配置服务。',
      'The team provides Web24 questions and evaluation scripts. Configure search and model judging services separately.',
    ],
    accessUrl: 'https://github.com/chuanruihu/Level-Navi-Agent-Search',
    uses: [
      {
        name: 'DeepSeek-V2.5',
        kind: 'third',
        date: '2024-12-20',
        by: '360 AI Research · Anhui University',
        url: 'https://arxiv.org/abs/2502.15690',
        note: [
          '原论文 v1 表 3 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v1, Table 3, reports results for this model. Date refers to the paper revision.',
        ],
      },
    ],
    requirements: [
      '明确测试日期、搜索服务、最大浏览步数和收费。',
      'Record evaluation date, search service, browser budget and fees.',
    ],
  },
  webarena: {
    maintenance: [
      '维护方称 v0.2.0 标注相对稳定，预计不会再大幅修改。AgentLab 的扩展另计。',
      'The team describes v0.2.0 annotations as relatively stable with no major changes expected. AgentLab extensions are separate.',
    ],
    maintenanceUrl: 'https://github.com/web-arena-x/webarena',
    status: 'fixed',
    updated: '2023-10-24',
    change: [
      '作者复查全量任务并修正标注错误，明确 v0.2.0 标注相对稳定。',
      'The authors reviewed the full dataset, fixed annotation errors and described v0.2.0 as relatively stable.',
    ],
    links: { update: 'https://github.com/web-arena-x/webarena' },
    uses: [
      {
        name: 'GPT-4',
        by: 'Carnegie Mellon University',
        kind: 'third',
        date: '2023-07-25',
        url: 'https://arxiv.org/pdf/2307.13854v1#page=9',
        note: [
          '原论文初版第 9 页 · 表 3，gpt-4-0613 的端到端网页操作任务成功率。',
          'Original paper v1, p. 9 · Table 3 gives end-to-end web task success for gpt-4-0613.',
        ],
      },
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: ['报告 v2 第 12 页 · 表 4', 'Report v2, p. 12 · Table 4'],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'ChatGPT agent',
        by: 'OpenAI',
        date: '2025-07-17',
        url: 'https://openai.com/index/introducing-chatgpt-agent/',
        note: [
          '发布页对比了底层模型与 Operator 的 o3 CUA 在 WebArena 上的表现。',
          'The release compares the underlying model with Operator’s o3 CUA on WebArena.',
        ],
        objectType: 'product',
        kind: 'vendor',
      },
      {
        name: 'Operator',
        by: 'OpenAI',
        date: '2025-01-23',
        url: 'https://openai.com/index/computer-using-agent/',
        note: [
          'Operator 底层 CUA 模型的任务成功率为 58.1%。',
          'The CUA model powering Operator achieved 58.1% task success.',
        ],
        objectType: 'product',
        kind: 'vendor',
      },
    ],
  },
  webnlg: {
    status: 'unknown',
    maintenance: [
      '官方列出多次发行和 2017 增强语料。使用时须先确认挑战届次、语种与数据版本。',
      'The organizers list multiple releases and enriched 2017 data. Match the challenge year, language and release before comparing.',
    ],
    maintenanceUrl: 'https://synalp.gitlabpages.inria.fr/webnlg-challenge/download/',
    accessNote: [
      '按 release 目录下载 XML 或 JSON 的三元组和参考文本。选择生成方向，并核对非商业许可。',
      'Choose a release folder with XML or JSON triples and references. Use the generation direction and check the noncommercial license.',
    ],
    accessUrl: 'https://gitlab.com/shimorina/webnlg-dataset/-/raw/master/README.md',
    access: ['self', 'offline'],
    updated: '2020-11-27',
    change: [
      '3.0 为 2020 挑战引入英俄双语数据，支持生成和解析。',
      'Version 3.0 introduced English and Russian data for both generation and parsing in the 2020 challenge.',
    ],
    links: {
      update: 'https://gitlab.com/shimorina/webnlg-dataset/-/raw/master/README.md',
      data: 'https://gitlab.com/shimorina/webnlg-dataset',
      docs: 'https://synalp.gitlabpages.inria.fr/webnlg-challenge/download/',
    },
    uses: [
      {
        name: 'PKUWriter',
        by: 'Gardent et al.',
        kind: 'third',
        date: '2017-09',
        url: 'https://aclanthology.org/W17-3518.pdf#page=7',
        note: [
          '表 5 · 2017 英文生成赛，全部类别，BLEU 39.88',
          'Table 5 · English generation across all categories, BLEU 39.88',
        ],
        benchmarkVersion: '2017',
      },
      {
        name: 'PaLM 540B',
        by: 'Google',
        date: '2022-10-05',
        url: 'https://arxiv.org/pdf/2204.02311v5#page=32',
        note: [
          '报告 v5 第 32 页 · 表 16 · en / ru · GEM · ROUGE-2',
          'Report v5, p. 32 · Table 16 · en / ru · GEM · ROUGE-2',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  webwalkerqa: {
    maintenance: [
      '数据卡提示源网站和路径会失效。仓库的起始地址修正不能保证历史网页今天仍可访问。',
      'The data card warns that sites and paths may expire. The start URL fix does not ensure that historical pages remain accessible.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/callanwu/WebWalkerQA',
    updated: '2025-10-05',
    change: [
      '修正 WebWalker 客户端写入起始网址时使用的变量。',
      'Fixed the variable used to write the start URL in the WebWalker client.',
    ],
    links: {
      update: 'https://github.com/Alibaba-NLP/DeepResearch/commit/569126e3c2951e94338402c4bdb3deb2f4715904',
    },
    uses: [
      {
        name: 'WebDancer',
        by: 'Alibaba · Tongyi Lab',
        date: '2025-08-10',
        url: 'https://arxiv.org/pdf/2505.22648v3#page=7',
        note: ['报告 v3 第 7 页 · 表 1', 'Report v3, p. 7 · Table 1'],
        objectType: 'agent',
        kind: 'vendor',
        version: 'QwQ-32B',
      },
    ],
  },
  wenetspeech: {
    updated: '2026-01-09',
    change: [
      '维护方公布 TEST_NET 少量转写标签错误与手工修正说明，使用前需核对本地副本。',
      'The authors documented TEST_NET transcription errors and manual corrections. Check local copies before scoring.',
    ],
    links: {
      docs: 'https://github.com/wenet-e2e/WenetSpeech/issues/63',
      update: 'https://github.com/wenet-e2e/WenetSpeech/commit/d293df833f053154fe5e2cec2c46a5b39a7175ad',
    },
    status: 'review',
    maintenance: [
      '维护方公布 TEST_NET 少量转写标签错误与手工修正说明，使用前需核对本地副本。',
      'The authors documented TEST_NET transcription errors and manual corrections. Check local copies before scoring.',
    ],
    maintenanceUrl:
      'https://github.com/wenet-e2e/WenetSpeech/commit/d293df833f053154fe5e2cec2c46a5b39a7175ad',
    uses: [
      {
        name: 'WeNet',
        kind: 'third',
        date: '2022-02-23',
        by: 'Northwestern Polytechnical University · Mobvoi · Beijing Shell Shell Technology',
        url: 'https://arxiv.org/abs/2110.03370',
        note: [
          '原论文 v5 表 5 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v5, Table 5, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen2.5-Omni-7B',
        by: 'Alibaba · Qwen',
        date: '2025-03-26',
        url: 'https://arxiv.org/pdf/2503.20215v1#page=9',
        note: ['报告 v1 第 9 页 · 表 2', 'Report v1, p. 9 · Table 2'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-omni',
      },
    ],
  },
  widesearch: {
    maintenance: [
      '评测代码曾修正类型转换。问答表格的后续刷新频率未披露，原榜新增模型不影响题集日期。',
      'The scorer received a type-conversion fix. Table refresh cadence is unconfirmed and new board rows do not date the dataset.',
    ],
    maintenanceUrl:
      'https://github.com/ByteDance-Seed/WideSearch/commit/9825ba7b140b71d81b364793f86dabe4cfed6749',
    uses: [
      {
        name: 'Kimi K2.5',
        by: 'Moonshot AI',
        date: '2026-08-07',
        url: 'https://arxiv.org/pdf/2602.02276v2#page=12',
        note: [
          '报告 v2 第 12 页 · 表 4 · Single agent 72.7 / Agent Swarm 79.0',
          'Report v2, p. 12 · Table 4 · Single agent 72.7 / Agent Swarm 79.0',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'OpenSeeker-v1-30B-SFT',
        by: 'Shanghai Jiao Tong University',
        date: '2026-03-16',
        url: 'https://arxiv.org/pdf/2603.15594v1#page=8',
        note: ['报告 v1 第 8 页 · 表 1 · EN · Item F1 59.4', 'Report v1, p. 8 · Table 1 · EN · Item F1 59.4'],
        objectType: 'agent',
        kind: 'vendor',
      },
    ],
  },
  wikilingua: {
    status: 'unknown',
    maintenance: [
      '作者重划跨语言训练与测试集以消除文档摘要对重叠。后续下载地址变化未计为题集修订。',
      'The authors revised multilingual splits to prevent document-summary overlap. Later URL changes do not count as content revisions.',
    ],
    maintenanceUrl: 'https://github.com/esdurmus/Wikilingua',
    accessNote: [
      '作者提供跨语言去重划分及文档摘要对。请选定语言组合，单独核对 WikiHow 内容许可。',
      'The authors provide overlap-controlled splits and document-summary pairs. Select a language pair and check WikiHow’s content license.',
    ],
    accessUrl: 'https://github.com/esdurmus/Wikilingua',
    access: ['self', 'offline'],
    updated: '2024-01-05',
    change: ['托管语料各语言分区转为 Parquet。', 'Converted the hosted language partitions to Parquet.'],
    links: {
      update:
        'https://huggingface.co/datasets/esdurmus/wiki_lingua/commit/ea3db3510cbd34d0f8dc612419ae40e4732f3b40',
      data: 'https://huggingface.co/datasets/esdurmus/wiki_lingua',
      docs: 'https://github.com/esdurmus/Wikilingua',
    },
    uses: [
      {
        name: 'Trans-Sum-G',
        by: 'Ladhak et al.',
        kind: 'third',
        date: '2020-10-07',
        url: 'https://arxiv.org/pdf/2010.03093v1#page=6',
        note: [
          '表 4 · 跨语言摘要，分别报告 ROUGE-1、ROUGE-2 和 ROUGE-L',
          'Table 4 · Cross-lingual summaries evaluated with ROUGE-1, ROUGE-2 and ROUGE-L',
        ],
      },
      {
        name: 'PaLM 540B',
        by: 'Google',
        date: '2022-10-05',
        url: 'https://arxiv.org/pdf/2204.02311v5#page=32',
        note: [
          '报告 v5 第 32 页 · 表 16 · en, es, ru, tr, vi → en · GEM · ROUGE-2',
          'Report v5, p. 32 · Table 16 · en, es, ru, tr, vi → en · GEM · ROUGE-2',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  wikisql: {
    maintenance: [
      '项目仓库已于 2025-10-06 归档为只读。归档范围仅限该仓库，数据使用条件另查。',
      'The project repository was archived on 2025-10-06 and is read-only. Check data availability and terms separately.',
    ],
    maintenanceUrl: 'https://github.com/salesforce/WikiSQL',
    status: 'archived',
    updated: '2017-10-18',
    change: [
      '1.1 移除问句与 SQL 条件标注不一致的样本。',
      'Version 1.1 removed examples with misaligned question and SQL condition annotations.',
    ],
    links: { update: 'https://github.com/salesforce/WikiSQL/releases' },
    uses: [
      {
        name: 'Pointer Network',
        by: 'Salesforce Research',
        kind: 'third',
        date: '2017-08-31',
        url: 'https://arxiv.org/pdf/1709.00103v1#page=8',
        note: [
          '原论文初版第 8 页 · 报告指针网络的查询生成结果。',
          'Original paper v1, p. 8 · Query generation results for the pointer network baseline.',
        ],
      },
    ],
  },
  wikitablequestions: {
    maintenance: [
      '仓库列出 1.0.2 和历史修复，未确认 1.0.2 相比上一版的实质变更。',
      'The repository lists 1.0.2 and earlier fixes without identifying the specific changes in 1.0.2.',
    ],
    maintenanceUrl: 'https://github.com/ppasupat/WikiTableQuestions',
    uses: [
      {
        name: 'WQ baseline',
        by: 'Stanford University',
        kind: 'third',
        date: '2015-08-03',
        url: 'https://arxiv.org/pdf/1508.00305v1#page=7',
        note: [
          '原论文初版第 7 页 · 比较 Freebase 问答基线迁移到表格语义解析后的表现。',
          'Original paper v1, p. 7 · A Freebase QA baseline adapted to table semantic parsing.',
        ],
      },
    ],
  },
  wikitext: {
    maintenance: [
      '发布页区分原始和处理后的 WikiText 版本，未提供语料修订时间线。',
      'The release distinguishes raw and processed WikiText variants without a corpus revision timeline.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/Salesforce/wikitext',
    uses: [
      {
        name: 'Variational LSTM',
        by: 'Salesforce Research',
        kind: 'third',
        date: '2016-09-26',
        url: 'https://arxiv.org/pdf/1609.07843v1#page=8',
        note: [
          '原论文初版第 8 页 · 第 5.4 节记录 WikiText-2 上的对照设置。',
          'Original paper v1, p. 8 · Section 5.4 describes the WikiText-2 comparison.',
        ],
      },
    ],
  },
  wildbench: {
    maintenance: [
      'V2 采用逐题检查清单，未确认后续计分规则变更时间。',
      'V2 uses per-task checklists. Later scoring changes could not be dated.',
    ],
    maintenanceUrl: 'https://github.com/allenai/WildBench',
    uses: [
      {
        name: 'Llama 3 8B Instruct',
        by: 'AI2 · University of Washington',
        kind: 'third',
        date: '2024-06-07',
        url: 'https://arxiv.org/pdf/2406.04770v1#page=6',
        note: [
          '原论文初版第 6 页 · 多维度指令回答质量对比。',
          'Original paper v1, p. 6 · Multi-dimensional instruction response comparison.',
        ],
      },
    ],
  },
  wildguard: {
    maintenance: [
      'AI2 在 WildGuardMix 中单列测试分区，未查到测试标注的后续修订。',
      'AI2 provides a dedicated test configuration in WildGuardMix. Later label revisions remain unverified.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/wildguardmix',
    access: ['self', 'offline'],
    accessNote: [
      '通过 AI2 的 WildGuardMix 选择 wildguardtest，可按请求、回复和拒答三类标签分别自测。',
      "Select wildguardtest in AI2's WildGuardMix to evaluate against prompt, response and refusal labels.",
    ],
    accessUrl: 'https://huggingface.co/datasets/allenai/wildguardmix',
    links: { data: 'https://huggingface.co/datasets/allenai/wildguardmix' },
    uses: [
      {
        name: 'Llama Guard 2',
        by: 'AI2 · University of Washington · Seoul National University',
        kind: 'third',
        date: '2024-06-26',
        url: 'https://arxiv.org/pdf/2406.18495v1#page=7',
        note: [
          '原论文初版第 7 页 · 表 4 在 WildGuardTest 上报告三类判断的 F1。',
          'Original paper v1, p. 7 · Table 4 gives F1 for three tasks on WildGuardTest.',
        ],
      },
    ],
  },
  winobias: {
    maintenance: [
      '作者在 2026-11-30 的勘误中列出具体行号，覆盖顺刻板印象和反刻板印象版本。',
      'The 2026-11-30 erratum identifies affected rows in both pro- and anti-stereotypical versions.',
    ],
    maintenanceUrl: 'https://github.com/uclanlp/corefBias',
    status: 'active',
    updated: '2026-11-30',
    change: [
      '修订 6 处与指代标注不符的测试句，同时更新两个对照版本。',
      'Revised six test sentences in both conditions to align wording with the annotated antecedents.',
    ],
    links: { update: 'https://github.com/uclanlp/corefBias' },
    uses: [
      {
        name: 'Berkeley Coreference Resolution System',
        by: 'UCLA · University of Virginia et al.',
        kind: 'third',
        date: '2018-04-18',
        url: 'https://arxiv.org/pdf/1804.06876v1#page=2',
        note: [
          '原论文初版第 2 页 · 原研究的指代系统，早于 2026 年勘误。',
          'Original paper v1, p. 2 · Coreference system evaluated before the 2026 erratum.',
        ],
      },
    ],
  },
  winogender: {
    maintenance: [
      '作者保留职业与代词替换模板，未核到模板修订日期。',
      'The authors provide occupation and pronoun templates without a verified revision date.',
    ],
    maintenanceUrl: 'https://github.com/rudinger/winogender-schemas',
    uses: [
      {
        name: 'Stanford CoreNLP',
        by: 'Johns Hopkins University',
        kind: 'third',
        date: '2018-04-25',
        url: 'https://arxiv.org/pdf/1804.09301v1#page=1',
        note: [
          '原论文初版第 1 页 · 图 1 展示基于规则的指代消解系统的对照输出。',
          'Original paper v1, p. 1 · Figure 1 shows paired outputs from the rule-based coreference system.',
        ],
      },
    ],
  },
  winogrande: {
    maintenance: [
      '官方保留多种训练规模，未找到新版测试题或评测协议。',
      'Several training sizes are published. No newer test set or evaluation protocol was identified.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/allenai/winogrande',
    uses: [
      {
        name: 'BERT-ft',
        by: 'AI2 · University of Washington',
        kind: 'third',
        date: '2019-07-24',
        url: 'https://arxiv.org/pdf/1907.10641v1#page=7',
        note: [
          '原论文初版第 7 页 · 比较微调与语言模型两种指代预测方式。',
          'Original paper v1, p. 7 · Fine-tuned versus language-model pronoun resolution.',
        ],
      },
      {
        name: 'DeepSeek-V3-Base',
        by: 'DeepSeek-AI',
        date: '2025-02-18',
        url: 'https://arxiv.org/pdf/2412.19437v2#page=25',
        note: ['报告 v2 第 25 页 · 表 3', 'Report v2, p. 25 · Table 3'],
        objectType: 'model',
        kind: 'vendor',
        family: 'deepseek-v3',
      },
      {
        name: 'PaLM 2-L',
        by: 'Google',
        date: '2023-09-13',
        url: 'https://arxiv.org/pdf/2305.10403v3#page=11',
        note: ['报告 v3 第 11 页 · 表 2', 'Report v3, p. 11 · Table 2'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
  winoground: {
    maintenance: [
      '数据访问仍需确认使用条款，未见配对标注修订日志。',
      'Dataset access requires acceptance of terms. No pair-annotation changelog was identified.',
    ],
    maintenanceUrl: 'https://huggingface.co/datasets/facebook/winoground',
    uses: [
      {
        name: 'CLIP ViT-B/32',
        by: 'Meta AI et al.',
        kind: 'third',
        date: '2022-04-07',
        url: 'https://arxiv.org/pdf/2204.03162v1#page=6',
        note: [
          '原论文初版第 6 页 · 表 3 分列文本、图像及整组配对表现。',
          'Original paper v1, p. 6 · Table 3 separates text, image and group pairing results.',
        ],
      },
    ],
  },
  worldsense: {
    maintenance: [
      '近期网页变动主要是增加模型成绩。尚未确认视听问题、选项或音频有改动。',
      'Recent website edits mainly add model results. Revisions to audiovisual questions, choices or audio are unconfirmed.',
    ],
    maintenanceUrl: 'https://jaaackhongggg.github.io/WorldSense',
    uses: [
      {
        name: 'Qwen2.5-Omni-7B',
        kind: 'third',
        date: '2026-03-01',
        by: 'Shanghai Jiao Tong University',
        url: 'https://arxiv.org/abs/2502.04326',
        note: [
          '原论文 v3 表 2 列出该模型的实验结果。日期对应论文版本。',
          'The original paper, v3, Table 2, reports results for this model. Date refers to the paper revision.',
        ],
      },
      {
        name: 'Qwen3-Omni-30B-A3B',
        by: 'Alibaba · Qwen',
        date: '2025-09-22',
        url: 'https://arxiv.org/pdf/2509.17765v1#page=13',
        note: ['报告 v1 第 13 页 · 表 11 · Instruct', 'Report v1, p. 13 · Table 11 · Instruct'],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-omni',
      },
    ],
  },
  writingbench: {
    updated: '2025-12-19',
    change: [
      '修正评测脚本读取模型回答字段的方式，确保传入实际生成内容。',
      'Fixed the evaluation script to pass the generated response value to the parser.',
    ],
    links: {
      update: 'https://github.com/X-PLUG/WritingBench/commit/ae2d5176449b7b769815482641d35926f26793eb',
    },
    maintenance: [
      '作者在 2025 年 12 月接连修正回答解析和结果写入。核实范围限于判分程序。',
      'The team corrected response parsing and result export in December 2025. This evidence covers the scorer only.',
    ],
    maintenanceUrl: 'https://github.com/X-PLUG/WritingBench/commit/ae2d5176449b7b769815482641d35926f26793eb',
    uses: [
      {
        name: 'Qwen3-235B-A22B',
        by: 'Alibaba · Qwen',
        date: '2025-05-14',
        url: 'https://arxiv.org/pdf/2505.09388v1#page=14',
        note: [
          '报告 v1 第 14 页 · 表 11 / 12 · Thinking / Non-thinking',
          'Report v1, p. 14 · Table 11 / 12 · Thinking / Non-thinking',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'Qwen3-Omni-30B-A3B',
        by: 'Alibaba · Qwen',
        date: '2025-09-22',
        url: 'https://arxiv.org/pdf/2509.17765v1#page=10',
        note: [
          '报告 v1 第 10 页 · 表 4 / 5 · Instruct / Thinking',
          'Report v1, p. 10 · Table 4 / 5 · Instruct / Thinking',
        ],
        objectType: 'model',
        kind: 'vendor',
        family: 'qwen-omni',
      },
    ],
    status: 'active',
  },
  'xbench-deepsearch': {
    maintenance: [
      '官方保留 2505 与 2510 批次。公开材料无法确认更晚的内部题集或持续更新计划。',
      'The public archive retains 2505 and 2510. Additional private sets and an ongoing release cadence are unverified.',
    ],
    maintenanceUrl:
      'https://github.com/xbench-ai/xbench-evals/commit/51ee5cf11f9f7393f92280d6ed4333e526651eeb',
  },
  xsum: {
    status: 'active',
    maintenance: [
      '托管方已将语料从脚本加载迁移到 Parquet，原论文模型依赖需另行核对。',
      'The hosted corpus moved from scripted loading to Parquet. Check the original model dependencies independently.',
    ],
    maintenanceUrl:
      'https://huggingface.co/datasets/EdinburghNLP/xsum/commit/7d4d486c2f8ef850b1a11aead99b894ff3dd7da9',
    updated: '2026-01-12',
    change: [
      '托管数据转为 Parquet，移除旧加载脚本。',
      'The hosted dataset migrated to Parquet and removed its legacy loader.',
    ],
    links: {
      update:
        'https://huggingface.co/datasets/EdinburghNLP/xsum/commit/7d4d486c2f8ef850b1a11aead99b894ff3dd7da9',
    },
    uses: [
      {
        name: 'PEGASUS-Large',
        by: 'Google',
        date: '2020-07-10',
        url: 'https://arxiv.org/pdf/1912.08777v3#page=7',
        note: [
          '报告 v3 第 7 页 · 表 1 · ROUGE-1 / ROUGE-2 / ROUGE-L',
          'Report v3, p. 7 · Table 1 · ROUGE-1 / ROUGE-2 / ROUGE-L',
        ],
        objectType: 'model',
        kind: 'vendor',
      },
      {
        name: 'PaLM 540B',
        by: 'Google',
        date: '2022-10-05',
        url: 'https://arxiv.org/pdf/2204.02311v5#page=32',
        note: ['报告 v5 第 32 页 · 表 16 · GEM · ROUGE-2', 'Report v5, p. 32 · Table 16 · GEM · ROUGE-2'],
        objectType: 'model',
        kind: 'vendor',
      },
    ],
  },
}
