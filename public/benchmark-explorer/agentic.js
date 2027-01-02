// Agent, coding and search benchmarks added after the January 2027 source review.
// Each claim points to the paper, a pinned repository file or the named audit.
// Audit notes say who reviewed the items and how, because model-assisted flags,
// samples and expert relabelling do not measure the same thing.
const checked = '2027-01-02'
const blob = (repo, ref) => (path) => 'https://github.com/' + repo + '/blob/' + ref + '/' + path
const tree = (repo, ref, path = '') => 'https://github.com/' + repo + '/tree/' + ref + (path && '/' + path)
const note = (url, zh, en) => ({ url, label: [zh, en] })
const limits = (checks) => ({ releaseReview: { date: checked, checks } })
const limit = (url, zh, en, extra) => ({ kind: 'limit', url, ...(extra ? { extra } : {}), note: [zh, en] })
const errata = (url, zh, en, extra) => ({
  inspection: { kind: 'errata', checked, url, ...(extra ? { extra } : {}), note: [zh, en] },
})
const repoTerms = (repo, ref, name, zh, en, file = 'LICENSE') => ({
  repo,
  name,
  url: blob(repo, ref)(file),
  note: [
    zh || '只记录该提交的仓库许可。题目、镜像和外部材料需另查授权。',
    en || 'Repository license at this commit. Check items, images and external materials separately.',
  ],
})
const epoch = (slug) => 'https://epoch.ai/benchmarks/' + slug + '/review'
const toolAudit = 'https://arxiv.org/abs/2607.02577'
const autoAudit = 'https://arxiv.org/abs/2605.26079'

// Public reports that name several of these benchmarks.
const gpt56 = (zh, en, benchmarkVersion) => ({
  name: 'GPT-5.6',
  version: 'Sol',
  by: 'OpenAI',
  kind: 'vendor',
  objectType: 'model',
  date: '2026-07-09',
  url: 'https://openai.com/index/gpt-5-6/',
  note: [zh, en],
  ...(benchmarkVersion ? { benchmarkVersion } : {}),
})
const deepseek = (zh, en, benchmarkVersion) => ({
  name: 'DeepSeek-V4-Pro-0813',
  by: 'DeepSeek',
  kind: 'vendor',
  objectType: 'model',
  date: '2026-08',
  url: 'https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813',
  note: [zh, en],
  ...(benchmarkVersion ? { benchmarkVersion } : {}),
})
const kimi = (zh, en, benchmarkVersion) => ({
  name: 'Kimi K3',
  by: 'Moonshot AI',
  kind: 'vendor',
  objectType: 'model',
  date: '2026-07',
  url: 'https://huggingface.co/moonshotai/Kimi-K3/blob/f831ab66814297da540d832a5235f8e904f29d06/README.md',
  note: [zh, en],
  ...(benchmarkVersion ? { benchmarkVersion } : {}),
})
const bathys = (zh, en, extra = {}) => ({
  name: 'Bathys',
  version: '27B',
  by: 'HKU · SJTU · SenseTime Research et al.',
  kind: 'vendor',
  objectType: 'agent',
  date: '2026-11',
  url: 'https://arxiv.org/pdf/2611.32660',
  note: [zh, en],
  ...extra,
})

const sbpRef = '66f92766bba642462d4bbe5479e83f91f9211862'
const sbp = blob('scaleapi/SWE-bench_Pro-os', sbpRef)
const sweBenchPro = {
  id: 'swe-bench-pro',
  name: 'SWE-bench Pro',
  type: 'bench',
  alias: 'SWE-Bench Pro V2 HARD-51 SWEAP Scale AI 长程仓库修复 代码智能体',
  org: 'Scale AI',
  country: ['US'],
  region: ['global'],
  langs: ['en'],
  domains: ['code', 'agents'],
  tasks: ['repo'],
  target: 'agent',
  access: ['self', 'private'],
  status: 'active',
  related: ['swe-bench-verified', 'swe-bench'],
  paperDate: '2025-09-21',
  updated: '2026-09-22',
  change: [
    '发布 V2。731 题复核后剩 642 题，529 道题面重写，全部判分脚本加固，另设 51 题的 HARD-51。',
    'Released V2 with 642 of the original 731 tasks, 529 rewritten statements, a hardened verifier and the HARD-51 subset.',
  ],
  desc: [
    '在较大的开源仓库里完成常需改动多个文件的长程修复，用隐藏测试判分。',
    'Resolve long-horizon issues in large open-source repositories, often across several files, graded by hidden tests.',
  ],
  io: [
    '代码仓库与问题描述 → 补丁',
    'Repository and problem statement → patch',
  ],
  metric: [
    '隐藏测试全部通过才算解决，报告解决率。V2 要求把补丁放到干净镜像里重判，并公布重判后的分数。',
    'A task counts only when every hidden test passes. V2 asks for a re-grade on a pristine image and reports that score.',
  ],
  limit: [
    'v1 和 V2 的题数、题面和判分脚本都不同，分数不能接着比。V2 全集上最强系统已到 99.4%，区分前沿模型要看 HARD-51。',
    'v1 and V2 differ in tasks, statements and verifiers, so scores do not carry over. The best system already reaches 99.4% on full V2. Use HARD-51 to separate frontier systems.',
  ],
  requirements: [
    '每题一个公开容器镜像，仅 linux/amd64。V2 协议规定智能体阶段断网、每题 50 分钟，并关闭网页工具。',
    'One public linux/amd64 image per task. The V2 protocol runs the agent offline with a 50-minute budget and web tools disabled.',
  ],
  version: 'V2',
  versionScope: 'corpus',
  versionUrl: sbp('v2/README.md'),
  versionNote: [
    '数据集默认配置已换成 V2，原来的 731 题保留为 v1 配置。2026 年 9 月以前的报告用的是 v1。',
    'The dataset default is now V2. The original 731 tasks remain as the v1 config. Reports before September 2026 use v1.',
  ],
  partition: 'V2 · 642 tasks / HARD-51',
  partitionUrl: tree('scaleapi/SWE-bench_Pro-os', sbpRef, 'v2/tasks'),
  partitionNote: [
    '按固定提交的 v2/tasks 目录数出 642 题，来自 11 个仓库。论文另有 858 题保留集和 276 题商业私有集，不公开。',
    'The pinned v2/tasks directory holds 642 tasks from 11 repositories. The 858 held-out and 276 commercial tasks are not public.',
  ],
  maintenance: [
    '发布方 2026 年 9 月完成一轮全量复核并发布 V2，v1 仅为复现旧成绩保留。',
    'The team finished a full review and released V2 in September 2026. v1 is kept only to reproduce earlier numbers.',
  ],
  maintenanceUrl: sbp('README.md'),
  accessNote: [
    'V2、HARD-51 和 v1 都能下载自测。保留集和商业集只由 Scale 运行。',
    'V2, HARD-51 and v1 are downloadable. Scale alone runs the held-out and commercial sets.',
  ],
  accessUrl: 'https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro',
  snapshotRef: { kind: 'repository', ref: sbpRef, url: tree('scaleapi/SWE-bench_Pro-os', sbpRef) },
  links: {
    paper: 'https://arxiv.org/abs/2509.16941',
    code: 'https://github.com/scaleapi/SWE-bench_Pro-os',
    data: 'https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro',
    board: 'https://labs.scale.com/leaderboard/swe_bench_pro_public_v2',
    docs: sbp('v2/README.md'),
    update: 'https://github.com/scaleapi/SWE-bench_Pro-os/releases/tag/v2.0.0',
  },
  ...errata(
    'https://openai.com/index/separating-signal-from-noise-coding-evaluations/',
    'v1 公开集问题很多。OpenAI 2026-07-08 公布审查：自动流程判 200 题（27.4%）有问题，五名工程师逐题标注得 249 题（34.1%），综合估计约 30%，并撤回此前的推荐。V2 论文称 731 题里有 480 题被修复或移除，其中 89 题直接删掉。',
    'The v1 public set had many defects. In an audit published on 2026-07-08, OpenAI’s pipeline flagged 200 tasks (27.4%), five engineers labelled 249 (34.1%), and OpenAI estimated about 30% and withdrew its recommendation. The V2 paper reports 480 of 731 tasks repaired or removed, 89 of them dropped.',
    'https://arxiv.org/html/2610.24206v2',
  ),
  ...limits([
    {
      kind: 'identifier',
      url: sbp('v2/README.md'),
      note: [
        '报分时写明 v1、V2 还是 HARD-51。只写 SWE-bench Pro 无法判断分母。',
        'State v1, V2 or HARD-51 with every score. The bare name does not identify the denominator.',
      ],
    },
    limit(
      'https://labs.scale.com/leaderboard/swe_bench_pro_public',
      'v1 公开榜把 50 轮上限和 250 轮上限的结果列在同一张表里，灰色行才是 50 轮。排名前先分开。',
      'The v1 public board lists 50-turn and 250-turn runs in one table. Only the greyed rows used the 50-turn cap. Separate them before ranking.',
    ),
  ]),
  references: [
    note('https://arxiv.org/html/2610.24206v2', 'V2 论文：逐类修复说明与结果', 'V2 paper with repair categories and results'),
    note(epoch('swe-bench-pro'), 'Epoch AI 对 v1 的审查，结论为有缺陷', 'Epoch AI review of v1, rated flawed'),
  ],
  availability: [
    {
      scope: ['V2 · 642 题与 HARD-51', 'V2 · 642 tasks and HARD-51'],
      source: tree('scaleapi/SWE-bench_Pro-os', sbpRef, 'v2/tasks'),
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['保留集与商业集', 'Held-out and commercial sets'],
      source: 'https://arxiv.org/abs/2509.16941',
      questions: 'private',
      answers: 'private',
      results: 'partial',
    },
  ],
  paths: [
    {
      scope: ['V2 公开集 · Harbor', 'V2 public split · Harbor'],
      langs: ['en'],
      access: ['self'],
      rows: [0],
      checked,
      volume: {
        count: 642,
        unit: 'task',
        url: sbp('v2/README.md'),
        extra: 'https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro',
        note: [
          '按编程语言计：Go 256、Python 237、JavaScript 145、TypeScript 4。',
          'By programming language: 256 Go, 237 Python, 145 JavaScript and 4 TypeScript.',
        ],
      },
      runtime: {
        flags: ['container', 'rules', 'x86'],
        url: sbp('v2/README.md'),
        note: [
          '用 Harbor 运行，每题独立镜像。官方流程先断网生成补丁，再用 patch_replay 在新沙箱重判。',
          'Run with Harbor, one image per task. The protocol produces the patch offline, then re-grades it in a fresh sandbox with patch_replay.',
        ],
      },
      license: {
        policy: 'upstream',
        name: 'MIT · upstream repositories',
        url: 'https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro',
        checked,
        note: [
          '评测工具为 MIT。题面、补丁和测试来自 11 个上游仓库，各自的许可继续适用。',
          'The harness is MIT. Statements, patches and tests come from 11 upstream repositories and keep their licenses.',
        ],
      },
      repository: repoTerms('scaleapi/SWE-bench_Pro-os', sbpRef, 'MIT'),
    },
  ],
  uses: [
    {
      name: 'Claude Opus 5',
      version: 'xhigh · Claude Code',
      by: 'Scale AI · Reflection AI',
      kind: 'third',
      objectType: 'model',
      date: '2026-10-16',
      url: 'https://arxiv.org/html/2610.24206v2',
      benchmarkVersion: 'V2',
      note: [
        'V2 论文表 2 · 全集 99.4%，HARD-51 98.0%，每题一次。',
        'V2 paper, Table 2 · 99.4% on full V2 and 98.0% on HARD-51, one attempt per task.',
      ],
    },
    gpt56('发布页编程表 · v1 公开集 64.6%。', 'Launch page, coding table · 64.6% on the v1 public set.', 'v1'),
    {
      name: 'Muse Spark 1.1',
      by: 'Scale AI',
      kind: 'third',
      objectType: 'model',
      observedOn: checked,
      url: 'https://labs.scale.com/leaderboard/swe_bench_pro_public',
      benchmarkVersion: 'v1',
      note: ['v1 公开榜首位 · 61.50 ± 3.10。', 'Top of the v1 public board · 61.50 ± 3.10.'],
    },
  ],
}

