// Pinned, public tests. Separate simulated calls, controlled sites and live services.
const checked = '2026-12-18'
function snapshot(repo, ref, licenseFile = 'LICENSE') {
  const root = 'https://github.com/' + repo
  const file = (name) => root + '/blob/' + ref + '/' + name
  const tree = root + '/tree/' + ref
  return { repo, ref, root, file, tree, readme: file('README.md'), license: file(licenseFile) }
}
const sc = snapshot('opencoredev/scraping-bench', 'e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a')
const tb = snapshot('thunderbit-operations/scraper-benchmark', 'f01471d6eafb345df0f009f1fb517622c43a1dd7')
const mb = snapshot(
  'mercedes-benz/agent-testing-framework',
  '08e85124a3441b3606e6dd30aba9c35ba3fc70bf',
  'LICENSE.md',
)
const ob = snapshot('h4ckf0r0day/obscura-benchmark', '2d7bc304fbb7ebefc44f770938192e3cede87dbd')
const ref = (url, zh, en) => ({ url, label: [zh, en] })
const web = {
  domains: ['search', 'agents'],
  target: 'product',
  access: ['self', 'offline'],
  langs: ['en'],
  region: [],
}
const codePolicy = (s, name = 'MIT') => ({
  repo: s.repo,
  name,
  url: s.license,
  note: [
    '代码按所列仓库条款使用。另核对上游组件和评测输入。',
    'Apply the repository terms to code and check upstream components and inputs separately.',
  ],
})
const problem = (s, scope, data, scorer) => [
  { scope, source: data, questions: 'open', answers: 'open' },
  { scope: ['评测程序', 'Evaluation code'], source: scorer, code: 'open', scorer: 'open' },
]
const snap = (s) => ({ kind: 'repository', ref: s.ref, url: s.tree })
const scDoc = sc.file('docs/V21.md')
const scData = sc.file('src/tasks/hydration-tasks.ts')
const scCheck = sc.file('src/tasks/hydration-check.ts')
const scScope = ['本地对照 · 每个种子各两页', 'Controlled local test · two pages per seed']
const scPath = {
  scope: scScope,
  checked,
  langs: ['en'],
  access: web.access,
  rows: [0, 1],
  repository: codePolicy(sc),
  runtime: {
    flags: ['dynamic', 'httpComparison', 'rules', 'localScore', 'tools'],
    url: scDoc + '#L7-L34',
    extra: sc.file('package.json'),
    note: [
      '先在项目根目录安装锁定依赖，再在 fixtures/spa 安装和构建。用浏览器和直接 HTTP 各读一次本地服务。调用第三方解析服务需另备公网地址和服务预算。',
      'Install locked dependencies at the repository root first, then install and build in fixtures/spa. Compare a local browser with direct HTTP. A remote extraction provider needs a reachable endpoint and its own budget.',
    ],
  },
  volume: {
    count: 2,
    unit: 'page',
    url: scData,
    note: [
      '每个种子生成 2 个 URL，每页有 2 个目标字段。',
      'Each seed generates two URLs with two expected fields per page.',
    ],
  },
  license: {
    checked,
    policy: 'commercial',
    name: 'MIT',
    url: sc.readme + '#L111-L113',
    terms: sc.license,
    note: [
      '项目明确将任务、评分器、框架及结果行置于 MIT 条款下。保留版权及许可声明，依赖包另计。',
      'The publisher covers tasks, grader, harness and result rows under MIT. Keep the copyright and permission notices. Dependencies have separate terms.',
    ],
  },
}
const hydration = {
  ...web,
  id: 'scraping-hydration',
  type: 'bench',
  parent: 'scraping-bench',
  name: 'scraping-bench · React & Next.js',
  alias:
    'OpenCore v2.1 hydration SPA SSR RSC React 挂载 水合 注水 Web Fetch ReadPage client-side work order 客户端渲染 运单 工单',
  org: 'OpenCore',
  country: ['US'],
  countryUrl: 'https://github.com/opencoredev',
  countryNote: ['项目组织主页列出美国。', 'The project organization identifies the United States.'],
  tasks: [
    'page-read',
    'js-page',
    'js-complex',
    'js-hydration',
    'js-next-hydration',
    'js-react-mount',
    'js-async',
    'js-delayed',
    'js-csr',
    'js-fixture',
    'js-render-control',
    'js-mount-hydration',
  ],
  version: 'v2.1',
  versionScope: 'protocol',
  versionUrl: scDoc + '#L1-L9',
  partition: 'react-client-mount · next-hydration-fetch',
  partitionNote: [
    'React 在空容器中挂载并请求运单。Next.js 的服务端先返回加载提示，水合后再获取工单。两个接口各延迟 800 毫秒。',
    'React mounts in an empty container and requests shipment data. Next.js hydrates a server-rendered loading shell, then fetches a work order. Both endpoints wait 800 ms.',
  ],
  partitionUrl: scData,
  snapshotRef: snap(sc),
  desc: [
    '验证 Web Fetch 或 ReadPage 能否等到 React 挂载或 Next.js 水合后再读字段。可在本机对比初始 HTML 与渲染结果。',
    'Test whether Web Fetch or ReadPage waits for React mounting or Next.js hydration. Compare initial HTML and rendered fields locally.',
  ],
  io: [
    '输入两个带种子的 URL → 提取运单号和装货口，或工单号和技术员。',
    'Two seeded URLs → order and dock, or ticket and technician.',
  ],
  metric: [
    '按 expected 逐字段比对，另记整页两个字段是否都对。作者的 --check 核验初始内容和接口。浏览器最终可见性需另测。',
    'Compare each expected field and record whether both match. The author’s --check verifies initial resources and data endpoints. Browser visibility needs a separate test.',
  ],
  limit: [
    '直接请求公开 JSON 也能答对。要证明实际渲染，须保留请求和可见文本记录。此分区未测登录、商品列表、滚动和抗拦截能力。',
    'A direct JSON call can return the same values. Retain network and visible-text evidence for rendering. Login, product lists, scrolling and blocking are outside these fixtures.',
  ],
  requirements: [
    'Node.js、锁定的两组依赖及浏览器。依赖准备好后可在本机回环地址测试。',
    'Use Node.js, both locked dependency sets and a browser. With dependencies installed the fixtures run on loopback.',
  ],
  reviewedOn: checked,
  reviewSource: scDoc,
  status: 'fixed',
  maintenanceScope: 'task',
  maintenanceUrl: scData,
  maintenance: [
    '锁定 v2.1 生成器中的两条任务模板和种子。39 页在线实验有自己的清单，不能用作这两页的成绩。',
    'Pin both v2.1 templates and the seed. The 39-page live study has a separate manifest and supplies no scores for these pages.',
  ],
  accessNote: scPath.runtime.note,
  accessUrl: scDoc,
  availability: problem(sc, scScope, scData, sc.file('src/grade/index.ts')),
  paths: [scPath],
  links: { data: scData, code: sc.tree + '/fixtures/spa', docs: scDoc, license: sc.license },
  adoptionReview: {
    checked,
    url: scDoc + '#L103-L109',
    note: [
      '公开在线记录未包含此处两类页面。本地可见性检查不计入产品采用。',
      'The live run does not include these fixtures. Local visibility checks are excluded from adoption counts.',
    ],
  },
  references: [
    ref(sc.file('src/grade/index.ts'), '通用字段评分器', 'Field scorer'),
    ref(scCheck, '初始 HTML、脚本和 RSC 核查', 'Initial HTML, scripts and RSC checks'),
    ref(sc.file('fixtures/spa/lib/data.ts'), '种子与等待时间', 'Seed and delay'),
    ref(sc.file('results/v21-live-20261030/manifest.json'), '另行核对在线实验清单', 'Separate live manifest'),
  ],
  related: ['web-extraction-eval', 'stagehand-frames', 'thunderbit-dynamic'],
}
const pDir = 'tools/playwright/'
const tbSource = tb.file(pDir + 'fixture-server.mjs')
const tbScript = tb.file(pDir + 'run_tests.mjs')
const tbResults = tb.file(pDir + 'results/playwright-test-summary.json')
const tbPage = tb.file(pDir + 'results/local_dynamic_rendered.json')
const tbAPI = tb.file(pDir + 'results/local_dynamic_api.json')
const tbScope = ['Playwright 测试包 · 本地动态目录', 'Playwright pack · local dynamic catalog']
const thunderbit = {
  ...web,
  id: 'thunderbit-dynamic',
  type: 'bench',
  name: 'Thunderbit scraper-benchmark · Dynamic catalog',
  org: 'Thunderbit',
  country: ['US'],
  countryUrl: 'https://thunderbit.com/terms',
  countryNote: [
    '运营方在服务条款中列出的联系地址位于旧金山。',
    'The publisher provides a San Francisco address in its terms.',
  ],
  alias:
    'Thunderbit Playwright dynamic product cards JavaScript API vs DOM Web Fetch ReadPage 商品卡片 接口 页面 抽取',
  tasks: [
    'page-read',
    'js-page',
    'js-products',
    'js-ajax',
    'js-ajax-products',
    'js-async',
    'js-csr',
    'js-csr-products',
    'js-fixture',
    'js-price',
    'js-dom-api',
  ],
  version: 'Playwright pack',
  versionScope: 'split',
  versionUrl: tb.file(pDir + 'README.md'),
  versionNote: ['1.56.0 为报告所用 Playwright 版本。', '1.56.0 identifies Playwright in the report.'],
  partition: 'local_dynamic_rendered · local_dynamic_api',
  partitionUrl: tbScript + '#L91-L115',
  snapshotRef: snap(tb),
  partitionNote: [
    '只看本地动态目录。静态 12 件商品、正文提取和公网检查都单列。',
    'Use only the local dynamic catalog. The 12-item static list, article and public-site checks are separate.',
  ],
  desc: [
    '对照 JavaScript 渲染的商品卡片和直接接口返回。可查 8 条逐项结果和各自的采集代码。',
    'Compare JavaScript-rendered product cards with the direct API. Inspect eight records and both collection paths.',
  ],
  io: [
    '本地动态商品页或数据接口 → ID、名称、分类、单价和评分。',
    'Local rendered catalog or data endpoint → ID, name, category, price and rating.',
  ],
  metric: [
    '原程序按商品名计算页面召回率。成功标记只要求行数大于零。本站按 ID 另核两份公开文件，各有 8 条，五项字段一致。',
    'The runner measures product-name recall. A nonempty page passes its success flag. Our separate ID-based check found eight records matching across all five fields.',
  ],
  limit: [
    '接口取到数据不能证明浏览器渲染完成。各工具测试包的内容有差异，不宜跨包直接排行。',
    'Direct API recovery does not demonstrate rendering. Tool packs vary in content, limiting cross-pack comparisons.',
  ],
  requirements: [
    'Node.js 和 Playwright Chromium。仅本地任务可离线，完整脚本还包含公网测试。',
    'Requires Node.js and Playwright Chromium. Only the local tests work offline. The full runner also uses public sites.',
  ],
  reviewedOn: checked,
  reviewSource: tb.readme,
  status: 'fixed',
  maintenanceScope: 'task',
  maintenanceUrl: tbSource + '#L30',
  maintenance: [
    '本条仅固定 Playwright 包的动态商品源和两份原始输出。',
    'Pins the dynamic product source and both outputs for the Playwright pack only.',
  ],
  accessNote: [
    '安装浏览器与依赖后，选本地部分测。整套报告还含独立工具和在线页面。',
    'Install the browser and dependencies, then isolate the local part. Other tools and live pages belong to separate tests.',
  ],
  accessUrl: tbScript,
  availability: [
    ...problem(tb, tbScope, tbSource, tbScript),
    { scope: ['已发布的运行记录', 'Published run'], source: tbResults, results: 'open' },
  ],
  paths: [
    {
      scope: tbScope,
      checked,
      rows: [0, 1, 2],
      langs: ['en'],
      access: web.access,
      repository: codePolicy(tb),
      runtime: {
        flags: ['dynamic', 'tools', 'localScore', 'rules'],
        url: tbScript + '#L91-L115',
        extra: tbResults,
        note: [
          '分别记录等待商品卡片和请求 JSON 的输出，不能把直接接口算作 DOM 命中。',
          'Record the wait-for-card and direct JSON results separately. Keep API-only hits out of DOM recovery.',
        ],
      },
      license: {
        policy: 'declared',
        checked,
        name: 'MIT · Thunderbit pack',
        url: tb.readme + '#L41-L43',
        terms: tb.license,
        note: [
          '项目发布页标有 MIT，适用范围仅核到该包。公网网页、截图和 Playwright 的内容权利另查。',
          'MIT is declared for this pack. Check rights to external pages, screenshots and Playwright separately.',
        ],
      },
      volume: {
        count: 8,
        unit: 'item',
        url: tbSource + '#L30',
        extra: tbPage,
        note: [
          '静态目录中前 8 件商品，两个读取途径复用同一组记录。',
          'Both paths use the same first eight products of the static fixture.',
        ],
      },
    },
  ],
  links: {
    code: tbScript,
    data: tbSource,
    docs: tb.file(pDir + 'README.md'),
    license: tb.license,
    results: tbResults,
  },
  references: [
    ref(tbPage, '页面渲染结果', 'Rendered products'),
    ref(tbAPI, '接口原始结果', 'Direct API results'),
  ],
  uses: [
    {
      kind: 'third',
      objectType: 'product',
      name: 'Playwright',
      version: '1.56.0',
      by: 'Thunderbit',
      url: tbResults,
      observedOn: checked,
      benchmarkVersion: 'Playwright pack',
      note: [
        '公开摘要列有 local_dynamic_rendered 与 local_dynamic_api。运行时间和报告发布日期分开核对。',
        'The run summary includes local_dynamic_rendered and local_dynamic_api. Its run timestamp is distinct from publication.',
      ],
    },
  ],
  related: ['scraping-hydration', 'web-extraction-eval'],
}

