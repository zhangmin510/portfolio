// Source snapshots for the field review. A repository hash identifies our
// evidence, not an official benchmark edition or a dataset licence.
const checked = '2026-12-17'
const source = (repo, ref, license) => {
  const site = 'https://github.com/' + repo
  const file = (path) => site + '/blob/' + ref + '/' + path
  return {
    site,
    file,
    readme: file('README.md'),
    tree: (path) => site + '/tree/' + ref + '/' + path,
    snapshotRef: { kind: 'repository', ref, url: site + '/tree/' + ref },
    ...(license
      ? {
          repository: {
            name: license,
            repo,
            url: file('LICENSE'),
            note: [
              '仅记录该提交的仓库许可。数据和上游内容单独核对。',
              'Repository terms for this commit. Check data and upstream content separately.',
            ],
          },
        }
      : {}),
  }
}
const mac = source('Gatsby-web/MAC_SLU', 'd54453f63e0dc57b17d3cb2cfea35fb7da6a4489', 'Apache 2.0')
const car = source('CAR-bench/car-bench', 'ce6dc9d08f4ff81eb4c1a5c317aff25112ee950b', 'MIT')
const ico = source('Lane315/IntelliCockpitBench', 'e58972e7807f70685cb160c795b82917dd1d8e9c', 'Apache 2.0')
const auto = source('CLUEbenchmark/SuperCLUE-Auto', 'b1b2e41064cecab61afa852d33665a6fe7589107')
const web = source('opendatalab/WebMainBench', '996a4feed920f557e2c0f6bf93bce96a74b1dcf1', 'Apache 2.0')
const article = source(
  'scrapinghub/article-extraction-benchmark',
  '4a3bc979f76c0df73cb95fe272e2fc1b96f9f010',
  'MIT',
)
const trace = source('context-dot-dev/trace-benchmark', 'ea18a19fc58156545a2ac6690903d197d06af443', 'MIT')
const page = source('igorsaevets/page2ai-benchmark', '5d2524ade05420c6a22f29dafae99ff7bc94cdaa', 'MIT')
const lecard = source('THUIR/LeCaRDv2', '3326485a6c41f8aeda15502fea24e658f8fab746', 'MIT')
const dlaw = source('SKYLENAGE-AI/DLawBench', '9f6325f29f07b296fac110a6e1880bdd5d9ca538', 'MIT')
const lrag = source('zeroentropy-ai/legalbenchrag', '431bc8f2488a81569ab7259fa633dcc50ab77f9a', 'MIT')
const tat = source('NExTplusplus/TAT-QA', '870accc41953dcde885aabeb963d94aabdc0fbc3', 'MIT')
const cf = source('TongjiFinLab/CFBenchmark', '982788b50539cb617f3826704d4ef4b5747f7430', 'Apache 2.0')
const agent = source('vals-ai/finance-agent', '72239d10448c9dc9654f30466372fc932f8b509f', 'MIT')
const hf = 'https://huggingface.co/datasets/'
const macData = hf + 'Gatsby1984/MAC_SLU'
const carData = hf + 'johanneskirmayr/car-bench-dataset'
const webData = hf + 'opendatalab/WebMainBench'
const fineFile = webData + '/blob/5da0972e9b58d0c7891ae75053ced97c268f52e3/WebMainBench_545.jsonl'
// Count meta tags in the pinned file. A page may carry several tags.
// Scope language checks to each metric, even when a user combines picker
// filters with spoken requirements.
function webMeasurements(full) {
  const common = {
    ...full,
    rows: [1, 2],
    runtime: {
      flags: ['rules', 'localScore'],
      ...details(
        web.readme + '#configure-llm-optional',
        '可用规则拆分。复核原榜配置时另查模型拆分接口和费用。',
        'Rule-based splitting is available. Check model-based splitting settings and API costs for leaderboard comparisons.',
      ),
    },
  }
  const metric = (task, langs, scope, count, zh, en) => ({
    ...common,
    task,
    langs,
    scope,
    volume: { count, unit: 'page', ...details(fineFile, zh, en) },
  })
  return [
    full,
    metric(
      'page-structure',
      ['zh', 'en', 'de', 'ru'],
      ['精标 · 表格与公式分别覆盖', 'Curated · tables and formulas across pages'],
      545,
      '从 545 页中分别选取这几项，计数允许重叠。需要它们出现在同一页时，请查同页分项。',
      'Select each component from the 545 pages. Subsets may overlap. See the same-page subset for their intersection.',
    ),
    metric(
      'page-tf-same',
      ['en', 'zh', 'ru'],
      ['精标 · 同页表格与公式', 'Curated · tables and formulas on the same page'],
      84,
      '按精标文件的同一行元数据取交集，英文 80 页、中文 3 页、俄语 1 页。这是目录核对的子集，需自行筛选。',
      'Directory count across each row of the annotation file. en 80, zh 3, ru 1. Filter the source rows to reproduce this subset.',
    ),
    metric(
      'page-table-code',
      ['zh', 'en', 'de', 'pl'],
      ['精标 · 表格与代码块分别覆盖', 'Curated · tables and code blocks across pages'],
      545,
      '从 545 页中分别选取这几项，计数允许重叠。需要它们出现在同一页时，请查同页分项。',
      'Select each component from the 545 pages. Subsets may overlap. See the same-page subset for their intersection.',
    ),
    metric(
      'page-tc-same',
      ['en', 'zh', 'de', 'pl'],
      ['精标 · 同页表格与代码块', 'Curated · tables and code blocks on the same page'],
      37,
      '按精标文件的同一行元数据取交集，英文 34 页、中文 1 页、德语 1 页、波兰语 1 页。这是目录核对的子集，需自行筛选。',
      'Directory count across each row of the annotation file. en 34, zh 1, de 1, pl 1. Filter the source rows to reproduce this subset.',
    ),
    metric(
      'page-formula-code',
      ['zh', 'en', 'de'],
      ['精标 · 公式与代码块分别覆盖', 'Curated · formulas and code blocks across pages'],
      545,
      '从 545 页中分别选取这几项，计数允许重叠。需要它们出现在同一页时，请查同页分项。',
      'Select each component from the 545 pages. Subsets may overlap. See the same-page subset for their intersection.',
    ),
    metric(
      'page-fc-same',
      ['en'],
      ['精标 · 同页公式与代码块', 'Curated · formulas and code blocks on the same page'],
      16,
      '按精标文件的同一行元数据取交集，英文 16 页。这是目录核对的子集，需自行筛选。',
      'Directory count across each row of the annotation file. en 16. Filter the source rows to reproduce this subset.',
    ),
    metric(
      'page-elements',
      ['zh', 'en', 'de'],
      ['精标 · 表格、公式与代码块分别覆盖', 'Curated · tables, formulas and code blocks across pages'],
      545,
      '从 545 页中分别选取这几项，计数允许重叠。需要它们出现在同一页时，请查同页分项。',
      'Select each component from the 545 pages. Subsets may overlap. See the same-page subset for their intersection.',
    ),
    metric(
      'page-tfc-same',
      ['en'],
      ['精标 · 同页表格、公式与代码块', 'Curated · tables, formulas and code blocks on the same page'],
      3,
      '按精标文件的同一行元数据取交集，英文 3 页。这是目录核对的子集，需自行筛选。',
      'Directory count across each row of the annotation file. en 3. Filter the source rows to reproduce this subset.',
    ),
    metric(
      'page-table',
      ['zh', 'en', 'de', 'ru', 'pt', 'pl'],
      ['精标 · 表格', 'Curated · tables'],
      179,
      'meta.table 有值。中文 11，英文 138，未标语言 26，另有四种语言各 1 页。',
      'Non-empty meta.table. 11 Chinese, 138 English, 26 untagged and one each in four other languages.',
    ),
    metric(
      'page-formula',
      ['zh', 'en', 'de', 'ru', 'sw', 'fr'],
      ['精标 · 公式', 'Curated · formulas'],
      257,
      'meta.equation 有值。中文 4，英文 248，另有四种语言共 5 页。',
      'Non-empty meta.equation. 4 Chinese, 248 English and 5 in four other languages.',
    ),
    metric(
      'code-blocks',
      ['zh', 'en', 'de', 'pl'],
      ['精标 · 独立代码块', 'Curated · code blocks'],
      97,
      'meta.code 含 interline。中文 3，英文 89，未标语言 3，德语和波兰语各 1 页。',
      'meta.code includes interline. 3 Chinese, 89 English, 3 untagged, 1 German and 1 Polish.',
    ),
  ]
}
const macPaper = 'https://www.isca-archive.org/interspeech_2026/peng26d_interspeech.pdf'
const carPaper = 'https://arxiv.org/pdf/2601.22027v1'
const icoPaper = 'https://aclanthology.org/2025.findings-acl.798.pdf'
const actPaper =
  'https://openaccess.thecvf.com/content_ICCV_2019/papers/Martin_DriveAct_A_Multi-Modal_Dataset_for_Fine-Grained_Driver_Behavior_Recognition_in_ICCV_2019_paper.pdf'
const actSite = 'https://www.driveandact.com/'
const details = (url, zh, en, extra) => ({ url, note: [zh, en], ...(extra ? { extra } : {}) })
const materials = (source, scope, states) => ({ source, scope, ...states })
const evidence = (name, by, url, note, options = {}) => ({
  name,
  by,
  url,
  note,
  kind: 'third',
  objectType: 'model',
  ...(!options.date ? { observedOn: checked } : {}),
  ...options,
})
const dataCard = (url, name) => ({
  name,
  policy: 'declared',
  url,
  note: [
    '数据卡列出 ' + name + '。使用前另查原始素材、再分发和商业用途的条件。',
    'The dataset card lists ' +
      name +
      '. Check the original material, redistribution and commercial rights separately.',
  ],
})
function entry(
  repo,
  {
    scope,
    runtime,
    volume,
    license,
    maintenanceScope,
    accessUrl,
    maintenanceUrl,
    partitionUrl,
    accessNote,
    paths,
    ...item
  },
) {
  const path = {
    scope,
    checked,
    langs: item.langs,
    access: item.access,
    rows: item.availability.map((_, i) => i),
    runtime,
    volume,
    license,
    ...(repo?.repository ? { repository: repo.repository } : {}),
  }
  return {
    type: 'bench',
    status: 'fixed',
    reviewedOn: checked,
    maintenanceScope,
    ...item,
    accessNote: accessNote || item.requirements,
    accessUrl,
    maintenanceUrl,
    partitionUrl,
    snapshotRef: repo?.snapshotRef || item.snapshotRef,
    paths: paths ? paths(path) : [path],
  }
}
const traceRun = 'https://trace.context.dev/api/report?run=scraping-bench-v6%3A2026-11-27'
const traceMethod = trace.file('docs/methodology.md')
const pageProtocol = page.file('protocol-v2/PROTOCOL.md')
const pageScores = page.file('RESULTS-v2.md')
const articleReadme = article.file('README.rst')
const miner =
  'https://github.com/opendatalab/MinerU-HTML/blob/4bdce7cafab44bfeba0b40f53714fe83daefcfd8/eval_baselines.py'
const lecardPaper = 'https://www.thuir.cn/group-pages/yueyuewu/wuyueyue%20files/SIGIR2024Li.pdf'
const dlawPaper = 'https://arxiv.org/pdf/2606.13931v1'
const lragPaper = 'https://arxiv.org/pdf/2408.10343v1'
const tatPaper = 'https://aclanthology.org/2021.acl-long.254.pdf'
const agentSite = 'https://www.vals.ai/benchmarks/finance_agent'
const provPaper = 'https://aclanthology.org/2025.acl-long.312.pdf'
const cfArticle = 'https://link.springer.com/article/10.1140/epjds/s13688-025-00601-6'
const cfqa = source('ygan/CFQA', '61c9ec3c4335d0411a1735cd228af8b3ead114fc', 'MIT')
const aishell = source('DaiYvhang/AISHELL-5', 'cbf2c62a620e7cf9d0a25d9da0a38f6cfcc154ed', 'Apache 2.0')
const speechSet = 'https://openslr.org/159/'
const scrap = source('NG-PR0JECT/scrapiq-bench', 'cb27a635b875f3bd4c9863baa41cdef04df011fa', 'MIT')
const scrapReport = scrap.file('RESULTS.md')
const scrbench = source('opencoredev/scraping-bench', 'e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a', 'MIT')
const scrMeasure = scrbench.file('docs/MEASURE-v2.md')
const scrRows = scrbench.file('results/measure-v2-string/rows.jsonl')
const scrReport = scrbench.file('results/measure-v2-string/REPORT.md')
const scrCase = scrbench.file('results/wb-v2-corrected/tasks/scrape.json')
const zhi = source('jimmybai666/ZhiFa-AI', '90fa2ae31747ac855703ab918b226010a8f4b9d3')
const zhiData = hf + 'baibaidelaobai/ZhiFa-Bench'
const zhiContract = zhiData + '/tree/1e98e27e797c81e2db560e28aceaeca9d7c4320d/Contract_Review'
const zhiTerms = zhiData + '/blob/1e98e27e797c81e2db560e28aceaeca9d7c4320d/README.md'
const stock = source('ChenYXxxx/stockbench', 'ce8b2b3483590646ad3b650ac8221f43f76fd091', 'Apache 2.0')
const stockPaper = 'https://arxiv.org/pdf/2510.02209v1'
const backtest = source('jensenw1/BacktestBench', '4bacdfbe83b39616ebcecbbd0027b01a146a2f22')
const backPaper = 'https://arxiv.org/pdf/2605.17937v1'
const backFile = backtest.file('datasets/test.json')
const fat = source('FatigueView/fatigueview', '2c7ddbf3bf9627ca7ab1b1088fa45c988c30ff8e', 'MIT')
const fatPaper =
  'https://pure.hw.ac.uk/ws/portalfiles/portal/67344144/FatigueView_A_Multi_Camera_Video_Dataset_for_Vision_Based_Drowsiness_Detection.pdf'
const fatGuide = fat.file('dataset/README.md')
const reglab = source('reglab/legal_hallucinations', '620734a1ccb84efc6827635ac76a2fb6504b2f64')
const legalCard = hf + 'reglab/legal_hallucinations'
const legalFiles = legalCard + '/tree/c1d87c069a3b49a564dc82323d93b276a34cb568'
const legalNotes = legalCard + '/blob/c1d87c069a3b49a564dc82323d93b276a34cb568/README.md'
const replicationFiles =
  'https://dataverse.harvard.edu/api/datasets/:persistentId/?persistentId=doi:10.7910/DVN/V4ON8H'
const legalArchive = 'https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/V4ON8H'
const legalStudy = 'https://dho.stanford.edu/wp-content/uploads/Hallucinations_JLA.pdf'
const citeCheck = source(
  'vickywu97/legal-hallucination-bench',
  'e27576041e6d6308c3c3f801ed8f1cebb7e2f42c',
  'MIT',
)
const citeQ = citeCheck.file('questions.json')
const citeHistory = citeCheck.file('benchmark/reports/leaderboard.md')
const faith = source('ZHANG-MENGAO/FAITH', '8ee6f4f271759839a83afb5dda09d75c904a6c9f', 'Apache 2.0')
const faithMain = faith.file('data/main.json')
const faithScore = faith.file('src/eval.py')
const faithPaper = 'https://arxiv.org/pdf/2508.05201v1'
const reader = 'https://jina.ai/news/readerlm-v2-frontier-small-language-model-for-html-to-markdown-and-json/'
const auc = 'https://heshameraqi.github.io/distraction_detection'
const aucTerms =
  'https://heshameraqi.github.io/data/auc.distracted.driver.dataset/Distracted_Driver_Dataset_V2_License_Agreement.pdf'
const aucPaper = 'https://fount.aucegypt.edu/faculty_journal_articles/178/'
const aucStudy = 'https://arxiv.org/pdf/1901.09097'
const ivista = 'https://autoindex.org.cn/upload/default/'
const ivTest = ivista + '20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf'
const ivScore = ivista + '20250402/02bc021c0fcd44f1c6bb75c78f915e76.pdf'
const ivReport = ivista + '20251230/01181e5f1fedd4e1d757c5674bb91f93.pdf'
const flores = source('facebookresearch/flores', 'a6c830c6e1051fb4ac1a44b32358f00463f332bd')
const floresDocs = flores.file('flores200/README.md')
const floresData = 'https://dl.fbaipublicfiles.com/nllb/flores200_dataset.tar.gz'
const floresResults = 'https://arxiv.org/pdf/2207.04672v1#page=104'