const oswRef = '3d778a3c9a34a079316f70df023b166700445792'
const osw = blob('xlang-ai/OSWorld-V2', oswRef)
const osworld21 = {
  id: 'osworld-2-1',
  name: 'OSWorld 2.1',
  type: 'bench',
  alias: 'OSWorld 2.0 OSWorld-V2 osworld-v2.1 电脑操作 桌面智能体 长流程 computer use',
  org: 'XLANG Lab · HKU et al.',
  country: ['HK'],
  region: ['global'],
  langs: ['en'],
  domains: ['agents', 'vision'],
  tasks: ['desktop'],
  target: 'agent',
  access: ['self', 'online', 'apply'],
  status: 'active',
  related: ['osworld-verified', 'osworld'],
  paperDate: '2026-06-26',
  updated: '2026-09-16',
  change: [
    '发布 osworld-v2.1 修复版，固定任务、素材、网站源码和虚拟机镜像，并建议从 2.0 升级。',
    'Released the osworld-v2.1 bug-fix version with pinned tasks, assets, website source and VM images, and recommended upgrading from 2.0.',
  ],
  desc: [
    '让智能体在桌面软件和自建网站之间完成人要做一个多小时的长流程工作。',
    'Agents complete long workflows across desktop apps and self-hosted sites that take people over an hour.',
  ],
  io: [
    '任务说明、桌面画面与自建网站 → 文件和系统终态',
    'Instruction, desktop and self-hosted sites → files and final system state',
  ],
  metric: [
    '论文以全部完成的比例为主指标，另按检查点给部分分，平均每题约 27 个检查点。',
    'The paper’s primary metric is full completion. Checkpoints give partial credit, about 27 per task on average.',
  ],
  limit: [
    '完成率和部分分相差很大。论文里 Claude Opus 4.8 完成率 20.6%，部分分 54.8%。没写口径的分数不能比。',
    'Completion and partial credit diverge widely. The paper lists Claude Opus 4.8 at 20.6% completion and 54.8% partial credit. Scores without a stated metric are not comparable.',
  ],
  requirements: [
    '任务文件和素材需在 Hugging Face 申请，自动通过。2.1 的模拟网站和 GitLab 要自己部署，虚拟机用 Docker 或 AWS。',
    'Task files and assets need an access request on Hugging Face, approved automatically. Self-host the 2.1 sites and GitLab. VMs run on Docker or AWS.',
  ],
  version: '2.1',
  versionScope: 'corpus',
  versionUrl: osw('benchmark_releases/osworld-v2.1.json'),
  versionNote: [
    '2.0 指 2026-06-24 和 2026-08-08 两个发布，仍可使用。与第一代 OSWorld、OSWorld-Verified 的题目完全不同。',
    'Version 2.0 covers the 2026-06-24 and 2026-08-08 releases, which remain usable. The tasks differ entirely from first-generation OSWorld and OSWorld-Verified.',
  ],
  partition: 'osworld-v2.1 · 108 tasks',
  partitionUrl: osw('benchmark_releases/osworld-v2.1.json'),
  partitionNote: [
    '发布清单记录 108 个任务的校验值。清单注明发布前没有用智能体跑过全部 108 题。',
    'The release manifest records hashes for 108 tasks. It notes that no full 108-task agent run was done before release.',
  ],
  maintenance: [
    '维护者推荐 2.1，并要求代码、任务、素材和网站取自同一发布。',
    'Maintainers recommend 2.1 and ask users to take code, tasks, assets and sites from one release.',
  ],
  maintenanceUrl: 'https://github.com/xlang-ai/OSWorld-V2/blob/d34684b817b1f0cb81ee9a5606bcedb088432fb6/README.md',
  accessNote: [
    '任务类不在公开仓库里，登录 Hugging Face 接受条件后下载，用来减少答案外泄。',
    'Task classes are not in the public repository. Sign in to Hugging Face and accept the terms to download them, a step meant to reduce leakage.',
  ],
  accessUrl: 'https://huggingface.co/datasets/xlangai/osworld_v2_tasks',
  snapshotRef: { kind: 'repository', ref: oswRef, url: tree('xlang-ai/OSWorld-V2', oswRef) },
  links: {
    paper: 'https://arxiv.org/abs/2606.29537',
    code: tree('xlang-ai/OSWorld-V2', oswRef),
    data: 'https://huggingface.co/datasets/xlangai/osworld_v2_tasks',
    docs: osw('docs/PUBLIC_EVALUATION_GUIDELINE_v2.1.md'),
    update: osw('benchmark_releases/osworld-v2.1.json'),
  },
  ...errata(
    epoch('osworld-2-1'),
    'Epoch AI 2026-09-28 审查 2.1：抽 50 题，36 题有错误。模型先标疑点，再由人逐条确认。其中 24 处会把做对的判错，12 处会把没做对的判对，4 处无法完成。这是抽样结果，不等于全集比例。',
    'Epoch AI reviewed 2.1 on 2026-09-28 and found errors in 36 of 50 sampled tasks. A model flagged candidates and people confirmed each one. 24 errors reject correct work, 12 accept incorrect work and 4 are impossible. This is a sample, not a rate for the full set.',
  ),
  ...limits([
    {
      kind: 'identifier',
      url: osw('benchmark_releases/osworld-v2.1.json'),
      note: [
        '写明发布标签、步数上限和口径。论文主实验用 500 步。',
        'State the release tag, step budget and metric. The paper’s main runs use 500 steps.',
      ],
    },
  ]),
  references: [
    note('https://arxiv.org/pdf/2606.29537', '论文表 3：完成率、部分分与单题费用', 'Paper, Table 3: completion, partial credit and cost per task'),
  ],
  availability: [
    {
      scope: ['2.1 · 任务与判分程序', '2.1 · tasks and graders'],
      source: 'https://huggingface.co/datasets/xlangai/osworld_v2_tasks',
      questions: 'apply',
      answers: 'apply',
      scorer: 'apply',
    },
    { scope: ['环境与运行代码', 'Environment and runner'], source: tree('xlang-ai/OSWorld-V2', oswRef), code: 'open' },
  ],
  paths: [
    {
      scope: ['2.1 · 完整任务集', '2.1 · full task set'],
      langs: ['en'],
      access: ['self', 'online', 'apply'],
      rows: [0, 1],
      checked,
      volume: {
        count: 108,
        unit: 'task',
        url: osw('benchmark_releases/osworld-v2.1.json'),
        extra: 'https://arxiv.org/pdf/2606.29537',
        note: [
          '人工完成的中位时间约 1.6 小时，涉及 31 个自建网站和桌面软件。',
          'Median human time is about 1.6 hours, across 31 self-hosted sites and desktop applications.',
        ],
      },
      runtime: {
        flags: ['container', 'tools', 'linux', 'judge'],
        url: osw('docs/PUBLIC_EVALUATION_GUIDELINE_v2.1.md'),
        note: [
          '按评测指南固定镜像、网站后缀和账号。部分检查点由模型裁判，需另配接口。',
          'Pin images, site suffix and accounts as the guideline says. Some checkpoints use a model judge that needs its own endpoint.',
        ],
      },
      price: {
        unit: 'example',
        currency: 'USD',
        op: 'range',
        amount: 3.8,
        high: 72.4,
        historical: true,
        url: 'https://arxiv.org/pdf/2606.29537',
        note: [
          '论文表 3 的单题费用，从 Qwen 3.7-Plus 约 3.8 美元到 Claude Opus 4.8 批量模式约 72.4 美元。测的是 2.0。',
          'Per-task cost in Table 3, from about $3.8 for Qwen 3.7-Plus to about $72.4 for Claude Opus 4.8 in batched mode, measured on 2.0.',
        ],
      },
      license: {
        policy: 'unverified',
        name: 'Gated dataset terms',
        url: 'https://huggingface.co/datasets/xlangai/osworld_v2_tasks',
        checked,
        note: [
          '代码仓库为 Apache 2.0。任务数据集在申请页后面，数据许可未能核实。',
          'The code repository is Apache 2.0. The task dataset sits behind an access request and its license could not be verified.',
        ],
      },
      repository: repoTerms('xlang-ai/OSWorld-V2', oswRef, 'Apache 2.0'),
    },
  ],
  uses: [
    {
      name: 'MiniMax-M4',
      by: 'MiniMax',
      kind: 'vendor',
      objectType: 'model',
      date: '2026-12-03',
      url: 'https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf',
      benchmarkVersion: '2.1',
      note: [
        '技术报告第 55 页 · 80.0。附录第 77 页说明在全集上用 Claude Code 加自家 Computer-Use MCP 内部运行，没写是完成率还是部分分。',
        'Technical report, p. 55 · 80.0. Page 77 says it ran internally on the full set with Claude Code and its own computer-use MCP, without naming the metric.',
      ],
    },
    gpt56(
      '发布页电脑操作表 · 2.0 · 62.6%。同表 Claude Opus 4.8 为 54.8%，与论文的部分分一致，推断用的是部分分。',
      'Launch page, computer-use table · 2.0 · 62.6%. Its Claude Opus 4.8 figure, 54.8%, matches the paper’s partial credit, so the metric is inferred to be partial credit.',
      '2.0',
    ),
    {
      name: 'Claude Opus 4.8',
      by: 'XLANG Lab',
      kind: 'third',
      objectType: 'model',
      date: '2026-07-13',
      url: 'https://arxiv.org/pdf/2606.29537',
      benchmarkVersion: '2.0',
      note: [
        '论文表 3 · 500 步 · 完成率 20.6%，部分分 54.8%。',
        'Paper, Table 3 · 500 steps · 20.6% completion and 54.8% partial credit.',
      ],
    },
  ],
}

const mcpRef = 'a0b3c97962e5b5e5b5dd7c519cdd699e9804ac16'
const mcp = blob('scaleapi/mcp-atlas', mcpRef)
const mcpBoard = 'https://labs.scale.com/leaderboard/mcp_atlas'
const mcpAtlas = {
  id: 'mcp-atlas',
  name: 'MCP-Atlas',
  type: 'bench',
  alias: 'MCP Atlas Model Context Protocol 工具调用 Scale AI',
  org: 'Scale AI · National University of Singapore',
  country: ['US', 'SG'],
  region: ['global'],
  langs: ['en'],
  domains: ['agents'],
  tasks: ['tools'],
  target: 'agent',
  access: ['self', 'online', 'private'],
  status: 'active',
  related: ['livemcpbench', 'toolathlon'],
  paperDate: '2026-01-31',
  updated: '2026-04-08',
  change: [
    '官方榜更换裁判，加入临时错误重试，把 20 轮上限改成每题最多 100 次工具调用，并重算全部模型。',
    'The official board changed the judge, added retries for transient errors, replaced the 20-turn limit with 100 tool calls per task and re-scored every model.',
  ],
  desc: [
    '让智能体用真实 MCP 服务器完成多步任务，按答案覆盖了多少事实要点判分。',
    'Agents complete multi-step tasks on real MCP servers and are scored on how many factual claims the answer covers.',
  ],
  io: [
    '自然语言请求与一组可用工具 → 依据工具结果给出的答案',
    'Natural-language request and a set of exposed tools → answer grounded in tool outputs',
  ],
  metric: [
    '裁判逐条给事实要点打 1、0.5 或 0 分，平均覆盖率不低于 0.75 算通过，报告通过率。',
    'A judge scores each claim 1, 0.5 or 0. A task passes at 0.75 mean coverage, and the pass rate is reported.',
  ],
  limit: [
    '2026 年 4 月前后的成绩用的裁判和调用上限不同，不能直接比。公开题得分多数高于私有题，差距在 -0.8 到 +9.6 个百分点之间。',
    'Scores before and after April 2026 use different judges and call limits. Most models score higher on public tasks, with gaps from -0.8 to +9.6 points.',
  ],
  requirements: [
    '36 个 MCP 服务器装在一个容器里，20 个无需配置，其余要 API 密钥。给 Docker 至少留 8 GB 内存，裁判模型另计费用。',
    'One container hosts 36 MCP servers. 20 need no setup and the rest need API keys. Give Docker at least 8 GB and budget for the judge.',
  ],
  partition: 'public · 500 tasks',
  partitionUrl: 'https://huggingface.co/datasets/ScaleAI/MCP-Atlas',
  partitionNote: [
    '共 1,000 题，公开和私有各 500 题。官方榜默认算全部 1,000 题，厂商自测通常只有公开 500 题。',
    '1,000 tasks split evenly into public and private sets. The official board scores all 1,000, while vendors usually run the public 500.',
  ],
  maintenance: [
    '运行框架已改写为 2.0.0。仓库默认裁判是 Gemini 3.1 Pro，官方榜页面写的是 Gemini 2.5 Pro，自测时要记下实际用的裁判。',
    'The harness was rewritten as 2.0.0. The repository defaults to Gemini 3.1 Pro as judge while the board page names Gemini 2.5 Pro. Record the judge you use.',
  ],
  maintenanceUrl: mcp('CHANGELOG.md'),
  accessNote: [
    '公开 500 题含参考要点，可自测。私有 500 题只由 Scale 运行。',
    'The public 500 include reference claims for local runs. Scale alone runs the private 500.',
  ],
  accessUrl: 'https://huggingface.co/datasets/ScaleAI/MCP-Atlas',
  snapshotRef: { kind: 'repository', ref: mcpRef, url: tree('scaleapi/mcp-atlas', mcpRef) },
  links: {
    paper: 'https://arxiv.org/abs/2602.00933',
    code: 'https://github.com/scaleapi/mcp-atlas',
    data: 'https://huggingface.co/datasets/ScaleAI/MCP-Atlas',
    board: mcpBoard,
    update: mcpBoard,
  },
  ...errata(
    toolAudit,
    '一项独立审查请三名专家复核 89 条 MiniMax-M2.7 的运行记录，12 条与自动判分不一致，占 13.5%。只审了一个模型和部分题目，说明的是判分误差，不是题目错误率。',
    'An independent audit had three experts re-check 89 MiniMax-M2.7 traces. 12 disagreed with the automatic score (13.5%). It covers one model and part of the tasks, and measures scoring error, not faulty tasks.',
  ),
  ...limits([
    limit(
      mcpBoard,
      '引用分数时写明公开 500 题还是全部 1,000 题、裁判型号和调用上限。',
      'Quote scores with the split (public 500 or all 1,000), the judge model and the call limit.',
    ),
  ]),
  availability: [
    {
      scope: ['公开 500 题', 'Public 500 tasks'],
      source: 'https://huggingface.co/datasets/ScaleAI/MCP-Atlas',
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['运行框架与判分', 'Harness and scorer'],
      source: tree('scaleapi/mcp-atlas', mcpRef),
      code: 'open',
      scorer: 'open',
    },
    { scope: ['私有 500 题', 'Private 500 tasks'], source: mcpBoard, questions: 'private', answers: 'private', results: 'open' },
  ],
  paths: [
    {
      scope: ['公开集自测', 'Local run on the public set'],
      langs: ['en'],
      access: ['self', 'online'],
      rows: [0, 1],
      checked,
      volume: {
        count: 500,
        unit: 'task',
        url: 'https://huggingface.co/datasets/ScaleAI/MCP-Atlas',
        extra: 'https://arxiv.org/html/2602.00933v3',
        note: [
          '每题给出 6 到 37 个工具，平均只需其中 4.1 个，其余是干扰项。',
          'Each task exposes 6 to 37 tools. About 4.1 are needed on average and the rest are distractors.',
        ],
      },
      runtime: {
        flags: ['container', 'tools', 'judge', 'api'],
        url: mcp('README.md'),
        note: [
          '同一题的工具调用必须落在同一个沙箱。默认每题最多 100 次调用、1,800 秒。',
          'Keep all tool calls of a task on one sandbox. Defaults are 100 calls and 1,800 seconds per task.',
        ],
      },
      license: {
        policy: 'declared',
        name: 'CC BY 4.0',
        url: 'https://huggingface.co/datasets/ScaleAI/MCP-Atlas',
        terms: 'https://creativecommons.org/licenses/by/4.0/',
        checked,
        note: [
          '数据卡标注 CC BY 4.0。各 MCP 服务器和它们访问的服务另有条款。',
          'The data card lists CC BY 4.0. The MCP servers and the services they call have their own terms.',
        ],
      },
      repository: repoTerms('scaleapi/mcp-atlas', mcpRef, 'MIT'),
    },
  ],
  uses: [
    kimi(
      '模型卡评测表 · 公开 500 题 84.2%，100 轮上限，Gemini 3.1 Pro 判分。',
      'Model card table · 84.2% on the public 500, 100-turn limit, Gemini 3.1 Pro as judge.',
      'public 500',
    ),
    {
      name: 'Muse Spark',
      by: 'Scale AI',
      kind: 'third',
      objectType: 'model',
      date: '2026-05-19',
      url: 'https://arxiv.org/html/2602.00933v3',
      note: [
        '论文 v3 · 全部 1,000 题通过率 82.2%，为当时最高。',
        'Paper v3 · 82.2% pass rate on all 1,000 tasks, the highest at the time.',
      ],
    },
    {
      name: 'MiniMax-M2.7',
      by: 'CoreThink AI · Stanford University',
      kind: 'third',
      objectType: 'model',
      date: '2026-06-30',
      url: toolAudit,
      note: [
        '审查论文表 3 · 89 题 · 自动判分与专家一致率 87.0%。',
        'Audit paper, Table 3 · 89 tasks · 87.0% agreement between automatic scoring and experts.',
      ],
    },
  ],
}