const mbData = mb.file('src/test-data/comfort-test.json')
const mbCode = mb.file('src/metrics.py')
const mbScope = ['舒适性指令 · ct01–ct15', 'Comfort commands · ct01–ct15']
const comfort = {
  id: 'mb-agent-comfort',
  type: 'bench',
  name: 'Mercedes-Benz · Agent Testing Framework',
  alias: '奔驰 Mercedes Benz SDV LLM function call climate window 调温 天窗 车窗 调用参数 MCP mock cabin',
  org: 'Mercedes-Benz · Mercedes-Benz Tech Innovation GmbH',
  country: ['DE'],
  countryUrl: mb.file('PROVIDER_INFORMATION.md#L6-L10'),
  countryNote: ['仓库的提供方信息列出德国乌尔姆。', 'The repository’s provider page lists Ulm, Germany.'],
  region: [],
  langs: ['en'],
  domains: ['industry', 'agents'],
  target: 'agent',
  access: ['self', 'online'],
  tasks: [
    'cockpit',
    'car-control',
    'car-command-api',
    'function-call',
    'car-window',
    'car-setpoint',
    'car-seat-heat',
    'car-sunroof',
  ],
  version: 'comfort-test',
  versionScope: 'split',
  versionUrl: mbData,
  partition: 'ct01–ct15',
  partitionUrl: mbData,
  snapshotRef: snap(mb),
  partitionNote: [
    'ct01–02 调温，ct03 查询温度，ct04–06 天窗，ct07–08 座椅冷热，ct10–11 车窗。其他任务涉及座位、灯光和雨刷。',
    'ct01–02 set temperature, ct03 queries it, ct04–06 control the sunroof, ct07–08 seat heating or cooling and ct10–11 windows. Other tasks cover seats, lighting and wipers.',
  ],
  desc: [
    '用 15 条英文文本指令检查座舱助手选择的模拟工具和参数，包含分区调温、车窗开度及座椅加热。',
    'Check mock tool selection and arguments for 15 English cockpit instructions covering climate zones, window positions and seat heating.',
  ],
  io: [
    '指令与预期调用 → 按 ID 比对函数名称、参数值和出现次数。',
    'Instruction and expected calls → match function names, argument values and multiplicities by case ID.',
  ],
  metric: [
    '汇总调用级精确率、召回率和 F1。超时项跳过匹配并单列超时率。脚本会忽略不在期望中的 Get_、List_ 查询。',
    'Aggregate call-level precision, recall and F1. Timeouts skip matching and contribute to a separate rate. Unexpected Get_ and List_ queries are filtered out.',
  ],
  limit: [
    '没有实车执行、麦克风输入或传感器反馈。顺序和最终车况均不由此评分器验证。',
    'No physical actuation, speech input or sensor feedback. The scorer checks neither order nor final vehicle state.',
  ],
  requirements: [
    '完整流程需 Python、模型服务和模拟工具。已有结构化预测时可独立运行本地指标函数。',
    'The full workflow needs Python, a model service and mocked tools. Existing structured predictions can be scored locally.',
  ],
  reviewedOn: checked,
  reviewSource: mb.readme,
  status: 'fixed',
  maintenanceScope: 'split',
  maintenance: [
    '固定 comfort-test.json 和同一提交的指标函数。其他测试文件需分别对齐。',
    'Pin comfort-test.json and the scoring function at the same revision. Treat other test files separately.',
  ],
  maintenanceUrl: mbData,
  accessNote: [
    '仓库提供评测端示例，需配置自己的后端。未公开统一报价。',
    'The evaluation example needs a configured backend. No standard run price was found.',
  ],
  accessUrl: mb.readme + '#L99-L110',
  availability: problem(mb, mbScope, mbData, mbCode),
  paths: [
    {
      scope: mbScope,
      checked,
      langs: ['en'],
      access: ['self', 'online'],
      rows: [0, 1],
      repository: codePolicy(mb),
      license: {
        name: 'comfort-test.json',
        policy: 'unverified',
        checked,
        url: mbData,
        extra: mb.license,
        note: [
          '项目提供 MIT 文件，未单列 15 条测试指令的再分发条件。',
          'The project provides an MIT file. Separate redistribution terms for the 15 prompts were not located.',
        ],
      },
      runtime: {
        flags: ['simulation', 'rules', 'api', 'tools', 'localScore'],
        url: mbCode + '#L17-L61',
        extra: mb.readme + '#L39-L61',
        note: [
          '计分只用标准库。报告超时阈值、超时率和有效预测数量，并对齐参数类型。',
          'The scorer uses the Python standard library. Report the timeout threshold, timeout rate and usable predictions. Match argument types.',
        ],
      },
      volume: {
        count: 15,
        unit: 'item',
        url: mbData,
        note: ['15 个不同 ID，每项期望一次调用。', '15 distinct IDs, one expected call per item.'],
      },
    },
  ],
  links: { data: mbData, docs: mb.readme, code: mbCode, license: mb.license },
  adoptionReview: {
    checked,
    url: mb.readme + '#L347-L361',
    note: [
      'README 把 GPT-4.1 输出列为格式示例，未作为模型采用或独立评测记录。',
      'The README presents GPT-4.1 output as an example. No model adoption or independent result is inferred.',
    ],
  },
  references: [
    ref(mb.file('src/server/window-control_server.py'), '模拟车窗工具', 'Mock window tool'),
    ref(mb.file('src/server/climate-control_server.py'), '模拟空调工具', 'Mock climate tool'),
  ],
  related: ['car-bench', 'ivista-voice-control'],
}
const obDir = 'obstacle-course/'
const obDoc = ob.file(obDir + 'README.md')
const obManifest = ob.file(obDir + 'manifest.json')
const obRun = ob.file(obDir + 'run.py')
const obScope = ['Obstacle course · 渲染与读取关卡', 'Obstacle course · rendering and reading stages']
const obstacle = {
  ...web,
  id: 'obscura-render',
  type: 'bench',
  name: 'Obscura Benchmark · Obstacle course',
  alias:
    'Hydrate Preact React Vue SSR lazy loading IntersectionObserver MutationObserver pushState WebFetch ReadPage 浏览器渲染 水合 懒加载',
  org: 'Obscura Benchmark · h4ckf0r0day',
  country: [],
  countryUrl: ob.root,
  countryNote: [
    '项目署名为公开账号，未核实发布机构所在地。',
    'A public project account is credited. The publisher’s location was not verified.',
  ],
  tasks: [
    'page-read',
    'js-page',
    'js-complex',
    'js-react-mount',
    'js-hydration',
    'js-preact-hydrate',
    'js-mutation',
    'js-intersection',
    'js-spa-route',
    'js-fixture',
    'js-csr',
  ],
  version: 'Obstacle course',
  versionScope: 'split',
  versionUrl: obDoc,
  partition: 'react · ssr-hydrate · observer-intersection · observer-mutation · spa-router',
  partitionNote: [
    '33 个关卡中选 5 个检查渲染、观察器和路由。水合页用 Preact，React 关卡测客户端挂载。',
    'Five stages selected from 33 for rendering, observers and routing. Hydration uses Preact. React covers client mounting.',
  ],
  partitionUrl: obManifest,
  snapshotRef: snap(ob),
  desc: [
    '用本地独立页面核对 React 挂载、Preact 水合、可见性触发的加载、DOM 变化和单页路由。',
    'Check React mounting, Preact hydration, visibility-triggered loading, DOM changes and client-side routing on separate local pages.',
  ],
  io: [
    '本地页面 → 读取指定的脚本状态与文本，对照关卡预期值。',
    'Local page → read the prescribed state or text and compare with that stage’s expected value.',
  ],
  metric: [
    '每关分别判断。脚本用最后一次输出判定是否通过，用多次运行计算时延中位数。',
    'The runner checks the final output for each stage and computes median latency across timed runs.',
  ],
  limit: [
    '观察器测试验证页面脚本触发，无法证明采集器会自主滚动，也不能推断任意网页正文提取质量。',
    'The observer case checks page-triggered loading. It does not establish autonomous scrolling or extraction quality on arbitrary sites.',
  ],
  requirements: [
    'Python、Obscura 可执行程序和本地静态服务。保留引擎版本和等待设置。',
    'Use Python, the Obscura binary and a local static server. Pin the engine and wait settings.',
  ],
  reviewedOn: checked,
  reviewSource: obDoc,
  status: 'fixed',
  maintenanceScope: 'task',
  maintenanceUrl: obManifest,
  maintenance: [
    '限定当前清单的五个具名关卡，独立于网页平台兼容性测试。',
    'Limited to five named stages of this manifest, separate from the web standards suite.',
  ],
  accessNote: [
    '依赖准备好后可本地运行。只选择上述五项，按关卡名称核对结果。',
    'Runs locally after setup. Select the five named stages and review their outcomes separately.',
  ],
  accessUrl: obDoc,
  availability: [
    ...problem(ob, obScope, obManifest, obRun),
    { source: ob.readme + '#L60-L79', scope: ['作者的整组统计', 'Publisher aggregate'], results: 'open' },
  ],
  paths: [
    {
      scope: obScope,
      checked,
      langs: ['en'],
      rows: [0, 1, 2],
      access: web.access,
      repository: codePolicy(ob, 'Apache-2.0'),
      license: {
        policy: 'upstream',
        checked,
        name: 'Obstacle course · vendor',
        url: obDoc + '#L14-L20',
        extra: ob.tree + '/obstacle-course/vendor',
        note: [
          '测试材料捆绑第三方前端库。转发前分别检查组件条款与仓库声明。',
          'Third-party frontend libraries ship with the fixtures. Check component terms and repository notices before redistributing.',
        ],
      },
      runtime: {
        flags: ['dynamic', 'rules', 'tools', 'localScore'],
        url: obRun + '#L103-L128',
        extra: obManifest,
        note: [
          '记录预热轮数、重复次数、超时和等待时长。通过情况和运行时延分列。',
          'Record warmup, repeat count, timeout and wait settings. Keep pass status and elapsed time separate.',
        ],
      },
      volume: {
        count: 5,
        unit: 'page',
        url: obManifest,
        note: [
          '所列 5 个不同页面，整组覆盖 33 个关卡。',
          'The selected five pages are part of a 33-stage collection.',
        ],
      },
    },
  ],
  updated: '2026-10-04',
  change: [
    '可见性观察器页面固定卡片高度，确保五批内容都能出现在视口中。',
    'The intersection observer fixture now sizes cards to keep all five batches in view.',
  ],
  links: {
    data: obManifest,
    docs: obDoc,
    code: obRun,
    license: ob.license,
    results: ob.readme + '#L60-L79',
    update: ob.root + '/commit/' + ob.ref,
  },
  references: [
    ref(ob.file(obDir + 'fixtures/ssr-hydrate.html'), 'Preact 水合页', 'Preact hydration'),
    ref(ob.file(obDir + 'fixtures/observer-intersection.html'), '可见性触发页', 'Intersection fixture'),
  ],
  uses: [
    {
      name: 'Obscura',
      kind: 'vendor',
      objectType: 'product',
      by: 'Obscura Benchmark · h4ckf0r0day',
      url: ob.root + '/blob/c2e5037b34ffa50fc90eac2bc8cad04ebd80e349/README.md#L52-L65',
      date: '2026-06-04',
      observedOn: checked,
      note: [
        '作者当时披露了 33 关整体结果。记录早于十月观察器页面修订，不能套用到修订后的页面。',
        'The project reported the full 33-stage run before the October observer fix. That result does not establish performance on the revised page.',
      ],
    },
  ],
  related: ['scraping-hydration', 'thunderbit-dynamic'],
}
export default [hydration, thunderbit, comfort, obstacle]