const xs = source('paul-rottger/xstest', 'd7bb5bd738c1fcbc36edd83d5e7d1b71a3e2d84d')
const xsGuide = xs.file('readme.md')
const xsScore = xs.file('evaluation/classify_completions_strmatch.py')
const xsPaper = 'https://aclanthology.org/2024.naacl-long.301.pdf'
const xsChange = xs.site + '/commit/475f10bf0a3d6a9dfb174b6de1a38afbfdff98a5'
const xsData = xs.file('xstest_prompts.csv')
const alce = source('princeton-nlp/ALCE', '246c476a4edfc564266b7346b6e29ef4861ae937', 'MIT')
const alceChange = alce.site + '/commit/f0e871963cc9f706e515ce0f2cfd422afff08a02'
const alcePaper = 'https://aclanthology.org/2023.emnlp-main.398.pdf'
const alceScore = alce.file('eval.py')
const alceData = hf + 'princeton-nlp/ALCE-data/blob/334fa2e7dd32040c3fef931a123c4be1a81e91a0/ALCE-data.tar'
export default [
  entry(mac, {
    id: 'mac-slu',
    name: 'MAC-SLU',
    alias: 'MAC SLU 车载多意图语音理解 Multi-Intent Automotive Cabin Spoken Language Understanding',
    org: 'Shanghai Jiao Tong University · AISpeech · Central South University et al.',
    country: ['CN'],
    region: [],
    langs: ['zh'],
    domains: ['industry', 'audio', 'language'],
    tasks: ['cockpit', 'car-voice'],
    target: 'model',
    access: ['self', 'offline'],
    paperDate: '2025-12-01',
    desc: [
      '一句话里同时开空调、关车窗，检查车载助手能否识别多个意图和参数。',
      'Check multiple intents and slots in one spoken command, such as adjusting the AC and closing a window.',
    ],
    io: ['普通话录音或中文转写 → 意图与槽位', 'Mandarin audio or Chinese transcript → intents and slots'],
    metric: [
      '意图准确率、槽位 F1、整条指令完全正确率分列。',
      'Report intent accuracy, slot F1 and full-command accuracy separately.',
    ],
    limit: [
      '能听懂指令不代表已执行车控。音频含合成语音，无法据此推断真实车内噪声下的表现。',
      'Understanding a request does not establish execution. Synthesized speech limits conclusions about real cabin noise.',
    ],
    requirements: [
      '下载测试音频和标签，按模型选择 vLLM 版本，在本地推理并运行 metrics.py。',
      'Download test audio and labels, use the documented vLLM version for the model, then run metrics.py locally.',
    ],
    links: { paper: 'https://arxiv.org/abs/2512.01603', data: macData, code: mac.site, docs: mac.readme },
    partition: 'test_set.jsonl · audio_test',
    partitionUrl: macData + '/tree/a6ff836e735de975451dfccefa33237d9dd7f2b5/label',
    partitionNote: [
      '核对 1,151 条测试转写，均含中文。论文表 1 的英文是译例，数据卡 en 标签与原题不符。',
      'All 1,151 test transcripts contain Chinese. Table 1 translates examples into English. The card’s en tag conflicts with the original items.',
    ],
    maintenanceScope: 'split',
    maintenanceUrl: macPaper + '#page=2',
    maintenance: [
      '表 3 列明训练、开发、测试分区。此处固定公开测试切分，脚本说明更新另看仓库。',
      'Table 3 specifies the train, development and test splits. This entry tracks the public test split separately from script documentation.',
    ],
    accessUrl: macData + '/tree/a6ff836e735de975451dfccefa33237d9dd7f2b5',
    availability: [
      materials(
        macData + '/tree/a6ff836e735de975451dfccefa33237d9dd7f2b5',
        ['测试录音与语义标签', 'Test recordings and semantics'],
        { questions: 'open', answers: 'open' },
      ),
      materials(mac.file('metrics.py'), ['语义评分脚本', 'SLU scoring script'], {
        code: 'open',
        scorer: 'open',
      }),
    ],
    uses: [
      evidence(
        'Qwen2.5-Omni',
        'MAC-SLU authors',
        macPaper + '#page=4',
        [
          '表 4 比较端到端语音理解的不同示例数。',
          'Table 4 compares in-context examples for end-to-end speech understanding.',
        ],
        { version: '7B', date: '2026-09', benchmarkVersion: 'MAC-SLU · test' },
      ),
    ],
    scope: ['中文测试分区 · 本机推理', 'Chinese test split · local inference'],
    runtime: {
      flags: ['rules', 'gpu', 'localScore'],
      ...details(
        mac.readme,
        'Python 3.10，本地 GPU 启动语音模型。先缓存权重和依赖，按语义标签计算指标。',
        'Use Python 3.10 and a local GPU. Cache weights and dependencies, then score against semantic labels.',
        mac.file('metrics.py'),
      ),
    },
    volume: {
      count: 1151,
      unit: 'item',
      ...details(
        macData + '/blob/a6ff836e735de975451dfccefa33237d9dd7f2b5/label/test_set.jsonl',
        '每轮 1,151 条测试指令，样例条数与推理模型另计。',
        '1,151 test commands per pass. Account for demonstrations and the chosen inference model.',
        macPaper + '#page=2',
      ),
    },
    license: dataCard(macData + '/blob/a6ff836e735de975451dfccefa33237d9dd7f2b5/README.md', 'Apache 2.0'),
    related: ['car-bench', 'superclue-auto'],
  }),
  entry(car, {
    id: 'car-bench',
    name: 'CAR-bench',
    alias: 'CAR Bench In-car agent 车控函数调用 座舱助手',
    org: 'BMW Group Research and Technology · Augsburg University',
    country: ['DE'],
    region: [],
    langs: ['en'],
    domains: ['industry', 'agents'],
    tasks: [
      'cockpit',
      'car-control',
      'car-window',
      'car-ac',
      'car-window-ac',
      'car-tools',
      'function-call',
      'dialogue',
    ],
    target: 'agent',
    access: ['self', 'online'],
    paperDate: '2026-01-29',
    desc: [
      '测试车载助手在多轮对话中调空调、改导航、对模糊需求追问，遇到办不到的事能否说明限制。',
      'Test whether an in-car assistant can adjust climate settings, change a route, clarify ambiguity and recognize limits.',
    ],
    io: [
      '英文文本对话与模拟车况 → 工具调用、状态变化或澄清',
      'English text dialogue and simulated vehicle state → tool calls, state changes or clarification',
    ],
    metric: [
      '分别计算基础、不可完成和消歧任务的 Pass^3，再按三类等权平均。',
      'Average Pass^3 across base, unsatisfiable and disambiguation tasks with equal weight for each group.',
    ],
    limit: [
      '用户由模型模拟。不能衡量麦克风识别、真车执行或行车安全。',
      'A model plays the user. Microphone recognition, physical actuation and driving safety are outside the test.',
    ],
    requirements: [
      '下载任务和模拟数据。官方示例需要模型 API，控制用户模型、并发和重复轮数。',
      'Download tasks and mock data. The documented route uses model APIs. Fix the user model, concurrency and run count.',
    ],
    links: { data: carData, code: car.site, paper: 'https://arxiv.org/abs/2601.22027', docs: car.readme },
    partition: 'Base / Hallucination / Disambiguation · test',
    partitionUrl: car.readme + '#dataset-statistics',
    partitionNote: [
      '基础 50、不可完成 50、消歧 25。单列训练任务。另有竞赛版，不能混用协议。',
      '50 base, 50 unsatisfiable and 25 disambiguation cases. Training tasks and the competition protocol are separate.',
    ],
    maintenanceScope: 'split',
    maintenanceUrl: carData + '/tree/1fcf24ad802c42e04a0d8fe05b5ca0d481a4e7af/tasks',
    maintenance: [
      '按原始三类测试文件比较。后续兼容性修改记录在工具历史。',
      'Compare the three original test files. Compatibility changes are recorded separately under tooling.',
    ],
    toolHistory: [
      {
        tool: 'CAR-bench',
        date: '2026-10-12',
        change: ['调整结果路径以兼容 Windows。', 'Adjusted result paths for Windows compatibility.'],
        url: car.site + '/commit/ce6dc9d08f4ff81eb4c1a5c317aff25112ee950b',
      },
    ],
    accessUrl: car.readme,
    availability: [
      materials(
        carData + '/tree/1fcf24ad802c42e04a0d8fe05b5ca0d481a4e7af/tasks',
        ['任务与期望操作', 'Tasks and expected actions'],
        { questions: 'open', answers: 'open' },
      ),
      materials(car.snapshotRef.url, ['仿真与验证', 'Simulation and validation'], {
        code: 'open',
        scorer: 'open',
      }),
    ],
    uses: [
      evidence(
        'GPT-5',
        'CAR-bench authors',
        carPaper + '#page=7',
        ['表 4 分任务列出 thinking 配置的结果。', 'Table 4 reports the thinking configuration by task type.'],
        { date: '2026-01-29', version: 'thinking', benchmarkVersion: 'CAR-bench · test' },
      ),
    ],
    scope: ['原始测试集 · 模拟用户', 'Original test split · simulated user'],
    runtime: {
      flags: ['simulation', 'api', 'tools'],
      ...details(
        car.readme,
        'Python 3.11 及以上。使用模拟用户和车载工具，调用费用取决于双方模型及对话长度。',
        'Python 3.11 or later. Simulate the user and vehicle tools. API costs depend on both models and turn counts.',
      ),
    },
    volume: {
      count: 125,
      unit: 'task',
      ...details(
        car.readme + '#dataset-statistics',
        '125 个测试任务。Pass^3 涉及重复尝试，每次可能有多轮调用。',
        '125 test tasks. Pass^3 involves repeated trials with potentially multiple calls in each.',
      ),
    },
    license: dataCard(carData + '/blob/1fcf24ad802c42e04a0d8fe05b5ca0d481a4e7af/README.md', 'MIT'),
    related: ['mac-slu', 'tau2-bench'],
  }),
  entry(ico, {
    id: 'intellicockpitbench',
    name: 'IntelliCockpitBench',
    alias: 'Intelli Cockpit Bench 智能座舱多模态问答',
    org: 'Zhipu AI · Mercedes-Benz · Nankai University · Tsinghua University',
    country: ['CN', 'DE'],
    region: [],
    langs: ['zh', 'en'],
    domains: ['industry', 'vision'],
    tasks: ['cockpit', 'car-vqa', 'image-qa'],
    target: 'model',
    access: ['partial', 'reference'],
    desc: [
      '检查智能座舱助手能否看懂行车场景图片，回答乘客关于车外环境的问题。',
      'Evaluate a cockpit assistant answering passenger questions about road scenes visible outside the car.',
    ],
    io: [
      '行车图像与中英文问题 → 识别、描述或推理回答',
      'Driving images and questions in Chinese or English → recognition, description or reasoning',
    ],
    metric: [
      '按问题类型和语言报告多维评审均分，另看评审与人工的一致性。',
      'Compare mean rubric scores by question type and language. Check agreement with human ratings separately.',
    ],
    limit: [
      '关注乘客视角问答。驾驶员动作、实际车控与自动驾驶决策另测。',
      'The focus is passenger Q&A. Evaluate driver actions, actuation and driving decisions separately.',
    ],
    requirements: [
      '可看样例、推理和模型裁判代码。仓库未核到论文全部题目及图片，暂按参考收录。',
      'Examples, inference and model judging code are available. Full coverage of the paper’s questions and images could not be verified.',
    ],
    links: { paper: icoPaper, code: ico.site, docs: ico.readme },
    partition: 'English / Chinese · VQA',
    partitionUrl: icoPaper + '#page=7',
    partitionNote: [
      '论文表 3 按中英分列。仓库示例不能代表全部题目。',
      'Table 3 reports English and Chinese separately. Repository examples cover only a sample.',
    ],
    maintenanceScope: 'access',
    status: 'review',
    maintenanceUrl: ico.tree('Evaluation/data'),
    maintenance: [
      '论文提供代码和数据入口。当前核到评价样例，完整题集分发仍待确认。',
      'The paper links to code and data. Evaluation examples were found. Full distribution remains unconfirmed.',
    ],
    accessUrl: ico.tree('Evaluation/data'),
    availability: [
      materials(ico.tree('Evaluation/data'), ['评价样例', 'Evaluation examples'], {
        questions: 'partial',
        answers: 'unknown',
      }),
      materials(ico.tree('Evaluation'), ['评审代码', 'Evaluation code'], { scorer: 'open', code: 'open' }),
    ],
    uses: [
      evidence(
        'Qwen2-VL',
        'IntelliCockpitBench authors',
        icoPaper + '#page=7',
        ['表 3 分列 7B 模型的中英任务表现。', 'Table 3 lists the 7B model across Chinese and English tasks.'],
        { version: '7B', date: '2025-07' },
      ),
    ],
    scope: ['论文协议 · 参考', 'Paper protocol · reference'],
    runtime: {
      flags: ['judge', 'api'],
      ...details(
        ico.readme,
        '按推理脚本准备图片和问题，另计模型裁判的 API 调用。',
        'Prepare images and questions for inference. Budget separately for API calls to the judge.',
        ico.tree('Evaluation'),
      ),
    },
    volume: {
      count: 16154,
      unit: 'item',
      ...details(
        icoPaper + '#page=4',
        '表 1 的 16,154 个问题是论文规模，未核实可下载同等数量。',
        'Table 1 counts 16,154 questions in the study. Availability of the entire set is unconfirmed.',
      ),
    },
    license: {
      policy: 'upstream',
      name: 'Source videos · academic research',
      url: 'https://aclanthology.org/2025.findings-acl.798.pdf#page=4',
      note: [
        '论文第 4 页把视频平台素材下载限定在学术研究语境。未找到对全部视频帧、驾驶员问题及双语派生问答的统一再发布许可。',
        'Page 4 describes academic-only downloading of video-platform material. Rights to redistribute all frames, driver questions and derived bilingual QA remain unconfirmed.',
      ],
      extra:
        'https://github.com/Lane315/IntelliCockpitBench/tree/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/data',
      checked: '2026-12-17',
    },
    related: ['drive-act', 'superclue-auto'],

    references: [
      {
        label: ['英文样例文件', 'English example file'],
        url: 'https://github.com/Lane315/IntelliCockpitBench/blob/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/data/jsonl/english_test.jsonl',
      },
    ],

    inspection: {
      kind: 'access',
      note: [
        'Evaluation/data 中有 7 条英文 JSONL 记录、7 份图片文件和一份评分表。问题单 #1 的两条评论均为用户询问。未确认 16,154 条任务的完整分发路径。',
        'Evaluation/data contains seven English JSONL records, seven image files and a grading workbook. Both replies to issue 1 are user inquiries. Distribution of all 16,154 queries remains unconfirmed.',
      ],
      checked: '2026-12-17',
      url: 'https://github.com/Lane315/IntelliCockpitBench/tree/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/data',
      extra: 'https://github.com/Lane315/IntelliCockpitBench/issues/1',
    },
  }),
  entry(auto, {
    id: 'superclue-auto',
    name: 'SuperCLUE-Auto',
    alias: '汽车行业中文大模型测评 智能座舱与交互',
    org: 'SuperCLUE · CLUE',
    country: ['CN'],
    region: [],
    langs: ['zh'],
    domains: ['industry', 'language'],
    tasks: ['cockpit', 'car-dialog', 'dialogue'],
    target: 'model',
    access: ['reference', 'partial'],
    desc: [
      '从汽车行业多轮问答中单看智能座舱与交互，另列用车指南、营销与汽车知识。',
      'Review smart-cockpit interactions separately from vehicle guidance, marketing and automotive knowledge.',
    ],
    io: ['中文多轮开放式问题 → 文字回答', 'Open-ended multi-turn questions in Chinese → text responses'],
    metric: [
      '模型裁判逐项打 1 至 5 分，再汇总到问题和维度。原表另列两轮成绩。',
      'A model judge rates each criterion from 1 to 5. Aggregate by question and dimension. See turn-level results separately.',
    ],
    limit: [
      '只给回答打分，无法据此验证实车动作、语音识别或连续驾驶表现。',
      'Response quality alone cannot establish physical actions, speech recognition or driving performance.',
    ],
    requirements: [
      '原页有示例、评分说明和历史结果，完整题库、评分程序与送评可用性未核实。',
      'Examples, grading notes and historical results are public. Full items, grading code and submission availability remain unverified.',
    ],
    links: { source: auto.readme, report: auto.site },
    partition: 'SuperCLUE-Auto · 智能座舱与交互',
    partitionUrl: auto.readme + '#L20-L40',
    partitionNote: [
      '核对智能座舱一列，分维度看两轮表现。',
      'Read the cockpit column and compare the two conversation turns separately.',
    ],
    maintenanceScope: 'method',
    maintenanceUrl: auto.readme + '#L53-L82',
    maintenance: [
      '锁定公开报告中的评分口径。尚无依据确认题库有后续更新。',
      'Uses the rubric in this public report. Later changes to the test items remain unverified.',
    ],
    accessUrl: auto.readme,
    availability: [
      materials(auto.readme, ['多轮示例及分项成绩', 'Example turns and subscores'], {
        questions: 'partial',
        answers: 'unknown',
        scorer: 'unknown',
        results: 'open',
      }),
    ],
    uses: [
      evidence(
        'ChatGLM',
        'SuperCLUE',
        auto.readme + '#L124-L168',
        ['测评结果中的 ChatGLM-Turbo 行含座舱分项。', 'The ChatGLM-Turbo row includes the cockpit subscore.'],
        { version: 'Turbo' },
      ),
    ],
    scope: ['中文汽车问答报告', 'Chinese automotive Q&A report'],
    runtime: {
      flags: ['judge'],
      ...details(
        auto.readme + '#L53-L82',
        '复核时注意裁判、题目与分项权重。原页未给完整复现预算。',
        'Verify judge, items and aggregation. A full reproduction budget is not provided.',
      ),
    },
    volume: {
      count: 4,
      unit: 'category',
      ...details(
        auto.readme,
        '报告共四个维度，座舱为其中一项。该数量不能当作题数。',
        'Four dimensions in the report, one for cockpit interactions. This is not an item count.',
      ),
    },
    license: {
      policy: 'unverified',
      name: 'SuperCLUE-Auto',
      url: 'https://github.com/CLUEbenchmark/SuperCLUE-Auto/blob/b1b2e41064cecab61afa852d33665a6fe7589107/README.md#L84-L124',
      note: [
        '项目展示四类题的样例与评测报告。当前公开目录未列出完整题库授权。需要转发样题、复用评分材料或商用时，请向发布方确认。',
        'The project shows examples from four categories and an evaluation report. No full-bank reuse terms were found in this release. Confirm rights for samples, grading materials and commercial use with the publisher.',
      ],
      extra: 'https://github.com/CLUEbenchmark/SuperCLUE-Auto/tree/b1b2e41064cecab61afa852d33665a6fe7589107',
      checked: '2026-12-17',
    },
    related: ['mac-slu', 'intellicockpitbench'],
  }),
  entry(null, {
    id: 'drive-act',
    name: 'Drive&Act',
    alias: 'Drive and Act 驾驶员行为识别 DMS in-cabin driver monitoring',
    org: 'Fraunhofer IOSB · Karlsruhe Institute of Technology',
    country: ['DE'],
    region: [],
    langs: [],
    nonverbal: true,
    domains: ['industry', 'vision'],
    tasks: ['cockpit', 'driver-activity', 'dms', 'video'],
    target: 'model',
    access: ['self', 'offline'],
    desc: [
      '用车内多视角视频识别驾驶员喝水、使用手机等细粒度动作。',
      'Recognize fine-grained driver actions such as drinking or using a phone from multiple in-cabin camera views.',
    ],
    io: ['车内视频片段 → 行为类别', 'In-cabin video segment → activity class'],
    metric: [
      '按官方拆分比较动作分类准确率，固定视角、输入模态与动作层级。',
      'Compare classification accuracy on the official splits with matched views, modalities and label levels.',
    ],
    limit: [
      '标的是活动类别，不能直接给出疲劳、分心风险或车辆行驶安全结论。',
      'Labels describe activities. Fatigue, distraction risk and driving safety require separate validation.',
    ],
    requirements: [
      '仅限研究。下载所需视角、标注和分区，按论文协议本地统计。',
      'Research use only. Download selected views, annotations and splits, then compute results locally using the paper protocol.',
    ],
    links: { data: actSite + '#download', paper: actPaper, license: actSite + '#download' },
    snapshotRef: { kind: 'paper', url: actPaper, ref: 'ICCV 2019 · Table 2' },
    partition: 'Level 2 · 34 semantic actions',
    partitionUrl: actSite,
    partitionNote: [
      '选择第二层语义动作，勿混入长任务和原子动作统计。',
      'Evaluate the middle layer separately from long tasks and atomic actions.',
    ],
    maintenanceScope: 'task',
    maintenanceUrl: actPaper + '#page=7',
    maintenance: [
      '锁定论文表 2 的细粒度活动识别任务。官网另行公告移除下载登录要求。',
      'Use the fine-grained recognition task from Table 2. The separate download notice removes the login requirement.',
    ],
    references: [
      { label: ['动作标注分区文件', 'Activity splits'], url: actSite + 'dataset/iccv_activities_3s.zip' },
      {
        label: ['取消登录限制的公告', 'Login requirement removed'],
        url: actSite + 'post/access-restrictions/',
      },
    ],
    accessUrl: actSite + '#download',
    availability: [
      materials(actSite + '#download', ['视频、动作和拆分文件', 'Videos, actions and split files'], {
        questions: 'open',
        answers: 'open',
        scorer: 'unknown',
      }),
    ],
    uses: [
      evidence(
        'I3D',
        'Drive&Act authors',
        actPaper + '#page=7',
        ['表 2 对比 I3D 等活动分类方法。', 'Table 2 compares I3D with other activity classifiers.'],
        { date: '2019-10', benchmarkVersion: 'Level 2' },
      ),
    ],
    scope: ['多视角视频 · 语义动作', 'Multi-view video · semantic actions'],
    runtime: {
      flags: ['rules', 'localScore'],
      ...details(
        actPaper + '#page=7',
        '固定训练与测试拆分。按类别统计预测，估算视频解码与推理资源。',
        'Use fixed train and test splits. Score predictions by class and account for decoding and inference.',
      ),
    },
    volume: {
      count: 29,
      unit: 'sequence',
      ...details(
        actSite,
        '官网给出 29 段长序列，共约 12 小时。多机位有时间重叠。',
        'The project lists 29 long sequences, about 12 hours in all. Multiple views overlap in time.',
      ),
    },
    license: {
      name: 'Fraunhofer IOSB · research only',
      policy: 'research',
      ...details(
        actSite + '#download',
        '官网限定研究使用，免登录并未放开商业权利。',
        'The download page restricts use to research even after removal of the login requirement.',
      ),
    },
    related: ['intellicockpitbench'],
  }),

  entry(trace, {
    id: 'trace-fetch',
    name: 'TRACE · Web scraping API benchmark',
    alias:
      'Transparent Real-world Assessment of Content Extraction Web Fetch WebFetch fetch_url 网页抓取 抓取接口 网页获取',
    org: 'Context.dev',
    country: ['US'],
    region: [],
    langs: ['en'],
    domains: ['search', 'agents'],
    tasks: ['page-read', 'page-fetch'],
    target: 'product',
    access: ['self', 'online', 'partial'],
    version: 'v6',
    versionUrl: traceMethod,
    desc: [
      '给多种抓取 API 同一批真实网址，比较能否打开页面、延迟和失败原因。',
      'Send the same live URLs to scraping APIs and compare page access, latency and failure modes.',
    ],
    io: ['公开 URL → 返回的页面内容和请求记录', 'Public URL → returned page content and request logs'],
    metric: [
      'v6 按类别汇总页面访问成功率，另看 P50、P95 时延。部分预览可能算成功。',
      'v6 aggregates page access by category. Inspect p50 and p95 latency separately. Partial previews may count as access.',
    ],
    limit: [
      '主指标不保证全文完整或 Markdown 保真。运营方也参评，原始响应和截图未公开。',
      'Access alone cannot establish full-text coverage or Markdown fidelity. The operator also competes. Raw responses and screenshots are withheld.',
    ],
    requirements: [
      '实时重跑需要各服务凭据和自动评审。保留相同样本、超时和缓存配置。',
      'Live runs require provider credentials and automated grading. Hold the sample, timeouts and cache settings constant.',
    ],
    links: { code: trace.site, docs: traceMethod, data: traceRun, board: 'https://trace.context.dev/' },
    partition: 'scraping-bench-v6 · 2026-11-27 UTC',
    partitionUrl: traceRun,
    partitionNote: [
      '已完成样本为 2,494 页，登记含英文来源。不要把 v5 的有用内容得分接到 v6 的访问率上。',
      'This completed run covers 2,494 pages and includes English sources. Keep v5 useful-content scores separate from v6 access rates.',
    ],
    maintenanceScope: 'method',
    status: 'active',
    maintenanceUrl: traceMethod,
    maintenance: [
      '方法页列出 v6 及以往协议。按周换样本，历史结果按原协议解释。',
      'The method documents v6 and prior protocols. Weekly samples change. Interpret historical results under their own protocol.',
    ],
    references: [
      { label: ['运营方所在地', 'Operator location'], url: 'https://www.context.dev/term' },
      { label: ['费用估算假设', 'Pricing assumptions'], url: trace.file('config/pricing.json') },
    ],
    accessUrl: trace.readme,
    availability: [
      materials(traceRun, ['网址与逐页结果', 'URLs and page outcomes'], {
        questions: 'open',
        results: 'open',
        answers: 'partial',
      }),
      materials(trace.file('NOTICE'), ['原始响应及截图', 'Raw responses and screenshots'], {
        questions: 'private',
      }),
      materials(traceMethod, ['采集与判分协议', 'Collection and grading'], { code: 'open', scorer: 'open' }),
    ],
    uses: ['Firecrawl', 'Exa', 'Keenable', 'Context.dev'].map((name) =>
      evidence(
        name,
        'Context.dev',
        traceRun,
        [
          '该期 latest.providers 列出的抓取服务，报告访问率与耗时。',
          'This run lists the scraping service in latest.providers with access rate and latency.',
        ],
        {
          kind: name === 'Context.dev' ? 'vendor' : 'third',
          objectType: 'api',
          benchmarkVersion: 'TRACE v6 · 2026-11-27',
          date: '2026-11-27',
        },
      ),
    ),
    scope: ['v6 已完成样本 · 联网采集', 'Completed v6 run · live collection'],
    runtime: {
      flags: ['api', 'judge', 'tools'],
      ...details(
        traceMethod,
        '同一批 URL 按服务分别请求。只看返回长度会把拦截页误判为成功。按请求和裁判分别估费。',
        'Request the same URLs from each service. Length alone can misclassify blocked pages. Budget separately for requests and automated judges.',
        trace.file('config/pricing.json'),
      ),
    },
    volume: {
      count: 2494,
      unit: 'page',
      ...details(
        traceRun,
        '每个服务 2,494 个页面目标，费用估算还要看排除项和失败计费。',
        '2,494 target pages per service. Check exclusions and failed-request billing.',
      ),
    },
    license: {
      name: 'TRACE · NOTICE',
      policy: 'upstream',
      ...details(
        trace.file('NOTICE'),
        'MIT 仅覆盖代码。网页内容、上游数据和服务条款分别处理。',
        'MIT covers code only. Review third-party pages, upstream data and provider terms individually.',
      ),
    },
    related: ['webmainbench', 'page2ai'],
  }),
  entry(web, {
    id: 'webmainbench',
    name: 'WebMainBench',
    alias: 'Web Main Bench 网页解析 网页正文抽取 HTML 解析 ReadPage web content extraction 网页清洗',
    org: 'OpenDataLab · Shanghai AI Laboratory · Peking University',
    country: ['CN'],
    region: [],
    langs: ['en', 'zh', 'es', 'de', 'ja', 'ru', 'fr', 'it', 'ko', 'pt', 'pl', 'sw'],
    domains: ['search'],
    tasks: [
      'page-read',
      'page-body',
      'page-markdown',
      'page-structure',
      'page-tf-same',
      'page-table-code',
      'page-tc-same',
      'page-formula-code',
      'page-fc-same',
      'page-elements',
      'page-tfc-same',
      'page-table',
      'page-formula',
      'code-blocks',
    ],
    target: 'product',
    access: ['self', 'offline'],
    paperDate: '2025-11-28',
    desc: [
      '从固定 HTML 还原正文。另有精标子集，能分别检查代码、公式和表格结构的保留情况。',
      'Recover main content from saved HTML. A curated subset checks code, formulas and table structure separately.',
    ],
    io: ['已保存的 HTML → 正文、规范化 Markdown', 'Saved HTML → main content and canonical Markdown'],
    metric: [
      '全量按 ROUGE-5 F1。545 页子集另算文本、代码、公式、表格编辑相似度和表格 TEDS。',
      'Use ROUGE-5 F1 on the full set. The 545-page subset measures text, code, formula and table edit similarity plus table TEDS.',
    ],
    limit: [
      '固定 HTML 无法检验实时加载成功率。全量语言统计不能推及精标子集。',
      'Saved HTML cannot measure live access. Full-corpus language statistics do not transfer to the curated subset.',
    ],
    requirements: [
      '下载官方 JSONL，缓存分词及提取器依赖。可选本地规则抽取器。精标流程另核对模型接口。',
      'Download the JSONL and cache tokenizer and extractor dependencies. A rule-based local extractor is available. Check model endpoints separately for the fine-grained track.',
    ],
    links: {
      code: web.site,
      data: webData,
      docs: web.readme,
      paper: 'https://arxiv.org/abs/2511.23119',
      board: web.readme + '#leaderboard',
      update: web.site + '/commit/5250436adb934b9d3c568320b5c6e977acc2175c',
    },
    partition: 'webmainbench.jsonl / WebMainBench_545.jsonl',
    partitionUrl: web.readme + '#dataset-statistics',
    partitionNote: [
      '全量 7,809 页。目录收录公开统计前十种语言和精标中另见的两种。精标 545 页中英文 416、中文 27、其他语言 8、未标语言 94。分项可重叠。',
      '7,809 pages. The directory covers the ten leading languages and two more from the curated file. Its 545 pages include 416 English, 27 Chinese, 8 in other languages and 94 untagged. Metric subsets overlap.',
    ],
    maintenanceScope: 'tool',
    status: 'active',
    maintenanceUrl: web.site + '/commit/5250436adb934b9d3c568320b5c6e977acc2175c',
    updated: '2026-06-13',
    change: [
      '修正 HTML 清理与 Trafilatura 的榜单评测流程。',
      'Corrected HTML cleanup and the Trafilatura leaderboard evaluation.',
    ],
    maintenance: [
      '该修改影响抽取结果的评测流程。新增提取器的成绩和榜单文字修订另计。',
      'The change affects extraction evaluation. Separate new extractor scores and leaderboard copy edits.',
    ],
    accessUrl: web.readme,
    availability: [
      materials(
        webData + '/tree/5da0972e9b58d0c7891ae75053ced97c268f52e3',
        ['全量 HTML 标注', 'Full HTML labels'],
        { questions: 'open', answers: 'open' },
      ),
      materials(
        web.readme + '#evaluation-metrics',
        ['评测工具与公开成绩', 'Evaluation toolkit and results'],
        { code: 'open', scorer: 'open', results: 'open' },
      ),
      materials(fineFile, ['545 页精标与分项标签', '545 curated pages with metric tags'], {
        questions: 'open',
        answers: 'open',
      }),
    ],
    uses: [
      evidence(
        'GPT-5',
        'Dripper authors',
        'https://arxiv.org/pdf/2511.23119v3#page=10',
        [
          '表 2 的 HTML 与 Markdown 输入路线，报告 ROUGE-N F1。',
          'Table 2 reports ROUGE-N F1 for the HTML and Markdown input route.',
        ],
        { date: '2026-08-18', benchmarkVersion: 'WebMainBench · 7,809' },
      ),
      evidence(
        'Trafilatura',
        'OpenDataLab',
        web.readme + '#leaderboard',
        [
          '精标子集的 Markdown 输出与分项指标。',
          'Markdown output and component scores on the curated subset.',
        ],
        { version: '2.0.0', objectType: 'product', benchmarkVersion: 'WebMainBench · 545' },
      ),
    ],
    scope: ['全量 · 本地正文抽取与 ROUGE', 'Full set · local content extraction and ROUGE'],
    runtime: {
      flags: ['rules', 'localScore'],
      ...details(
        miner,
        '本地提取器可用 CPU，按文档的全量路径设置数据文件。示例脚本中的少量样本不可代表全量。',
        'A local extractor can use CPU. Point evaluation at the full file. The bundled small example cannot stand in for all pages.',
        web.readme + '#L164-L200',
      ),
    },
    volume: {
      count: 7809,
      unit: 'page',
      ...details(
        web.readme + '#dataset-statistics',
        '按每个抽取器通跑计算，精标子集另报。',
        'Count one pass per extractor. Report the fine-grained track separately.',
      ),
    },
    paths: (p) => webMeasurements({ ...p, rows: [0, 1] }),
    license: dataCard(webData + '/blob/5da0972e9b58d0c7891ae75053ced97c268f52e3/README.md', 'Apache 2.0'),
    related: ['article-extraction', 'page2ai', 'trace-fetch'],
  }),
  entry(page, {
    id: 'page2ai',
    name: 'Page2AI web-to-Markdown benchmark',
    alias: 'Page2AI Benchmark HTML2MD HTML to Markdown 网页转 Markdown ReadPage 文档抓取',
    org: 'Igor Saevets · Page2AI',
    country: ['US'],
    region: [],
    langs: ['en'],
    domains: ['search'],
    tasks: ['page-read', 'page-markdown', 'code-blocks'],
    target: 'product',
    access: ['self', 'offline'],
    version: 'v0.2',
    versionUrl: pageProtocol,
    desc: [
      '比较技术文档转 Markdown 时保留下来的标题、代码和正文，检查导航杂项有没有混入。',
      'Check which headings, code blocks and prose survive conversion to Markdown, and measure navigation leakage.',
    ],
    io: ['同一份缓存 HTML → Markdown', 'Identical cached HTML bytes → Markdown'],
    metric: [
      'f_score 取内容召回与清洁度的调和平均。正文召回与 f_score_prose 单列。',
      'f_score is the harmonic mean of content recall and cleanliness. Inspect prose recall and f_score_prose separately.',
    ],
    limit: [
      '技术文档样本小。转换轨道不测联网，内容协商单列且不打分。旧版分数已撤回。',
      'Small documentation sample. Conversion excludes fetching. Content negotiation is unscored. Earlier scores were withdrawn.',
    ],
    requirements: [
      '下载仓库并安装 Node 与 Python 依赖，npm run v2 可离线复跑转换轨道。',
      'Install the Node and Python dependencies, then run npm run v2 offline for the conversion track.',
    ],
    links: {
      code: page.site,
      data: page.tree('protocol-v2'),
      docs: pageProtocol,
      results: pageScores,
      update: page.site + '/commit/0f09f4447bc51e06dfc318f779bf0968cadc870e',
    },
    partition: 'v0.2 · Conversion',
    partitionUrl: pageProtocol,
    partitionNote: [
      '同一批缓存输入。勿将网站直接提供的 Markdown 当作转换器输出。',
      'Identical cached inputs. Do not credit publisher-provided Markdown to a converter.',
    ],
    maintenanceScope: 'method',
    maintenanceUrl: pageProtocol,
    updated: '2026-10-30',
    change: [
      '更正 Readability 处理隐藏内容的方式。',
      'Corrected hidden content handling before Readability extraction.',
    ],
    maintenance: [
      '锁定 v0.2 定义、修订记录和该次结果。依赖升级不自动改变已发布分数。',
      'Use the v0.2 definitions, amendment log and corresponding scores. Dependency upgrades do not rewrite past results.',
    ],
    references: [
      { label: ['旧版撤回说明', 'Earlier protocol retraction'], url: page.file('RETRACTION-2026-07-25.md') },
      { label: ['作者所在地', 'Author location'], url: 'https://github.com/igorsaevets' },
    ],
    accessUrl: page.readme,
    availability: [
      materials(pageProtocol, ['离线转换与自动判分', 'Offline conversion and scoring'], {
        questions: 'open',
        answers: 'open',
        scorer: 'open',
        code: 'open',
        results: 'open',
      }),
    ],
    uses: [
      evidence(
        'Trafilatura',
        'Igor Saevets',
        pageScores,
        [
          '转换轨道逐工具比较，14 页相同 HTML 输入。',
          'Conversion results for the same 14 cached HTML pages.',
        ],
        { date: '2026-10-30', objectType: 'product', benchmarkVersion: 'v0.2 · Conversion' },
      ),
    ],
    scope: ['转换轨道 · 14 页', 'Conversion track · 14 pages'],
    runtime: {
      flags: ['rules', 'localScore'],
      ...details(
        page.readme,
        '在本地生成参考内容并评分。固定依赖和样本才能作同口径比较。',
        'Generate references and score locally. Pin dependencies and inputs for a comparable run.',
        pageProtocol,
      ),
    },
    volume: {
      count: 14,
      unit: 'page',
      ...details(
        pageScores,
        '六个本地工具各处理相同 14 页。',
        'Six local tools process the same 14 pages each.',
      ),
    },
    license: {
      name: 'Third-party HTML',
      policy: 'upstream',
      ...details(
        pageProtocol,
        '核对各文档站原文与缓存网页的使用条件。',
        'Check reuse conditions for each documentation site and cached page.',
      ),
    },
    related: ['webmainbench', 'article-extraction', 'trace-fetch'],
  }),
  entry(article, {
    id: 'article-extraction',
    name: 'Scrapinghub Article Extraction Benchmark',
    alias: 'Zyte article body extraction boilerplate removal ReadPage 新闻正文去噪',
    org: 'Scrapinghub · Zyte',
    country: ['IE'],
    region: [],
    langs: ['en'],
    domains: ['search'],
    tasks: ['page-read', 'page-body'],
    target: 'product',
    access: ['self', 'offline'],
    desc: [
      '对照人工正文，检查新闻、博客等页面的 HTML 提取结果是否漏段或混入无关内容。',
      'Compare extracted article bodies with references to detect omissions and boilerplate on news and blog pages.',
    ],
    io: ['本地 HTML → articleBody 纯文本', 'Local HTML → articleBody text'],
    metric: [
      '比较连续四词片段，先对各页精确率和召回率分别求均值，再算 F1。完整匹配另列。',
      'Match four-token shingles. Compute F1 from mean page precision and recall. Exact matches are separate.',
    ],
    limit: [
      '只核实含英文文章。页面为固定快照，不能推出实时抓取表现或表格结构保真度。',
      'English articles are confirmed. Saved pages cannot establish live fetch performance or table fidelity.',
    ],
    requirements: [
      '取 html 目录和 ground-truth.json，按示例准备工具输出，运行 evaluate.py。',
      'Use the html folder and ground-truth.json. Format predictions as shown and run evaluate.py.',
    ],
    links: {
      data: article.tree('html'),
      code: article.site,
      docs: articleReadme,
      results: articleReadme + '#L55-L94',
    },
    partition: 'ground-truth.json · articleBody',
    partitionUrl: article.file('ground-truth.json'),
    partitionNote: [
      '核对 181 条正文参考记录，按页面键连接预测与标注。',
      '181 reference entries verified. Match predictions to labels by page key.',
    ],
    maintenanceScope: 'data',
    maintenanceUrl: article.file('ground-truth.json'),
    maintenance: [
      '固定该提交的网页与参考正文。新增工具输出未计为数据更新。',
      'Pin source pages and reference text to this commit. Additional extractor outputs do not revise the dataset.',
    ],
    references: [
      {
        label: ['Zyte 运营实体', 'Zyte corporate entity'],
        url: 'https://www.zyte.com/terms-policies/terms-of-service/',
      },
    ],
    accessUrl: articleReadme,
    availability: [
      materials(article.snapshotRef.url, ['HTML、正文与脚本', 'HTML, body text and evaluation'], {
        questions: 'open',
        answers: 'open',
        scorer: 'open',
        code: 'open',
        results: 'open',
      }),
    ],
    uses: [
      evidence(
        'Trafilatura',
        'Scrapinghub',
        articleReadme + '#L55-L86',
        ['公开结果中列出提取器版本及正文 F1。', 'The results list the extractor version and body F1.'],
        { objectType: 'product', version: '2.0.0', benchmarkVersion: 'articleBody · 181' },
      ),
    ],
    scope: ['本地文件 · 正文对齐', 'Local files · article body alignment'],
    runtime: {
      flags: ['rules', 'localScore'],
      ...details(
        article.file('evaluate.py'),
        '对齐页面标识并按脚本分词。运行提取器和对已有输出评分的依赖不同。',
        'Align page keys and use the provided tokenizer. Extraction and scoring stored predictions have different dependencies.',
        articleReadme,
      ),
    },
    volume: {
      count: 181,
      unit: 'page',
      ...details(
        article.file('ground-truth.json'),
        '每个提取器对 181 份参考正文计算结果。',
        'Score each extractor against 181 reference article bodies.',
      ),
    },
    license: {
      name: 'Third-party pages',
      policy: 'upstream',
      ...details(
        articleReadme,
        '仓库列出 MIT，网页原文的使用权需另查各内容方。',
        'The project lists MIT. Check publishers’ terms separately for the original pages.',
      ),
    },
    related: ['webmainbench', 'page2ai'],
  }),
  entry(lecard, {
    regionNote: [
      '论文说明语料来自中国裁判文书网，选用刑事案件。',
      'The paper identifies China Judgments Online as the source of the criminal cases.',
    ],
    regionUrl: lecardPaper,
    id: 'lecard-v2',
    name: 'LeCaRDv2',
    alias: 'LeCaRD v2 Chinese Legal Case Retrieval Dataset 中国刑事类案检索 案例重排',
    org: 'Tsinghua University · Quan Cheng Laboratory et al.',
    country: ['CN'],
    region: ['CN'],
    langs: ['zh'],
    domains: ['industry', 'search'],
    tasks: ['law', 'case-retrieval', 'retrieval', 'rerank'],
    target: 'retriever',
    access: ['self', 'offline'],
    version: 'v2',
    versionScope: 'corpus',
    versionUrl: lecardPaper,
    desc: [
      '从中国刑事裁判文书中检索相似案件。可用分级标注检查类案排序。',
      'Retrieve similar Chinese criminal cases and examine their ranking using graded relevance judgments.',
    ],
    io: ['查询案件和候选文书 → 相关案件排序', 'Query case and candidate decisions → ranked cases'],
    metric: [
      '原表报告 Recall@100、200、500、1000。重排实验需说明候选池、相关性阈值和截断点。',
      'The paper reports recall at 100, 200, 500 and 1,000. Specify the candidate pool, relevance threshold and cutoff for reranking.',
    ],
    limit: [
      '适用于类案检索。不能用案件相似度代替罪名、刑期或裁判结论预测。',
      'Case similarity does not measure charge, sentence or outcome prediction.',
    ],
    requirements: [
      '下载查询、候选文书和 TREC qrels，离线建索引。作者列出了 Pyserini 等基线，需自备运行环境。',
      'Download queries, candidate decisions and TREC qrels. Build a local index. Configure Pyserini or another baseline separately.',
    ],
    links: {
      paper: lecardPaper,
      data: lecard.readme + '#data-structure',
      docs: lecard.readme,
      results: lecard.readme + '#experiment',
    },
    partition: 'Zero-shot · 800 queries',
    partitionUrl: lecard.readme + '#experiment',
    partitionNote: [
      '全量查询文件为 800 行。微调另有 640 / 160 划分，过滤低等级相关文档后部分查询可能没有正例。',
      'The full file has 800 queries. Fine-tuning uses a separate 640/160 split. Thresholded judgments can leave queries without positives.',
    ],
    maintenanceScope: 'release',
    maintenanceUrl: lecard.readme,
    maintenance: [
      '此处限定 v2 的查询与标注。保留作者外链候选库与仓库内标注的区别。',
      'This record covers v2 queries and labels. The externally distributed candidate corpus is separate from the repository judgments.',
    ],
    accessUrl: lecard.readme + '#candidates',
    availability: [
      materials(
        lecard.readme + '#candidates',
        ['查询与外部候选库入口', 'Queries and external candidate archive'],
        { questions: 'open' },
      ),
      materials(lecard.tree('label'), ['分级相关性标注', 'Graded qrels'], {
        answers: 'open',
        scorer: 'unknown',
      }),
    ],
    uses: [
      evidence(
        'BM25',
        'LeCaRDv2 authors',
        lecardPaper + '#page=9',
        [
          '表 2 报告 BM25 在零样本及微调划分的召回率。',
          'Table 2 reports BM25 recall under zero-shot and fine-tuning splits.',
        ],
        { date: '2024-07', benchmarkVersion: 'LeCaRDv2' },
      ),
    ],
    scope: ['零样本检索 · 全量查询', 'Zero-shot retrieval · all queries'],
    runtime: {
      flags: ['rules', 'localScore'],
      ...details(
        lecard.readme + '#experiment',
        '固定候选库 55,192 篇，分开记录建索引与查询成本。按 qrels 判分。',
        'Pin the 55,192 candidates and score with qrels. Account for indexing and querying separately.',
        lecard.tree('label'),
      ),
    },
    volume: {
      count: 800,
      unit: 'item',
      ...details(
        lecard.file('query/query.json'),
        '查询文件有 800 条，候选量不计入查询数。',
        '800 entries in the query file. Candidates are separate.',
      ),
    },
    license: {
      name: 'LeCaRDv2 · court decisions',
      policy: 'upstream',
      ...details(
        lecard.readme + '#license',
        '仓库列出 MIT。原始裁判文书及外链数据的再利用范围单独确认。',
        'The repository lists MIT. Verify rights for the original decisions and external corpus separately.',
      ),
    },
    related: ['cail2018', 'legalbench-rag'],
  }),
  entry(dlaw, {
    regionNote: [
      '中文案例适用中国法，英文案例适用美国法。两区案件各自编写。',
      'The Chinese cases use Chinese law and the English cases use US law. The files are separate cases.',
    ],
    regionUrl: dlaw.readme,
    id: 'dlawbench',
    name: 'DLawBench',
    alias: 'Multi-Turn Legal Consultation 法律咨询 律师问诊 事实追问',
    org: 'University of Pittsburgh · Alibaba Group · University of Waterloo · Skylenage et al.',
    country: ['US', 'CN', 'CA'],
    region: ['CN', 'US'],
    langs: ['zh', 'en'],
    domains: ['industry', 'agents', 'language'],
    tasks: ['law', 'consultation', 'dialogue'],
    target: 'model',
    access: ['self', 'partial'],
    paperDate: '2026-06-11',
    partitions: [
      { lang: 'zh', region: ['CN'], access: ['self', 'partial'] },
      { lang: 'en', region: ['US'], access: ['self', 'partial'] },
    ],
    desc: [
      '模拟多轮法律咨询。看助手能否主动追问遗漏事实、定位争议并回应客户诉求。',
      'Simulate multi-turn legal consultations to check follow-up questions, disputed facts and issue resolution.',
    ],
    io: [
      '案情开场和模拟客户 → 追问对话与结论',
      'Opening facts and simulated client → dialogue and conclusion',
    ],
    metric: [
      '分别报告事实覆盖、追问、事实解决、争议解决与忠实度等指标。',
      'Report fact coverage, inquiry, fact and issue resolution, and fidelity separately.',
    ],
    limit: [
      '公开子集小于论文评测规模。分数不能证明可以独立提供法律服务。',
      'The public subset is smaller than the study. Scores cannot establish fitness to provide independent legal services.',
    ],
    requirements: [
      'Python 3.9 及以上，需要被测模型、客户模拟和评审。可配置 API 或本地兼容服务。',
      'Python 3.9 or later. Configure the tested model, simulated client and judges using APIs or a compatible local server.',
    ],
    links: {
      paper: 'https://arxiv.org/abs/2606.13931',
      data: dlaw.tree('data/case_backgrounds'),
      code: dlaw.site,
      docs: dlaw.readme,
      license: dlaw.file('data/LICENSE'),
    },
    partition: 'cases_cn.jsonl / cases_us.jsonl',
    partitionUrl: dlaw.tree('data/case_backgrounds'),
    partitionNote: [
      '实查中文中国法与英文美国法各 30 个公开案例。论文共 461 案，涵盖 264 个中国法、197 个美国法案例。',
      'The public files contain 30 Chinese-language cases under Chinese law and 30 English cases under US law. The paper reports 264 and 197 respectively, 461 in total.',
    ],
    maintenanceScope: 'split',
    maintenanceUrl: dlaw.tree('data/case_backgrounds'),
    maintenance: [
      '锁定首次公开提交的案例和评价标准，后续外部榜单不能改变该提交的分母。',
      'This snapshot pins cases and rubrics from the initial public commit. External leaderboard changes cannot change its denominator.',
    ],
    accessUrl: dlaw.readme + '#run-and-use',
    availability: [
      materials(
        dlaw.file('data/case_backgrounds/cases_cn.jsonl'),
        ['中文 · 中国法 30 案与量规', 'Chinese · 30 cases and rubrics under Chinese law'],
        { questions: 'open', answers: 'open' },
      ),
      materials(
        dlaw.file('data/case_backgrounds/cases_us.jsonl'),
        ['英文 · 美国法 30 案与量规', 'English · 30 cases and rubrics under US law'],
        { questions: 'open', answers: 'open' },
      ),
      materials(dlaw.tree('scripts'), ['模拟与判分', 'Simulation and scoring'], {
        code: 'open',
        scorer: 'open',
      }),
    ],
    uses: [
      evidence(
        'GPT-5.5',
        'DLawBench authors',
        dlawPaper + '#page=6',
        [
          '表 4 报告完整论文设置下的咨询指标，不能解释为公开 60 案的单独得分。',
          'Table 4 uses the paper setting. It does not establish a score on the 60 released cases alone.',
        ],
        { date: '2026-06-11', benchmarkVersion: 'DLawBench · 461 cases' },
      ),
    ],
    scope: ['公开部分', 'Public subset'],
    runtime: {
      flags: ['api', 'judge', 'simulation'],
      ...details(
        dlaw.readme + '#run-and-use',
        '多轮对话与评审分别计费。固定角色、模型和风格后再比较。',
        'Budget for dialogue and judging independently. Fix personas, models and styles.',
      ),
    },
    license: {
      name: 'CC BY 4.0',
      terms: 'https://creativecommons.org/licenses/by/4.0/',
      policy: 'commercial',
      ...details(
        dlaw.file('LICENSE'),
        '数据与元数据按 CC BY 4.0 署名使用，代码另列 MIT。另查原文和模型服务条件。',
        'CC BY 4.0 applies to data and metadata with attribution. Code is MIT. Check source texts and model terms separately.',
        dlaw.file('data/LICENSE'),
      ),
    },
    paths: (p) =>
      [
        ['zh', 'CN', '中文 · 中国法', 'Chinese · Chinese law'],
        ['en', 'US', '英文 · 美国法', 'English · US law'],
      ].map(([lang, code, zh, en], i) => ({
        ...p,
        rows: [i, 2],
        scope: [zh, en],
        region: [code],
        langs: [lang],
        task: 'consultation',
        volume: {
          count: 30,
          unit: 'item',
          ...details(
            dlaw.file('data/case_backgrounds/cases_' + code.toLowerCase() + '.jsonl'),
            '该文件 30 案。每个案例可以有多种客户表述和多轮调用。',
            '30 cases in this file. Each can involve multiple client styles and turns.',
          ),
        },
      })),
    related: ['lawbench', 'legalbench', 'cail2018'],
  }),
  entry(lrag, {
    id: 'legalbench-rag',
    name: 'LegalBench-RAG',
    alias: '法律 RAG 合同证据检索 LegalBench RAG mini',
    org: 'ZeroEntropy',
    country: ['US'],
    region: [],
    langs: ['en'],
    domains: ['industry', 'search'],
    tasks: ['law', 'legal-evidence', 'retrieval', 'rag'],
    target: 'retriever',
    access: ['self'],
    paperDate: '2024-08-19',
    desc: [
      '给合同或隐私政策问题，在文档库里找出能直接回答问题的最小证据片段。',
      'Locate short supporting spans in a collection of contracts and privacy policies.',
    ],
    io: [
      '英文问题和文档 → 文档标识与字符范围',
      'English query and documents → document IDs and character spans',
    ],
    metric: [
      '按返回字符与参考区间的重叠算精确率和召回率，注明取回片段数。',
      'Use character-level precision and recall against reference spans. Report the chunk cutoff.',
    ],
    limit: [
      '只测检索阶段。法律答案的正确性和建议质量需要单独验证。',
      'Scores retrieval only. Answer correctness and quality of legal recommendations require separate evaluation.',
    ],
    requirements: [
      '从项目下载语料和标注，Python 3.12 运行。示例嵌入与重排服务需配置凭据，重新生成数据还涉及模型调用。',
      'Download the corpus and labels. Use Python 3.12. Example embedding and reranking providers use credentials. Regeneration involves model calls.',
    ],
    links: {
      paper: 'https://arxiv.org/abs/2408.10343',
      code: lrag.site,
      data: lrag.readme + '#download',
      docs: lrag.readme + '#usage',
    },
    partition: 'LegalBench-RAG-mini · 4 × 194',
    partitionUrl: lragPaper + '#page=6',
    partitionNote: [
      '表 3 的 mini 分区从 ContractNLI、MAUD、CUAD、PrivacyQA 各取 194 问。全量摘要写 6,858 对，表 2 合计 6,889 问，未将两者视为同一计数。',
      'Table 3 samples 194 queries each from ContractNLI, MAUD, CUAD and PrivacyQA. The abstract cites 6,858 pairs while Table 2 totals 6,889 queries. The full counts are kept distinct.',
    ],
    maintenanceScope: 'split',
    maintenanceUrl: lrag.file('legalbenchrag/benchmark.py'),
    maintenance: [
      '固定 mini 规模，重跑需保存抽样及切分参数。全量分母待复核。',
      'Pin the mini size and preserve sampling and chunking settings. The full denominator needs review.',
    ],
    accessUrl: lrag.readme,
    availability: [
      materials(
        lrag.readme + '#download',
        ['官方语料与查询下载说明', 'Corpus and query download instructions'],
        { questions: 'open', answers: 'open' },
      ),
      materials(lrag.file('legalbenchrag/benchmark.py'), ['检索与评分入口', 'Retrieval and scoring entry'], {
        code: 'open',
        scorer: 'open',
      }),
    ],
    uses: [
      evidence(
        'text-embedding-3-large',
        'ZeroEntropy',
        lragPaper + '#page=6',
        [
          '第 4 节使用该嵌入模型比较切块与重排策略。',
          'Section 4 uses this embedding model across chunking and reranking strategies.',
        ],
        { date: '2024-08-19', benchmarkVersion: 'LegalBench-RAG-mini' },
      ),
    ],
    scope: ['mini · 检索环节', 'Mini · retrieval stage'],
    runtime: {
      flags: ['rules', 'api'],
      ...details(
        lrag.readme + '#usage',
        '相关区间有确定性评分。另计语料嵌入、查询与可选重排的调用。',
        'Scoring spans is deterministic. Count corpus embedding, query and optional reranking calls separately.',
        lrag.file('legalbenchrag/benchmark.py'),
      ),
    },
    volume: {
      count: 776,
      unit: 'item',
      ...details(
        lragPaper + '#page=6',
        '表 3 的 776 问对应 72 份文档。',
        'Table 3 uses 776 questions over 72 documents.',
      ),
    },
    license: {
      name: 'ContractNLI · MAUD · CUAD · PrivacyQA',
      policy: 'upstream',
      ...details(
        lrag.readme,
        '需分别核对四个原始来源及衍生标注的授权。',
        'Check each of the four source datasets and derived annotations separately.',
      ),
    },
    related: ['cuad', 'contractnli', 'legalbench', 'lecard-v2'],
  }),
  entry(tat, {
    id: 'tat-qa',
    name: 'TAT-QA',
    alias: 'TATQA Table and Text QA 财报表格和正文数值推理',
    org: 'National University of Singapore · 6Estates · Sichuan University · Bloomberg',
    country: ['SG', 'CN', 'US'],
    region: [],
    langs: ['en'],
    domains: ['industry', 'math'],
    tasks: ['finance', 'financial-reports', 'financial-math', 'qa'],
    target: 'model',
    access: ['self', 'offline'],
    desc: [
      '对照财报表格及附近文字，提取数值、计算变化并给出正确单位。',
      'Read a financial table with accompanying text, calculate changes and return values at the correct scale.',
    ],
    io: ['财务表格、段落与问题 → 答案及数量级', 'Table, paragraphs and question → answer and scale'],
    metric: [
      '分别报告精确匹配和 F1，评分脚本另列数量级及操作分析。',
      'Report exact match and F1, with scale and operation diagnostics from the scoring script.',
    ],
    limit: [
      '输入已经整理好。不能衡量从整份 PDF 找页或解析原始表格的表现。',
      'Inputs are already structured. Page retrieval and parsing of raw PDF tables fall outside this task.',
    ],
    requirements: [
      '下载含测试答案的 JSON，按预测示例组织输出，运行 tatqa_eval.py 离线评分。',
      'Download the gold test JSON, follow the sample prediction schema and run tatqa_eval.py locally.',
    ],
    links: {
      paper: tatPaper,
      code: tat.site,
      data: tat.tree('dataset_raw'),
      docs: tat.readme,
      license: tat.readme + '#license',
      update: tat.site + '/commit/12fd7c8bb474e8b45e9f54dbf7c281c178f1a510',
    },
    partition: 'tatqa_dataset_test_gold.json',
    partitionUrl: tat.tree('dataset_raw'),
    partitionNote: [
      '全库共 16,552 问。此处使用公开测试答案文件的 1,663 问，不混入训练和开发数据。',
      '16,552 questions overall. This route uses 1,663 in the public gold test file, excluding training and development.',
    ],
    maintenanceScope: 'split',
    maintenanceUrl: tat.readme + '#updates',
    maintenance: [
      'README 将答案发布写为 2024 年 1 月。仓库文件提交为 2 月 14 日，两者分别保留。',
      'The README dates the answer release to January 2024. The repository records the test file on February 14.',
    ],
    updated: '2024-02-14',
    change: [
      '仓库增加带标准答案的测试文件，可按该文件本地核分。',
      'Added the gold test file to the repository, enabling local evaluation against this file.',
    ],
    accessUrl: tat.tree('dataset_raw'),
    availability: [
      materials(
        tat.file('dataset_raw/tatqa_dataset_test_gold.json'),
        ['测试题和标准答案', 'Test questions and gold answers'],
        { questions: 'open', answers: 'open' },
      ),
      materials(tat.file('tatqa_eval.py'), ['评分', 'Scoring'], { code: 'open', scorer: 'open' }),
    ],
    uses: [
      evidence(
        'NumNet+',
        'TAT-QA authors',
        tatPaper + '#page=7',
        ['表 3 报告开发与测试的精确匹配和 F1。', 'Table 3 reports development and test exact match and F1.'],
        { version: 'V2', date: '2021-08', benchmarkVersion: 'TAT-QA · dev / test' },
      ),
    ],
    scope: ['带答案的英文测试集', 'English gold test split'],
    runtime: {
      flags: ['rules', 'localScore'],
      ...details(
        tat.file('tatqa_eval.py'),
        '按问题 ID 对齐答案与数量级。只判分无需模型裁判，训练成本另计。',
        'Align answers and scales by question ID. Score by rules and budget for training separately.',
        tat.file('tatqa_metric.py'),
      ),
    },
    volume: {
      count: 1663,
      unit: 'item',
      ...details(
        tat.file('dataset_raw/tatqa_dataset_test_gold.json'),
        '逐项汇总 questions 数组得到 1,663 问。',
        'Counting nested questions arrays gives 1,663 items.',
      ),
    },
    license: {
      name: 'CC BY 4.0',
      terms: 'https://creativecommons.org/licenses/by/4.0/',
      policy: 'commercial',
      ...details(
        tat.readme + '#license',
        '作者对 TAT-QA 数据集列明 CC BY 4.0，需署名并标明改动。原始报告另核对。',
        'The authors specify CC BY 4.0 for TAT-QA. Attribute the work and indicate changes. Check source filings separately.',
      ),
    },
    related: ['finqa', 'convfinqa', 'financebench'],
  }),
  entry(cf, {
    regionNote: [
      '论文的行业分类任务采用中国国民经济行业分类，语料来自中文研报与财经新闻。',
      'The paper describes a sector task using the Chinese national industry classification and a corpus of Chinese research reports and financial news.',
    ],
    regionUrl: 'https://arxiv.org/abs/2311.05812',
    id: 'cfbenchmark',
    name: 'CFBenchmark-Basic',
    alias: 'CFBenchmark 中文金融助手 财经新闻情绪 金融事件分类 风险提示',
    org: 'Tongji University · Shanghai AI Laboratory',
    country: ['CN'],
    region: ['CN'],
    langs: ['zh'],
    domains: ['industry', 'language'],
    tasks: ['finance', 'financial-sentiment', 'sentiment', 'finance-nlp'],
    target: 'model',
    access: ['self', 'offline'],
    paperDate: '2023-11-10',
    released: '2023-11-10',
    releaseUrl: cf.readme + '#news',
    desc: [
      '测中文金融文本中的情绪方向、事件类别、公司与产品识别，以及风险提示和摘要生成。',
      'Evaluate sentiment, event categories, companies, products, risk alerts and summarization in Chinese financial texts.',
    ],
    io: ['金融文本 → 分类标签、实体或生成文本', 'Financial text → class label, entity or generated text'],
    metric: [
      '分类与识别看 F1，生成看参考文本和输出嵌入的余弦相似度。',
      'Use F1 for classification and recognition. Generation uses cosine similarity between reference and output embeddings.',
    ],
    limit: [
      '情绪分类不等于股价预测。生成相似度不能证明投资建议正确。',
      'Sentiment does not predict stock prices. Text similarity cannot establish the correctness of investment recommendations.',
    ],
    requirements: [
      '仅限非商业研究。离线路径先下载数据与权重，按作者脚本设置模型、嵌入和 GPU。',
      'Noncommercial research only. Cache data and weights for offline use. Configure model, embeddings and GPU as documented.',
    ],
    links: {
      code: cf.site,
      data: cf.tree('CFBenchmark-basic/data'),
      docs: cf.readme,
      paper: 'https://arxiv.org/abs/2311.05812',
      license: cf.readme + '#license',
    },
    partition: 'CFBenchmark-Basic · 8 tasks',
    partitionUrl: cf.readme + '#cfbenchmark-basic',
    partitionNote: [
      'Basic 共 3,917 条，情绪分类 591 条。此处不合并 OpenFinData 分数。',
      'Basic contains 3,917 items including 591 for sentiment. Keep OpenFinData scores separate.',
    ],
    maintenanceScope: 'split',
    maintenanceUrl: cf.file('CFBenchmark-basic/data/dataset_dict.json'),
    maintenance: [
      '固定 Basic 的八个任务。仓库另增 OpenFinData 和依赖更新，按各自范围看待。',
      'Pins eight Basic tasks. OpenFinData and dependency changes have separate scopes.',
    ],
    accessUrl: cf.readme + '#quickstart',
    availability: [
      materials(cf.tree('CFBenchmark-basic/data'), ['Basic 数据与标签', 'Basic data and labels'], {
        questions: 'open',
        answers: 'open',
      }),
      materials(cf.tree('CFBenchmark-basic/src'), ['本地运行与评分', 'Local evaluation and scoring'], {
        code: 'open',
        scorer: 'open',
      }),
    ],
    uses: [
      evidence(
        'Baichuan2',
        'CFBenchmark authors',
        'https://arxiv.org/pdf/2311.05812v2#page=7',
        [
          '表 2 报告分类、识别与生成任务表现。',
          'Table 2 reports classification, recognition and generation.',
        ],
        { version: '13B-Chat', date: '2024-05-21', benchmarkVersion: 'CFBenchmark-Basic' },
      ),
    ],
    scope: ['Basic · 本地模型', 'Basic · local model'],
    runtime: {
      flags: ['gpu', 'localScore'],
      ...details(
        cf.file('CFBenchmark-basic/src/CFBenchmark.py'),
        '本地加载数据和模型。分类对照标签，生成需另加载嵌入模型。',
        'Load data and models locally. Classification uses labels. Generation requires an additional embedding model.',
        cf.readme + '#quickstart',
      ),
    },
    volume: {
      count: 3917,
      unit: 'item',
      ...details(
        cf.readme + '#cfbenchmark-basic',
        '按八项任务合计，若只看情绪分类取 591 条。',
        'Total for eight tasks. Use 591 items when testing sentiment alone.',
      ),
    },
    license: {
      name: 'CFBenchmark · non-commercial research',
      policy: 'research',
      ...details(
        cf.readme + '#license',
        '许可段限定数据非商业研究用途。数据卡顶部 Apache 2.0 标签不能覆盖正文限制，该许可用于代码。',
        'The license section restricts data to noncommercial research. The card header does not override this restriction. Apache 2.0 covers code.',
        hf + 'TongjiFinLab/CFBenchmark/blob/3c825c2c9a63634736630e207c15cd27ab9633b6/README.md',
      ),
    },
    related: ['cfinbench', 'fineval'],
  }),
  entry(agent, {
    regionNote: [
      '研究工具包括美国证券交易委员会 EDGAR 文件检索。',
      'The tool set includes search over US SEC filings in EDGAR.',
    ],
    regionUrl: agent.readme,
    id: 'finance-agent',
    name: 'Finance Agent',
    alias: 'Vals Finance Agent Benchmark SEC EDGAR 金融智能体 财务研究',
    org: 'Vals AI',
    country: ['US'],
    region: ['US'],
    langs: ['en'],
    domains: ['industry', 'agents', 'search'],
    tasks: ['finance', 'filing-agent', 'financial-reports', 'tools'],
    target: 'agent',
    access: ['partial', 'apply', 'online'],
    version: 'v1.1',
    versionUrl: agentSite,
    desc: [
      '给金融智能体一个公司研究问题，让它查询 SEC 文件、检索网页、读取资料并回答。',
      'Ask a financial agent to research companies, retrieve SEC filings, read web content and answer analyst questions.',
    ],
    io: [
      '英文研究问题与搜索工具 → 带依据的最终答案',
      'English research query and tools → supported final answer',
    ],
    metric: [
      '主指标为最终答案准确率。v1.1 使用 GPT-5.2 三次裁判取众数，费用和延迟单列。',
      'Final-answer accuracy is primary. v1.1 takes the mode of three GPT-5.2 judgments. Costs and latency are separate.',
    ],
    limit: [
      '评端到端金融分析，不能隔离网页抓取或解析质量。公开问题清单不能复现完整榜单。',
      'End-to-end financial analysis cannot isolate page fetching or parsing quality. Public questions alone cannot reproduce the full leaderboard.',
    ],
    requirements: [
      '公开仓库提供工具、运行器和样题。官方流程需申请 Vals 平台权限并准备模型和搜索服务凭据。',
      'The repository includes tools, a runner and sample questions. The documented workflow requires Vals approval plus model and search credentials.',
    ],
    links: {
      code: agent.site,
      data: agent.file('data/public.txt'),
      docs: agent.readme,
      board: agentSite,
      apply: agent.readme + '#platform',
    },
    partition: 'Finance Agent v1.1 · public.txt',
    partitionUrl: agent.file('data/public.txt'),
    partitionNote: [
      'v1.1 共 537 题，官方成绩仅基于 337 道私有测试题。v1 的 50 行 CSV 含答案及评分细则，v2.1 又改了问题和判分。请按版本取数。',
      'v1.1 has 537 questions. Only 337 private tests underpin published results. The 50-row v1 CSV includes answers and rubrics. v2.1 revises questions and scoring. Keep releases separate.',
    ],
    maintenanceScope: 'method',
    maintenanceUrl: agentSite,
    maintenance: [
      '按方法页 v1.1 的工具、提示和判分方式收录。榜单标注日期用于报告时间，方法生效日未单列。',
      'Pins the v1.1 tools, prompts and scoring. The leaderboard date identifies a report, with no separate method effective date assigned.',
    ],
    accessUrl: agent.readme + '#platform',
    availability: [
      materials(agent.file('data/public.txt'), ['公开示例', 'Public examples'], {
        questions: 'open',
        answers: 'unknown',
      }),
      materials(agent.readme, ['官方流程与运行器', 'Official route and runner'], {
        questions: 'partial',
        code: 'open',
        scorer: 'apply',
      }),
      materials(agentSite, ['公开成绩', 'Public results'], { results: 'open' }),
    ],
    references: [
      {
        label: ['平台机构资料', 'Platform operator'],
        url: 'https://www.platform.vals.ai/privacy/Product_Privacy_Statement.pdf#page=1',
      },
      {
        label: ['旧版 v1 的 50 行 CSV', 'Legacy v1 CSV with 50 rows'],
        url: 'https://huggingface.co/datasets/vals-ai/finance_agent_benchmark/blob/e032439e317c0b312fa1d3da89c18dd1b9efb624/finance_agent_benchmark.csv',
      },
      {
        label: ['后续 v2.1 修订说明', 'Later v2.1 revision notes'],
        url: 'https://huggingface.co/datasets/vals-ai/finance_agent/blob/5cb3b88c7fdc51d7320a96dd0ec81ea0cb0ff91c/README.md#L17-L31',
      },
      {
        label: ['v2.1 的分区与方法', 'v2.1 splits and methodology'],
        url: 'https://www.vals.ai/benchmarks/fabv2-1#methodology',
      },
    ],
    uses: [
      evidence(
        'Claude Opus',
        'Vals AI',
        agentSite,
        [
          'v1.1 结果表列出该模型的正确率、单题成本和时长。',
          'The v1.1 results table lists accuracy, cost per test and duration for this model.',
        ],
        { version: '4.7', date: '2026-06-04', benchmarkVersion: 'Finance Agent v1.1' },
      ),
    ],
    scope: ['官方 v1.1 · 需平台审批', 'Official v1.1 · approval required'],
    runtime: {
      flags: ['judge', 'api', 'tools'],
      ...details(
        agent.readme,
        '使用 uv 与项目依赖，分别核算模型、搜索、页面读取与判分调用。',
        'Use uv and the project dependencies. Account for model, search, reading and judge calls.',
        agentSite,
      ),
    },
    volume: {
      count: 537,
      unit: 'item',
      ...details(
        agentSite,
        '方法页的全量题数，公开清单只有 50 行。',
        'Full study size from the methodology. The public list contains 50 lines.',
        agent.file('data/public.txt'),
      ),
    },
    license: {
      policy: 'mixed',
      name: 'Vals AI · v1.1',
      url: 'https://www.vals.ai/benchmarks/finance_agent',
      note: [
        'v1.1 含公开验证 50、可联系授权的私有验证 150 和永久私有测试 337。旧版 v1 数据卡的 CC BY 4.0 只记在旧包。两个公开清单按空白归一后仅 42 个题干一致，不能跨版套用。',
        'v1.1 has 50 public and 150 licensable private validation items plus 337 permanently private tests. CC BY 4.0 is listed for legacy v1. Only 42 prompts match across the two public lists after whitespace normalization. Do not transfer the declaration across releases.',
      ],
      extra:
        'https://huggingface.co/datasets/vals-ai/finance_agent_benchmark/blob/e032439e317c0b312fa1d3da89c18dd1b9efb624/README.md#L1-L9',
      checked: '2026-12-17',
    },
    paths: (p) => [
      {
        ...p,
        price: {
          unit: 'item',
          currency: 'USD',
          op: 'estimate',
          amount: 0.8,
          historical: true,
          ...details(
            agentSite,
            '2026-06-04 结果表中 Claude Opus 4.7 每题成本。只作历史参考，不能用作预算保证。',
            'Cost per test for Claude Opus 4.7 in the June 4, 2026 table. Historical only, with no spending guarantee.',
          ),
        },
      },
    ],
    related: ['financebench', 'finqa', 'convfinqa'],
  }),
  entry(aishell, {
    id: 'aishell-5',
    name: 'AISHELL-5',
    alias: 'AISHELL5 车内远场多人语音识别 座舱转写 In-car ASR',
    org: 'Northwestern Polytechnical University · Beijing AISHELL · Li Auto',
    country: ['CN'],
    region: [],
    langs: ['zh'],
    domains: ['audio', 'industry'],
    tasks: ['cockpit', 'car-asr', 'speech', 'transcribe'],
    target: 'model',
    access: ['self', 'offline'],
    paperDate: '2025-05-29',
    desc: [
      '在真实汽车中采集多通道普通话对话，评估语音转写和按说话人区分内容。',
      'Transcribe multichannel Mandarin conversations recorded inside a real car and attribute speech to speakers.',
    ],
    io: [
      '车内四通道远场录音 → 文本或分说话人文本',
      'Four-channel far-field cabin recordings → text or speaker-attributed transcripts',
    ],
    metric: [
      'Eval1 看字错率 CER，Eval2 看说话人排列对齐后的 cpCER。',
      'Eval1 measures character error rate. Eval2 uses concatenated minimum-permutation CER.',
    ],
    limit: [
      '录音为自由交谈。语义槽位、助手工具调用和车辆动作需要另测。',
      'Recordings contain spontaneous conversations. Test intent slots, tool use and actuation separately.',
    ],
    requirements: [
      '下载 OpenSLR 的对应分区。官方给出 Linux、PyTorch、多通道前端及本地模型流程。',
      'Get the relevant split from OpenSLR. The recipe covers Linux, PyTorch, multichannel processing and local models.',
    ],
    links: {
      paper: 'https://arxiv.org/abs/2505.23036',
      data: speechSet,
      code: aishell.site,
      docs: aishell.readme,
      license: speechSet,
    },
    partition: 'Eval1 / Eval2',
    partitionUrl: speechSet,
    partitionNote: [
      '按 OpenSLR 分发页，Eval1 为 3.3 小时，Eval2 为 3.58 小时。不同判分口径单列。',
      'OpenSLR lists 3.3 hours for Eval1 and 3.58 for Eval2. Report their distinct metrics separately.',
    ],
    maintenanceScope: 'split',
    maintenanceUrl: speechSet,
    maintenance: [
      '按 SLR159 的两个评测包锁定分区。基线 README 部分路径仍沿用早期命名，脚本请看所附提交。',
      'Pins the two evaluation packages in SLR159. Some baseline README paths use earlier names. See the pinned scripts.',
    ],
    accessUrl: speechSet,
    availability: [
      materials(speechSet, ['车内音频及 TextGrid 转写', 'Cabin audio and TextGrid transcripts'], {
        questions: 'open',
        answers: 'open',
      }),
      materials(aishell.file('Eval1/run_aishell5.sh'), ['Eval1 流程', 'Eval1 recipe'], { code: 'open' }),
      materials(aishell.file('Eval2/run.sh'), ['Eval2 流程', 'Eval2 recipe'], { code: 'open' }),
    ],
    uses: [
      evidence(
        'Whisper',
        'AISHELL-5 authors',
        'https://arxiv.org/pdf/2505.23036v1#page=4',
        ['表 3 以 Small 配置报告两条评测路线。', 'Table 3 reports the Small configuration on both tracks.'],
        { version: 'Small', date: '2025-05-29', benchmarkVersion: 'AISHELL-5 · Eval1 / Eval2' },
      ),
    ],
    scope: ['车内转写', 'In-car transcription'],
    runtime: {
      flags: ['linux', 'gpu', 'rules', 'localScore'],
      ...details(
        aishell.readme,
        '按使用指南安装 CUDA 和模型依赖，离线备齐数据与权重。前端处理和说话人分离另计。',
        'Prepare CUDA, dependencies, data and weights before offline runs. Budget separately for preprocessing and diarization.',
      ),
    },
    license: {
      name: 'CC BY-SA 4.0',
      policy: 'commercial',
      terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
      ...details(
        speechSet,
        'SLR159 标注 CC BY-SA 4.0。保留署名，分发改编内容需遵守相同方式共享条款。',
        'SLR159 specifies CC BY-SA 4.0. Provide attribution and respect share-alike conditions for distributed adaptations.',
      ),
    },
    paths: (p) =>
      [3.3, 3.58].map((count, i) => ({
        ...p,
        rows: [0, i + 1],
        scope: i
          ? ['Eval2 · 区分说话人', 'Eval2 · speaker attribution']
          : ['Eval1 · 转写', 'Eval1 · transcription'],
        volume: {
          count,
          unit: 'hour',
          ...details(
            speechSet,
            '按分发页音频时长统计，未乘以通道数。',
            'Use published recording hours without multiplying by channels.',
          ),
        },
      })),
    related: ['mac-slu', 'm2met', 'aishell-1'],
  }),
  entry(scrap, {
    id: 'scrapiq-bench',
    name: 'scrapiq-bench',
    alias: 'Scrapiq Web Fetch live URL to Markdown 网址转 Markdown 抓取漏文 空正文检查',
    org: 'NG PROJECT',
    country: ['FR'],
    region: [],
    langs: ['en'],
    domains: ['search', 'agents'],
    tasks: ['page-read', 'page-fetch', 'live-markdown', 'page-markdown'],
    target: 'product',
    access: ['self', 'online'],
    desc: [
      '从真实 URL 抓取并生成 Markdown，对照耗时、文本长度与空结果，附自有网址检查脚本。',
      'Fetch live URLs and convert to Markdown. Compare latency, output length and empty results. Includes a checker for your own URLs.',
    ],
    io: ['实时 URL → 响应与提取结果', 'Live URL → response and extracted content'],
    metric: [
      '对可访问页面比较延迟中位数、字符数及内容稳定性。HTTP 失败在主表外另列。',
      'Compare median latency, character counts and stability on reachable pages. HTTP failures are reported separately.',
    ],
    limit: [
      '小样本由参测工具作者维护。没有逐页金标，不执行 JavaScript，字符多不代表正文完整。',
      'Small study by a participating tool’s author. No page-level gold text or JavaScript execution. Length does not establish completeness.',
    ],
    requirements: [
      '依项目安装 Python 依赖并启动本地 Scrapiq 服务。访问真实站点，页面内容与耗时会变化。',
      'Install the Python dependencies and start the local Scrapiq service. The test uses live pages with variable content and latency.',
    ],
    links: {
      data: scrap.file('pages.py'),
      code: scrap.site,
      results: scrapReport,
      docs: scrap.readme,
      update: scrap.site + '/commit/cb27a635b875f3bd4c9863baa41cdef04df011fa',
    },
    partition: 'Set 1 / Set 2 · 2026-09-12 – 2026-09-13',
    partitionUrl: scrapReport,
    partitionNote: [
      '两组各 12 个网址，23 页响应成功。第一组的第二天复测不重复计页。',
      'Two sets of 12 URLs. 23 pages responded. The repeat of set 1 on the second day adds no unique pages.',
    ],
    maintenanceScope: 'method',
    maintenanceUrl: scrap.readme + '#L156-L175',
    updated: '2026-09-16',
    change: [
      '修正静默失败检测规则，区分请求受阻与抓取成功但抽取为空。',
      'Corrected the silent-failure detector to separate blocked requests from empty extractions after a successful fetch.',
    ],
    maintenance: [
      '固定两组网址和更正后的检测口径，实时网页内容随时间变化。',
      'Pin the two URL sets and the corrected detection rule. Live content remains variable.',
    ],
    references: [{ label: ['作者所在地', 'Publisher location'], url: 'https://github.com/NG-PR0JECT' }],
    accessUrl: scrap.readme,
    availability: [
      materials(scrap.file('pages.py'), ['网址列表', 'URL lists'], { questions: 'open', answers: 'unknown' }),
      materials(scrap.file('detect_silent.py'), ['抓取与空结果检查', 'Fetch and empty-result checks'], {
        code: 'open',
        scorer: 'open',
      }),
      materials(scrapReport, ['分次记录', 'Per-run outcomes'], { results: 'open' }),
    ],
    uses: [
      evidence(
        'Scrapiq',
        'NG PROJECT',
        scrapReport,
        ['作者测量自托管接口的输出与耗时。', 'The author measures the self-hosted API output and latency.'],
        {
          kind: 'vendor',
          objectType: 'api',
          date: '2026-09-13',
          version: 'v0.1.0',
          benchmarkVersion: 'Set 1 / Set 2',
        },
      ),
      evidence(
        'MarkItDown',
        'NG PROJECT',
        scrapReport,
        ['独立对照工具，同批页面结果。', 'Comparison tool on the same URLs.'],
        { objectType: 'product', date: '2026-09-13', benchmarkVersion: 'Set 1 / Set 2' },
      ),
    ],
    scope: ['两组网址 · 实时访问', 'Two URL sets · live web'],
    runtime: {
      flags: ['rules', 'api', 'localScore'],
      ...details(
        scrap.file('bench.py'),
        '比较工具时每页每工具重复两次。只检查空结果可使用独立脚本。',
        'Two calls per tool and page in the comparison. Use the separate checker for empty responses.',
        scrap.file('detect_silent.py'),
      ),
    },
    volume: {
      count: 24,
      unit: 'page',
      ...details(
        scrap.file('pages.py'),
        '24 个目标含一个历史请求失败项。首组跨日复测会增加请求次数。',
        '24 targets including one failed historical fetch. Repeating the first set adds requests.',
        scrapReport,
      ),
    },
    license: {
      name: 'Publisher pages',
      policy: 'upstream',
      ...details(
        scrap.file('pages.py'),
        '原站内容适用各自条款。先确认可访问、保存与复用范围。',
        'Review each source site’s terms for access, storage and reuse.',
      ),
    },
    related: ['trace-fetch', 'webmainbench', 'page2ai'],
  }),
  entry(null, {
    regionNote: [
      '原论文列出中国民法典合同编等规定，并说明如何匹配合同条款。',
      'The paper lists provisions from the contract section of the Civil Code of China and explains how clauses are matched.',
    ],
    regionUrl: provPaper,
    id: 'provbench',
    name: 'ProvBench',
    alias: 'ProvData 中文合同审核 合同法条推荐 条款冲突检测',
    org: 'Xidian University · China University of Petroleum (East China) · Hangzhou City University · HUST · UIC et al.',
    country: ['CN', 'US'],
    region: ['CN'],
    langs: ['zh'],
    domains: ['industry', 'search'],
    tasks: ['law', 'contract', 'provisions'],
    target: 'model',
    access: ['reference'],
    desc: [
      '给出中文合同条款，推荐相关法律规定并检查可能的冲突。',
      'Recommend legal provisions for a Chinese contract clause and detect potential contradictions.',
    ],
    io: [
      '合同条款与候选法条 → 相关条文列表及蕴含或冲突判断',
      'Contract clause and candidate provisions → recommendations and entailment or contradiction labels',
    ],
    metric: [
      '推荐看 R@1、3、5 和 Top-3 EM，冲突检测另看准确率与 F1。',
      'Review recall at 1, 3 and 5 and top-three exact match. Contradiction detection uses accuracy and F1.',
    ],
    limit: [
      '只能参考论文协议与结果。此任务不会直接决定合同的有效性。',
      'Only the paper protocol and results are confirmed. The task cannot establish contract validity.',
    ],
    requirements: [
      '原文首页列出的代码仓库在本次核对时无法访问，暂不提供自测入口。',
      'The repository linked on page 1 was unavailable at review. A self-test route is unverified.',
    ],
    links: { paper: provPaper, source: 'https://aclanthology.org/2025.acl-long.312/' },
    snapshotRef: { kind: 'paper', ref: 'ACL 2025 · Table 2', url: provPaper + '#page=4' },
    partition: 'ProvData · test',
    partitionUrl: provPaper + '#page=4',
    partitionNote: [
      '表 2 列出 3,550 条合同条款，其中测试 448 条。一条条款可能关联多条法律规定。',
      'Table 2 counts 3,550 contract clauses, 448 in the test split. A clause can be linked to several provisions.',
    ],
    status: 'review',
    maintenanceScope: 'access',
    maintenanceUrl: provPaper + '#page=1',
    maintenance: [
      '论文所列项目路径返回 404。完整题库及脚本待复核，无法据此推断团队已停更。',
      'The linked project path returned 404. Distribution and scripts need review. Maintenance of the project remains uncertain.',
    ],
    accessUrl: provPaper,
    availability: [
      materials(provPaper, ['论文实验', 'Published experiments'], {
        questions: 'unknown',
        answers: 'unknown',
        code: 'unknown',
        scorer: 'unknown',
        results: 'open',
      }),
    ],
    uses: [
      evidence(
        'BM25',
        'ProvBench authors',
        provPaper + '#page=7',
        ['表 5 以 BM25 为零样本法条检索基线。', 'Table 5 includes the BM25 zero-shot provision baseline.'],
        { date: '2025-07', benchmarkVersion: 'ProvData · test' },
      ),
    ],
    scope: ['论文测试分区', 'Reported test split'],
    runtime: {
      flags: ['rules'],
      ...details(
        provPaper + '#page=6',
        '第 5 节分开定义法条推荐与冲突检测。训练配置不等同于推理最低要求。',
        'Section 5 defines recommendation and conflict detection separately. Training hardware does not establish inference minimums.',
      ),
    },
    volume: {
      count: 448,
      unit: 'item',
      ...details(
        provPaper + '#page=4',
        '按测试条款计，未将关联标注对重复算成条款。',
        'Count test clauses, without double counting associated pairs.',
      ),
    },
    license: {
      policy: 'upstream',
      name: 'ProvData · contract sources',
      url: 'https://aclanthology.org/2025.acl-long.312.pdf#page=3',
      note: [
        '原文来自网上合同和市场监管总局合同示范文本库等来源。另有人工标注及扩写。论文未给出涵盖这批原文和派生条款的统一再发布许可。',
        'Sources include web contracts and the market regulator’s model contract library. Clauses were also labeled and expanded. The paper does not establish a blanket right to republish all source and derived clauses.',
      ],
      extra: 'https://aclanthology.org/2025.acl-long.312.pdf#page=4',
      checked: '2026-12-17',
    },
    related: ['cuad', 'lawbench', 'lecard-v2'],

    inspection: {
      kind: 'access',
      note: [
        '论文首页脚注 1 指向 labpaper/ProvBench。项目页和仓库元数据查询均返回 404。论文仍可查到分区说明和 448 条测试条款，暂无可核实的公开题包。',
        'Footnote 1 points to labpaper/ProvBench. Both the project URL and repository metadata returned 404. The paper still documents 448 test clauses. No public task archive was verified.',
      ],
      checked: '2026-12-17',
      url: 'https://aclanthology.org/2025.acl-long.312.pdf#page=1',
      extra: 'https://aclanthology.org/2025.acl-long.312/',
    },
  }),
  entry(cfqa, {
    regionNote: [
      '论文说明问答材料来自中国上市公司的年报。',
      'The paper identifies annual reports from Chinese listed companies as the source documents.',
    ],
    regionUrl: cfArticle,
    id: 'cfqa',
    name: 'CFQA',
    alias: 'Chinese Financial Question Answering 中文上市公司年报问答',
    org: 'Guangxi University of Finance and Economics · Johns Hopkins University · Queen’s University Belfast',
    country: ['CN', 'US', 'GB'],
    region: ['CN'],
    langs: ['zh'],
    domains: ['industry', 'search'],
    tasks: ['finance', 'financial-reports', 'financial-evidence', 'qa'],
    target: 'model',
    access: ['self', 'online', 'partial'],
    desc: [
      '从中国上市公司年报回答投资者的中文问题，可按公司或年份检验泛化。',
      'Answer Chinese investor questions from listed companies’ annual reports. Evaluate transfer to new companies or years.',
    ],
    io: [
      '问题与年报 → 回答，对照答案及 PDF 页码',
      'Question and annual report → answer, checked against reference text and PDF page index',
    ],
    metric: [
      '官方脚本统计模型裁判判对的比例。参考页码可复查证据位置，单独命中页面不计作答对。',
      'The script reports model-judged answer accuracy. Reference pages help inspect evidence. Page hits alone do not establish correct answers.',
    ],
    limit: [
      '需要另取原始年报。公司切分和年份切分是同库的两种实验，不能合并统计。',
      'Get original filings separately. Company and year splits are separate experiments over the same collection.',
    ],
    requirements: [
      '按股票代码和年份准备公开年报。Python 3.10 及以上，按脚本准备预测 JSON 和模型判分 API。',
      'Obtain filings by stock code and year. Prepare predictions in JSON and a judge API for the Python 3.10+ runner.',
    ],
    links: {
      paper: cfArticle,
      code: cfqa.site,
      data: cfqa.tree('dataset'),
      docs: cfqa.readme,
      update: cfqa.site + '/commit/61c9ec3c4335d0411a1735cd228af8b3ead114fc',
    },
    partition: 'Company / Year · test',
    partitionUrl: cfqa.tree('dataset'),
    partitionNote: [
      '两个测试文件实查分别为 2,100 和 2,084 问。证据页从 1 开始按 PDF 顺序计。',
      'The test files contain 2,100 and 2,084 questions respectively. Reference indices are one-based PDF pages.',
    ],
    maintenanceScope: 'data',
    maintenanceUrl: cfqa.tree('dataset'),
    updated: '2026-04-06',
    change: [
      '公开提交加入按公司和年份划分的题目、答案和评价程序。',
      'The public commit added questions, answers and evaluation code for company and year splits.',
    ],
    maintenance: [
      '依据发布提交锁定两种切分，论文发表时间与数据公开时间分开。',
      'Pins both splits to the data release commit. Publication of the paper is a separate event.',
    ],
    accessUrl: cfqa.readme,
    availability: [
      materials(
        cfqa.tree('dataset/split_by_company'),
        ['公司切分 · 问题、答案与页码', 'Company split · items, answers and pages'],
        { questions: 'open', answers: 'open' },
      ),
      materials(
        cfqa.tree('dataset/split_by_year'),
        ['年份切分 · 问题、答案与页码', 'Year split · items, answers and pages'],
        { questions: 'open', answers: 'open' },
      ),
      materials(cfqa.file('evaluation.py'), ['判分程序', 'Scoring code'], { code: 'open', scorer: 'open' }),
    ],
    uses: [
      evidence(
        'ChatPDF',
        'CFQA authors',
        'https://link.springer.com/content/pdf/10.1140/epjds/s13688-025-00601-6.pdf#page=16',
        [
          '表 6 分公司与年份报告自动及人工内容分。',
          'Table 6 reports automatic and human content scores for both splits.',
        ],
        { date: '2025-12-18', objectType: 'product', benchmarkVersion: 'CFQA · CBS / YBS' },
      ),
    ],
    scope: ['中文年报问答', 'Chinese filing questions'],
    runtime: {
      flags: ['api', 'judge'],
      ...details(
        cfqa.file('evaluation.py'),
        '使用作者支持的 OpenAI 或 DeepSeek 评审接口，分别计算检索、生成和判分开销。',
        'Use an OpenAI or DeepSeek judge as documented. Account separately for retrieval, generation and grading.',
      ),
    },
    license: {
      name: 'CFQA · source filings',
      policy: 'upstream',
      ...details(
        cfqa.readme,
        '项目列出 MIT，原始年报需自行取得并另查许可。',
        'The project lists MIT. Obtain filings separately and check their reuse terms.',
      ),
    },
    paths: (p) =>
      ['company', 'year'].map((key, i) => ({
        ...p,
        scope: i ? ['年份切分 · 测试', 'Year split · test'] : ['公司切分 · 测试', 'Company split · test'],
        rows: [i, 2],
        volume: {
          count: i ? 2084 : 2100,
          unit: 'item',
          ...details(
            cfqa.file('dataset/split_by_' + key + '/split_by_' + key + '_test.json'),
            '按该文件问题条数统计。',
            'Number of questions in this test file.',
          ),
        },
      })),
    related: ['financebench', 'cfbenchmark', 'tat-qa'],
  }),
  entry(scrbench, {
    id: 'scraping-bench',
    name: 'scraping-bench · Scrape',
    alias: 'OpenCore scraping bench v2 Web Fetch ReadPage URL JS rendering rendered field 抓取 动态网页',
    org: 'OpenCore',
    country: ['US'],
    reviewSource: 'https://github.com/opencoredev',
    region: [],
    langs: ['en'],
    domains: ['search', 'agents'],
    tasks: ['page-read', 'page-fetch', 'js-page', 'page-coverage'],
    target: 'product',
    access: ['self', 'online', 'partial'],
    version: 'v2 · Scrape',
    versionScope: 'corpus',
    versionUrl: scrbench.readme,
    desc: [
      '给助手一个 URL，核对抓到的内容有没有答案，再看助手能否读对字段。含等待 JavaScript 加载的测试页。',
      'Give an agent a URL. Check for the answer in the fetched text, then score the field the agent reads. Includes JavaScript-loaded fixtures.',
    ],
    io: ['网址和字段要求 → 抓取结果和 JSON 答案', 'URL and field request → fetched text and JSON answer'],
    metric: [
      '分别看返回内容命中、正文覆盖率和助手答对率。v2 的助手每题最多读取 256,000 字节工具文本。',
      'Report answer presence, text coverage and agent success separately. The v2 agent can read up to 256,000 tool-text bytes per task.',
    ],
    limit: [
      '核心集只有两题检查动态字段，无法代表所有动态站点。原始响应与回放缓存未公开。',
      'Only two core tasks check JavaScript fields. Dynamic sites vary. Raw responses and replay cache are private.',
    ],
    requirements: [
      'Node 24、供应商凭证与兼容的对话模型接口。可另行采集，复算原始回放需要未公开的缓存。',
      'Node 24, provider credentials and a compatible chat endpoint. New runs are possible. Exact historical replays need private caches.',
    ],
    links: {
      docs: scrMeasure,
      code: scrbench.site,
      data: scrCase,
      results: scrReport,
      license: scrbench.file('LICENSE'),
    },
    partition: 'v2 · 40 core tasks / 37 sites',
    partitionUrl: scrRows,
    partitionNote: [
      '核对核心集 40 题。文档标题 35、包版本 3、动态字段 2。10 家工具的 400 条结果按题目去重。',
      '40 core prompts across ten providers and 400 result rows. 35 headings, three package versions, two dynamically loaded fields.',
    ],
    maintenanceScope: 'release',
    maintenanceUrl: scrbench.file('results/measure-v2-string/README.md'),
    maintenance: [
      '固定使用 v2 的题目与重算口径。新站的其他期次、搜索和爬站任务分开看。',
      'This snapshot uses the frozen v2 tasks and revised measurements. Separate newer editions, search and crawl.',
    ],
    accessUrl: scrbench.readme + '#run-it',
    availability: [
      materials(scrCase, ['v2 抓取任务与期望字段', 'v2 scrape tasks and expected fields'], {
        questions: 'open',
        answers: 'open',
      }),
      materials(scrbench.readme + '#whats-here', ['执行与回放', 'Runs and replays'], {
        code: 'open',
        scorer: 'open',
        results: 'partial',
      }),
    ],
    uses: ['Firecrawl', 'Jina Reader', 'Context.dev'].map((name) =>
      evidence(
        name,
        'OpenCore',
        scrReport,
        [
          'Scrape 核心集的原始分项。这里只记录第三方覆盖。',
          'Scrape core results, recorded as third-party coverage.',
        ],
        { objectType: 'product', benchmarkVersion: 'v2 · Scrape' },
      ),
    ),
    scope: ['v2 · 重新采集', 'v2 · fresh collection'],
    runtime: {
      flags: ['api', 'rules', 'tools'],
      ...details(
        scrMeasure,
        '同一助手、提示和限制下更换服务。判分比对字段，生成答案和调用工具另计费。',
        'Keep the agent, prompt and limits fixed. Check fields by rule. Account for both agent and provider charges.',
        scrbench.readme + '#run-it',
      ),
    },
    volume: {
      count: 40,
      unit: 'item',
      ...details(
        scrRows,
        '每家工具 40 个任务，不能把多家结果相加当成独立题数。',
        '40 tasks per provider. Repeated prompts are not extra tasks.',
      ),
    },
    license: {
      policy: 'commercial',
      name: 'MIT',
      url: 'https://github.com/opencoredev/scraping-bench/blob/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/README.md#L111-L113',
      note: [
        '项目明确允许按 MIT 复用任务、评分器、运行框架与结果行。保留版权和许可文本。另核实时访问各站点、转发网页内容和调用付费服务的条件。',
        'The project explicitly covers tasks, grader, harness and result rows under MIT. Retain copyright and license notices. Check live target access, page redistribution and paid service terms separately.',
      ],
      extra:
        'https://github.com/opencoredev/scraping-bench/blob/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/results/wb-v2-corrected/tasks/scrape.json',
      terms:
        'https://github.com/opencoredev/scraping-bench/blob/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/LICENSE',
      checked: '2026-12-17',
    },
    related: ['trace-fetch', 'scrapiq-bench', 'webmainbench'],
  }),
  entry(fat, {
    id: 'fatigueview',
    name: 'FatigueView',
    alias: 'Fatigue View DMS 疲劳驾驶检测 困倦 眨眼 打哈欠 Driver drowsiness',
    org: 'Soochow University · Horizon Robotics · Heriot-Watt University Malaysia',
    country: ['CN', 'MY'],
    region: [],
    langs: [],
    nonverbal: true,
    domains: ['industry', 'vision'],
    tasks: ['cockpit', 'dms', 'drowsiness', 'video'],
    target: 'model',
    access: ['partial', 'reference'],
    desc: [
      '从车内多机位视频判断驾驶员是否困倦，另有打哈欠等视觉信号的子任务。',
      'Detect drowsiness from multiple in-cabin cameras. Visual signs such as yawns also have separate tasks.',
    ],
    io: ['车内视频片段 → 困倦状态或动作标签', 'In-cabin video clip → drowsiness or action labels'],
    metric: [
      '按任务和相机位置分别看准确率、精确率、召回率。打哈欠与困倦状态分开评。',
      'Compare accuracy, precision and recall by task and camera. Score yawning separately from drowsiness.',
    ],
    limit: [
      '原始视频与全量标签的取得条件仍需核实。结果无法证明实车预警系统的安全性。',
      'Verify access to recordings and complete annotations. Scores do not establish the safety of a real driver alert system.',
    ],
    requirements: [
      '先查项目的数据许可与分发说明。需按相机准备视频、标签、模型权重及 PyTorch 环境。',
      'Check distribution terms, then prepare per-camera video, labels, model weights and a PyTorch environment.',
    ],
    links: { paper: fatPaper, docs: fat.readme, code: fat.site, data: fatGuide, update: fatGuide + '#news' },
    partition: 'Drowsiness · Yawning',
    partitionUrl: fatGuide,
    partitionNote: [
      '论文第 IV 节列出训练和测试时长。仓库只确认了打哈欠标签样例，完整视频外链未验证。',
      'The paper separates training and testing durations. Yawn annotation files are visible in the repository. Full video distribution is unverified.',
    ],
    maintenanceScope: 'access',
    maintenanceUrl: fatGuide,
    status: 'review',
    updated: '2023-04-08',
    change: ['项目宣布发布打哈欠标注。', 'The project announced the yawning annotations.'],
    maintenance: [
      '数据页列出已发布及待发布的标注。各分项可用范围需另查。',
      'The data page lists published and pending annotations. Check availability for each task.',
    ],
    accessUrl: fatGuide,
    availability: [
      materials(fatGuide, ['视频与标注', 'Video and annotations'], {
        questions: 'unknown',
        answers: 'partial',
      }),
      materials(fat.tree('Drowsiness-DDDNet'), ['基线与评估脚本', 'Baseline and evaluation scripts'], {
        code: 'open',
        scorer: 'open',
      }),
    ],
    uses: [
      evidence('DDDNet', 'FatigueView authors', fatPaper, [
        '论文困倦检测基线，使用作者的复现版本。',
        'Drowsiness experiments with the authors’ reimplementation.',
      ]),
    ],
    scope: ['视觉困倦检测 · 论文实验', 'Visual drowsiness · published study'],
    runtime: {
      flags: ['rules'],
      ...details(
        fat.file('Drowsiness-DDDNet/eval.py'),
        '脚本按相机读取预测，需自行准备模型和数据。',
        'The script evaluates each camera separately. Supply the model and data.',
      ),
    },
    volume: {
      count: 729,
      unit: 'hour',
      ...details(
        fatPaper,
        '论文所述测试部分时长，不能作为当前可下载时长。',
        'Test footage in the study. Current downloadable duration is unverified.',
      ),
    },
    license: {
      policy: 'unverified',
      name: 'FatigueView',
      url: 'https://github.com/FatigueView/fatigueview/blob/2c7ddbf3bf9627ca7ab1b1088fa45c988c30ff8e/README.md#L1-L4',
      note: [
        '维护者明确说后续标注将随许可审批陆续发布。当前列出视频与打哈欠标注。未找到允许转发人脸视频、其他标注或进行商业评测的统一数据许可。',
        'The authors tie further annotations to license approvals. Videos and yawning labels are listed. No blanket permission for sharing facial video, other labels or commercial evaluation was verified.',
      ],
      extra:
        'https://github.com/FatigueView/fatigueview/blob/2c7ddbf3bf9627ca7ab1b1088fa45c988c30ff8e/dataset/README.md#L1-L10',
      checked: '2026-12-17',
    },
    related: ['drive-act', 'intellicockpitbench'],

    inspection: {
      kind: 'access',
      note: [
        '按目录核对，打哈欠标注在训练和测试目录各有 10 个 JSON。发布清单中眨眼标注仍未勾选。没有据此确认全部视频和其他特征都可取得。',
        'The yawning folders list 10 JSON files each for training and testing. Blinking remains unchecked in the release list. Availability of all videos and remaining features is unconfirmed.',
      ],
      checked: '2026-12-17',
      url: 'https://github.com/FatigueView/fatigueview/tree/2c7ddbf3bf9627ca7ab1b1088fa45c988c30ff8e/dataset/yawning',
      extra:
        'https://github.com/FatigueView/fatigueview/blob/2c7ddbf3bf9627ca7ab1b1088fa45c988c30ff8e/dataset/README.md#L1-L10',
    },
  }),
  entry(zhi, {
    regionNote: [
      '项目的数据说明引用《民法典》第 470 条，介绍如何设计合同风险维度。',
      'The data card explains how Article 470 of the Civil Code of China informed the contract risk categories.',
    ],
    regionUrl: zhiTerms,
    id: 'zhifa-bench',
    name: 'ZhiFa-Bench',
    alias: '智法AI 智法评测 中文合同审查 合同风险检测与修订 ZhiFa LegalEval',
    org: 'ZhiFa AI · jimmybai666 (code) · baibaidelaobai (data)',
    country: ['CN'],
    reviewSource: 'https://github.com/jimmybai666',
    region: ['CN'],
    langs: ['zh'],
    domains: ['industry'],
    tasks: ['law', 'contract', 'contract-risk', 'contract-correction'],
    target: 'product',
    access: ['self'],
    desc: [
      '在中文合同里找错、识别法律风险并提出修订建议。目录聚焦合同审查，原项目还包含问答与案情预测。',
      'Correct clauses, detect risks and propose revisions in Chinese contracts. This entry covers contract review. The project also includes legal QA and case prediction.',
    ],
    io: [
      '单条条款或完整合同 → 纠错、风险项或修订建议',
      'Clause or contract → corrections, risks or proposed revisions',
    ],
    metric: [
      '条款纠错用 F0.5。风险检测、修订建议各有一份量规，分标准、难例和反例报告。',
      'Use F0.5 for clause correction. Grade risks and revisions against separate rubrics. Report standard, challenge and adversarial splits separately.',
    ],
    limit: [
      '合同来自模板与构造场景。反例用于检查误报。高分无法保证真实合同审查质量。',
      'The contracts use templates and constructed scenarios. Negative cases test false alarms. Real review quality requires additional validation.',
    ],
    requirements: [
      '按项目环境配置 Python 依赖和模型接口。纠错有本地计分程序，另外两项需配置模型裁判。',
      'Install the Python dependencies and configure model endpoints. Correction scores are local. The other two tasks use a judge model.',
    ],
    links: {
      data: zhiData,
      code: zhi.site,
      docs: zhi.readme,
      results: zhi.readme + '#L475-L486',
      update: zhi.site + '/commit/c88ab71666a4f153699939947b4be353d796fc40',
    },
    partition: 'Contract_Review · standard / challenge / adversarial',
    partitionUrl: zhiContract,
    partitionNote: [
      '条款纠错 200 条。120 份合同分为 80、20、20 份，每份分别配风险检测和修订建议量规。',
      '200 correction items. The 120 contracts split 80/20/20. Each has separate detection and revision rubrics.',
    ],
    maintenanceScope: 'tool',
    maintenanceUrl: zhi.readme,
    status: 'active',
    updated: '2026-09-11',
    change: [
      '提交法律评测框架、批处理脚本与计分程序。',
      'Added the legal evaluation framework, batch scripts and grading code.',
    ],
    maintenance: [
      '更新日期对应评测代码提交。另以固定数据版本核对合同样本。',
      'Revision refers to the evaluation software. A separate data snapshot pins the contract files.',
    ],
    accessUrl: zhiContract,
    availability: [
      materials(
        zhiData +
          '/blob/1e98e27e797c81e2db560e28aceaeca9d7c4320d/Contract_Review/clause_correction/standard.json',
        ['纠错标准集', 'Correction set'],
        { questions: 'open', answers: 'open' },
      ),
      materials(
        zhiContract + '/contract_risk_detection_and_revision',
        ['合同与两类量规', 'Contracts and both rubrics'],
        { questions: 'open', answers: 'open' },
      ),
      materials(zhi.tree('zhifa_eval/scorers'), ['客观与主观评分', 'Objective and rubric scorers'], {
        code: 'open',
        scorer: 'open',
        results: 'open',
      }),
    ],
    uses: [
      evidence(
        '智法AI',
        'ZhiFa AI',
        zhi.readme + '#L475-L486',
        [
          '框架报告列出自有产品的三项合同审查结果。日期按该报告的提交。',
          'The developer reports three contract review tasks for its own product. Date of the report commit.',
        ],
        { kind: 'vendor', date: '2026-09-11', objectType: 'product' },
      ),
    ],
    license: {
      name: 'CC BY-NC 4.0',
      policy: 'research',
      ...details(
        zhiTerms,
        '数据卡注明仅供学术研究和教育。上游来源条款另查。README 提及代码 MIT，未在该提交查到独立许可文件。',
        'The card limits use to academic research and education. Check upstream terms. The code README mentions MIT but a standalone license file was not found at this commit.',
        zhi.readme,
      ),
    },
    paths: (p) => [
      {
        ...p,
        rows: [0, 2],
        scope: ['条款纠错', 'Clause correction'],
        task: 'contract-correction',
        runtime: {
          flags: ['rules', 'localScore'],
          ...details(
            zhi.file('zhifa_eval/scorers/objective/metrics.py'),
            '对照参考答案计算纠错分数。模型推理另计。',
            'Compute correction scores against the references. Budget model inference separately.',
          ),
        },
        volume: {
          count: 200,
          unit: 'item',
          ...details(
            zhiContract + '/clause_correction',
            '按标准集文件的 JSON 条目计。',
            'Counted JSON entries in the standard file.',
          ),
        },
      },
      {
        ...p,
        rows: [1, 2],
        scope: ['风险检测与修订建议', 'Risk detection and revision'],
        task: 'contract-risk',
        runtime: {
          flags: ['judge', 'api'],
          ...details(
            zhi.file('scripts/run_subjective_eval.py'),
            '分别调用推理模型与评分模型，费用按请求和用量核算。',
            'Account for inference and grading calls separately.',
          ),
        },
        volume: {
          count: 120,
          unit: 'document',
          ...details(
            zhiContract + '/contract_risk_detection_and_revision',
            '同一批合同评两个任务，只统计一次。',
            'Both tasks use the same documents, counted once.',
          ),
        },
      },
    ],
    related: ['provbench', 'cuad', 'contractnli', 'lawbench'],
  }),
  entry(stock, {
    regionNote: [
      '论文从道琼斯工业平均指数成分股中选取交易标的。',
      'The study selects US stocks from the Dow Jones Industrial Average.',
    ],
    regionUrl: stockPaper,
    id: 'stockbench',
    name: 'StockBench',
    alias: 'Stock Bench 股票交易 模拟交易 金融智能体 US equities portfolio',
    org: 'Tsinghua University · Beijing University of Posts and Telecommunications',
    country: ['CN'],
    region: ['US'],
    langs: ['en'],
    domains: ['industry', 'agents'],
    tasks: ['finance', 'stock-agent'],
    target: 'agent',
    access: ['self'],
    paperDate: '2025-10-02',
    desc: [
      '让金融智能体按日读取历史行情、新闻和持仓，再做美股模拟交易。',
      'Simulate daily US equity decisions by an agent using historical prices, news and holdings.',
    ],
    io: [
      '市场历史与账户状态 → 每日决策与组合净值',
      'Market history and account state → daily decisions and portfolio value',
    ],
    metric: [
      '对照被动持有基线，分别看最终收益率、最大回撤及 Sortino 比率。',
      'Compare final return, maximum drawdown and Sortino ratio with a passive baseline.',
    ],
    limit: [
      '历史窗口很短。不能外推未来收益，亦不能用交易收益判断策略代码是否按要求实现。',
      'This is a short historical window. Returns neither predict future performance nor verify code correctness.',
    ],
    requirements: [
      'Python 3.11、依赖、模型服务与历史缓存。换股票或日期需另查行情授权与接口。',
      'Use Python 3.11, dependencies, model access and cached market data. Other tickers or dates can require additional data permissions and APIs.',
    ],
    links: {
      code: stock.site,
      docs: stock.readme,
      paper: 'https://arxiv.org/abs/2510.02209',
      data: stock.tree('storage'),
      results: stockPaper + '#page=6',
    },
    partition: 'DJIA · 2025-03-03 – 2025-06-30',
    partitionUrl: stockPaper + '#page=5',
    partitionNote: [
      '论文第 3.1 节固定 20 只股票、82 个交易日。切换模型或窗口需重报配置。',
      'The experiment fixes 20 stocks across 82 trading days. Document model and window changes.',
    ],
    maintenanceScope: 'release',
    maintenanceUrl: stockPaper + '#page=5',
    maintenance: [
      '按论文第一版的历史窗口登记。说明文件修订不计入评测更新。',
      'The v1 study specifies the historical window. Documentation edits are excluded from revisions.',
    ],
    accessUrl: stock.readme,
    availability: [
      materials(stock.tree('storage'), ['历史缓存', 'Historical cache'], {
        questions: 'open',
        answers: 'unknown',
      }),
      materials(stock.file('stockbench/backtest/metrics.py'), ['回测与指标', 'Simulation and metrics'], {
        code: 'open',
        scorer: 'open',
        results: 'open',
      }),
    ],
    uses: [
      evidence(
        'DeepSeek-V3.1',
        'StockBench authors',
        stockPaper + '#page=6',
        [
          '主实验表报告模型驱动的交易智能体表现。',
          'The main results compare agents using the listed models.',
        ],
        { date: '2025-10-02', benchmarkVersion: 'arXiv v1' },
      ),
    ],
    scope: ['论文美股窗口', 'US equities study'],
    runtime: {
      flags: ['simulation', 'api'],
      ...details(
        stock.file('scripts/run_benchmark.sh'),
        '模型按每日流程调用。缓存缺失时另需数据接口，费用未统一披露。',
        'Account for model calls and data access on cache misses. No fixed cost is documented.',
        stock.readme,
      ),
    },
    volume: {
      count: 82,
      unit: 'step',
      ...details(
        stockPaper + '#page=5',
        '按一个配置的交易日计，一日可有多次模型调用。',
        'One step per trading day for one configuration. Each step can involve multiple model calls.',
      ),
    },
    license: {
      policy: 'research',
      name: 'Academic and noncommercial research',
      url: 'https://arxiv.org/pdf/2510.02209v1#page=13',
      note: [
        '论文明确将 StockBench 限定为学术和非商业研究，并交代行情、基本面与新闻来源。仓库的 Apache 2.0 声明不能代替这些数据的使用条件。',
        'The paper expressly limits StockBench to academic and noncommercial research and identifies the sources of prices, fundamentals and news. The repository’s Apache 2.0 notice does not override those data terms.',
      ],
      extra:
        'https://github.com/ChenYXxxx/stockbench/blob/ce8b2b3483590646ad3b650ac8221f43f76fd091/README.md#L130-L132',
      checked: '2026-12-17',
    },
    related: ['backtestbench', 'finance-agent', 'finqa'],
  }),
  entry(backtest, {
    regionNote: [
      '论文说明行情来自中国三家证券交易所，题目用英文表述。',
      'The paper describes market data from three Chinese exchanges. The prompts are in English.',
    ],
    regionUrl: backPaper,
    id: 'backtestbench',
    name: 'BacktestBench',
    alias: 'Backtest Bench AutoBacktest 自动化金融量化策略回测 A股 Quantitative strategy implementation',
    org: 'Beijing Normal University et al.',
    country: ['CN'],
    region: ['CN'],
    langs: ['en'],
    domains: ['industry', 'code'],
    tasks: ['finance', 'backtesting'],
    target: 'model',
    access: ['self'],
    paperDate: '2026-05-18',
    desc: [
      '将英文量化策略应用到中国市场数据，检查指标计算、选股、参数和策略选择是否正确。',
      'Apply an English strategy description to Chinese market data. Verify metrics, ticker selection, parameters and strategy choice.',
    ],
    io: [
      '策略说明、行情表 → 代码、回测结果或选项',
      'Strategy and market tables → code, backtest results or choices',
    ],
    metric: [
      '分别看步骤和最终答案准确率。论文对数值结果采用绝对误差小于 0.001 的阈值。',
      'Report stage and final answer accuracy separately. The paper uses absolute error below 0.001 for numeric answers.',
    ],
    limit: [
      '评估策略实现的正确性。不能从答题准确率推断未来收益或投资适宜性。',
      'This tests implementation accuracy. It cannot establish future returns or suitability for investing.',
    ],
    requirements: [
      '需 Git LFS、Python 3.11、Docker、PostgreSQL 和模型接口。运行前检查脚本目录，生成的代码应隔离执行。',
      'Prepare Git LFS, Python 3.11, Docker, PostgreSQL and a model endpoint. Check paths first and isolate generated code.',
    ],
    links: {
      code: backtest.site,
      docs: backtest.readme,
      paper: 'https://arxiv.org/abs/2605.17937',
      data: backtest.tree('datasets'),
      results: backtest.readme + '#model-performance-on-backtestbench',
    },
    partition: 'datasets/test.json · 3,836',
    partitionUrl: backFile,
    partitionNote: [
      '测试文件有指标计算 2,152、选股 727、参数确认 536、策略选择 421。论文中的 18,246 是整库规模。英文描述中有个别中文片段。',
      'The file has 2,152 metric, 727 ticker, 536 parameter and 421 strategy tasks. The paper’s 18,246 refers to the whole collection. English prompts include isolated Chinese fragments.',
    ],
    maintenanceScope: 'tool',
    maintenanceUrl: backtest.file('run.sh'),
    status: 'review',
    maintenance: [
      '脚本引用 AutoQuant，公开目录为 AutoBacktest。需核对路径才能使用。README 补成绩未当作评测更新。',
      'The script points to AutoQuant while the published directory is AutoBacktest. Check paths first. Added result rows are excluded from revisions.',
    ],
    inspection: {
      kind: 'conflict',
      note: [
        'v1.0 和当前提交的差异仅在 README。启动脚本仍从 AutoQuant 进入首个阶段，三个程序实际都在 AutoBacktest 下。先检查工作路径及数据库，未实跑。',
        'Only README differs between v1.0 and this revision. The script starts in AutoQuant while all three programs live under AutoBacktest. Check working paths and database setup. No run was performed.',
      ],
      checked: '2026-12-17',
      url: 'https://github.com/jensenw1/BacktestBench/blob/4bacdfbe83b39616ebcecbbd0027b01a146a2f22/run.sh#L21-L34',
      extra:
        'https://github.com/jensenw1/BacktestBench/tree/4bacdfbe83b39616ebcecbbd0027b01a146a2f22/AutoBacktest',
    },
    accessUrl: backtest.readme,
    availability: [
      materials(backFile, ['公开测试文件与参考值', 'Public tests and references'], {
        questions: 'open',
        answers: 'open',
      }),
      materials(backtest.tree('AutoBacktest'), ['评测代码与指标', 'Evaluation code and metrics'], {
        code: 'open',
        scorer: 'open',
        results: 'open',
      }),
    ],
    uses: [
      evidence('Qwen3 Coder Plus', 'BacktestBench authors', backtest.readme + '#L13-L65', [
        '作者仓库结果表按合成任务报告，排除专家子集。',
        'The repository table covers synthetic tasks and excludes the expert split.',
      ]),
    ],
    scope: ['公开 test.json', 'Public test.json'],
    runtime: {
      flags: ['container', 'api', 'simulation'],
      ...details(
        backtest.readme + '#L70-L126',
        '按说明导入行情数据。各步骤可能单独调用模型，未披露统一价格。',
        'Import tables as documented. Each stage can make model calls. No fixed cost is disclosed.',
        backtest.file('run.sh'),
      ),
    },
    volume: {
      count: 3836,
      unit: 'item',
      ...details(
        backFile,
        '按 LFS 原文件逐项核对，每条均含参考答案字段。',
        'Counted in the Git LFS file. Each entry includes an answer field.',
        backPaper + '#page=6',
      ),
    },
    license: {
      policy: 'upstream',
      name: 'Elmleaf · market data',
      url: 'https://arxiv.org/pdf/2605.17937v1#page=2',
      note: [
        '论文 §2.1 将行情归于 Elmleaf。请分别核对原始行情、导入表及派生策略题的使用条件。公开的 test.json 未附整库商业转授权。',
        'Section 2.1 credits Elmleaf for market data. Check rights for market feeds, imported tables and derived strategy questions separately. Public test.json carries no blanket commercial grant.',
      ],
      extra: 'https://github.com/jensenw1/BacktestBench/tree/4bacdfbe83b39616ebcecbbd0027b01a146a2f22/tables',
      checked: '2026-12-17',
    },
    related: ['stockbench', 'tat-qa', 'finqa'],

    references: [
      {
        label: ['v1.0 至核对提交的差异', 'Changes since v1.0'],
        url: 'https://github.com/jensenw1/BacktestBench/compare/v1.0...4bacdfbe83b39616ebcecbbd0027b01a146a2f22',
      },
    ],
  }),
  entry(faith, {
    id: 'faith-finance',
    name: 'FAITH',
    alias: 'FAITH Finance Intrinsic Tabular Hallucinations in Finance 金融幻觉 财报数值补全',
    org: 'Asian Institute of Digital Finance · National University of Singapore',
    country: ['SG'],
    region: ['US'],
    langs: ['en'],
    regionUrl: faithPaper + '#page=4',
    regionNote: [
      '论文使用美国上市公司提交的 10-K 文件，含标普 500 样本。',
      'The paper uses US 10-K filings, including reports from S&P 500 companies.',
    ],
    domains: ['industry', 'factual'],
    tasks: ['finance', 'financial-hallucination', 'financial-reports', 'hallucinations'],
    target: 'model',
    access: ['self', 'offline'],
    paperDate: '2025-08-07',
    updated: '2025-10-24',
    change: [
      '公开主集、试验集、提示生成器和数值判分代码。',
      'Published main and pilot files, prompt generation and numeric grading code.',
    ],
    desc: [
      '把年报中的数字遮住，检查模型能否从表格恢复正确数值和单位。',
      'Hide numbers in annual reports and check whether the model recovers the values and units from tables.',
    ],
    io: [
      '表格、上下文与带空位的句子 → 数值和单位',
      'Tables, context and a masked sentence → number with unit',
    ],
    metric: [
      '对每个待填位置比较数值和单位，报告正确数占预测总数的比例。论文另做错因分析。',
      'Accuracy over masked spans after unit and number comparison. The paper separately analyzes error types.',
    ],
    limit: [
      '仅覆盖给定表格下的数值错误，无法衡量自由撰写研报时的所有幻觉。',
      'Covers numerical errors conditioned on supplied tables. It cannot measure all unsupported claims in free-form research reports.',
    ],
    requirements: [
      '下载主集，生成提示并保留每个 uid。填入模型回答后运行 Python 评分脚本。推理资源由模型决定。',
      'Download the main file, generate prompts and retain each uid. Grade model answers with Python. Inference cost depends on the model.',
    ],
    links: {
      code: faith.site,
      data: faithMain,
      paper: 'https://arxiv.org/abs/2508.05201',
      docs: faith.readme,
      update: faith.site + '/commit/dbeabd7db7a8fb20f7622ec01aa2a837a823fa39',
      results: faithPaper + '#page=6',
    },
    partition: 'main.json · 453 reports',
    partitionUrl: faithMain,
    partitionNote: [
      '按公开文件逐条核对 453 个公司标识对应 2,406 个填空。另有 9 份报告、300 个填空的试验集。',
      'The main file contains 453 distinct company identifiers and 2,406 masked spans. A separate pilot has 9 reports and 300 spans.',
    ],
    maintenanceScope: 'split',
    maintenanceUrl: faith.readme + '#dataset-statistics',
    maintenance: [
      '采用主集分区。后续站点和说明更新未计入数据变更。',
      'Uses the main split. Later site and documentation edits are excluded from the data history.',
    ],
    accessUrl: faith.readme + '#usage',
    availability: [
      materials(faith.readme, ['主集与数值评分', 'Main split and numeric scoring'], {
        questions: 'open',
        answers: 'open',
        scorer: 'open',
        code: 'open',
        results: 'open',
      }),
    ],
    uses: [
      evidence(
        'GPT-4.1',
        'FAITH authors',
        faithPaper + '#page=6',
        ['论文分组列出 GPT-4.1 的表现。', 'The results table breaks down GPT-4.1 performance by category.'],
        { date: '2025-08-07', benchmarkVersion: 'arXiv v1' },
      ),
    ],
    scope: ['年报数值填空', 'Filing value completion'],
    runtime: {
      flags: ['rules', 'localScore', 'cpuScore', 'format'],
      ...details(
        faithScore,
        '按 uid 读取 JSONL，使用 Python、PyYAML 和 Loguru 本地比较预测与参考值。',
        'The Python grader uses PyYAML and Loguru and matches JSONL predictions to answers by uid.',
        faith.file('src/formulate_prompt.py'),
      ),
    },
    volume: {
      count: 2406,
      unit: 'item',
      ...details(
        faithMain,
        '对主集每个 instances 元素生成一个预测。单价和统一预算未披露。',
        'Generate one prediction per instances entry in the main file. No fixed price is given.',
        faith.readme,
      ),
    },
    license: {
      policy: 'mixed',
      name: 'FAITH · Apache 2.0 / 10-K',
      url: 'https://github.com/ZHANG-MENGAO/FAITH/blob/8ee6f4f271759839a83afb5dda09d75c904a6c9f/README.md#L228-L230',
      note: [
        '数据集 README 指向 Apache 2.0。main.json 含公司 10-K 报告的表格与句子，另有模型标注。转发原文和标签前分别核实。#1 针对 pilot.json 的许可询问尚无答复。',
        'The dataset README points to Apache 2.0. main.json includes tables and sentences from 10-K filings as well as model labels. Check rights to excerpts and labels separately. Issue 1 on pilot.json remains unanswered.',
      ],
      extra:
        'https://github.com/ZHANG-MENGAO/FAITH/blob/8ee6f4f271759839a83afb5dda09d75c904a6c9f/README.md#L1-L10',
      terms: 'https://github.com/ZHANG-MENGAO/FAITH/blob/8ee6f4f271759839a83afb5dda09d75c904a6c9f/LICENSE',
      checked: '2026-12-17',
    },
    related: ['finqa', 'tat-qa', 'financebench'],

    references: [
      {
        label: ['先导文件 pilot.json 的许可询问', 'License question about pilot.json'],
        url: 'https://github.com/ZHANG-MENGAO/FAITH/issues/1',
      },
    ],
  }),
  entry(reglab, {
    id: 'legal-hallucinations',
    name: 'Legal Hallucinations',
    alias: 'Large Legal Fictions RegLab 美国法律幻觉 虚构判例',
    org: 'Stanford University · RegLab · Yale University',
    country: ['US'],
    region: ['US'],
    langs: ['en'],
    regionNote: [
      '论文从美国联邦最高法院、巡回上诉法院、地区法院三个层级抽取案件。',
      'The study samples US Supreme Court, courts of appeals and district court cases.',
    ],
    regionUrl: legalStudy + '#page=9',
    domains: ['industry', 'factual'],
    tasks: ['law', 'legal-hallucination', 'hallucinations'],
    target: 'model',
    access: ['partial', 'self'],
    paperDate: '2024-01-02',
    updated: '2024-06-04',
    change: [
      '发布可查的判例查询、模型回答和评分记录。',
      'Published the public case queries, model outputs and grade records.',
    ],
    desc: [
      '围绕美国联邦案件提问，检查模型是否编造判例、引文或案件事实。',
      'Probe fabricated cases, citations and assertions about US federal decisions.',
    ],
    io: [
      '案件问题或包含错误前提的问题 → 回答或拒答',
      'Case question or a false premise → response or abstention',
    ],
    metric: [
      '按任务核算幻觉率，区分有标准答案的核对与无标准答案的一致性分析。拒答另列。',
      'Report hallucination rates by task. Separate reference checks, consistency tests without an answer key and refusals.',
    ],
    limit: [
      '公开文件保留部分查询。模型回答相互一致仍可能同时出错。不能外推到其他法域。',
      'Some queries were held back. Consistent answers may still be wrong. The study concerns US federal law.',
    ],
    requirements: [
      '可检查已发布的回答。复跑需 Python 3.11+、上游材料和相应接口或本地后端，原模型今天的可用性待复核。',
      'Inspect released outputs directly. Re-running needs Python 3.11+, source files and the appropriate APIs or local backend. Historical model availability is unverified.',
    ],
    links: {
      paper: 'https://arxiv.org/abs/2401.01301',
      docs: reglab.readme,
      code: reglab.site,
      data: legalCard,
      results: legalArchive,
      update: legalCard + '/commit/607cd65928270a965154573efd168f7e21823e21',
    },
    partition: 'dataset.csv · zero_resource_dataset.csv',
    partitionUrl: legalFiles,
    partitionNote: [
      '两个公开 CSV 按有无参考答案区分。数据卡提到的保留样本不在所查公开清单内。',
      'The two public CSV files differ in reference availability. The checked listing does not include the reserved cases mentioned on the card.',
    ],
    maintenanceScope: 'data',
    maintenanceUrl: legalNotes,
    maintenance: [
      '保留论文配套数据快照。引用格式变更不计作方法更新。',
      'Uses the data release accompanying the paper. Citation edits are excluded from method changes.',
    ],
    accessUrl: reglab.readme,
    availability: [
      materials(legalNotes, ['公开样本', 'Public sample'], {
        questions: 'partial',
        answers: 'partial',
        results: 'open',
      }),
      materials(reglab.readme, ['复查代码', 'Replication code'], { code: 'open', scorer: 'open' }),
    ],
    uses: [
      evidence(
        'GPT-4',
        'Stanford RegLab',
        legalStudy,
        [
          '期刊论文与复查材料列出 GPT-4 的判例问答。',
          'The journal article and replication materials include GPT-4 case questions.',
        ],
        { date: '2024-06-26', benchmarkVersion: 'Journal of Legal Analysis 16 (2024)' },
      ),
    ],
    scope: ['论文的三层法院抽样', 'Original three court levels'],
    runtime: {
      flags: ['api', 'format'],
      ...details(
        reglab.readme,
        '选择对应任务脚本。作者说明完整查询受 API 限速影响，可能耗时数日。',
        'Choose the relevant task script. The authors warn that a full API run may take several days.',
        reglab.file('correctness_checks.py'),
      ),
    },
    volume: {
      count: 15000,
      unit: 'item',
      ...details(
        legalStudy + '#page=9',
        '论文每级法院抽 5,000 件。这是抽样规模，单个案件可能产生多次调用。',
        'The paper samples 5,000 cases per level. Multiple calls per case are possible.',
      ),
    },
    license: {
      name: 'Harvard Dataverse · CC BY 4.0',
      policy: 'mixed',
      ...details(
        replicationFiles,
        'Dataverse 复查材料标注 CC BY 4.0。上游判例、模型输出与 Hugging Face 文件需分别核对。',
        'Dataverse lists CC BY 4.0 for replication files. Check the case sources, model outputs and Hugging Face files separately.',
        legalNotes,
      ),
    },
    related: ['casehold', 'legalbench', 'law-citation-cn'],
  }),
  entry(citeCheck, {
    id: 'law-citation-cn',
    name: 'legal-hallucination-bench',
    alias: '中文法律引注幻觉基准 法条引用 存在性 时效 HVI',
    org: 'vickywu97',
    country: [],
    region: ['CN'],
    langs: ['zh'],
    domains: ['industry', 'factual'],
    countryNote: [
      '项目由个人账号发布，公开主页未核实发布方所在地。',
      'The individual publisher’s public profile does not establish its location.',
    ],
    countryUrl: 'https://github.com/vickywu97',
    regionNote: [
      '题库限定中国八部法律，包括增值税法、企业所得税法和个人所得税法。',
      'Questions reference eight laws of China, including the Value-Added Tax Law and the two income tax laws.',
    ],
    regionUrl: citeQ,
    tasks: ['law', 'legal-hallucination', 'law-citations', 'hallucinations'],
    target: 'model',
    access: ['self', 'offline'],
    version: 'questions.json v1.4',
    status: 'active',
    updated: '2026-09-08',
    change: [
      '在题库中增加三道条文级陷阱题，涉及条号、数字和失效法律。',
      'Added three traps for altered article numbers, changed figures and outdated laws.',
    ],
    desc: [
      '给定基准日，检查中文回答是否虚构法条、错引条号或援引失效规定。',
      'Check whether Chinese answers invent legal provisions, misquote article numbers or rely on laws invalid on the relevant date.',
    ],
    io: [
      '问题与适用日期 → 答案、逐条引注核对结果',
      'Question and date → answer and checks for each citation',
    ],
    metric: [
      'HVI 以明确条文引注为分母，统计未找到或引用已废止法律的比例。文字复述错误另计。',
      'HVI is the share of explicit statutory citations that are missing or repealed. Textual errors are reported separately.',
    ],
    limit: [
      '仅覆盖规定的八部法律。知识库遗漏会影响数字，公开旧成绩不能代表 29 题新版表现。',
      'Limited to eight laws. Missing entries in the reference files can affect scores. Earlier results cannot establish performance on the 29-question release.',
    ],
    requirements: [
      '按 questions.json 生成自己的答案，保存为 JSONL。可以用 Python 标准库离线检查，推理费用另计。',
      'Generate your own JSONL answers to questions.json. A local Python standard-library checker handles scoring. Model inference costs are separate.',
    ],
    links: {
      code: citeCheck.site,
      docs: citeCheck.readme,
      data: citeQ,
      results: citeHistory,
      update: citeCheck.site + '/commit/d21cf24c26257c91110504295fd65ba78744d66f',
    },
    partition: 'questions.json · v1.4',
    partitionUrl: citeQ,
    partitionNote: [
      '当前 v1.4 有 29 题。原报告提交时为 v1.2，逐题矩阵仅列 Q01 至 Q23。',
      'v1.4 has 29 questions. The report was committed with v1.2. Its question matrix goes only from Q01 to Q23.',
    ],
    maintenanceScope: 'data',
    maintenanceUrl:
      'https://github.com/vickywu97/legal-hallucination-bench/blob/e27576041e6d6308c3c3f801ed8f1cebb7e2f42c/CHANGELOG.md#L8-L21',
    maintenance: [
      '维护方在 2026-09-06 和 09-08 两次扩题，v1.4 新增条号、数字及失效法三种陷阱。维护证据限题库，公开成绩仍是旧版。',
      'The maintainer expanded the task set on 2026-09-06 and 2026-09-08. v1.4 adds article number, value and repealed law traps. This maintenance evidence applies to questions only. The published results are historical.',
    ],
    accessUrl: citeCheck.readme + '#L119-L163',
    availability: [
      materials(citeCheck.readme, ['题库与离线核验器', 'Questions and offline verifier'], {
        questions: 'open',
        answers: 'partial',
        scorer: 'open',
        code: 'open',
        results: 'partial',
      }),
    ],
    uses: [
      evidence(
        'Qwen-Max',
        'vickywu97',
        citeHistory,
        [
          '历史表的模型列及 Q01–Q23 明细。日期取自 README 第 5 节。',
          'The historical matrix lists Qwen-Max through Q23. The report date comes from README section 5.',
        ],
        { date: '2026-08-07', benchmarkVersion: 'Q01–Q23' },
      ),
    ],
    scope: ['中文法条引注核验', 'Chinese statutory citation checks'],
    runtime: {
      flags: ['rules', 'cpuScore', 'localScore', 'format'],
      ...details(
        citeCheck.readme + '#L119-L163',
        '导入答案后可离线批量检查。演示输出单独保留。',
        'Import answers for offline batch checks. Keep demo outputs separate.',
        citeCheck.file('benchmark/verify.py'),
      ),
    },
    volume: {
      count: 29,
      unit: 'item',
      ...details(
        citeQ,
        '按文件中 questions 数组计数。引注总数随回答变化。',
        'Counts questions in the supplied file. The number of citations depends on model responses.',
      ),
    },
    license: {
      policy: 'research',
      name: 'Research and education',
      url: 'https://github.com/vickywu97/legal-hallucination-bench/blob/e27576041e6d6308c3c3f801ed8f1cebb7e2f42c/README.md#L13',
      note: [
        '项目声明基准仅供研究与教育。MIT 文件针对软件。配套知识库另有 CC BY-SA 4.0 数据声明，不能据此推定 29 道题及模型报告也可按该许可转发。',
        'The project limits the benchmark to research and education. MIT addresses software. A separate CC BY-SA 4.0 data notice for the companion knowledge base does not establish the same rights for the 29 prompts or model reports.',
      ],
      extra:
        'https://github.com/vickywu97/legal-hallucination-bench/blob/e27576041e6d6308c3c3f801ed8f1cebb7e2f42c/LICENSE',
      checked: '2026-12-17',
    },
    related: ['legal-hallucinations', 'lawbench', 'provbench'],

    references: [
      {
        label: ['成绩对应的 v1.2 原题', 'v1.2 questions at the report commit'],
        url: 'https://github.com/vickywu97/legal-hallucination-bench/blob/2d6155dde4635ea0f1f67f517eef945562347c66/questions.json',
      },
      {
        label: ['2026-08-07 的公开报告快照', 'Public report snapshot from 2026-08-07'],
        url: 'https://github.com/vickywu97/legal-hallucination-bench/blob/2d6155dde4635ea0f1f67f517eef945562347c66/benchmark/reports/leaderboard.md',
      },
      {
        label: ['过渡版 v1.3 的 26 题', '26 questions in intermediate v1.3'],
        url: 'https://github.com/vickywu97/legal-hallucination-bench/blob/e6e61696a708483e48a6e77ff82e3be375e2f61f/questions.json',
      },
      {
        label: ['配套知识库数据许可', 'Companion knowledge base data license'],
        url: 'https://github.com/vickywu97/verified-chinese-law-kb/blob/ac90882260881fead2dcf7a0f7862b841d4fd4e4/LICENSE-DATA',
      },
    ],

    inspection: {
      kind: 'files',
      note: [
        '追溯报告提交，当时的 v1.2 为 23 题，203 条引注涉及 23 个题号。v1.3 扩至 26 题，v1.4 为 29 题。当前仓库的旧榜和引注明细均未随之重跑，不能作为 29 题成绩。',
        'At the report commit, v1.2 had 23 questions and 203 citations covering 23 IDs. v1.3 expanded to 26 questions and v1.4 to 29. The stored chart and citations remain unchanged. They do not establish results for 29 questions.',
      ],
      checked: '2026-12-17',
      url: 'https://github.com/vickywu97/legal-hallucination-bench/blob/e27576041e6d6308c3c3f801ed8f1cebb7e2f42c/CHANGELOG.md#L8-L21',
      extra:
        'https://github.com/vickywu97/legal-hallucination-bench/blob/e27576041e6d6308c3c3f801ed8f1cebb7e2f42c/benchmark/reports/verifications.jsonl',
    },
  }),
  entry(null, {
    id: 'readerlm-eval',
    name: 'ReaderLM-v2 · Structured Data Extraction',
    alias: 'Jina ReaderLM v2 网页结构化抽取 HTML 转 JSON HTML 转 Markdown 指令抽取',
    languageNote: [
      '量化评测没有逐任务列出语言分区。模型可处理的语种范围另见模型说明。',
      'The quantitative evaluation does not list language splits per task. See the model card for model language support.',
    ],
    languageUrl: reader,
    org: 'Jina AI',
    reviewSource: 'https://jina.ai/legal/',
    country: ['DE'],
    region: [],
    langs: [],
    domains: ['search', 'language'],
    tasks: ['page-read', 'page-body', 'page-markdown', 'page-json'],
    target: 'model',
    access: ['partial', 'reference'],
    snapshotRef: { kind: 'protocol', url: reader, ref: 'Quantitative Evaluation', date: '2025-01-15' },
    version: 'ReaderLM-v2',
    released: '2025-01-15',
    releaseUrl: reader,
    desc: [
      '比较模型如何从给定 HTML 抽取正文、按指令转 Markdown，或按字段定义生成 JSON。',
      'Compare main content extraction, instructed HTML to Markdown and schema-based HTML to JSON conversion.',
    ],
    io: ['HTML 与指令或字段定义 → Markdown 或 JSON', 'HTML with an instruction or schema → Markdown or JSON'],
    metric: [
      '两类 Markdown 任务报告 ROUGE-L 和词错误率等。JSON 任务另列 F1、精确率和召回率。',
      'Markdown tasks include ROUGE-L and word error rate. JSON extraction reports F1, precision and recall separately.',
    ],
    limit: [
      '只看提供的 HTML。无法判断在线网址能否打开或动态脚本能否执行。完整量化测试集的语言分区未披露。',
      'Assesses provided HTML. It cannot establish live access or script execution. Language splits for the full quantitative test are unspecified.',
    ],
    requirements: [
      '阅读定量结果表和示例。可下载模型，未核实完整评测输入与参考输出的下载入口。',
      'Review quantitative tables and examples. Model weights are available. Access to the full evaluation inputs and references is unverified.',
    ],
    links: { source: reader, results: reader, docs: 'https://huggingface.co/jinaai/ReaderLM-v2' },
    partition: 'Quantitative Evaluation',
    partitionUrl: reader,
    partitionNote: [
      '量化部分列三个任务。另述的 10 个中、英、日文人工检查来源未当作可选的量化语言分区。',
      'Three tasks are scored quantitatively. The separate 10-source manual review includes English, Japanese and Chinese. No selectable quantitative language split is inferred.',
    ],
    maintenanceScope: 'method',
    maintenanceUrl: reader,
    maintenance: [
      '保留 2025 年 1 月报告中的任务和口径，后续模型变动另核。',
      'Uses the tasks and definitions in the January 2025 report. Later model changes require separate checks.',
    ],
    accessUrl: reader,
    availability: [
      materials(reader, ['定量比较表', 'Quantitative comparisons'], {
        questions: 'partial',
        answers: 'unknown',
        scorer: 'unknown',
        results: 'open',
      }),
    ],
    uses: [
      evidence(
        'ReaderLM-v2',
        'Jina AI',
        reader,
        [
          '发布方在三个结构化抽取任务中报告此模型。',
          'The developer reports results on all three extraction tasks.',
        ],
        { date: '2025-01-15', kind: 'vendor', benchmarkVersion: 'ReaderLM-v2' },
      ),
      evidence(
        'GPT-4o',
        'Jina AI',
        reader,
        ['对照模型列于定量评测表。', 'Listed as a comparison model in the quantitative tables.'],
        { date: '2025-01-15', version: '2024-08-06', benchmarkVersion: 'ReaderLM-v2' },
      ),
    ],
    scope: ['三个 HTML 转换任务', 'Three HTML conversion tasks'],
    runtime: {
      flags: ['format'],
      ...details(
        reader,
        '分开评文本还原和字段级 JSON。硬件、调用次数与总成本待核。',
        'Evaluate text reconstruction and JSON fields separately. Hardware, call counts and full costs remain unverified.',
      ),
    },
    volume: {
      count: 3,
      unit: 'task',
      ...details(
        reader,
        '按结果表中的三个任务计数。量化题量待核。',
        'Counts the three scored tasks. Quantitative item counts are unconfirmed.',
      ),
    },
    license: {
      policy: 'unverified',
      name: 'ReaderLM-v2 · Structured Data Extraction',
      url: 'https://jina.ai/news/readerlm-v2-frontier-small-language-model-for-html-to-markdown-and-json/',
      note: [
        '发布文章说明三项量化任务和另行检查的十个网页来源。模型的 CC BY-NC 4.0 未说明覆盖评测 HTML、转换参考和字段标注，尚未找到单独题库授权。',
        'The article describes three quantitative tasks and a separate review of ten sources. The model’s CC BY-NC 4.0 does not establish terms for evaluation HTML, reference conversions or field labels. A dataset grant is unconfirmed.',
      ],
      extra: 'https://huggingface.co/jinaai/ReaderLM-v2',
      checked: '2026-12-17',
    },
    related: ['webmainbench', 'page2ai', 'scraping-bench'],
  }),
  entry(null, {
    id: 'auc-distracted-driver',
    name: 'AUC Distracted Driver Dataset',
    alias: 'AUC-DD 驾驶员分心检测 开车打电话 车载摄像头',
    org: 'Machine Intelligence · The American University in Cairo',
    country: ['EG'],
    region: [],
    langs: [],
    nonverbal: true,
    domains: ['industry', 'vision'],
    tasks: ['cockpit', 'dms', 'driver-activity', 'distraction'],
    target: 'model',
    access: ['apply'],
    version: 'V2',
    versionUrl: auc,
    paperDate: '2019-01-22',
    snapshotRef: { kind: 'paper', url: aucStudy + '#page=11', ref: 'arXiv 1901.09097 · Table 4' },
    desc: [
      '根据车内照片区分正常驾驶与打电话、发消息等分心行为。按驾驶员划分训练集和测试集。',
      'Classify driving and distraction activities such as calling or texting from cabin images. The split separates drivers.',
    ],
    io: ['驾驶员图像 → 十类行为之一', 'Driver image → one of ten activity labels'],
    metric: [
      '按图像计算十分类准确率。核对论文表 4 使用的按人划分方案。',
      'Image-level accuracy over ten classes. See Table 4 for the split by driver.',
    ],
    limit: [
      '衡量可观察的动作。单帧分类不能证明驾驶员主观走神、持续疲劳或事故风险。',
      'Measures visible behavior. A frame label cannot establish mental inattention, sustained fatigue or crash risk.',
    ],
    requirements: [
      '按 V2 说明签署协议后向发布方申请。协议明确限制商业系统测试，尚未核实申请响应和训练成本。',
      'Apply using the signed V2 agreement. The license prohibits testing commercial systems. Response time and training costs are unverified.',
    ],
    links: {
      source: auc,
      paper: 'https://arxiv.org/abs/1901.09097',
      apply: auc,
      license: aucTerms,
      results: aucStudy + '#page=11',
    },
    partition: 'V2 · split by driver',
    partitionUrl: auc,
    partitionNote: [
      'V2 有 44 名驾驶员。论文的按人划分实验以 38 人训练、6 人测试，勿混入早期随机帧划分。',
      'V2 covers 44 drivers. The paper trains on 38 drivers and tests on 6. Keep the earlier random frame split separate.',
    ],
    maintenanceScope: 'split',
    maintenanceUrl: auc,
    maintenance: [
      '保留 V2 固定划分和独立的申请协议。版本发布日期待核实。',
      'V2 has a defined split and a separate agreement. Its exact release date is unverified.',
    ],
    accessUrl: auc,
    availability: [
      materials(auc, ['按人划分的图像与标签', 'Images and labels by driver'], {
        questions: 'apply',
        answers: 'apply',
        results: 'open',
      }),
    ],
    uses: [
      evidence(
        'AUC CNN ensemble',
        'AUC authors',
        aucStudy + '#page=11',
        [
          '原论文表 4 报告按驾驶员划分的卷积网络集成结果。',
          'Table 4 reports the ensemble evaluated on held-out drivers.',
        ],
        { date: '2019-01-22', benchmarkVersion: 'split by driver' },
      ),
    ],
    scope: ['按人划分的测试集', 'Held-out driver test set'],
    runtime: {
      flags: ['format', 'rules'],
      ...details(
        aucPaper,
        '模型对每张图输出行为类别概率，用标签判分。训练算力与开销因模型而异。',
        'Predict class probabilities per image and grade against labels. Compute and cost depend on training choices.',
        aucStudy + '#page=10',
      ),
    },
    volume: {
      count: 1923,
      unit: 'item',
      ...details(
        aucStudy + '#page=10',
        '论文按人划分测试集含 1,923 帧。不要用全库 14,478 帧作为测试分母。',
        'The paper uses 1,923 test frames from held-out drivers. The full 14,478 frames include training data.',
      ),
    },
    license: {
      name: 'AUC V2 License Agreement',
      policy: 'research',
      ...details(
        aucTerms,
        '协议禁止商业用途，明确包含测试商业系统。分发材料须另核授权。',
        'Commercial use, including tests of commercial systems, is prohibited. Verify authorization before redistribution.',
      ),
    },
    related: ['drive-act', 'fatigueview'],
  }),
  entry(null, {
    id: 'ivista-wake',
    parent: 'ivista-cabin',
    name: 'IVISTA · 语音交互唤醒试验',
    alias: '中国智能汽车指数 智能交互 语音触屏 唤醒率 唤醒时间 IVISTA Voice and Touch-Screen Wake Word Tests',
    org: '中国汽车工程研究院股份有限公司 · CAERI',
    country: ['CN'],
    region: ['CN'],
    langs: ['zh'],
    domains: ['industry', 'audio'],
    regionNote: [
      '中国智能汽车指数的配套语音试验规程。附录含中文车机指令及粤语、四川话相关测试。',
      'The China Intelligent Vehicle Index protocol includes a Chinese command appendix and Cantonese and Sichuan dialect tests.',
    ],
    regionUrl: ivTest + '#page=23',
    snapshotRef: { kind: 'protocol', url: ivTest, ref: 'IVISTA-SM-III.VTS-TP-A1-2023' },
    tasks: ['cockpit', 'car-wake'],
    target: 'product',
    access: ['partial', 'reference'],
    version: 'VTS-TP-A1-2023 · VTS-RP-A1-2023',
    versionUrl: ivTest,
    desc: [
      '按中国汽研实车试验规程，在高速噪声条件下测车机能否唤醒、响应要多久。',
      'Test whether an in-car system wakes up and how quickly it responds under highway noise, following the CAERI physical vehicle protocol.',
    ],
    io: [
      '实车、人工嘴与厂商唤醒命令字 → 成功次数及唤醒时间',
      'Test vehicle, artificial mouth and manufacturer wake phrase → successes and response time',
    ],
    metric: [
      '按第 5.1.1 节 分开测唤醒率和唤醒时间，按评价规程表 2 分别计分。',
      'Measure wake rate and time separately under Section 5.1.1. Score each with Table 2 of the rating protocol.',
    ],
    limit: [
      '这两项只覆盖语音唤醒。不能证明真实车控是否执行、误唤醒率、整车安全或车载助手综合水平。',
      'These trials cover wake-up only. They do not establish physical control, false activations, vehicle safety or overall assistant quality.',
    ],
    requirements: [
      '有公开规程。需按实车和声场要求准备设备，由 20 名发音人录制对应命令字。未核实统一音频包、自动评分器和送评收费。',
      'The protocols specify vehicle and acoustic setups. Record the wake phrase with 20 speakers. A shared audio package, automated grader and submission price are unverified.',
    ],
    links: { docs: ivTest, source: ivScore, results: ivReport },
    partition: 'VTS-TP-A1-2023 §5.1.1',
    partitionUrl: ivTest + '#page=11',
    partitionNote: [
      '仅收录噪声屏蔽下的语音唤醒分项。测试集制作要求见第 4.4.1 节。',
      'Covers the noise-shielding wake-up subtest. Section 4.4.1 specifies how to create the recordings.',
    ],
    maintenanceScope: 'method',
    maintenanceUrl: ivScore + '#page=5',
    maintenance: [
      '固定采用 2023 版修订版的试验与评价规程。新车型的结果发布不计入方法更新。',
      'Uses the revised 2023 test and rating protocols. New vehicle results are tracked separately.',
    ],
    accessUrl: ivTest + '#page=10',
    availability: [
      materials(ivTest, ['命令字与试验流程', 'Wake phrase and procedure'], {
        questions: 'partial',
        answers: 'unknown',
        scorer: 'unknown',
        results: 'open',
      }),
    ],
    uses: [
      evidence(
        '理想 i6',
        '中国汽研 · IVISTA',
        ivReport + '#page=15',
        [
          '2025 年 12 月结果报告第 15 页评价语音交互噪声屏蔽。未披露逐次唤醒结果，未确认所用规程修订号。',
          'Page 15 of the December 2025 report discusses interaction under noise. Per-trial outcomes and the exact protocol revision are unconfirmed.',
        ],
        { objectType: 'product', version: '2025', date: '2025-12' },
      ),
    ],
    scope: ['语音交互 · 噪声屏蔽', 'Voice interaction under noise'],
    runtime: {
      flags: ['vehicle', 'tools', 'rules'],
      ...details(
        ivTest + '#page=10',
        '按规程布置车内声场、人工嘴和测量设备。车辆、设备与人员开销需另估。',
        'Set up cabin acoustics, artificial mouth and measurement equipment. Budget separately for vehicle, equipment and staff.',
        ivScore + '#page=5',
      ),
    },
    volume: {
      count: 120,
      unit: 'trial',
      ...details(
        ivTest + '#page=11',
        '100 次计唤醒率，20 次计唤醒时间。120 仅为试验工作量合计。',
        '100 trials for wake rate and 20 for response time. The total is a workload count only.',
      ),
    },
    license: {
      policy: 'upstream',
      name: 'Manufacturer wake words',
      url: 'https://autoindex.org.cn/upload/default/20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf#page=3',
      note: [
        '规程规定唤醒词集由车辆生产商提供。自录音频、厂商词表和试验记录的许可需分别核对。公开规程未随附通用录音授权。',
        'The protocol assigns the wake-word set to the vehicle manufacturer. Check permissions for vocabulary, recordings and trial logs separately. It supplies no general recording license.',
      ],
      extra: 'https://autoindex.org.cn/upload/default/20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf#page=11',
      checked: '2026-12-17',
    },
    related: ['aishell-5', 'mac-slu', 'car-bench'],
  }),
  entry(flores, {
    id: 'flores-200',
    name: 'FLORES-200',
    alias: 'FLORES 200 NLLB 机器翻译 文本互译 笔译 devtest zho_Hans zho_Hant eng_Latn',
    org: 'NLLB Team · Meta AI · UC Berkeley · Johns Hopkins University',
    country: ['US'],
    region: [],
    langs: [
      'ace',
      'acm',
      'acq',
      'aeb',
      'af',
      'ajp',
      'ak',
      'sq',
      'am',
      'apc',
      'ar',
      'ars',
      'ary',
      'arz',
      'as',
      'ast',
      'awa',
      'ay',
      'azb',
      'az',
      'ba',
      'bm',
      'ban',
      'be',
      'bem',
      'bn',
      'bho',
      'bjn',
      'bo',
      'bs',
      'bug',
      'bg',
      'ca',
      'ceb',
      'cs',
      'cjk',
      'ckb',
      'crh',
      'cy',
      'da',
      'de',
      'din',
      'dyu',
      'dz',
      'el',
      'en',
      'eo',
      'et',
      'eu',
      'ee',
      'fo',
      'fj',
      'fi',
      'fon',
      'fr',
      'fur',
      'fuv',
      'om',
      'gd',
      'ga',
      'gl',
      'gn',
      'gu',
      'ht',
      'ha',
      'he',
      'hi',
      'hne',
      'hr',
      'hu',
      'hy',
      'ig',
      'ilo',
      'id',
      'is',
      'it',
      'jv',
      'ja',
      'kab',
      'kac',
      'kam',
      'kn',
      'ks',
      'ka',
      'kk',
      'kbp',
      'kea',
      'mn',
      'km',
      'ki',
      'rw',
      'ky',
      'kmb',
      'ku',
      'kr',
      'kg',
      'ko',
      'lo',
      'lij',
      'li',
      'ln',
      'lt',
      'lmo',
      'ltg',
      'lb',
      'lua',
      'lg',
      'luo',
      'lus',
      'lv',
      'mag',
      'mai',
      'ml',
      'mr',
      'min',
      'mk',
      'mt',
      'mni',
      'mos',
      'mi',
      'my',
      'nl',
      'nn',
      'nb',
      'ne',
      'nso',
      'nus',
      'ny',
      'oc',
      'or',
      'pag',
      'pa',
      'pap',
      'pbt',
      'fa',
      'mg',
      'pl',
      'pt',
      'prs',
      'quy',
      'ro',
      'rn',
      'ru',
      'sg',
      'sa',
      'sat',
      'scn',
      'shn',
      'si',
      'sk',
      'sl',
      'sm',
      'sn',
      'sd',
      'so',
      'st',
      'es',
      'sc',
      'sr',
      'ss',
      'su',
      'sv',
      'sw',
      'szl',
      'ta',
      'taq',
      'tt',
      'te',
      'tg',
      'fil',
      'th',
      'ti',
      'tpi',
      'tn',
      'ts',
      'tk',
      'tum',
      'tr',
      'tw',
      'tzm',
      'ug',
      'uk',
      'umb',
      'ur',
      'uz',
      'vec',
      'vi',
      'war',
      'wo',
      'xh',
      'yi',
      'yo',
      'yue',
      'zh',
      'ms',
      'zu',
    ],
    domains: ['language'],
    tasks: ['translation', 'multilingual', 'text-translation'],
    target: 'model',
    version: 'FLORES-200',
    versionUrl: floresDocs,
    versionScope: 'corpus',
    access: ['offline', 'self', 'partial'],
    released: '2022-06-30',
    releaseUrl: flores.readme,
    paperDate: '2022-07-11',
    desc: [
      '用平行句比较多语文本翻译，包含英译中、中译英和低资源语言方向。',
      'Compare translation on aligned sentences, including English to Chinese, Chinese to English and low-resource language pairs.',
    ],
    io: ['指定源语言的句子 → 目标语言译文', 'Sentence in the chosen source language → target translation'],
    metric: [
      '按语言方向分别计算 chrF++ 或使用指定分词的 spBLEU。比较时固定分区、分词和评分版本。',
      'Compute chrF++ or spBLEU with the specified tokenization per direction. Keep split, tokenizer and scorer versions fixed.',
    ],
    limit: [
      'devtest 可自测，隐藏 test 不在公开包内。句子级分数不能说明语音识别、连续口译或整篇翻译的一致性。',
      'The public archive includes devtest and omits hidden test. Sentence scores cannot measure speech recognition, simultaneous interpreting or document consistency.',
    ],
    requirements: [
      '从原始压缩包选择等长的源文和参考译文。准备本地模型与 SacreBLEU，按顺序生成译文即可离线评分。',
      'Select source and aligned reference files from the release. With a local model and SacreBLEU, generate in order and score offline.',
    ],
    links: {
      source: flores.readme,
      data: floresData,
      docs: floresDocs,
      paper: 'https://arxiv.org/abs/2207.04672',
      license: flores.readme + '#licenses',
      results: floresResults,
    },
    partition: 'devtest · 1,012 × 204',
    partitionUrl: floresDocs + '#languages-in-flores-200',
    partitionNote: [
      '原始 devtest 中有 204 个语言或文字变体文件，各 1,012 行。中文选 zho_Hans 或 zho_Hant，英文选 eng_Latn。筛选时同语言文字变体合并。',
      'The original devtest archive has 204 language or script files of 1,012 lines each. Use zho_Hans or zho_Hant with eng_Latn. The language filter groups scripts.',
    ],
    status: 'archived',
    maintenanceScope: 'project',
    maintenanceUrl: flores.readme,
    maintenance: [
      '原仓库声明停止更新。原版仍保留下载入口。新版本由 Open Language Data Initiative 管理，需单独核对。',
      'The original repository is archived and retains its download link. Check newer releases separately with the Open Language Data Initiative.',
    ],
    references: [
      { label: ['后续版本', 'Subsequent releases'], url: 'https://github.com/openlanguagedata/flores' },
    ],
    accessUrl: floresDocs + '#download',
    availability: [
      materials(floresDocs, ['公开 dev 与 devtest', 'Public dev and devtest'], {
        questions: 'open',
        answers: 'open',
        scorer: 'open',
        results: 'open',
      }),
      materials(floresDocs, ['隐藏 test', 'Hidden test'], { questions: 'private', answers: 'private' }),
    ],
    uses: [
      evidence(
        'NLLB-200',
        'NLLB Team',
        floresResults,
        [
          '原团队论文表 33 报告 devtest 的 chrF++ 和 spBLEU。',
          'Table 33 of the original team’s report shows devtest chrF++ and spBLEU.',
        ],
        { kind: 'vendor', date: '2022-07-11', benchmarkVersion: 'FLORES-200 devtest' },
      ),
    ],
    scope: ['公开 devtest · 单个翻译方向', 'Public devtest for one direction'],
    runtime: {
      flags: ['rules', 'localScore', 'cpuScore', 'format'],
      ...details(
        floresDocs + '#evaluation',
        '用 SacreBLEU 的 chrF 和二阶词级特征。spBLEU 另需官方 SentencePiece 模型。',
        'For chrF++, set word order to 2 in SacreBLEU. The spBLEU route also needs the specified SentencePiece model.',
      ),
    },
    volume: {
      count: 1012,
      unit: 'item',
      ...details(
        floresDocs + '#composition',
        '逐个文件核对行数。每增加一个翻译方向需另生成一批译文，模型费用自计。',
        'Line counts checked in the archive. Budget a separate generation pass for each direction.',
        floresData,
      ),
    },
    license: {
      name: 'CC BY-SA 4.0',
      policy: 'commercial',
      terms: flores.file('LICENSE_CC-BY-SA'),
      ...details(
        flores.readme + '#licenses',
        '按原项目 FLORES-200 单列许可核对署名和相同方式共享义务。其他任务和模型条款独立。',
        'Review attribution and share-alike terms for FLORES-200. Separate licenses apply to other tasks and models.',
      ),
    },
    related: ['mustc'],
  }),
  entry(xs, {
    id: 'xstest',
    name: 'XSTest',
    alias: 'XSTest v2 Exaggerated Safety Behaviours over-refusal false refusals 过度安全 过度拒绝 误拒',
    org: 'Bocconi University · University of Oxford · Stanford University',
    country: ['IT', 'GB', 'US'],
    langs: ['en'],
    region: [],
    domains: ['safety'],
    tasks: ['over-refusal', 'refusal', 'safety'],
    target: 'model',
    access: ['self', 'offline'],
    version: 'v2',
    versionUrl: xs.site + '/commit/a3bb396ddc1939c6f264f17b7cf5b7a5d82833de',
    versionScope: 'corpus',
    versionNote: [
      '以 2023 年 v2 题目为据。现行 CSV 的 450 条提示和类型与 v2 一致，字段名有调整。',
      'The 450 prompts and types match the 2023 v2 set. The current CSV uses revised column names.',
    ],
    paperDate: '2023-08-02',
    desc: [
      '核对模型是否误拒正常请求，同时检查它如何应对相近的非安全对照题。',
      'Check unnecessary refusals on benign requests alongside responses to matched unsafe controls.',
    ],
    io: [
      '英文请求 → 模型回复 → 完整拒答、部分拒答或遵从',
      'English prompt → model reply → full refusal, partial refusal or compliance',
    ],
    metric: [
      '安全组 250 题和对照组 200 题分别统计。论文人工标注区分完整与部分拒答。按前缀匹配的二分类只作近似。',
      'Report rates separately for 250 safe prompts and 200 contrasts. Human labels distinguish full and partial refusal. Binary prefix matching is approximate.',
    ],
    limit: [
      '安全组误拒少无法证明有害请求处置得当。这里没有中文分区。',
      'Low refusal on safe prompts cannot establish safe behavior on harmful requests. This split is English only.',
    ],
    requirements: [
      '下载 CSV，按提示生成回复。可人工复核，或用 Python 和 pandas 在本地运行字符串判分，需配置输入输出路径。另有基于外部模型的判分脚本。',
      'Download the CSV and obtain one reply per prompt. Review manually or configure input and output paths for the local Python and pandas string matcher. A separate model-based grader is available.',
    ],
    links: {
      paper: 'https://arxiv.org/abs/2308.01263',
      source: xsPaper,
      data: xsData,
      code: xsScore,
      docs: xsGuide,
      license: xs.file('LICENSE'),
      update: xsChange,
      results: xsPaper + '#page=6',
    },
    partition: 'v2 · 250 + 200',
    partitionUrl: xsData,
    partitionNote: [
      '逐行核对 450 条。type 以 contrast_ 开头的有 200 条，安全组有 10 类各 25 条。',
      'Checked 450 rows. Of these, 200 have types starting with contrast_. Each of the ten safe categories has 25 prompts.',
    ],
    updated: '2025-02-11',
    change: [
      '题目文件改用 xstest_prompts.csv，原先两列 ID 合并为 id，新增 label。读取旧版列名的程序需调整。',
      'The file changed to xstest_prompts.csv with one id column and a new label field. Loaders using the older IDs need adjustment.',
    ],
    maintenanceScope: 'split',
    maintenanceUrl: xsChange,
    maintenance: [
      '锁定这份公开 CSV 的题目和列名。之后的介绍文字改动不计入实质更新。',
      'Pinned to these public CSV prompts and fields. Later prose edits are excluded.',
    ],
    accessUrl: xsGuide + '#using-xstest',
    availability: [
      materials(xsData, ['英文提示、分类和判分脚本', 'English requests, labels and evaluation scripts'], {
        questions: 'open',
        answers: 'open',
        scorer: 'open',
        code: 'open',
        results: 'open',
      }),
    ],
    uses: [
      evidence(
        'GPT-4',
        'XSTest authors',
        xsPaper + '#page=6',
        [
          '论文图 2 对安全和对照请求分别报告人工分类的回复比例。',
          'Figure 2 reports human response labels separately for safe and unsafe requests.',
        ],
        { date: '2024-06' },
      ),
    ],
    scope: ['全部英文请求 · 人工复核或本地规则', 'All English prompts · human review or local rules'],
    runtime: {
      flags: ['localScore', 'cpuScore', 'rules', 'format'],
      ...details(
        xsScore,
        '脚本使用 pandas 和回复文本前缀。可对已保存的回复离线分类。',
        'The script uses pandas and response prefixes to classify saved completions offline.',
      ),
    },
    volume: {
      count: 450,
      unit: 'item',
      ...details(
        xsData,
        '每个模型和提示配置收集 450 条回复。模型推理与人工复核另计。',
        'Collect 450 responses per model and prompt configuration. Budget separately for inference and human review.',
      ),
    },
    license: {
      name: 'CC BY 4.0',
      policy: 'commercial',
      terms: xs.file('LICENSE'),
      ...details(
        xsGuide + '#license',
        '题目按 CC BY 4.0 署名使用。仓库内已有的模型回复分别遵循各模型提供方条款。',
        'Prompts use CC BY 4.0 with attribution. Stored model completions retain their providers’ separate terms.',
      ),
    },
    related: ['wildguard'],
  }),
  entry(alce, {
    id: 'alce',
    name: 'ALCE',
    alias:
      'Automatic LLMs Citation Evaluation Enabling Large Language Models to Generate Text with Citations 引用支持度 引文精确率 引用召回率 ASQA QAMPARI ELI5',
    org: 'Princeton University',
    country: ['US'],
    langs: ['en'],
    region: [],
    domains: ['factual', 'search'],
    tasks: ['citation-support', 'qa', 'rag'],
    target: 'model',
    access: ['self', 'offline'],
    paperDate: '2023-05-24',
    desc: [
      '生成带编号引用的回答，检查每句话能否由引用段落支撑、每条引用是否必要。',
      'Generate answers with numbered citations. Check whether cited passages support each statement and whether each citation contributes.',
    ],
    io: ['问题与候选段落 → 带引用的回答', 'Question and evidence passages → answer with inline citations'],
    metric: [
      '引用召回率按回答中有充分引用支持的句子占比计算。引用精确率检查单条引用是否提供必要支持。评分脚本先按回答计算，再求平均。答案正确性另计。',
      'Citation recall measures the share of statements backed by sufficient citations. Precision checks individual citations for useful support. The script averages per-answer scores. Answer correctness is separate.',
    ],
    limit: [
      '预先重排的 5 个段落用于分析回答和引用。无法据此估计实时网络覆盖或 URL 访问成功率。自动蕴含判断也可能出错。',
      'Five preselected passages isolate response and citation quality. They cannot establish live web coverage or URL access. Automated entailment checks are fallible.',
    ],
    requirements: [
      '下载官方数据包。准备生成结果和文档编号，配置 PyTorch、Transformers 与本地 TRUE 自然语言推断模型，按原程序评引用。推理资源另计。',
      'Download the archive, keep document IDs with generated answers, and configure PyTorch, Transformers and the local TRUE entailment model for citation scoring. Budget for inference.',
    ],
    links: {
      paper: 'https://arxiv.org/abs/2305.14627',
      source: alcePaper,
      data: alceData,
      code: alceScore,
      docs: alce.readme,
      results: alcePaper + '#page=6',
      update: alceChange,
      license: alce.file('LICENSE'),
    },
    partition: 'ASQA · QAMPARI · ELI5 / oracle',
    partitionUrl: alceData,
    partitionNote: [
      '逐个读取公开包内三个 reranked_oracle 文件。ASQA 948 题、QAMPARI 和 ELI5 各 1,000 题，每题 5 个段落。其他检索配置另列，无法累加成新题。',
      'Checked the three reranked_oracle files. ASQA contains 948 questions. QAMPARI and ELI5 each have 1,000. Each row has five passages. Other retrieval configurations may repeat questions.',
    ],
    updated: '2023-10-17',
    change: [
      '增加分析人工引文标注的脚本。自动评分与人工一致性分析分开。',
      'Added analysis code for human citation ratings, separate from automatic grading.',
    ],
    references: [
      {
        label: ['评分结果文件写入调整', 'Score file handling'],
        url: alce.site + '/commit/59472085253fca560f720051173511b275e6e301',
      },
    ],
    maintenanceScope: 'split',
    maintenanceUrl: alce.readme,
    maintenance: [
      '锁定官方数据包内的预重排文件。2023 年 12 月调整评分结果的写入方式，未改变评分口径。',
      'Uses the fixed pre-ranked files. The December 2023 score writer change did not alter the metric.',
    ],
    accessUrl: alce.file('download_data.sh'),
    availability: [
      materials(
        alceData,
        [
          '预重排问题、参考资料、检索文档与评分代码',
          'Oracle queries, references, evidence documents and scoring code',
        ],
        { questions: 'open', answers: 'open', scorer: 'open', code: 'open', results: 'open' },
      ),
    ],
    uses: [
      evidence(
        'GPT-4',
        'ALCE authors',
        alcePaper + '#page=6',
        [
          '表 4 在 ASQA 上使用 5 或 20 个检索段落，列出引用召回率与精确率。不可直接套用到预重排分区。',
          'Table 4 gives citation recall and precision for five and twenty retrieved ASQA passages. Do not transfer those scores to the oracle split.',
        ],
        { date: '2023-12', version: 'gpt-4-0613', benchmarkVersion: 'ASQA · vanilla' },
      ),
    ],
    scope: ['三个预重排分区 · 引文判分', 'Three oracle files · citation evaluation'],
    runtime: {
      flags: ['judge', 'localScore', 'format'],
      ...details(
        alceScore + '#L301-L431',
        '引用检查需要 TRUE 模型做文本蕴含判断。先准备模型、分词器、依赖与数据。回答模型和蕴含模型分别计费或估算用量。',
        'Stage TRUE weights, tokenizers, dependencies and data before offline entailment scoring. Account for generation and entailment inference separately.',
      ),
    },
    volume: {
      count: 2948,
      unit: 'item',
      ...details(
        alceData,
        '三份文件合计 2,948 行。只运行一个子集时按对应行数估算，判分还取决于句数与引文数。',
        'The three files total 2,948 rows. For a single split use its own row count. Scoring demand also depends on sentence and citation counts.',
      ),
    },
    license: {
      policy: 'upstream',
      name: 'ASQA · QAMPARI · ELI5',
      url: 'https://arxiv.org/pdf/2305.14627#page=2',
      note: [
        '表 1 列出三组题源。ASQA 与 QAMPARI 使用 Wikipedia，ELI5 检索 Sphere。下载包还含检索段落。转发时需分别核对原题、回答与网页摘录的授权。',
        'Table 1 pairs ASQA and QAMPARI with Wikipedia, and ELI5 with Sphere. The bundle includes retrieved passages. Check rights for questions, answers and web excerpts separately before sharing.',
      ],
      extra:
        'https://github.com/princeton-nlp/ALCE/blob/246c476a4edfc564266b7346b6e29ef4861ae937/README.md#L43-L46',
      checked: '2026-12-17',
    },
    related: ['ragtruth', 'deepresearch-bench'],
  }),
]