const liveRef = '36a51a1065dda49c1e503b87edf33a1e0b331a74'
const live = blob('icip-cas/LiveMCPBench', liveRef)
const livemcpbench = {
  id: 'livemcpbench',
  name: 'LiveMCPBench',
  type: 'bench',
  alias: 'LiveMCPTool LiveMCPEval MCP 工具检索 中科院软件所 ICIP',
  org: 'Institute of Software, Chinese Academy of Sciences · UCAS',
  country: ['CN'],
  region: ['global'],
  langs: ['en'],
  domains: ['agents'],
  tasks: ['tools'],
  target: 'agent',
  access: ['self', 'online'],
  status: 'review',
  related: ['mcp-atlas'],
  paperDate: '2025-08-03',
  desc: [
    '从 70 个 MCP 服务器的 527 个工具里自己找工具，完成 95 个日常任务。',
    'Agents find their own tools among 527 on 70 MCP servers to finish 95 everyday tasks.',
  ],
  io: [
    '日常任务与大规模工具库 → 运行轨迹和结果',
    'Everyday task and a large tool library → trajectory and result',
  ],
  metric: [
    '模型裁判阅读运行轨迹判断是否完成，报告成功率。论文推荐用 DeepSeek-V3-0324 当裁判。',
    'A model judge reads the trajectory and decides success. The paper recommends DeepSeek-V3-0324 as judge.',
  ],
  limit: [
    '只有 95 题，又靠模型裁判，单次分数波动大。差几个百分点说明不了谁更好。',
    'With 95 tasks and a model judge, single-run scores swing widely. A gap of a few points does not rank two models.',
  ],
  requirements: [
    '用官方镜像部署全部 MCP 服务器，先建工具索引。智能体会改动环境，每次运行前要重置。',
    'Deploy the MCP servers from the official image and build the tool index first. Reset the environment before each run because agents change it.',
  ],
  partition: '95 tasks',
  partitionUrl: live('annotated_data/all_annotations.json'),
  partitionNote: [
    '按固定提交的标注文件数出 95 题：办公 31、生活 15、休闲 14、金融 14、旅行 12、购物 9。',
    'The pinned annotation file holds 95 tasks: 31 office, 15 lifestyle, 14 leisure, 14 finance, 12 travel and 9 shopping.',
  ],
  maintenance: [
    '论文 2026 年 2 月更新到第 2 版。仓库新闻停在 2025 年 8 月，没有看到题目或判分的修订说明。',
    'The paper was revised in February 2026. Repository news stops in August 2025 and lists no task or scoring revisions.',
  ],
  maintenanceUrl: live('README.md'),
  accessNote: [
    '题目、标注步骤、工具和判分代码都公开。官方榜是一张在线表格，没有送评流程说明。',
    'Tasks, annotated steps, tools and scoring code are public. The board is an online spreadsheet with no submission process.',
  ],
  accessUrl: 'https://huggingface.co/datasets/ICIP/LiveMCPBench',
  snapshotRef: { kind: 'repository', ref: liveRef, url: tree('icip-cas/LiveMCPBench', liveRef) },
  links: {
    paper: 'https://arxiv.org/abs/2508.01780',
    code: 'https://github.com/icip-cas/LiveMCPBench',
    data: 'https://huggingface.co/datasets/ICIP/LiveMCPBench',
  },
  ...errata(
    toolAudit,
    '同一项审查让 MiniMax-M2.7 用同样配置重跑 23 次，分数在 57.9% 到 76.8% 之间，平均 69.4%。三名专家复核全部 95 题，29 题与模型裁判不一致，占 30.5%。',
    'One audit reran MiniMax-M2.7 23 times under the same setup. Scores ranged from 57.9% to 76.8% with a mean of 69.4%. Three experts re-checked all 95 tasks and disagreed with the judge on 29 (30.5%).',
  ),
  ...limits([
    limit(
      'https://arxiv.org/html/2508.01780v2',
      '至少重复跑几次并报告均值和标准差。换裁判也会改变分数：论文里 DeepSeek-V3 与人工的一致率约 80%，其他裁判在 60% 到 75% 之间。',
      'Repeat runs and report the mean and spread. The judge matters too: DeepSeek-V3 agreed with people about 80% of the time in the paper, other judges 60% to 75%.',
      toolAudit,
    ),
  ]),
  availability: [
    {
      scope: ['95 题、标注与工具', '95 tasks, annotations and tools'],
      source: tree('icip-cas/LiveMCPBench', liveRef, 'annotated_data'),
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
    },
  ],
  paths: [
    {
      scope: ['完整任务集', 'Full task set'],
      langs: ['en'],
      access: ['self', 'online'],
      rows: [0],
      checked,
      volume: {
        count: 95,
        unit: 'task',
        url: live('annotated_data/all_annotations.json'),
        note: [
          '审查结果显示单次波动可达近 19 个百分点，预算要按多次重跑估。',
          'The audit saw a spread of almost 19 points between runs, so budget for repeats.',
        ],
      },
      runtime: {
        flags: ['container', 'tools', 'judge', 'api'],
        url: live('README.md'),
        note: [
          '启动容器后运行 env_reset.sh，再建索引和跑智能体。判分另用 evaluator 脚本和裁判模型。',
          'Start the container, run env_reset.sh, build the index and run the agent. Score with the evaluator scripts and a judge model.',
        ],
      },
      license: {
        policy: 'declared',
        name: 'Apache 2.0',
        url: 'https://huggingface.co/datasets/ICIP/LiveMCPBench',
        terms: 'https://www.apache.org/licenses/LICENSE-2.0',
        checked,
        note: [
          '数据卡标注 Apache 2.0。附带的图片、表格和第三方服务器另查来源。',
          'The data card lists Apache 2.0. Check bundled images, spreadsheets and third-party servers separately.',
        ],
      },
      repository: repoTerms('icip-cas/LiveMCPBench', liveRef, 'Apache 2.0'),
    },
  ],
  uses: [
    {
      name: 'MiniMax-M2.7',
      by: 'CoreThink AI · Stanford University',
      kind: 'third',
      objectType: 'model',
      date: '2026-06-30',
      url: toolAudit,
      note: [
        '审查论文 4.4 节 · 23 次重跑平均 69.4%，标准差 5.4 个百分点。',
        'Audit paper, Section 4.4 · 69.4% mean over 23 reruns with a standard deviation of 5.4 points.',
      ],
    },
    {
      name: 'Claude Sonnet 4',
      by: 'Institute of Software, CAS',
      kind: 'third',
      objectType: 'model',
      date: '2026-02-26',
      url: 'https://arxiv.org/html/2508.01780v2',
      note: [
        '论文 v2 表 2 · 78.95%，单次运行，为表中最高。',
        'Paper v2, Table 2 · 78.95% in a single run, the highest in the table.',
      ],
    },
  ],
}

const toolRef = '702e7ff5a0c49c341097642e42218431fca19018'
const tool = blob('hkust-nlp/Toolathlon', toolRef)
const toolathlon = {
  id: 'toolathlon',
  name: 'Toolathlon',
  type: 'bench',
  alias: 'Tool Decathlon Toolathlon-Verified 工具十项全能 香港科技大学',
  org: 'HKUST NLP',
  country: ['HK'],
  region: ['global'],
  langs: ['en'],
  domains: ['agents'],
  tasks: ['tools'],
  target: 'agent',
  access: ['self', 'online', 'paused'],
  status: 'active',
  related: ['mcp-atlas', 'automationbench'],
  paperDate: '2025-10-29',
  updated: '2026-06-30',
  change: [
    '发布 Toolathlon-Verified，逐题复核并对齐题面、参考答案和判分程序，官网称改动较大。',
    'Released Toolathlon-Verified with task prompts, ground truths and evaluators reviewed and aligned. The site calls the revisions substantial.',
  ],
  desc: [
    '在 32 个真实软件和 604 个工具之间完成跨应用长流程任务，平均约 20 轮。',
    'Complete long cross-application workflows over 32 real applications and 604 tools, about 20 turns on average.',
  ],
  io: [
    '任务说明与预置账号环境 → 各应用中的最终状态',
    'Instruction and seeded application accounts → final state across applications',
  ],
  metric: [
    '每题由专用脚本检查终态。官方榜每个模型跑三次，报告 Pass@1 均值，另列 Pass@3 和三次全过的 Pass³。',
    'A script checks each final state. The board runs three trials per model and reports mean Pass@1, Pass@3 and Pass³, where all three must pass.',
  ],
  limit: [
    '原版和 Verified 都是 108 题，名字常被混写，但分数差得多。GPT-5.5 在 OpenAI 的表里是 55.6%，在官方 Verified 榜上是 73.5%。',
    'The original and Verified versions both have 108 tasks and the names get mixed up, but scores differ a lot. GPT-5.5 is at 55.6% in OpenAI’s table and 73.5% on the official Verified board.',
  ],
  requirements: [
    '自建环境要注册多个应用账号并填写密钥，还要部署本地服务。单题最长 5,400 秒。',
    'Self-hosting needs several application accounts, credentials and local services. Each task may run up to 5,400 seconds.',
  ],
  version: 'Verified',
  versionScope: 'corpus',
  versionUrl: tool('README.md'),
  versionNote: [
    '仓库主分支即 Verified 最终版。2026-06-30 之前的报告对应原版。',
    'The main branch is the final Verified release. Reports before 2026-06-30 refer to the original version.',
  ],
  partition: 'finalpool · 108 tasks',
  partitionUrl: tree('hkust-nlp/Toolathlon', toolRef, 'tasks/finalpool'),
  partitionNote: [
    '按固定提交 tasks/finalpool 下的任务配置数出 108 题。',
    'Counted from the 108 task configurations under tasks/finalpool at the pinned commit.',
  ],
  maintenance: [
    '作者称 Verified 是最终版。官方公共评测服务从 2026-12-09 起暂停，恢复时间另行通知，期间只能本地运行。',
    'The authors call Verified the final version. The public evaluation service has been suspended since 2026-12-09 with no resumption date, so runs must be local for now.',
  ],
  maintenanceUrl: tool('README.md'),
  accessNote: [
    '题目、判分脚本和本地部署说明公开。官方代跑服务暂停。',
    'Tasks, evaluation scripts and local setup are public. The hosted evaluation service is paused.',
  ],
  accessUrl: tool('README.md'),
  snapshotRef: { kind: 'repository', ref: toolRef, url: tree('hkust-nlp/Toolathlon', toolRef) },
  links: {
    paper: 'https://arxiv.org/abs/2510.25726',
    code: 'https://github.com/hkust-nlp/Toolathlon',
    data: tree('hkust-nlp/Toolathlon', toolRef, 'tasks/finalpool'),
    board: 'https://toolathlon.xyz/',
    results: 'https://huggingface.co/datasets/hkust-nlp/Toolathlon-Verified_Trajectories',
    update: tool('README.md'),
  },
  ...errata(
    autoAudit,
    '一项自动审查在 Verified 发布前检查了原版 108 题，判 44 题（40.7%）有重大问题。判断由模型做出，论文的人工抽检显示这类标记严格计有 73% 成立。Verified 之后的情况没有同类审查。',
    'An automated audit checked the original 108 tasks before Verified was released and flagged 44 (40.7%) as having major issues. A model made these calls, and the paper’s human check upheld 73% of such flags under the strict criterion. No comparable audit of Verified was found.',
  ),
  ...limits([
    {
      kind: 'identifier',
      url: tool('README.md'),
      note: [
        '报分时写全 Toolathlon-Verified 或原版，并附轮数和 Pass@1 或 Pass³ 口径。',
        'Name Toolathlon-Verified or the original in full, with trials and whether the figure is Pass@1 or Pass³.',
      ],
    },
  ]),
  availability: [
    {
      scope: ['Verified · 108 题与判分脚本', 'Verified · 108 tasks and evaluators'],
      source: tree('hkust-nlp/Toolathlon', toolRef, 'tasks/finalpool'),
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
    },
    { scope: ['官方公共评测服务', 'Public evaluation service'], source: tool('README.md'), submit: 'paused' },
    {
      scope: ['官方轨迹', 'Official trajectories'],
      source: 'https://huggingface.co/datasets/hkust-nlp/Toolathlon-Verified_Trajectories',
      results: 'open',
      note: ['仅限评测、复现和误差分析，不得用于训练。', 'For evaluation, reproduction and error analysis only. Training use is not allowed.'],
    },
  ],
  paths: [
    {
      scope: ['Verified · 本地运行', 'Verified · local run'],
      langs: ['en'],
      access: ['self', 'online'],
      rows: [0],
      checked,
      volume: {
        count: 108,
        unit: 'task',
        url: tree('hkust-nlp/Toolathlon', toolRef, 'tasks/finalpool'),
        extra: 'https://toolathlon.xyz/',
        note: ['官方榜每题跑三次，共 324 次。', 'The official board runs each task three times, 324 runs in total.'],
      },
      runtime: {
        flags: ['container', 'tools', 'api', 'rules'],
        url: tool('README.md'),
        note: [
          '每题一个容器，用 Docker 或 Podman。默认每轮最长输出 64K，不设温度。',
          'One container per task with Docker or Podman. Output defaults to 64K tokens per turn, and temperature is left to the provider.',
        ],
      },
      license: {
        policy: 'declared',
        name: 'MIT',
        url: tool('LICENSE'),
        checked,
        note: [
          '仓库整体为 MIT，没有单列题目数据的条款。所连应用和素材另有各自条款。',
          'The repository is MIT with no separate terms for task data. Connected applications and materials have their own terms.',
        ],
      },
      repository: repoTerms('hkust-nlp/Toolathlon', toolRef, 'MIT'),
    },
  ],
  uses: [
    deepseek('模型卡评测表 · Toolathlon-Verified · 74.1。', 'Model card table · Toolathlon-Verified · 74.1.', 'Verified'),
    kimi('模型卡评测表 · Toolathlon-Verified · 76.5。', 'Model card table · Toolathlon-Verified · 76.5.', 'Verified'),
    gpt56(
      '发布页工具使用表只写 Toolathlon · 58%。同表 GPT-5.5 为 55.6%，与官方 Verified 榜的 73.5% 对不上，推断为原版。',
      'Launch page, tool-use table · 58%, listed only as Toolathlon. Its GPT-5.5 figure of 55.6% does not match 73.5% on the Verified board, so this is inferred to be the original version.',
    ),
    {
      name: 'GPT-5.5',
      version: 'xhigh',
      by: 'HKUST NLP',
      kind: 'third',
      objectType: 'model',
      date: '2026-06-30',
      url: 'https://toolathlon.xyz/',
      benchmarkVersion: 'Verified',
      note: ['官方榜 · 三次平均 73.5 ± 1.2，三次全过 62.0。', 'Official board · 73.5 ± 1.2 over three trials, 62.0 with all three passing.'],
    },
  ],
}

const dsRef = '0b9fabbb63b9104d678fe965e1632f2dd9eaa2ea'
const ds = blob('datacurve-ai/deep-swe', dsRef)
const deepswe = {
  id: 'deepswe',
  name: 'DeepSWE',
  type: 'bench',
  alias: 'Deep SWE deep-swe Datacurve Pier 原创软件工程任务',
  org: 'Datacurve',
  country: ['US'],
  region: ['global'],
  langs: ['en'],
  domains: ['code', 'agents'],
  tasks: ['repo'],
  target: 'agent',
  access: ['self'],
  status: 'active',
  related: ['swe-bench-pro', 'swe-bench-verified'],
  released: '2026-05-26',
  desc: [
    '113 道从头写的长程编程任务，不取自已有提交，降低答案早被模型见过的风险。',
    '113 long-horizon coding tasks written from scratch, not taken from existing commits, to lower the chance that models have seen the answers.',
  ],
  io: [
    '固定提交的仓库与任务说明 → 代码提交',
    'Repository at a pinned commit and instruction → committed code changes',
  ],
  metric: [
    '把智能体的提交导成补丁，在干净容器里跑隐藏测试，全部通过才得分。',
    'The agent’s commits become a patch that is tested in a clean container. A task scores only when all hidden tests pass.',
  ],
  limit: [
    '智能体自己加的测试可能与隐藏测试撞名，导致做对也判错。榜单分数偏低的一部分可能来自这里。',
    'Tests that the agent adds can collide with hidden tests, so correct work may be rejected. Part of the remaining gap may come from this.',
  ],
  requirements: [
    '用 Pier 或兼容 Harbor 的框架运行，v1.1 起要求 Pier 高于 0.3.0。官方成绩都用 mini-swe-agent。',
    'Run with Pier, which is compatible with Harbor. Versions from v1.1 need Pier above 0.3.0. Official scores use mini-swe-agent.',
  ],
  version: 'v1.1',
  versionScope: 'corpus',
  versionUrl: ds('README.md'),
  versionNote: [
    'v1.1 改用独立容器判分。仓库只给 v1.0.0 打了标签，v1.1 的发布日期没有核实到。',
    'v1.1 moved grading to a separate container. Only v1.0.0 is tagged in the repository and the v1.1 release date could not be confirmed.',
  ],
  partition: '113 tasks',
  partitionUrl: tree('datacurve-ai/deep-swe', dsRef, 'tasks'),
  partitionNote: [
    '按固定提交的任务配置数：TypeScript 35、Go 34、Python 34、JavaScript 5、Rust 5。',
    'Counted from the pinned task files: 35 TypeScript, 34 Go, 34 Python, 5 JavaScript and 5 Rust.',
  ],
  maintenance: [
    '开发方发布 v1.1 修正判分隔离。审查指出的测试冲突，没有看到逐题修复说明。',
    'The developer released v1.1 to isolate grading. No task-by-task fix for the collisions found in the review was seen.',
  ],
  maintenanceUrl: ds('README.md'),
  accessNote: [
    '题目、隐藏测试和参考解都在公开仓库里，新模型可能已经见过。',
    'Tasks, hidden tests and reference solutions are all in the public repository, so newer models may have seen them.',
  ],
  accessUrl: 'https://github.com/datacurve-ai/deep-swe',
  snapshotRef: { kind: 'repository', ref: dsRef, url: tree('datacurve-ai/deep-swe', dsRef) },
  links: {
    source: 'https://deepswe.datacurve.ai/blog/deepswe',
    code: 'https://github.com/datacurve-ai/deep-swe',
    data: tree('datacurve-ai/deep-swe', dsRef, 'tasks'),
    board: 'https://deepswe.datacurve.ai/',
  },
  ...errata(
    epoch('deepswe'),
    'Epoch AI 2026-09-07 审查 v1.1：113 题里至少 23 题会把正确做法判错，其中 18 题是因为模型改了已有测试，与隐藏测试冲突。模型辅助查找，人工逐条确认，超过两成后停止，所以 23 是下限。',
    'Epoch AI reviewed v1.1 on 2026-09-07. At least 23 of 113 tasks can reject correct work, 18 of them because models edited existing tests that clash with hidden ones. A model assisted the search and people confirmed each case. The review stopped past 20%, so 23 is a floor.',
  ),
  ...limits([
    limit(
      'https://deepswe.datacurve.ai/blog/deepswe',
      '开发方自己的审计称误拒率 1.1%、误收率 0.3%，与 Epoch 的结果差很多。引用开发方数字时要注明来源。',
      'The developer’s own audit reports 1.1% false rejections and 0.3% false acceptances, far from Epoch’s finding. Attribute the developer figures when quoting them.',
      epoch('deepswe'),
    ),
  ]),
  availability: [
    {
      scope: ['v1.1 · 题目、测试与参考解', 'v1.1 · tasks, tests and reference solutions'],
      source: tree('datacurve-ai/deep-swe', dsRef, 'tasks'),
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
    },
  ],
  paths: [
    {
      scope: ['v1.1 · 完整任务集', 'v1.1 · full task set'],
      langs: ['en'],
      access: ['self'],
      rows: [0],
      checked,
      volume: {
        count: 113,
        unit: 'task',
        url: tree('datacurve-ai/deep-swe', dsRef, 'tasks'),
        extra: 'https://deepswe.datacurve.ai/blog/deepswe',
        note: ['来自 91 个开源仓库，多数仓库只贡献一题。', 'Drawn from 91 open-source repositories. Most contribute a single task.'],
      },
      runtime: {
        flags: ['container', 'rules'],
        url: ds('README.md'),
        note: [
          '智能体在断网环境工作，Pier 只放行模型接口。判分在另一个干净容器里进行。',
          'The agent works offline and Pier allows only the model endpoint. Grading happens in a separate clean container.',
        ],
      },
      license: {
        policy: 'declared',
        name: 'Apache 2.0',
        url: ds('PROVENANCE.md'),
        terms: 'https://www.apache.org/licenses/LICENSE-2.0',
        checked,
        note: [
          'Apache 2.0 只覆盖 Datacurve 写的题面、测试和框架。各上游项目保留原许可，来源表逐题列出。',
          'Apache 2.0 covers only Datacurve’s own specifications, tests and harness. Upstream projects keep their licenses, listed per task in the provenance file.',
        ],
      },
      repository: repoTerms('datacurve-ai/deep-swe', dsRef, 'Apache 2.0'),
    },
  ],
  uses: [
    gpt56('发布页编程表 · DeepSWE v1.1 · 72.7%。', 'Launch page, coding table · DeepSWE v1.1 · 72.7%.', 'v1.1'),
    deepseek('模型卡评测表 · 62.7，未写版本。', 'Model card table · 62.7, version not stated.'),
    kimi(
      '模型卡评测表 · 67.5，用 Kimi Code。脚注称官方榜用 mini-swe-agent 得 67.3。',
      'Model card table · 67.5 with Kimi Code. A footnote gives 67.3 on the official board with mini-swe-agent.',
      'v1.1',
    ),
  ],
}

const abRef = 'e1d85becb7390225abee492e154712c9a2566098'
const ab = blob('zapier/AutomationBench', abRef)
const abPost = 'https://zapier.com/blog/introducing-automationbench-1-5/'
const automationbench = {
  id: 'automationbench',
  name: 'AutomationBench',
  type: 'bench',
  alias: 'Zapier AutomationBench-AA 业务流程自动化 SaaS 工作流',
  org: 'Zapier',
  country: ['US'],
  region: ['global'],
  langs: ['en'],
  domains: ['agents', 'industry'],
  tasks: ['tools'],
  target: 'agent',
  access: ['self', 'private'],
  status: 'active',
  related: ['toolathlon'],
  paperDate: '2026-04-21',
  updated: '2026-12-11',
  change: [
    '发布 1.5。公开集从 600 题换成 30 题，私有题全部更新，主指标改为五次全过的比例。',
    'Released 1.5. The public set went from 600 to 30 tasks, the private tasks were replaced and the headline metric became the share of tasks passed on all five runs.',
  ],
  desc: [
    '在模拟的 47 个办公软件里完成销售、客服、财务等业务流程，检查数据是否写对。',
    'Complete sales, support, finance and other workflows across 47 simulated business applications, checked by the resulting data.',
  ],
  io: [
    '触发事件与预置业务数据 → 各系统的最终数据',
    'Trigger and seeded business data → final records across systems',
  ],
  metric: [
    '程序逐条检查终态，全部满足才算完成。1.5 官方榜每题跑五次，五次都完成才计入，称为 pass^5。',
    'Assertions check the final state and all must hold. The 1.5 board runs each task five times and counts it only when all five succeed, called pass^5.',
  ],
  limit: [
    '官方榜用私有题，公开题更容易，两者不能比。同为 1.0，DeepSeek 报的 31.8% 是公开集，OpenAI 报的 18.1% 没注明题集。',
    'The official board uses private tasks and the public ones are easier, so the two do not compare. On 1.0, DeepSeek’s 31.8% is the public set, while OpenAI’s 18.1% does not name the set.',
  ],
  requirements: [
    '公开集可本地运行，软件都是模拟器，无需真实账号。默认每题最多 50 步。',
    'The public set runs locally on simulators with no real accounts. The default limit is 50 steps per task.',
  ],
  version: '1.5.0.1',
  versionScope: 'corpus',
  versionUrl: ab('CHANGELOG.md'),
  versionNote: [
    '1.5.0.1 于 2026-12-15 修正公开题的公平性。开发方说明 1.5 与 1.0 的成绩分开列。',
    'Version 1.5.0.1 fixed fairness issues in the public tasks on 2026-12-15. The developer reports 1.5 separately from 1.0.',
  ],
  partition: 'public · 30 tasks',
  partitionUrl: ab('README.md'),
  partitionNote: [
    '公开集六个领域各 5 题。另有 200 道简单题只用来检查基本能力，不计分。私有题数量没有公布。',
    'Five public tasks in each of six domains. Another 200 simple tasks check basic ability and do not count. The size of the private set is not published.',
  ],
  maintenance: [
    '仓库有逐版更新记录。开发方说明修题时可能把私有题调难，让最高分保持在原来的水平，所以跨小版本也不宜比。',
    'The repository keeps a changelog. The developer says it may make private tasks harder when fixing bugs to hold the top score steady, so minor versions are not comparable either.',
  ],
  maintenanceUrl: ab('CHANGELOG.md'),
  accessNote: [
    '公开 30 题可自测。官方分数来自不公开的题目，由 Zapier 运行。',
    'The 30 public tasks support local runs. Official scores come from unreleased tasks run by Zapier.',
  ],
  accessUrl: ab('README.md'),
  snapshotRef: { kind: 'repository', ref: abRef, url: tree('zapier/AutomationBench', abRef) },
  links: {
    paper: 'https://arxiv.org/abs/2604.18934',
    code: 'https://github.com/zapier/AutomationBench',
    board: 'https://zapier.com/benchmarks',
    docs: abPost,
    update: ab('CHANGELOG.md'),
  },
  ...limits([
    {
      kind: 'identifier',
      url: ab('CHANGELOG.md'),
      note: [
        '写明 1.0 还是 1.5、公开还是私有、单次还是五次全过。',
        'State 1.0 or 1.5, public or private, and single-run or all-five scoring.',
      ],
    },
    limit(
      abPost,
      '题目、评测和榜单都由 Zapier 一家完成，业务场景也取自它的平台。没有找到外部审查。',
      'Zapier writes the tasks, runs the evaluation and hosts the board, and the scenarios come from its platform. No external review was found.',
    ),
  ]),
  references: [
    note(
      'https://zapier.com/blog/behind-the-scenes-automationbench-1-5/',
      '1.5 的评分与复核方法（开发方）',
      'Scoring and review method for 1.5, from the developer',
    ),
  ],
  availability: [
    {
      scope: ['1.5 · 公开 30 题', '1.5 · 30 public tasks'],
      source: tree('zapier/AutomationBench', abRef),
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['官方私有集', 'Official private set'],
      source: ab('README.md'),
      questions: 'private',
      answers: 'private',
      results: 'open',
    },
  ],
  paths: [
    {
      scope: ['1.5 · 公开集自测', '1.5 · local run on the public set'],
      langs: ['en'],
      access: ['self'],
      rows: [0],
      checked,
      volume: {
        count: 30,
        unit: 'task',
        url: ab('README.md'),
        note: [
          '按官方口径每题五次，共 150 次。30 题太少，只适合检查流程能否跑通。',
          'Five runs each makes 150. Thirty tasks are too few to rank models and suit smoke tests.',
        ],
      },
      runtime: {
        flags: ['tools', 'api', 'localScore'],
        url: ab('README.md'),
        note: [
          '用 uv 安装后运行 auto-bench，可按领域和推理强度选择。1.5 的官方评分另用模型核对文字内容。',
          'Install with uv and run auto-bench, by domain and reasoning effort. Official 1.5 scoring also uses a model to check wording.',
        ],
      },
      license: {
        policy: 'declared',
        name: 'MIT',
        url: ab('LICENSE'),
        checked,
        note: ['仓库整体为 MIT，私有题不提供。', 'The repository is MIT. The private tasks are not provided.'],
      },
      repository: repoTerms('zapier/AutomationBench', abRef, 'MIT'),
    },
  ],
  uses: [
    {
      name: 'Gemini 4 Neon',
      version: 'xhigh',
      by: 'Zapier',
      kind: 'third',
      objectType: 'model',
      date: '2026-12-07',
      url: 'https://zapier.com/blog/behind-the-scenes-automationbench-1-5/',
      benchmarkVersion: '1.5',
      note: [
        '开发方榜单 · 1.5 私有集 · 五次全过 71%，其余都不超过 55%。',
        'Developer board · 1.5 private set · 71% on all five runs. No other entry exceeds 55%.',
      ],
    },
    deepseek('模型卡评测表 · 公开集 31.8。', 'Model card table · public set 31.8.', '1.0 public'),
    kimi('模型卡评测表 · 600 题公开集 30.8。', 'Model card table · 30.8 on the 600-task public set.', '1.0 public'),
    gpt56('发布页工具使用表 · 18.1%，未注明题集。', 'Launch page, tool-use table · 18.1%, task set not stated.', '1.0'),
  ],
}

const aleRef = 'f0333deae1bc6f4c08af96d26f160f7917a645c7'
const ale = blob('rdi-berkeley/agents-last-exam', aleRef)
const aleBoard = 'https://agents-last-exam.org/leaderboard'
const agentsLastExam = {
  id: 'agents-last-exam',
  name: 'Agents’ Last Exam',
  type: 'bench',
  alias: "ALE Agents' Last Exam Orbit 伯克利 RDI 智能体最后的考试 专业工作",
  org: 'UC Berkeley RDI · RDI Foundation',
  country: ['US'],
  region: ['global'],
  langs: ['en'],
  domains: ['agents', 'industry'],
  tasks: ['tools', 'general'],
  target: 'agent',
  access: ['self'],
  status: 'active',
  paperDate: '2026-06-03',
  updated: '2026-12-30',
  change: [
    '发布 v1.5，112 题里 94 题是新题，其余 18 题重做环境和判分，运行框架换成 Orbit。',
    'Released v1.5 with 112 tasks, 94 of them new and 18 rebuilt with revised environments and graders, on the new Orbit framework.',
  ],
  desc: [
    '让智能体在真实工作环境里交付专业成果，覆盖电路设计、医学影像、建筑建模等 13 个领域。',
    'Agents deliver professional work in real environments across 13 fields such as circuit design, medical imaging and architectural modelling.',
  ],
  io: [
    '工作说明、素材与软件环境 → 可检查的交付物',
    'Job description, materials and software environment → verifiable deliverable',
  ],
  metric: [
    '隐藏判分器给每题 0 到 1 分。官方榜按得分不低于 0.9 的比例排名，另列平均分。',
    'A hidden grader scores each task from 0 to 1. The board ranks by the share of tasks at 0.9 or above and also lists the mean score.',
  ],
  limit: [
    '通过率和平均分差一倍左右，报告常常不写是哪个。Claude Opus 4.8 在 OpenAI 表里是 45.2，在 DeepSeek 表里是 25.7。',
    'Pass rate and mean score differ by about a factor of two, and reports often omit which one they use. Claude Opus 4.8 is at 45.2 in OpenAI’s table and 25.7 in DeepSeek’s.',
  ],
  requirements: [
    '用 Orbit 运行，任务素材在 Hugging Face 数据集里，按题下载。112 题中 102 题断网运行，部分题要模型裁判。',
    'Run with Orbit and download assets per task from Hugging Face. 102 of 112 tasks run offline, and some need a model judge.',
  ],
  version: 'v1.5',
  versionScope: 'corpus',
  versionUrl: ale('README.md'),
  versionNote: [
    '仓库写明 v1.1 与 v1.5 的题目和判分都不同，分数不可比。2026 年夏天的厂商报告早于 v1.1。',
    'The repository says v1.1 and v1.5 use different tasks and graders, so scores do not compare. Vendor reports from summer 2026 predate v1.1.',
  ],
  partition: 'v1.5 · 112 tasks',
  partitionUrl: tree('rdi-berkeley/agents-last-exam', aleRef, 'tasks'),
  partitionNote: [
    '按固定提交的 tasks 目录数出 112 题。论文称题库约 1,500 题，多数不公开。',
    'The pinned tasks directory holds 112 tasks. The paper describes a pool of about 1,500, most of it private.',
  ],
  maintenance: [
    'v1.5 于 2026-12-30 合入主分支，v1.1 归档保留。',
    'v1.5 was merged on 2026-12-30 and v1.1 remains in the archive.',
  ],
  maintenanceUrl: ale('README.md'),
  accessNote: [
    'v1.5 的题目、判分器和素材都公开，无需申请。',
    'Tasks, graders and assets for v1.5 are public with no access request.',
  ],
  accessUrl: 'https://huggingface.co/datasets/agents-last-exam/agents-last-exam-1.5-assets',
  snapshotRef: { kind: 'repository', ref: aleRef, url: tree('rdi-berkeley/agents-last-exam', aleRef) },
  links: {
    paper: 'https://arxiv.org/abs/2606.05405',
    code: 'https://github.com/rdi-berkeley/agents-last-exam',
    data: 'https://huggingface.co/datasets/agents-last-exam/agents-last-exam-1.5-assets',
    board: aleBoard,
    update: 'https://github.com/rdi-berkeley/agents-last-exam/commit/db160ba42e4682ef687a47c4b5e1c29df519bda8',
  },
  ...errata(
    epoch('agents-last-exam'),
    'Epoch AI 2026-10-18 审查的是上一版 v1.1：抽 50 题，22 题不按要求做也能拿满分，包括答案公开 9 题、判分过松 8 题、判分器可被改动 5 题。开发方回应称，1,617 条实际轨迹里只有 3 条靠这些途径得满分。v1.5 还没有外部审查。',
    'Epoch AI’s 2026-10-18 review covers the previous v1.1. In a sample of 50, 22 tasks could score full marks without the intended work: 9 with public answers, 8 with lax graders and 5 with graders open to tampering. The developers reply that only 3 of 1,617 real trajectories did so. v1.5 has no external review yet.',
    'https://agents-last-exam.org/blogs/verifier-check',
  ),
  ...limits([
    {
      kind: 'identifier',
      url: ale('README.md'),
      note: [
        '写明版本、智能体框架，以及是 0.9 分以上的通过率还是平均分。',
        'State the version, the harness and whether the figure is the pass rate at 0.9 or the mean score.',
      ],
    },
  ]),
  references: [note(tree('rdi-berkeley/agents-last-exam', aleRef, 'archive/v1.1'), 'v1.1 归档，122 题', 'v1.1 archive, 122 tasks')],
  availability: [
    {
      scope: ['v1.5 · 题目、判分与素材', 'v1.5 · tasks, graders and assets'],
      source: tree('rdi-berkeley/agents-last-exam', aleRef, 'tasks'),
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
    },
  ],
  paths: [
    {
      scope: ['v1.5 · 完整任务集', 'v1.5 · full task set'],
      langs: ['en'],
      access: ['self'],
      rows: [0],
      checked,
      volume: {
        count: 112,
        unit: 'task',
        url: ale('docs/tasks.md'),
        note: [
          '任务表逐题列出处理器、内存、时限、是否联网和是否用模型裁判。',
          'The task list gives CPU, memory, time limit, network access and judge use for each task.',
        ],
      },
      runtime: {
        flags: ['container', 'tools', 'judge'],
        url: ale('README.md'),
        note: [
          '先跑参考解确认环境，再换成被测智能体。标有 LLM judge 的题换裁判会改分数。',
          'Run the reference solution first, then the agent. Changing the judge can change scores on tasks marked LLM judge.',
        ],
      },
      license: {
        policy: 'declared',
        name: 'CC BY 4.0',
        url: ale('LICENSE-DATA'),
        terms: 'https://creativecommons.org/licenses/by/4.0/',
        checked,
        note: [
          '题目数据为 CC BY 4.0，软件为 Apache 2.0。第三方软件和素材保留各自条款。',
          'Benchmark data is CC BY 4.0 and software is Apache 2.0. Third-party software and data keep their terms.',
        ],
      },
      repository: repoTerms('rdi-berkeley/agents-last-exam', aleRef, 'Apache 2.0'),
    },
  ],
  uses: [
    {
      name: 'GPT-6.3 Astra',
      version: 'max · Codex',
      by: 'UC Berkeley RDI',
      kind: 'third',
      objectType: 'model',
      observedOn: checked,
      url: aleBoard,
      benchmarkVersion: 'v1.5',
      note: ['官方榜 · 通过率 30.4%，平均分 64.3%。', 'Official board · 30.4% pass rate and 64.3% mean score.'],
    },
    deepseek('模型卡评测表 · 25.7，未写版本和口径。', 'Model card table · 25.7, version and metric not stated.'),
    kimi('模型卡评测表 · 28.3，注明用官方榜的通过率口径。', 'Model card table · 28.3, stated as the board’s pass-rate metric.'),
    gpt56('发布页专业任务表 · 52.7%，正文另写 53.6，未写口径。', 'Launch page, professional table · 52.7%. The text says 53.6 and neither states the metric.'),
  ],
}

const lbcPaper = 'https://arxiv.org/html/2605.28721v1'
const lbcData = 'https://huggingface.co/datasets/Forival/LiveBrowseComp'
const livebrowsecomp = {
  id: 'livebrowsecomp',
  name: 'LiveBrowseComp',
  type: 'bench',
  alias: 'Live BrowseComp 新题 防污染 联网搜索 哈工大 小红书',
  org: 'Harbin Institute of Technology · Xiaohongshu',
  country: ['CN'],
  countryNote: [
    '论文网页版没有列出单位，按通讯作者的邮箱域名记录。',
    'The HTML paper lists no affiliations. Recorded from the corresponding authors’ email domains.',
  ],
  countryUrl: lbcPaper,
  region: ['global'],
  langs: ['en'],
  domains: ['search', 'agents'],
  tasks: ['web', 'qa'],
  target: 'agent',
  access: ['self', 'online'],
  status: 'unknown',
  related: ['browsecomp', 'browsecomp-zh', 'browsecomp-plus'],
  paperDate: '2026-05-27',
  desc: [
    '用近三个月内的新事实出题，看搜索智能体是真在搜，还是在核对已经记住的答案。',
    'Questions built on facts from the past three months test whether agents search or only confirm what they remember.',
  ],
  io: ['英文多跳问题与联网工具 → 短答案', 'English multi-hop question with web tools → short answer'],
  metric: [
    '模型裁判比对参考答案。论文每题跑四次，报告平均正确率。',
    'A model judge compares answers with references. The paper reports mean accuracy over four runs per question.',
  ],
  limit: [
    '题目在 2026 年 5 月定稿，此后训练的模型可能已见过这些事实，要先测不联网得分再用。',
    'The questions were fixed in May 2026. Models trained later may know these facts, so measure closed-book accuracy first.',
  ],
  requirements: [
    '自备搜索和网页读取工具。论文用 Serper 搜索、Jina 读网页，每题最多 250 步。',
    'Bring your own search and page-reading tools. The paper uses Serper and Jina with up to 250 steps per question.',
  ],
  partition: '335 questions',
  partitionUrl: lbcData,
  partitionNote: [
    '335 道人工编写的问题，题目和答案加密存放，需按说明解密。',
    '335 human-written questions stored encrypted. Decrypt them as the card describes.',
  ],
  maintenance: [
    '论文说素材来源持续更新、旧版会留档，但没有给出更新周期。数据卡上也没有第二批。',
    'The paper says sources keep updating and snapshots are archived, but gives no schedule. The data card shows no second batch.',
  ],
  maintenanceUrl: lbcPaper,
  accessNote: ['数据集公开，MIT 许可。没有看到评测代码仓库。', 'The dataset is public under MIT. No evaluation code repository was found.'],
  accessUrl: lbcData,
  snapshotRef: { kind: 'paper', ref: 'arXiv:2605.28721v1', url: 'https://arxiv.org/abs/2605.28721v1' },
  links: { paper: 'https://arxiv.org/abs/2605.28721', data: lbcData },
  ...limits([
    limit(
      lbcPaper,
      '同一论文里，不联网时 BrowseComp 最高能答对 44.5%（MiniMax M2.5），BrowseComp-ZH 最高 62.0%（Kimi K2.6），都按四次里对一次算。LiveBrowseComp 上所有模型都低于 2%。',
      'In the same paper, models without web access reached 44.5% on BrowseComp (MiniMax M2.5) and 62.0% on BrowseComp-ZH (Kimi K2.6), counting one hit in four tries. Every model stayed below 2% on LiveBrowseComp.',
    ),
  ]),
  availability: [
    {
      scope: ['335 题（加密）', '335 questions, encrypted'],
      source: lbcData,
      questions: 'open',
      answers: 'open',
    },
  ],
  paths: [
    {
      scope: ['联网评测', 'Web evaluation'],
      langs: ['en'],
      access: ['self', 'online'],
      rows: [0],
      checked,
      volume: {
        count: 335,
        unit: 'item',
        url: lbcData,
        extra: lbcPaper,
        note: ['按论文口径每题四次，共 1,340 次。', 'Four runs each, as in the paper, makes 1,340.'],
      },
      runtime: {
        flags: ['tools', 'judge', 'api'],
        url: lbcPaper,
        note: [
          '附录 B 用 GPT-OSS 判分。搜索结果会变，要记录检索日期和工具。',
          'Appendix B uses GPT-OSS as judge. Search results change, so record dates and tools.',
        ],
      },
      license: {
        policy: 'declared',
        name: 'MIT',
        url: lbcData,
        checked,
        note: ['数据卡标注 MIT。', 'The data card lists MIT.'],
      },
    },
  ],
  uses: [
    {
      name: 'GPT-5.4',
      by: 'Harbin Institute of Technology · Xiaohongshu',
      kind: 'third',
      objectType: 'model',
      date: '2026-05-27',
      url: lbcPaper,
      note: [
        '论文表 3 · 联网四次平均 43.2%，为表中最高。',
        'Paper, Table 3 · 43.2% averaged over four runs with web access, the highest in the table.',
      ],
    },
    {
      name: 'DeepSeek V4 Pro',
      by: 'Harbin Institute of Technology · Xiaohongshu',
      kind: 'third',
      objectType: 'model',
      date: '2026-05-27',
      url: lbcPaper,
      note: ['论文表 3 · 联网四次平均 38.3%。', 'Paper, Table 3 · 38.3% averaged over four runs with web access.'],
    },
  ],
}

const bcpRef = '046949032b0328319cc9a02663a759ec601d9402'
const bcp = blob('texttron/BrowseComp-Plus', bcpRef)
const bcpPaper = 'https://aclanthology.org/2026.acl-long.1023.pdf'
const bcpData = 'https://huggingface.co/datasets/Tevatron/browsecomp-plus'
const browsecompPlus = {
  id: 'browsecomp-plus',
  name: 'BrowseComp-Plus',
  type: 'bench',
  alias: 'BrowseComp Plus 固定语料 检索器对比 深度研究 Tevatron',
  org: 'University of Waterloo · CSIRO · CMU · University of Queensland',
  country: ['CA', 'AU', 'US'],
  region: ['global'],
  langs: ['en'],
  domains: ['search', 'agents'],
  tasks: ['web', 'retrieval', 'qa'],
  target: 'agent',
  access: ['self', 'offline', 'submit'],
  status: 'active',
  related: ['browsecomp', 'livebrowsecomp'],
  paperDate: '2025-08-08',
  desc: [
    '把 BrowseComp 搬到一套固定语料上，单独比较检索器和智能体，不受实时网页影响。',
    'Moves BrowseComp onto a fixed corpus so retrievers and agents can be compared without live-web noise.',
  ],
  io: ['英文多跳问题与固定语料 → 短答案和引用文档', 'English multi-hop question and fixed corpus → short answer and cited documents'],
  metric: [
    '模型裁判算正确率，另报证据召回、检索次数和置信度误差。只测检索器时用 nDCG 和 Recall。',
    'A model judge scores accuracy, alongside evidence recall, search calls and calibration error. Retriever-only runs use nDCG and recall.',
  ],
  limit: [
    '语料里已放好证据文档，正确率不代表真实联网的表现，也不能和 BrowseComp 原题分数比。',
    'Evidence documents are already in the corpus, so accuracy does not show live-web performance and does not compare with BrowseComp scores.',
  ],
  requirements: [
    '下载约 10 万篇语料，可用官方 BM25 和 Qwen3-Embedding 索引。默认裁判 Qwen3-32B 要自备显卡。',
    'Download the corpus of about 100,000 documents. Prebuilt BM25 and Qwen3-Embedding indexes are available. The default Qwen3-32B judge needs a GPU.',
  ],
  partition: 'test · 830 queries',
  partitionUrl: bcpData,
  partitionNote: [
    '从 BrowseComp 的 1,266 题筛出 830 题。其中 55 题因依赖谷歌地图或答案含糊被剔除。',
    '830 queries kept from BrowseComp’s 1,266. Of those removed, 55 depended on Google Maps or had ambiguous answers.',
  ],
  maintenance: [
    '代码仓库 2026 年 5 月仍有提交。没有看到题目或语料的改动说明。',
    'The repository had commits as recently as May 2026. No changes to queries or corpus are documented.',
  ],
  maintenanceUrl: tree('texttron/BrowseComp-Plus', bcpRef),
  accessNote: [
    '题目加密存放，解密脚本、语料、相关性标注和运行轨迹都公开。成绩用邮件提交上榜。',
    'Queries are stored obfuscated. The decryption script, corpus, relevance labels and run files are public. Results go to the board by email.',
  ],
  accessUrl: bcp('README.md'),
  snapshotRef: { kind: 'repository', ref: bcpRef, url: tree('texttron/BrowseComp-Plus', bcpRef) },
  links: {
    paper: 'https://arxiv.org/abs/2508.06600',
    code: 'https://github.com/texttron/BrowseComp-Plus',
    data: bcpData,
    board: 'https://huggingface.co/spaces/Tevatron/BrowseComp-Plus',
    submit: bcp('README.md'),
  },
  references: [note(bcpPaper, 'ACL 2026 正式版论文', 'Paper as published at ACL 2026')],
  ...limits([
    limit(
      bcpPaper,
      '只换检索器，分数就会大变。论文表 1 中 GPT-5 用 BM25 得 55.9%，换成 Qwen3-Embedding-8B 得 70.1%。报分必须写检索器。',
      'Changing only the retriever moves the score. In Table 1, GPT-5 scores 55.9% with BM25 and 70.1% with Qwen3-Embedding-8B. Always state the retriever.',
    ),
  ]),
  availability: [
    {
      scope: ['830 题、答案与相关性标注', '830 queries, answers and relevance labels'],
      source: bcpData,
      questions: 'open',
      answers: 'open',
    },
    {
      scope: ['检索、运行与判分代码', 'Retrieval, runner and scoring code'],
      source: tree('texttron/BrowseComp-Plus', bcpRef),
      code: 'open',
      scorer: 'open',
      submit: 'open',
    },
  ],
  paths: [
    {
      scope: ['固定语料评测', 'Fixed-corpus evaluation'],
      langs: ['en'],
      access: ['self', 'offline'],
      rows: [0, 1],
      checked,
      volume: {
        count: 830,
        unit: 'item',
        url: bcpData,
        extra: bcpPaper,
        note: [
          '语料 100,195 篇，平均每题 6.1 篇证据文档和 76.3 篇难负例。',
          'The corpus has 100,195 documents, with 6.1 evidence documents and 76.3 hard negatives per query on average.',
        ],
      },
      runtime: {
        flags: ['tools', 'judge', 'gpu', 'localScore'],
        url: bcp('README.md'),
        note: [
          '默认每次检索返回前 5 篇，每篇截到 512 个词元。改动任一项都要说明。',
          'Each search returns the top 5 documents, cut to 512 tokens. Report any change to either setting.',
        ],
      },
      price: {
        unit: 'run',
        currency: 'USD',
        op: 'estimate',
        amount: 1000,
        historical: true,
        url: bcp('README.md'),
        note: [
          '作者估计用 o3 这类模型跑完 830 题约 1,000 美元。',
          'The authors estimate about $1,000 to run all 830 queries with a model like o3.',
        ],
      },
      license: {
        policy: 'declared',
        name: 'MIT',
        url: bcpData,
        checked,
        note: [
          '数据卡标注 MIT，并要求不要在网上公开明文题目。语料网页的版权另查。',
          'The data card lists MIT and asks that plain-text items not be posted online. Check rights to the source pages separately.',
        ],
      },
      repository: repoTerms('texttron/BrowseComp-Plus', bcpRef, 'MIT'),
    },
  ],
  uses: [
    {
      name: "Question's Gambit",
      version: 'GPT-5.5 · BM25',
      by: 'University of Toronto · Mila · University of Waterloo et al.',
      kind: 'vendor',
      objectType: 'agent',
      date: '2026-09-13',
      url: 'https://arxiv.org/html/2609.14412v1',
      note: ['论文表 1 · BM25 检索 · 90.5%。', 'Paper, Table 1 · BM25 retrieval · 90.5%.'],
    },
    {
      name: 'GPT-5',
      by: 'University of Waterloo et al.',
      kind: 'third',
      objectType: 'model',
      date: '2026-07',
      url: bcpPaper,
      note: [
        'ACL 2026 论文表 1 · BM25 55.9%，Qwen3-Embedding-8B 70.1%。',
        'ACL 2026 paper, Table 1 · 55.9% with BM25 and 70.1% with Qwen3-Embedding-8B.',
      ],
    },
  ],
}

const sealPaper = 'https://arxiv.org/html/2506.01062v4'
const sealData = 'https://huggingface.co/datasets/vtllms/sealqa'
const sealqa = {
  id: 'sealqa',
  name: 'SealQA',
  type: 'bench',
  alias: 'Seal-0 Seal-Hard LongSeal 搜索增强问答 冲突信息 弗吉尼亚理工',
  org: 'Virginia Tech',
  country: ['US'],
  region: ['global'],
  langs: ['en'],
  domains: ['search', 'factual'],
  tasks: ['web', 'qa'],
  target: 'agent',
  access: ['self', 'online'],
  status: 'active',
  related: ['freshqa', 'browsecomp'],
  paperDate: '2025-06-01',
  desc: [
    '专挑搜索结果互相矛盾、有噪声或没用的问题，看模型能否得出正确答案。',
    'Targets questions where search results conflict, mislead or do not help, and checks whether the model still gets the answer right.',
  ],
  io: ['英文问题与可选搜索工具 → 短答案', 'English question with optional search → short answer'],
  metric: [
    'GPT-4o mini 判为正确、错误或未作答，报告正确率。作者抽 100 条核对，与人工一致率 98%。',
    'GPT-4o mini labels answers correct, incorrect or not attempted, and accuracy is reported. On 100 checked answers it agreed with people 98% of the time.',
  ],
  limit: [
    '答案会变：25.2% 的题一年内就会变，43.7% 几年内会变。用旧答案判新模型会误判。',
    'Answers change: 25.2% within a year and 43.7% over several years. Old references misjudge newer models.',
  ],
  requirements: [
    '跑之前先下载最新答案并记下日期。对比时固定是否联网、工具和推理强度。',
    'Download the latest answers and note the date before running. Fix web access, tools and reasoning effort when comparing.',
  ],
  partition: 'Seal-0 · 111 / Seal-Hard · 254 / LongSeal · 254',
  partitionUrl: sealData,
  partitionNote: [
    'Seal-0 包含在 Seal-Hard 里。LongSeal 测长上下文，要在最多 50 篇干扰文档中找到一篇对的。',
    'Seal-0 is contained in Seal-Hard. LongSeal tests long context, with one correct document among up to 50 distractors.',
  ],
  maintenance: [
    '作者承诺定期复核答案。数据卡写下次更新为 2026-12-09，是否已更新没有核实到。',
    'The authors commit to regular answer reviews. The data card announced an update for 2026-12-09, which could not be confirmed.',
  ],
  maintenanceUrl: sealData,
  accessNote: [
    '三个子集都公开，旧版答案放在作者的网盘里。没有看到官方评测代码仓库。',
    'All three subsets are public, with older answer versions in the authors’ shared folder. No official code repository was found.',
  ],
  accessUrl: sealData,
  snapshotRef: { kind: 'paper', ref: 'arXiv:2506.01062v4', url: 'https://arxiv.org/abs/2506.01062v4' },
  links: { paper: 'https://arxiv.org/abs/2506.01062', data: sealData },
  ...limits([
    limit(
      sealPaper,
      'Seal-0 是按当时的模型反复答错挑出来的，只有 111 题，一题约 0.9 个百分点。报分写明子集和答案日期。',
      'Seal-0 keeps questions that models of the time kept failing. It has 111 items, so one question is worth about 0.9 points. State the subset and answer date.',
    ),
  ]),
  availability: [
    { scope: ['Seal-0、Seal-Hard 与 LongSeal', 'Seal-0, Seal-Hard and LongSeal'], source: sealData, questions: 'open', answers: 'open' },
  ],
  paths: [
    {
      scope: ['Seal-0 · 核心集', 'Seal-0 · core set'],
      langs: ['en'],
      access: ['self', 'online'],
      rows: [0],
      checked,
      volume: {
        count: 111,
        unit: 'item',
        url: sealData,
        note: ['常被单独报告。Seal-Hard 共 254 题。', 'Often reported on its own. Seal-Hard has 254 questions.'],
      },
      runtime: {
        flags: ['tools', 'judge', 'api'],
        url: sealPaper,
        note: [
          '论文同时测了不带工具、带搜索和长上下文三种条件，成绩不能混排。',
          'The paper tests without tools, with search and with long context. Do not mix these in one ranking.',
        ],
      },
      license: {
        policy: 'declared',
        name: 'Apache 2.0',
        url: sealData,
        terms: 'https://www.apache.org/licenses/LICENSE-2.0',
        checked,
        note: ['数据卡标注 Apache 2.0。LongSeal 附带的网页文本另查来源。', 'The data card lists Apache 2.0. Check the web text bundled with LongSeal separately.'],
      },
    },
  ],
  uses: [
    bathys('论文表 1 · Seal-0 · 111 题 · 65.77%。', 'Paper, Table 1 · Seal-0 · 111 questions · 65.77%.', { benchmarkVersion: 'Seal-0' }),
    {
      name: 'GPT-5',
      version: 'high',
      by: 'Virginia Tech',
      kind: 'third',
      objectType: 'model',
      date: '2026-04-09',
      url: sealPaper,
      note: ['论文 v4 · 带工具 · Seal-0 43.2%，Seal-Hard 63.8%。', 'Paper v4 · with tools · 43.2% on Seal-0 and 63.8% on Seal-Hard.'],
    },
  ],
}

const fxPaper = 'https://arxiv.org/html/2508.11987v3'
const fxLive = 'https://huggingface.co/datasets/futurex-ai/Futurex-Online'
const fxPast = 'https://huggingface.co/datasets/futurex-ai/Futurex-Past'
const futurex = {
  id: 'futurex',
  name: 'FutureX',
  type: 'bench',
  alias: 'FutureX-Online FutureX-Past 预测未来 实时榜 字节 Seed',
  org: 'ByteDance Seed · Fudan University · Stanford University · Princeton University',
  country: ['CN', 'US'],
  region: ['global'],
  langs: ['en', 'zh'],
  domains: ['agents', 'search'],
  tasks: ['web', 'reasoning'],
  target: 'agent',
  access: ['self', 'online', 'submit'],
  status: 'active',
  paperDate: '2025-08-16',
  desc: [
    '让智能体预测还没发生的事，等结果出来再判分，所以答案不可能提前被背下来。',
    'Agents predict events that have not happened yet and are scored once results are known, so answers cannot be memorised in advance.',
  ],
  io: ['未来事件问题与截止时间 → 预测结果', 'Question about a future event and a deadline → prediction'],
  metric: [
    '单选看对错，多选用 F1，排名题按命中名次给分。分四个难度等级，另有总分。',
    'Single choice is right or wrong, multiple choice uses F1 and ranking questions earn partial credit. Results cover four levels plus an overall score.',
  ],
  limit: [
    '每周换题，不同周的分数不能比。题量也在变：2026 年 8 月第三周的总分只覆盖 46 个事件，12 月中旬那批有 91 题。',
    'Questions change weekly, so scores from different weeks do not compare. Size varies too: one August 2026 week scored 46 events and a mid-December batch had 91 questions.',
  ],
  requirements: [
    '每周在截止时间前提交预测，时间按北京时间计。想离线开发可用往期题，但那些事件的结果已能搜到。',
    'Submit predictions before the weekly deadline in Beijing time. Past questions support offline development, but their outcomes are already searchable.',
  ],
  partition: 'Online weekly / Past',
  partitionUrl: fxLive,
  partitionNote: [
    '在线集只放最新一周的题。往期集约 2,087 题，跟着每周更新，含中文和英文。',
    'The online set holds only the latest week. The past set has about 2,087 questions in Chinese and English and grows weekly.',
  ],
  maintenance: [
    '2026 年 12 月中旬的批次仍在发布，榜单按周更新。',
    'Batches were still being released in mid-December 2026, with the board updated weekly.',
  ],
  maintenanceUrl: fxLive,
  accessNote: [
    '题目公开，答案要等事件发生后才有。按数据卡说明提交预测。',
    'Questions are public and answers exist only after the events. Submit predictions as the data card describes.',
  ],
  accessUrl: fxLive,
  snapshotRef: { kind: 'paper', ref: 'arXiv:2508.11987v3', url: 'https://arxiv.org/abs/2508.11987v3' },
  links: { paper: 'https://arxiv.org/abs/2508.11987', data: fxPast, board: 'https://futurex.live/', submit: fxLive },
  ...limits([
    limit(
      fxPaper,
      '引用名次时写明是哪一周、多少个事件。只有几十个事件时，名次很大程度取决于运气。',
      'Quote rankings with the week and the number of events. With a few dozen events, rank depends heavily on luck.',
    ),
  ]),
  availability: [
    { scope: ['当周在线题', 'Current weekly questions'], source: fxLive, questions: 'open', answers: 'private', submit: 'open' },
    { scope: ['往期题与结果', 'Past questions and outcomes'], source: fxPast, questions: 'open', answers: 'open' },
  ],
  paths: [
    {
      scope: ['每周在线预测', 'Weekly online prediction'],
      langs: ['en'],
      access: ['self', 'online', 'submit'],
      rows: [0],
      checked,
      volume: {
        count: 91,
        unit: 'item',
        url: fxLive,
        note: [
          '2026-12-16 至 12-22 这一批的题数，其他周不同。',
          'Size of the batch covering 2026-12-16 to 2026-12-22. Other weeks differ.',
        ],
      },
      runtime: {
        flags: ['tools', 'rules'],
        url: fxPaper,
        note: ['论文实验给每题 30 分钟，事件开始当天作答。', 'The paper allows 30 minutes per question and collects answers on the event’s start date.'],
      },
      license: {
        policy: 'declared',
        name: 'CC BY 4.0',
        url: fxLive,
        terms: 'https://creativecommons.org/licenses/by/4.0/',
        checked,
        note: ['在线集标注 CC BY 4.0，往期集标注 Apache 2.0。', 'The online set lists CC BY 4.0 and the past set lists Apache 2.0.'],
      },
    },
  ],
  uses: [
    bathys(
      '论文表 2 · 2026 年 8 月第三周 · 46 个事件 · 总分 72.06，排第一。',
      'Paper, Table 2 · third week of August 2026 · 46 events · overall 72.06, ranked first.',
      { kind: 'submission', benchmarkVersion: '2026-08 · week 3' },
    ),
  ],
}

const mtebRef = 'f980d60090d96f873da0c06c7dd8b6a12d8da4a9'
const mtebFile = blob('embeddings-benchmark/mteb', mtebRef)
const rtebDef = mtebFile('mteb/benchmarks/benchmarks/rteb_benchmarks.py')
const rtebPost = 'https://huggingface.co/blog/rteb'
const rtebIssue = 'https://github.com/embeddings-benchmark/mteb/issues/3934'
const rteb = {
  id: 'rteb',
  name: 'RTEB',
  type: 'suite',
  alias: 'Retrieval Embedding Benchmark RTEB Multilingual 向量检索 防过拟合 私有数据集',
  org: 'MTEB · MongoDB (Voyage AI) et al.',
  country: ['US'],
  countryNote: [
    '由跨国的 MTEB 维护者和 MongoDB 人员共同发布，此处按 MongoDB 所在地记录。',
    'Published jointly by the international MTEB maintainers and MongoDB staff. Recorded under MongoDB’s location.',
  ],
  countryUrl: rtebPost,
  region: ['global'],
  langs: ['en', 'de', 'fr', 'ja'],
  domains: ['search'],
  tasks: ['retrieval', 'multilingual'],
  target: 'retriever',
  access: ['self', 'private'],
  status: 'active',
  related: ['mteb', 'c-mteb'],
  released: '2025-10-01',
  desc: [
    '用公开加私有的检索数据集评估向量模型，检查高分是不是来自对公开题的过拟合。',
    'Scores embedding models on public and private retrieval datasets to show whether high scores come from overfitting public data.',
  ],
  io: ['查询与文档集合 → 排序后的文档', 'Queries and document collection → ranked documents'],
  metric: ['各数据集的 nDCG@10，公开和私有部分分别取平均。', 'nDCG@10 per dataset, averaged separately over public and private parts.'],
  limit: [
    '偏法律、金融、代码和医疗的企业检索。专用数据集没有中文，选中文模型不能只看它。',
    'Focuses on enterprise retrieval in law, finance, code and healthcare. It has no dedicated Chinese dataset, so it cannot settle a choice of Chinese model.',
  ],
  requirements: [
    '公开部分用 mteb 库自测。私有部分要在仓库开 issue 请维护者运行。',
    'Run the public part with the mteb library. Open an issue to have maintainers run the private part.',
  ],
  version: 'v1',
  versionScope: 'protocol',
  versionUrl: rtebDef,
  versionNote: [
    '2025 年 10 月以 beta 发布，当时 20 个公开、13 个私有数据集。代码里的 v1 已是 21 个公开、13 个私有。',
    'Launched as a beta in October 2025 with 20 public and 13 private datasets. The v1 definition in code lists 21 public and 13 private.',
  ],
  partition: 'RTEB Multilingual · 34 datasets',
  partitionUrl: rtebDef,
  partitionNote: [
    '按固定提交的任务列表计数。另有英、法、德、日和四个行业分组。后加入的 MIRACL 难负例任务含中文，其余任务没有单独的中文集。',
    'Counted from the pinned task list. There are also English, French, German, Japanese and four domain groups. The later MIRACL hard-negatives task includes Chinese. No other task is a dedicated Chinese set.',
  ],
  maintenance: [
    '维护者 2026-01-14 暂时撤下榜单的私有列。原因是共同开发方 Voyage 能直接接触私有数据，对其他厂商不公平。维护者说明没有人指称滥用。',
    'On 2026-01-14 maintainers temporarily removed the private column because co-developer Voyage has direct access to the private data. They state that no misuse has been alleged.',
  ],
  maintenanceUrl: rtebIssue,
  accessNote: [
    '公开数据集可直接下载，私有数据集只有维护者能运行。',
    'Public datasets can be downloaded. Only maintainers can run the private ones.',
  ],
  accessUrl: rtebPost,
  snapshotRef: { kind: 'repository', ref: mtebRef, url: rtebDef },
  links: {
    source: rtebPost,
    code: 'https://github.com/embeddings-benchmark/mteb',
    board: 'https://huggingface.co/spaces/mteb/leaderboard',
    paper: 'https://openreview.net/forum?id=ktfYzbgPfX',
  },
  ...errata(
    'https://hamel.dev/blog/posts/benchmarks/',
    '2026-12-17 的一篇分析指出，其中一个代码检索任务的 1,998 篇文档里有 1,856 篇存在完全相同的副本，却记在别的查询名下。合并副本后，Qwen3-Embedding-8B 在这个任务上从 0.678 升到 0.855。',
    'A 2026-12-17 analysis found that in one code-retrieval task, 1,856 of 1,998 documents have an exact duplicate credited to another query. Merging duplicates lifts Qwen3-Embedding-8B on that task from 0.678 to 0.855.',
  ),
  ...limits([
    limit(
      rtebIssue,
      '厂商自报的私有分数无法在公开榜上核对。评测方自己也卖向量模型时要注明。',
      'Private scores quoted by vendors cannot be checked on the public board. Note when an organiser also sells embedding models.',
      rtebPost,
    ),
  ]),
  availability: [
    { scope: ['21 个公开数据集', '21 public datasets'], source: rtebDef, questions: 'open', answers: 'open', scorer: 'open', code: 'open' },
    { scope: ['13 个私有数据集', '13 private datasets'], source: rtebIssue, questions: 'private', answers: 'private' },
  ],
  paths: [
    {
      scope: ['公开部分自测', 'Local run on the public part'],
      langs: ['en', 'de', 'fr', 'ja'],
      access: ['self'],
      rows: [0],
      checked,
      volume: {
        count: 21,
        unit: 'dataset',
        url: rtebDef,
        extra: rtebPost,
        note: ['入选数据集至少有 1,000 篇文档和 50 条查询。', 'Each dataset has at least 1,000 documents and 50 queries.'],
      },
      runtime: {
        flags: ['localScore', 'rules'],
        url: rtebDef,
        note: ['固定 mteb 版本、提示词和向量维度。任务列表随库更新。', 'Pin the mteb version, prompts and embedding dimension. The task list changes with the library.'],
      },
      license: {
        policy: 'upstream',
        name: 'Per-dataset terms',
        url: rtebDef,
        checked,
        note: ['mteb 代码为 Apache 2.0，各数据集许可不同，需逐个核对。', 'The mteb code is Apache 2.0. Each dataset has its own license to check.'],
      },
      repository: repoTerms('embeddings-benchmark/mteb', mtebRef, 'Apache 2.0'),
    },
  ],
  uses: [
    {
      name: 'Nemotron 3.5 Embed',
      version: '8B',
      by: 'NVIDIA',
      kind: 'vendor',
      objectType: 'model',
      date: '2026-12-01',
      url: 'https://arxiv.org/html/2612.02850',
      benchmarkVersion: 'RTEB(beta)',
      note: [
        '论文表 2 · 17 个公开任务平均 74.57，13 个私有任务平均 86.13。',
        'Paper, Table 2 · 74.57 average on 17 public tasks and 86.13 on 13 private tasks.',
      ],
    },
  ],
}

const tb4Ref = '4070d6cef56a7d20cb5dc98d5e10ada88a6b9440'
const tb4 = blob('harbor-framework/terminal-bench', tb4Ref)
const tb41News = 'https://www.tbench.ai/news/terminal-bench-4-1'
const tb40News = 'https://www.tbench.ai/news/terminal-bench-4-0'
const vals = 'https://www.vals.ai/benchmarks/terminal-bench-4-1'
const terminalBench4 = {
  id: 'terminal-bench-4',
  name: 'Terminal-Bench 4.1',
  type: 'bench',
  parent: 'terminal-bench',
  alias: 'Terminal-Bench 4.0 Terminal Bench 4 tbench 终端任务 连续基准 Harbor',
  org: 'Terminal-Bench · Harbor Framework · Laude Institute et al.',
  country: ['US'],
  region: ['global'],
  langs: ['en'],
  domains: ['agents', 'code'],
  tasks: ['terminal'],
  target: 'agent',
  access: ['self', 'closed'],
  status: 'active',
  released: '2026-08-28',
  releaseUrl: tb40News,
  updated: '2026-11-09',
  change: [
    '4.1 加固判分程序，题目和智能体环境不变。4.0 榜单用留存结果重判，没有重跑。',
    'Version 4.1 hardened the verifiers and left tasks and agent environments unchanged. The 4.0 board was regraded from saved results, not rerun.',
  ],
  desc: [
    '在终端里完成 66 个高难任务，约四分之三不是传统软件工程，还有科研、运维、硬件和安全。',
    'Solve 66 hard tasks in a terminal. About three quarters fall outside traditional software engineering, in science, operations, hardware and security.',
  ],
  io: ['目标与隔离终端环境 → 文件和运行结果', 'Goal and isolated terminal → files and outcomes'],
  metric: [
    '通过全部验收测试才算完成，没有部分分。Vals AI 每题跑三次取平均。',
    'A task counts only when the full test suite passes, with no partial credit. Vals AI averages three runs per task.',
  ],
  limit: [
    '与 2.1 没有一道同名任务，运行框架也不同，两个版本的分数不能比。',
    'It shares no task name with 2.1 and uses a different harness, so scores on the two do not compare.',
  ],
  requirements: [
    '用 Harbor 运行，每题最长 8 小时，3 题需要显卡。没有显卡可用只含 63 题的 CPU 数据集，但分母不同。',
    'Run with Harbor. Tasks may take up to 8 hours and 3 need a GPU. A CPU-only dataset has 63 tasks and a different denominator.',
  ],
  version: '4.1.0',
  versionScope: 'corpus',
  versionUrl: 'https://github.com/harbor-framework/terminal-bench/releases/tag/v4.1.0',
  versionNote: [
    '4.0 与 4.1 都是同样的 66 题，只有判分程序不同。3.0 为 74 题。下一版 5.0 会加新题。',
    'Versions 4.0 and 4.1 use the same 66 tasks and differ only in verifiers. 3.0 had 74. Version 5.0 will add new tasks.',
  ],
  partition: '4.1.0 · 66 tasks',
  partitionUrl: tree('harbor-framework/terminal-bench', 'v4.1.0', 'tasks'),
  partitionNote: [
    '按 v3.0.0、v4.0.0、v4.1.0 三个标签数任务配置，分别为 74、66、66 题。',
    'Task files at tags v3.0.0, v4.0.0 and v4.1.0 number 74, 66 and 66.',
  ],
  maintenance: [
    '项目改为持续更新。只改判分的版本升小版本号，换题或改资源限制升大版本号，旧成绩要重跑。',
    'The project now updates continuously. Verifier-only changes bump the minor version, while new tasks or resource limits bump the major version and need reruns.',
  ],
  maintenanceUrl: 'https://www.tbench.ai/news/continuous-benchmarks',
  accessNote: [
    '任务、参考解和测试都公开。官方榜在 Harbor Hub，社区送评目前关闭，只收维护方自己跑的结果。',
    'Tasks, solutions and tests are public. The board is on Harbor Hub. Community submissions are closed and only maintainer runs are added.',
  ],
  accessUrl: blob('harbor-framework/terminal-bench', 'd708601a49aa9b186a2308a9212c790d81620c4a')('leaderboard/SUBMIT.md'),
  snapshotRef: { kind: 'repository', ref: tb4Ref, url: tree('harbor-framework/terminal-bench', tb4Ref) },
  links: {
    code: tree('harbor-framework/terminal-bench', tb4Ref),
    data: tree('harbor-framework/terminal-bench', tb4Ref, 'tasks'),
    board: 'https://hub.harborframework.com/datasets/terminal-bench/terminal-bench',
    docs: tb40News,
    update: tb41News,
  },
  history: [
    {
      date: '2026-08-28',
      url: tb40News,
      change: [
        '发布 4.0。移除 8 题，更新约 20 题，重新校准时间、处理器和内存，智能体时限统一为 8 小时。',
        'Released 4.0. Removed 8 tasks, updated about 20, recalibrated time, CPU and memory, and set one 8-hour agent limit.',
      ],
    },
    {
      date: '2026-07-30',
      url: 'https://www.tbench.ai/news/terminal-bench-3-0',
      change: ['发布 3.0，全新 74 题。', 'Released 3.0 with 74 new tasks.'],
    },
  ],
  ...errata(
    epoch('terminal-bench-4'),
    'Epoch AI 2026-09-04 审查 4.0：按项目仓库公开的问题单统计，66 题里 30 题有判分缺陷，19 题偏松，11 题偏严。4.1 随后修了判分程序，官方重判 11,550 次运行，134 次因此改分。4.1 之后没有找到新的外部审查。',
    'Epoch AI’s 2026-09-04 review of 4.0 counted scoring defects in 30 of 66 tasks from public issues, 19 too lenient and 11 too strict. Version 4.1 then fixed verifiers. Of 11,550 regraded runs, 134 changed score as a result. No external review of 4.1 was found.',
    tb41News,
  ),
  ...limits([
    {
      kind: 'identifier',
      url: 'https://github.com/harbor-framework/terminal-bench/releases/tag/v4.1.0',
      note: [
        '写明 4.0 还是 4.1、智能体框架和每题次数。同一模型换框架，成绩会变。',
        'State 4.0 or 4.1, the harness and runs per task. The same model scores differently under another harness.',
      ],
    },
    limit(
      vals,
      'Vals 的老模型成绩是拿 4.0 的运行结果重判，没留存结果的沿用 4.0 分数。新模型才是重新跑的。',
      'For older models, Vals regraded its 4.0 runs and kept the 4.0 grade where no state was saved. Only newer models have fresh runs.',
      tb41News,
    ),
  ]),
  availability: [
    {
      scope: ['4.1 · 任务、参考解与测试', '4.1 · instructions, solutions and tests'],
      source: tree('harbor-framework/terminal-bench', tb4Ref, 'tasks'),
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
    },
    {
      scope: ['官方榜', 'Official board'],
      source: 'https://hub.harborframework.com/datasets/terminal-bench/terminal-bench',
      results: 'open',
      submit: 'closed',
    },
  ],
  paths: [
    {
      scope: ['4.1 · 完整任务集', '4.1 · full task set'],
      langs: ['en'],
      access: ['self'],
      rows: [0],
      checked,
      volume: {
        count: 66,
        unit: 'task',
        url: tree('harbor-framework/terminal-bench', tb4Ref, 'tasks'),
        extra: vals,
        note: [
          '软件 18、科学 14、机器学习 11、运维 9、硬件 5、安全 5、媒体 4。专家估计完成时间中位数为 4 小时。',
          '18 software, 14 science, 11 machine learning, 9 operations, 5 hardware, 5 security and 4 media tasks. Experts estimate a median of 4 hours.',
        ],
      },
      runtime: {
        flags: ['container', 'tools', 'rules'],
        url: tb4('README.md'),
        note: [
          '先用参考解各跑五次确认沙箱正常，再测智能体。官方开发和榜单都用 Modal。',
          'Run the reference solution five times to confirm the sandbox first. The project uses Modal for development and the board.',
        ],
      },
      license: {
        policy: 'declared',
        name: 'Apache 2.0',
        url: tb4('LICENSE'),
        terms: 'https://www.apache.org/licenses/LICENSE-2.0',
        checked,
        note: ['任务随仓库按 Apache 2.0 发布。镜像和运行时下载的文件另查。', 'Tasks ship with the repository under Apache 2.0. Check images and runtime downloads separately.'],
      },
      repository: repoTerms('harbor-framework/terminal-bench', tb4Ref, 'Apache 2.0'),
    },
  ],
  uses: [
    {
      name: 'GPT-6.3 Astra',
      by: 'Vals AI',
      kind: 'third',
      objectType: 'model',
      observedOn: checked,
      url: vals,
      benchmarkVersion: '4.1',
      note: ['第三方榜 · mini-swe-agent · 三次平均 71.72%。', 'Third-party board · mini-swe-agent · 71.72% averaged over three runs.'],
    },
    {
      name: 'GPT-6.1 Sol',
      version: 'max · Codex',
      by: 'Terminal-Bench',
      kind: 'third',
      objectType: 'model',
      date: '2026-11-09',
      url: tb41News,
      benchmarkVersion: '4.1',
      note: ['官方公告 · 重判后从 4.0 的 58.18% 变为 60.91%，没有重跑。', 'Official announcement · 60.91% after regrading, from 58.18% on 4.0, with no rerun.'],
    },
  ],
}

const goRef = '6ea57973c7a6097fd7c5915698c54c17c5b1b6c8'
const goPath = 'berkeley-function-call-leaderboard/'
const go = blob('ShishirPatil/gorilla', goRef)
const bfclPost = 'https://gorilla.cs.berkeley.edu/blogs/15_bfcl_v4_web_search.html'
const bfclV4 = {
  id: 'bfcl-v4',
  name: 'BFCL V4',
  type: 'bench',
  parent: 'bfcl',
  alias: 'Berkeley Function Calling Leaderboard V4 agentic 函数调用 工具调用 网页搜索 记忆',
  org: 'UC Berkeley · Gorilla',
  country: ['US'],
  region: ['global'],
  langs: ['en'],
  domains: ['agents', 'code'],
  tasks: ['function-call'],
  target: 'model',
  access: ['self', 'online'],
  status: 'active',
  released: '2025-07-17',
  releaseUrl: bfclPost,
  desc: [
    '在单轮和多轮函数调用之外，加入网页搜索和记忆管理，按类别加权算总分。',
    'Adds web search and memory management to single-turn and multi-turn function calling, with a weighted overall score.',
  ],
  io: ['指令、函数定义与工具环境 → 函数调用和最终答案', 'Instructions, function schemas and tool environment → function calls and final answer'],
  metric: [
    '总分里智能体任务占 40%，多轮 30%，真实调用、常规调用和幻觉检测各 10%。',
    'Agentic tasks carry 40% of the overall score, multi-turn 30%, and live, non-live and hallucination categories 10% each.',
  ],
  limit: [
    'V3 各类权重相同，V4 改了权重又加了新类别，两版总分不能比。单看某一类才有可比性。',
    'V3 weighted categories equally. V4 changed the weights and added categories, so overall scores do not compare. Compare single categories instead.',
  ],
  requirements: [
    '网页搜索要自备搜索接口，题目答案依赖当前网页。记忆类用三种后端各跑一遍。',
    'Web search needs a search API and answers depend on current pages. Memory tasks run on three backends.',
  ],
  version: 'V4',
  versionScope: 'protocol',
  versionUrl: bfclPost,
  versionNote: [
    '数据和结果文件名的前缀已是 BFCL_v4，但仓库说明里还写着 BFCL_v3。以代码常量为准。',
    'Data and result files use the BFCL_v4 prefix, though the README still says BFCL_v3. Go by the constant in code.',
  ],
  partition: 'V4 · 5,088 scored entries',
  partitionUrl: bfclPost,
  partitionNote: [
    '智能体 665、多轮 800、真实调用 1,351、常规调用 1,150、幻觉检测 1,122。格式敏感和相关性题不计入总分。',
    '665 agentic, 800 multi-turn, 1,351 live, 1,150 non-live and 1,122 hallucination entries. Format and relevance items do not count.',
  ],
  maintenance: [
    '榜单页标注最后更新为 2026-04-12，并给出对应的代码提交和安装包版本。',
    'The board lists 2026-04-12 as its last update, with the matching commit and package version.',
  ],
  maintenanceUrl: 'https://gorilla.cs.berkeley.edu/leaderboard.html',
  updated: '2025-10-01',
  change: ['更正多轮任务 multi_turn_base_154 的参考答案。', 'Fixed the ground truth for multi_turn_base_154.'],
  history: [
    {
      date: '2025-09-17',
      url: 'https://github.com/ShishirPatil/gorilla/pull/1175',
      change: ['更正 live_simple_205-116-13 参考答案里的日期。', 'Fixed a wrong date in the ground truth for live_simple_205-116-13.'],
    },
    {
      date: '2025-07-17',
      url: 'https://github.com/ShishirPatil/gorilla/pull/1019',
      change: ['发布 V4，新增智能体类别并调整总分权重。', 'Released V4 with agentic categories and a new overall formula.'],
    },
  ],
  accessNote: ['题目、参考答案和判分代码公开。', 'Questions, reference answers and scoring code are public.'],
  accessUrl: go(goPath + 'README.md'),
  snapshotRef: { kind: 'repository', ref: goRef, url: tree('ShishirPatil/gorilla', goRef, goPath + 'bfcl_eval/data') },
  links: {
    code: tree('ShishirPatil/gorilla', goRef, goPath.slice(0, -1)),
    data: tree('ShishirPatil/gorilla', goRef, goPath + 'bfcl_eval/data'),
    board: 'https://gorilla.cs.berkeley.edu/leaderboard.html',
    docs: bfclPost,
    update: 'https://github.com/ShishirPatil/gorilla/pull/1177',
  },
  ...errata(
    epoch('berkeley-function-calling-leaderboard'),
    'Epoch AI 2026-09-10 审查 V4：抽 50 题，24 题有缺陷。记忆类 10 题里 7 题，多轮 15 题里 8 题，搜索 10 题里 4 题。最常见的是答对却被判错。页面没有写是人工还是模型审查。这是抽样，不是全集比例。',
    'Epoch AI’s 2026-09-10 review found defects in 24 of 50 sampled V4 items: 7 of 10 memory, 8 of 15 multi-turn and 4 of 10 web-search items. Correct answers marked wrong were most common. The page does not say whether people or models did the review. This is a sample, not a rate for the full set.',
  ),
  ...limits([
    {
      kind: 'identifier',
      url: bfclPost,
      note: [
        '写明 V4 和具体类别。引用榜单时附上它标注的代码提交 f7cf735。',
        'State V4 and the category. When quoting the board, include the commit it lists, f7cf735.',
      ],
    },
  ]),
  references: [note(go(goPath + 'CHANGELOG.md'), 'V4 权重调整与后续更正', 'V4 weights and later corrections')],
  availability: [
    {
      scope: ['V4 题目、答案与判分', 'V4 items, answers and scorer'],
      source: tree('ShishirPatil/gorilla', goRef, goPath + 'bfcl_eval'),
      questions: 'open',
      answers: 'open',
      scorer: 'open',
      code: 'open',
    },
  ],
  paths: [
    {
      scope: ['V4 · 计入总分的类别', 'V4 · categories in the overall score'],
      langs: ['en'],
      access: ['self', 'online'],
      rows: [0],
      checked,
      volume: {
        count: 5088,
        unit: 'item',
        url: bfclPost,
        extra: epoch('berkeley-function-calling-leaderboard'),
        note: [
          '搜索 100 题按有无摘要各算一次，记忆 155 题按三种后端各算一次。',
          'The 100 search questions count twice, with and without snippets. The 155 memory items count once per backend.',
        ],
      },
      runtime: {
        flags: ['tools', 'rules'],
        url: go(goPath + 'README.md'),
        note: [
          '用 bfcl generate 和 bfcl evaluate，两步指定相同的模型和类别。只跑一部分要加 partial-eval。',
          'Use bfcl generate and bfcl evaluate with matching model and categories. Partial runs need the partial-eval flag.',
        ],
      },
      license: {
        policy: 'declared',
        name: 'Apache 2.0',
        url: go(goPath + 'bfcl_eval/data/README.md'),
        terms: 'https://www.apache.org/licenses/LICENSE-2.0',
        checked,
        note: ['数据目录标注 Apache 2.0。搜索接口和外部服务另有条款。', 'The data directory lists Apache 2.0. Search APIs and external services have their own terms.'],
      },
      repository: repoTerms('ShishirPatil/gorilla', goRef, 'Apache 2.0'),
    },
  ],
  uses: [
    {
      name: 'Qwen3.5-Omni-Plus',
      by: 'Alibaba · Qwen',
      kind: 'vendor',
      objectType: 'model',
      date: '2026-04-21',
      url: 'https://arxiv.org/pdf/2604.15804v2#page=10',
      benchmarkVersion: 'V4',
      family: 'qwen-omni',
      note: ['第 10 页 · 表 4 · BFCL-V4', 'p. 10 · Table 4 · BFCL-V4'],
    },
  ],
}

export default [
  sweBenchPro,
  osworld21,
  mcpAtlas,
  livemcpbench,
  toolathlon,
  deepswe,
  automationbench,
  agentsLastExam,
  livebrowsecomp,
  browsecompPlus,
  sealqa,
  futurex,
  rteb,
  terminalBench4,
  bfclV4,
]

// Later findings for entries that were already in the catalog. They replace only
// the listed fields. The dated December files keep the earlier wording.
export const revisions = {
  'terminal-bench': {
    reviewedOn: checked,
    status: 'replaced',
    maintenanceScope: 'release',
    maintenance: [
      '2.1 之后已有 3.0、4.0 和 4.1，题目全部换过。2026 年夏天的厂商报告多数仍用 2.1，所以本条保留。',
      'Versions 3.0, 4.0 and 4.1 followed with entirely new tasks. Most vendor reports from summer 2026 still use 2.1, so this entry remains.',
    ],
    maintenanceUrl: 'https://www.tbench.ai/news',
    limit: [
      '环境或操作预算不同会影响结果。与 4.x 没有共同任务，两者分数不能比。',
      'Environment and action budget affect outcomes. It shares no tasks with 4.x, so scores do not compare.',
    ],
    uses: [
      gpt56('发布页编程表 · 2.1 · 88.8%。', 'Launch page, coding table · 2.1 · 88.8%.', '2.1'),
      deepseek(
        '模型卡评测表 · 2.1 · 87.9，用 DeepSeek 自家框架的精简模式。',
        'Model card table · 2.1 · 87.9 with the minimal mode of DeepSeek’s own harness.',
        '2.1',
      ),
      kimi('模型卡评测表 · 2.1 · 88.3，用 Kimi Code。', 'Model card table · 2.1 · 88.3 with Kimi Code.', '2.1'),
    ],
  },
  bfcl: {
    reviewedOn: checked,
    limit: [
      '不能从单轮调用正确率推断长任务成功率。V3 与 V4 的权重和类别不同，总分不能比。',
      'Single-turn accuracy does not predict long-horizon completion. V3 and V4 differ in weights and categories, so overall scores do not compare.',
    ],
  },
  'tau2-bench': {
    reviewedOn: checked,
    alias: 'τ-bench 2.0 tau-bench τ³-bench tau3-bench τ-i18n 客服智能体 多语言 语音',
    versionNote: [
      '仓库现在把这一版叫 τ-bench 2.0，与 1.x 分开列榜。2.0 换了 50 道零售和 50 道电信题，改了裁判和模拟用户，不能与 1.x 比。',
      'The repository now calls this release τ-bench 2.0 and lists it apart from 1.x. It replaced 50 retail and 50 telecom tasks and changed the judge and simulated user, so scores do not compare with 1.x.',
    ],
    references: [
      note(
        blob('sierra-research/tau2-bench', '9826b62bc1ef4d00e70339c0d84a083d7e35ec79')('README.md'),
        '仓库说明：2.0 与 1.x 的差异清单',
        'Repository note: differences between 2.0 and 1.x',
      ),
      note(
        toolAudit,
        '三名专家复核旧版零售域 112 题，11 题（9.8%）与自动判分不一致',
        'Three experts re-checked 112 retail tasks on the earlier version and disagreed with 11 automatic scores (9.8%)',
      ),
    ],
  },
  ceval: {
    reviewedOn: checked,
    references: [
      note(
        blob('hkust-nlp/ceval', 'cba65ae93bcf189149ced9f66ae0c958201faed9')('README.md'),
        '官方 README：新闻栏称 2025-07-27 公开完整测试集，数据一节仍写测试集标签不公开',
        'Official README: the news section says the full test set was released on 2025-07-27, while the data section still says test labels are not released',
      ),
    ],
    ...limits([
      limit(
        blob('hkust-nlp/ceval', 'cba65ae93bcf189149ced9f66ae0c958201faed9')('README.md'),
        '官方 README 前后矛盾：新闻栏说 2025-07-27 已公开完整测试集，数据一节仍说标签不公开。实际答案已可下载。此后训练的模型可能见过答案，分数要按日期分开看。',
        'The official README contradicts itself. Its news says the full test set was released on 2025-07-27, while the data section says labels are withheld. The answers are in fact downloadable, so models trained later may have seen them. Separate scores by date.',
      ),
    ]),
  },
  'osworld-verified': {
    reviewedOn: checked,
    related: ['osworld-2-1'],
    limit: [
      '初版与 Verified 的评分器不同。OSWorld 2.0 和 2.1 是另一套 108 题的长流程任务，分数不能混用。',
      'The original and Verified releases use different graders. OSWorld 2.0 and 2.1 are a separate set of 108 long workflows, so do not mix scores.',
    ],
    uses: [kimi('模型卡评测表 · OSWorld-Verified · 84.8。', 'Model card table · OSWorld-Verified · 84.8.')],
  },
  'rank-terminal-bench': { related: ['terminal-bench', 'terminal-bench-4'] },
  'rank-bfcl': { related: ['bfcl', 'bfcl-v4'] },
}
