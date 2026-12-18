import rawCases, { revision, draftRevision } from './lex-dynamic.js'

const checked = '2026-12-17'
const at = (url, zh, en, extra) => ({ url, note: [zh, en], ...(extra ? { extra } : {}) })
const ref = (url, zh, en) => ({ url, label: [zh, en] })
function source(repo, rev, name) {
  const root = 'https://github.com/' + repo
  const file = (path) => root + '/blob/' + rev + '/' + path
  return {
    file,
    snapshotRef: { kind: 'repository', ref: rev, url: root + '/tree/' + rev },
    repository: {
      name,
      repo,
      ...at(
        file('LICENSE'),
        '固定提交的代码许可。网页、样例数据和外部服务分别核对。',
        'Code terms for this revision. Check web content, examples and external services separately.',
      ),
    },
  }
}
const stone = source('lexmount/webstone', '0515063eccf8ee920ed76a8713d606f97123ec5b', 'Apache 2.0')
const wex = source('rabiayrk/web-extraction-eval', 'd41b5c4d873d17a5328442a421162e969590ac77', 'MIT')
const stage = source('browserbase/stagehand', 'f61568c911ea94b04265d2066812e5ef1f7789d0', 'MIT')
const hf = 'https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch'
const lex = hf + '/blob/' + revision + '/'
const lexCard = lex + 'README.md'
// HF cannot preview the full 6.4 MB JSONL. Its interactive viewer uses
// zero-based row indices on the latest revision. Also link the fixed inputs.
export const lexManifest = hf + '/resolve/' + revision + '/data/category-balanced.jsonl'
export const lexDraft = hf + '/resolve/' + draftRevision + '/data/category-balanced.jsonl'
export const lexViewer = (line) => hf + '/viewer/category-balanced/test?row=' + (line - 1)
const lexData = lex + 'definitions/evaluation/category-balanced/'
const lexDocs = stone.file('src/harness/web_fetch/README.md')
const lexTerms = lex + 'THIRD_PARTY.md'
const lexAccess = ['self', 'online']
const languagePairs = (rows) => [...new Set(rows.map((x) => x.lang).filter((x) => x !== 'und'))]
const markets = (rows) => [...new Set(rows.map((x) => x.region).filter(Boolean))]
export const dynamicCases = rawCases.map(
  ([line, id, host, lang, region, schema, category, minimum, changedScopes]) => ({
    line,
    id,
    host,
    lang,
    region,
    schema,
    category,
    minimum,
    changedScopes,
  }),
)
// Match the documented acceptance schema, independent of the language
// of the task prompt or of the publisher. Task subsets can overlap.
const clientRendering = (x) =>
  [
    'client_rendered_documentation',
    'client_catalog',
    'client_router',
    'react_app',
    'javascript_rendering',
  ].includes(x.category)
// These selections use the documented examples at specific lines of
// the hash-locked viewer. Initial visibility is different from scrolling.
const isLine =
  (...lines) =>
  (x) =>
    lines.includes(x.line)
const vueGrid = isLine(151, 179, 180, 183, 190)
// Localized labels for individual cases and small intersections. Keep one
// resource ID for the track. Counts always come from the locked manifest.
export const caseTopics = [
  [
    'js-weibo',
    '微博热搜链接',
    'Weibo trending links',
    [160],
    '第 160 行要求至少 41 条热搜名称及链接。检验首批数据。',
    'Line 160 checks the first batch of at least 41 topic names and links.',
  ],
  [
    'js-bili',
    '哔哩哔哩热门与排行',
    'Bilibili popular and ranked videos',
    [147, 155],
    '两条任务分列全站排行榜与热门页。',
    'Separate cases for the sitewide ranking and popular feed.',
  ],
  [
    'js-bili-rank',
    'B 站全站排行榜',
    'Bilibili site ranking',
    [147],
    '第 147 行要求排行首批至少 80 条视频链接。',
    'Line 147 requires at least 80 initial ranked video links.',
  ],
  [
    'js-bili-hot',
    'B 站热门视频',
    'Bilibili popular feed',
    [155],
    '第 155 行要求热门页首批至少 16 条视频链接。',
    'Line 155 requires at least 16 initial popular video links.',
  ],
  [
    'js-juejin',
    '掘金首页文章链接',
    'Juejin front-page links',
    [139],
    '第 139 行要求加载至少 16 个文章名与链接。',
    'Line 139 requires at least 16 article names and links.',
  ],
  [
    'js-sspai',
    '少数派首页文章链接',
    'SSPAI front-page links',
    [131],
    '第 131 行要求加载至少 8 个文章名与链接。',
    'Line 131 requires at least eight article names and links.',
  ],
  [
    'js-tdesign',
    'TDesign 中文表格',
    'TDesign Chinese table',
    [190],
    '第 190 行核对首个基础表格中的至少三行。只查真实数据行。',
    'Line 190 checks at least three records from the first basic table.',
  ],
  [
    'js-protable',
    'ProTable 参数说明',
    'ProTable API text',
    [156],
    '第 156 行以正文片段验收。无法证明参数表行级还原。',
    'Line 156 checks text anchors. Table row reconstruction is unverified.',
  ],
  [
    'js-feishu',
    '飞书帮助中心正文',
    'Feishu help article',
    [11],
    '第 11 行查企业 AI 功能使用数据的帮助文档。原清单未指定目标语种。',
    'Line 11 checks a help article on company AI usage data. Its target language is unspecified.',
  ],
  [
    'js-stripe',
    'Stripe API 文档正文',
    'Stripe API reference text',
    [48],
    '第 48 行只查文档正文。未指定目标语种，未调用支付接口。',
    'Line 48 checks reference text. No target language is specified and no payment API is called.',
  ],
  [
    'js-usgs',
    'USGS 地震地图列表',
    'USGS earthquake list',
    [189],
    '第 189 行查随地图加载的至少 39 条地震记录，无法评价地图图像。',
    'Line 189 requires at least 39 earthquake records loaded with the map. The map image is outside scope.',
  ],
  [
    'js-hn-list',
    'Hacker News 搜索列表',
    'Hacker News search list',
    [188],
    '第 188 行检查 Algolia 初始搜索页中至少 24 条结果的标题和链接。',
    'Line 188 checks titles and links for at least 24 initial results on Algolia.',
  ],
  [
    'js-vue-virtual',
    'Vue 虚拟列表首屏',
    'Initial Vue virtualized rows',
    [151, 180],
    'Quasar、PrimeVue 两条英文任务，分别至少 8 行和 4 行。',
    'The two English Quasar and PrimeVue cases require at least eight and four initial rows, respectively.',
  ],
  [
    'js-csr-products',
    '客户端渲染的商品记录',
    'Client-rendered products',
    [194, 197],
    '第 194、197 行，商品目录和 React 商品页，各按首批字段验收。',
    'Lines 194 and 197 cover the initial fields on a catalog and a React product page.',
  ],
]
const lexGroups = {
  ...Object.fromEntries(
    caseTopics.map(([task, zh, en, lines, detail, translation]) => [
      task,
      [isLine(...lines), zh, en, detail, translation],
    ]),
  ),
  'js-virtual-rows': [
    isLine(151, 178, 180, 182),
    '虚拟列表首屏记录',
    'Initial virtualized rows',
    'Quasar、Tabulator、PrimeVue、PrimeNG 四个英文任务分别验收至少 8、16、4、4 行。只核对初始可见区。',
    'Quasar, Tabulator, PrimeVue and PrimeNG require at least 8, 16, 4 and 4 initial rows in four English cases. Scrolling is outside scope.',
  ],
  'js-vue-rows': [
    vueGrid,
    'Vue 组件的初始表格行',
    'Initial Vue component rows',
    '选取 Quasar、PrimeVue、Vuetify 和 TDesign 组件示例。五题中只有第 190 行标注中文，最低三行。',
    'Selected Quasar, PrimeVue, Vuetify and TDesign examples. Only line 190 of the five specifies Chinese. It requires at least three rows.',
  ],
  'js-vue-body': [
    isLine(142, 157, 159, 184, 185, 208),
    'Vue 组件文档正文',
    'Vue component documentation',
    '中文看 NutUI、Arco、Layui Vue，英文看 Vuetify、Quasar。六例均查指定正文片段。',
    'Six body-text cases include NutUI, Arco and Layui Vue in Chinese, and Vuetify and Quasar in English.',
  ],
  'js-react-rows': [
    isLine(149, 202),
    'React 组件的初始表格行',
    'Initial React component rows',
    '选取 Syncfusion React 和 MUI React Data Grid 的两个英文样例，至少 10、4 行，不验证点击翻页。',
    'Two English examples for Syncfusion React and MUI React Data Grid. At least 10 and 4 rows respectively. No page-turn action is tested.',
  ],
  'js-angular-rows': [
    isLine(152),
    'Angular 初始表格行',
    'Initial Angular table rows',
    'Angular Material 第一个基础表格示例，至少 8 行。',
    'The first Angular Material basic table example. At least eight rows.',
  ],
  'js-csr-body': [
    (x) => clientRendering(x) && x.schema === 'body_text',
    '客户端渲染的正文',
    'Client-rendered body text',
    '第 11、48 行均为客户端渲染文档，未标注目标语种。不能从站点所在地区推定任务语言。',
    'Lines 11 and 48 target client-rendered docs. Both lack an explicit target language. A host name cannot establish task language.',
  ],
  'js-products': [
    (x) => ['product', 'catalog_product'].includes(x.schema),
    '动态商品记录',
    'Dynamic product records',
    '四题取商品或商品目录字段，均标为英文。分别核对首批 6、12、6 和 16 条记录。',
    'Four English product and catalog cases require initial sets of 6, 12, 6 and 16 items respectively.',
  ],
  'js-operations': [
    (x) => x.schema === 'api_operation',
    '动态 API 文档',
    'Rendered API documentation',
    '第 199、205 行核对接口操作，分别至少 20、16 条。未运行接口。',
    'Lines 199 and 205 require at least 20 and 16 described operations. API calls are outside scope.',
  ],
  'js-reviews': [
    (x) => x.schema === 'review',
    '动态评论记录',
    'Dynamic review records',
    '第 196 行核对 20 条 GraphQL 评论，第 200 行核对内嵌状态中的 5 条评论。',
    'Line 196 checks 20 GraphQL reviews. Line 200 checks five reviews in embedded state.',
  ],
  'js-react': [
    (x) => x.category === 'react_app',
    'React 商品页',
    'React product page',
    '第 197 行，核对首次加载的 16 件商品，未进入结账流程。',
    'Line 197 checks the 16 initial products. Checkout is outside scope.',
  ],
  'js-angular': [
    (x) => x.category === 'client_router',
    'Angular 路由页面',
    'Angular client routing',
    '第 198 行，按初始手机目录中的名称与描述验收，无须手动切换路由。',
    'Line 198 checks names and descriptions in the initial phone catalog without manual navigation.',
  ],
  'js-delayed': [
    (x) => x.category === 'delayed_render',
    '延迟渲染',
    'Delayed rendering',
    '第 195 行，核对自动延迟出现的 10 条引语。无固定延迟达标线。',
    'Line 195 checks ten quotes that appear after a delay. There is no fixed latency target.',
  ],
  'js-ajax': [
    (x) => x.category === 'async_api',
    '异步接口返回内容',
    'Content from asynchronous APIs',
    '第 192 与 193 行要求至少读到 10 条引语和 12 件商品。',
    'Lines 192 and 193 require at least ten quotes and twelve products.',
  ],
  'js-ajax-products': [
    (x) => x.category === 'async_api' && x.schema === 'product',
    '异步商品列表',
    'Asynchronous product list',
    '第 193 行，按首批 12 件商品字段验收。',
    'Line 193 checks fields of the initial twelve products.',
  ],
  'js-csr': [
    clientRendering,
    '客户端生成内容',
    'Client-rendered content',
    '按五类客户端或脚本渲染标签选 7 个任务，3 个标为英文。只检查内容，读取方法可以不同。',
    'Seven cases in five client or script rendering categories. Three specify English. They check content and permit different retrieval methods.',
  ],
  'page-body': [
    (x) => x.schema === 'body_text',
    '动态正文',
    'Dynamic body text',
    '按 body_text 口径取 34 题，中文 5、英文 24，另有 2 题未标语种。只按规定片段计分。',
    '34 body_text contracts include 5 Chinese, 24 English and two without a target language. Check the required regions.',
  ],
  'js-rows': [
    (x) => x.schema === 'table_row',
    '动态表格行',
    'Dynamic table rows',
    '19 条 table_row 任务，英文 14、中文 1、葡语 1、阿语 3。按行和字段验收，无法评价视觉布局。',
    '19 table_row cases, 14 English, 1 Chinese, 1 Portuguese and 3 Arabic. These test rows and fields. Visual layout is outside scope.',
  ],
  'js-links': [
    (x) => x.schema === 'named_link',
    '动态列表中的标题与链接',
    'Labels and links in loaded lists',
    '30 条 named_link 任务，其中 5 条中文。核对名称与链接，范围限任务指定的首批内容。',
    '30 named_link cases include five Chinese ones. Check labels and links within the initial content defined for each case.',
  ],
  'js-async': [
    (x) => ['async_api', 'delayed_render'].includes(x.category),
    '异步请求与延迟加载',
    'Async APIs and delayed loading',
    '两个异步接口任务和一个延时呈现任务，规定记录数分别为 10、12、10。没有统一等待秒数。',
    'Two async API cases and one delayed rendering case require 10, 12 and 10 records. No common wait time is imposed.',
  ],
  'js-frame': [
    (x) => x.category === 'embedded_frame',
    '自动加载的 iframe',
    'Automatically loaded iframe',
    '第 201 行，要求 14 个科名。允许读取子文档。不能推出跨站 iframe 或嵌套点击能力。',
    'Line 201 requires 14 family names and allows reading the subdocument. It does not establish cross-site or nested click behavior.',
  ],
  'js-spa': [
    (x) => ['react_app', 'client_router'].includes(x.category),
    'React 与 Angular 应用',
    'React and Angular applications',
    '第 197、198 行分别核对默认的商品和手机目录。均限首次加载。',
    'Lines 197–198 cover the default product and phone catalogs. Both are limited to initial loads.',
  ],
  'js-graphql': [
    (x) => x.category === 'graphql',
    'GraphQL 页面',
    'GraphQL page',
    '第 196 行按首批 20 条评论验收，无需额外交互。',
    'Line 196 checks the first 20 reviews without further interaction.',
  ],
}
// Derive shared task subsets from the actual case IDs. A filter for
// rendered text can be combined with CSR, while a different output
// on a different page cannot satisfy both constraints.
const subsets = Object.fromEntries(
  Object.entries(lexGroups).map(([task, [test]]) => {
    const items = dynamicCases.filter(test)
    return [
      task,
      new Set(
        Object.entries(lexGroups)
          .filter(([, [matches]]) => items.length && items.every(matches))
          .map(([key]) => key),
      ),
    ]
  }),
)
export function isCaseSubset(subtask, task) {
  return subsets[subtask]?.has(task) ?? false
}
export function matchingCases(...sets) {
  const selections = sets.map((f) => {
    const tasks = f.tasks?.filter((task) => lexbench.tasks.includes(task))
    const tests =
      tasks?.length && tasks.every((task) => Object.hasOwn(lexGroups, task))
        ? tasks.map((task) => lexGroups[task][0])
        : []
    const languages = f.langs?.includes('both') ? ['en', 'zh'] : f.langs
    return (row) =>
      (!tests.length || tests.some((test) => test(row))) &&
      (!languages?.length || languages.includes(row.lang)) &&
      (!f.region?.length || f.region.includes(row.region))
  })
  return dynamicCases.filter((row) => selections.every((test) => test(row)))
}
const lexSetup = [
  '按数据锁下载 v5 完整定义，使用 Webstone 选择 category-balanced 和 main 或 full，保存响应再判分。实时读取需要联网，按工具另计费用。',
  'Download the locked v5 definitions. Use Webstone with category-balanced and main or full scope. Save responses for scoring. Live reads need network access and tool-specific budgets.',
]
const lexMain = ['Web Fetch v5 · 动态网页分区', 'Web Fetch v5 · dynamic track']
function lexPath(scope, rows, zh, en, task) {
  return {
    scope,
    checked,
    access: lexAccess,
    rows: [0, 1],
    langs: languagePairs(rows),
    ...(rows.every((x) => x.lang === 'und') ? { languageEvidence: lexManifest } : {}),
    region: markets(rows),
    ...(task ? { task } : {}),
    repository: stone.repository,
    runtime: {
      flags: ['tools', 'rules', 'localScore', 'dynamic'],
      url: lexDocs,
      note: lexSetup,
      extra: stone.file('evaluation/lexbench-webfetch.json#L115-L132'),
    },
    volume: { count: rows.length, unit: 'task', ...at(lexManifest, zh, en, lexCard + '#L36-L49') },
    license: {
      checked,
      name: 'Apache 2.0 + third-party terms',
      policy: 'mixed',
      ...at(
        lexTerms + '#L1-L11',
        '项目要求和代码适用 Apache 2.0。用于判分的网页参考文字保留来源条款，未随项目获得额外复用许可。',
        'Apache 2.0 covers project requirements and code. Reference text keeps the original site terms. No additional reuse permission is granted.',
        lex + 'LICENSE',
      ),
    },
  }
}
const lexbench = {
  id: 'lexbench-web-fetch',
  name: 'LexBench Web Fetch · Dynamic',
  type: 'bench',
  target: 'product',
  adoptionReview: {
    checked,
    ...at(
      'https://webstone.lexmount.io/?track=webfetch-api',
      '公开的 530 题报告与本版 532 题范围不同。未用旧报告或其他 100 题对比推断 v5 分区的采用。',
      'The 530-case report differs from this 532-case release. Neither that report nor a separate 100-case comparison establishes use of this v5 subset.',
    ),
  },
  alias:
    'LexBench-Web-Fetch Webstone Lexmount 逐岳 WebFetch ReadPage 动态页面 异步加载 GraphQL SPA React Angular iframe',
  country: ['CN'],
  org: 'LexMount · 北京市逐岳科技有限公司',
  countryNote: [
    '发布组织见 Webstone 的 NOTICE。Lexmount 服务条款列明北京签约主体。',
    'The Webstone NOTICE credits LexMount. Its service terms identify the Beijing entity.',
  ],
  countryUrl: 'https://browser.lexmount.cn/terms',
  region: markets(dynamicCases),
  langs: languagePairs(dynamicCases),
  bilingual: true,
  partitions: languagePairs(dynamicCases).map((lang) => ({
    lang,
    region: markets(dynamicCases.filter((x) => x.lang === lang)),
    access: lexAccess,
  })),
  languageNote: [
    '按数据清单的目标内容语种筛选。中文 12、英文 53，其余已标语种 31，未标 4。两种语言的题目不逐条平行。',
    'Target content languages include 12 Chinese and 53 English cases, 31 other tagged cases and four untagged. Chinese and English tasks are not parallel.',
  ],
  languageUrl: lexManifest,
  regionNote: [
    '只按任务明确给出的 target_region 匹配。中国 12 个，美国 52 个。该字段表示目标市场，不保证所有页面只在当地可用。',
    'Uses explicit target_region tags only, including 12 China and 52 US targets. These describe target markets. They do not establish geographical access restrictions.',
  ],
  regionUrl: lexManifest,
  domains: ['search', 'agents'],
  tasks: ['page-read', 'page-fetch', 'js-page', 'js-complex', ...Object.keys(lexGroups)],
  access: lexAccess,
  version: 'v5.0.0 · category-balanced / dynamic',
  versionUrl: lex + 'VERSIONING.md#L79',
  reviewedOn: checked,
  status: 'fixed',
  maintenanceScope: 'split',
  maintenanceUrl: lexCard + '#L52-L62',
  maintenance: [
    '固定 v5.0.0 数据快照。发布方在全套 532 题中修订 17 页的 19 处范围设置，历史版和其他 100 题报告另算。',
    'Pinned to v5.0.0. The publisher corrected 19 scope settings on 17 pages across the 532 tasks. Keep historical releases and other 100-case reports separate.',
  ],
  snapshotRef: { kind: 'data', ref: revision, url: hf + '/tree/' + revision },
  desc: [
    '给定真实网址，检查首次自动加载后是否读全指定正文、列表或表格行。涵盖中文排行榜、延迟呈现和嵌入式页面。',
    'Check required text, lists or table rows after automatic loading on live URLs. Includes Chinese lists, delayed content and an embedded frame.',
  ],
  io: [
    '目标 URL 与读取范围 → 指定内容、结构或记录',
    'Target URL and scope → specified content, structure or records',
  ],
  metric: [
    '逐题按 main 或 full 规则核对正文覆盖、字段或最低记录数。100 个动态任务只占 v5 的一个分区，不能混入静态和受限页面。',
    'Per-case main or full requirements check text coverage, fields or record minimums. Keep the 100 dynamic cases separate from static and access-restricted pages.',
  ],
  limit: [
    '部分任务允许用内嵌数据或接口。通过不证明执行过脚本、翻页、无限滚动、点击加载或保留 Markdown 样式。目标站点会变化。',
    'Some cases allow embedded data or API reads. A pass cannot prove script execution, pagination, scrolling, clicks or Markdown fidelity. Live content can change.',
  ],
  requirements: lexSetup,
  accessNote: lexSetup,
  accessUrl: lexDocs + '#L28-L40',
  partition: 'category-balanced · track=dynamic',
  partitionUrl: lexManifest,
  partitionNote: [
    '按 track 选 100 题，不能只筛选 category=dynamic_content。分项会重叠，不能相加。',
    'Select by track to obtain 100 cases. The dynamic_content category alone is incomplete. Subtasks overlap.',
  ],
  updated: '2026-12-17',
  change: [
    '逐题对比 v5 与未打标签的 847bc590 草稿。在相同的 532 个编号中，动态分区有 17 个页面调整了 19 个正文范围设置。两次取数使用相同任务 ID。',
    'Compared with the untagged 847bc590 draft, v5 adjusts 19 main or full content scopes across 17 dynamic cases. All 532 IDs align between the two files.',
  ],
  links: {
    update: hf + '/commit/e1102cc958d388372ec662d639c6b5fd14001e09',
    data: hf + '/resolve/' + revision + '/definitions/evaluation/category-balanced/dataset.json',
    code: stone.snapshotRef.url,
    docs: lexDocs,
    source: lexCard,
    license: lexTerms,
  },
  references: [
    ref(lexDraft, '修订前清单 · 847bc590 草稿', 'Previous manifest · 847bc590 draft'),
    ref(lexData + 'source-inputs.json', '完整输入 SHA-256', 'Full input SHA-256'),
    ref(stone.file('NOTICE'), '项目署名', 'Attribution'),
    ref(lex + 'NOTICE', '数据集声明', 'Dataset notice'),
    ref(lexCard + '#L105-L107', '内容使用范围', 'Reference material scope'),
  ],
  availability: [
    { scope: lexMain, questions: 'open', answers: 'open', source: lexData + 'dataset.json' },
    {
      scope: ['Webstone 读取和判分工具', 'Webstone retrieval and scoring'],
      code: 'open',
      scorer: 'open',
      source: lexDocs,
    },
  ],
  paths: [
    lexPath(
      lexMain,
      dynamicCases,
      '按固定清单解析 532 个任务，track=dynamic 对应 100 个唯一 ID。',
      'Of 532 entries, exactly 100 unique IDs have track=dynamic.',
    ),
    ...Object.entries(lexGroups).map(([task, [test, zh, en, zn, an]]) =>
      lexPath([zh, en], dynamicCases.filter(test), zn, an, task),
    ),
  ],
  related: ['web-extraction-eval', 'stagehand-frames', 'scraping-bench', 'webmainbench'],
}

const wx = wex.file('README.md')
const wxResults = wex.file('results/runs.csv')
const wxAccess = ['self', 'offline']
const wxSetup = [
  '准备 Python 3.12、Chromium 和 Playwright。handwritten 可在本机合成站用纯 HTTP 和浏览器分别运行。大模型方案另需服务与预算。',
  'Prepare Python 3.12, Chromium and Playwright. Run the handwritten baseline on loopback with either plain HTTP or a browser. Model variants need separate access and budget.',
]
// Site experiment on the two fetch modes. Each row is an unweighted
// mean over ten site instances. Verified against the paired CSV in tests.
export const loadingReview = [
  ['csr', ['客户端渲染', 'Client rendering'], 0, 1],
  ['infinite', ['无限滚动', 'Infinite scroll'], 0.223409, 1],
  ['load_more', ['加载更多', 'Load more'], 0.223409, 1],
  ['next_only', ['仅下一页', 'Next link only'], 1, 1],
]
export const loadingSource = wex.file('wxeval/fetch.py#L38-L86')
const wxMain = ['本地合成站 · 加载变体', 'Local generated sites · loading variants']
const wxTasks = [
  ['js-scroll', 'infinite', '无限滚动', 'Infinite scroll'],
  ['js-more', 'load_more', '点击加载更多', 'Load more button'],
  ['js-csr', 'csr', '客户端渲染', 'Client-side rendering'],
  ['js-next', 'next_only', '仅下一页链接', 'Next link only'],
]
function wxPath(task, variant, zh, en) {
  return {
    ...(task ? { task } : {}),
    scope: task ? [zh + ' · ' + variant, en + ' · ' + variant] : wxMain,
    checked,
    rows: [0, 1],
    access: wxAccess,
    langs: ['en'],
    repository: wex.repository,
    runtime: {
      flags: ['tools', 'rules', 'localScore', 'dynamic', 'httpComparison'],
      note: wxSetup,
      url: wx + '#L179-L216',
      extra: loadingSource,
    },
    volume: {
      count: task ? 10 : 40,
      unit: 'scene',
      ...at(
        wxResults,
        '2 类网站 × 5 个种子 × ' + (task ? '1' : '4') + ' 种加载方式。相同实例跨工具只计一次。',
        '2 site types × 5 seeds × ' +
          (task ? '1 variant.' : '4 variants.') +
          ' Count each instance once across extractors.',
        wx + '#L32-L57',
      ),
    },
    license: {
      checked,
      policy: 'upstream',
      name: 'MIT · synthetic generator',
      ...at(
        wx + '#L304-L317',
        '作者说明商品与招聘记录由词表合成，项目采用 MIT。未另列生成数据的独立许可。真实引文站的内容另查，未计入此分区。',
        'Synthetic products and jobs come from word lists. The project uses MIT and lists no separate output license. Live quotations are outside this subset.',
        wex.file('LICENSE'),
      ),
    },
  }
}
const wxbench = {
  id: 'web-extraction-eval',
  name: 'web-extraction-eval',
  type: 'bench',
  target: 'product',
  alias:
    'WXEval web extraction infinite scrolling load more CSR next only client rendered 实体字段 抽取 无限滚动 瀑布流 翻页 加载更多',
  org: 'Rabia Yoruk',
  country: ['TR'],
  countryNote: [
    '作者的公开 GitHub 资料标注土耳其伊斯坦布尔。合成站点不限定本地市场。',
    'The author lists Istanbul, Türkiye on GitHub. The generated sites target no specific national market.',
  ],
  countryUrl: 'https://github.com/rabiayrk',
  region: [],
  langs: ['en'],
  domains: ['search', 'agents'],
  tasks: [
    'page-read',
    'js-page',
    'js-complex',
    'js-fixture',
    'js-price',
    'js-products',
    'js-csr-products',
    'js-records',
    ...wxTasks.map((x) => x[0]),
  ],
  access: wxAccess,
  reviewedOn: checked,
  version: 'wxeval 0.1.0 · loading',
  versionUrl: wex.file('pyproject.toml#L1-L9'),
  snapshotRef: wex.snapshotRef,
  desc: [
    '在本地商品和招聘站上，测无限滚动、点击加载更多、JS 渲染和仅有下一页链接时能提取多少记录，字段是否准确。',
    'Measure record coverage and field accuracy on local product and job sites with infinite scroll, Load more, client rendering and next-only pagination.',
  ],
  io: [
    '固定随机种子的合成站点 → 对照真值核验结构化记录',
    'Seeded local sites → compare structured records with generated ground truth',
  ],
  metric: [
    '规范化后按记录一对一匹配，按字段汇总微平均 F1。覆盖率是匹配的真值记录占比，另报重复与错误合并。',
    'Normalize and align records one-to-one for micro field F1. Coverage is the matched fraction of ground-truth records. Duplicates and wrong merges are separate.',
  ],
  limit: [
    '公共加载器负责滚动、点按钮和兜底翻页。只能证明加载后的提取效果。不能据此推断工具自主浏览或实时网站成功率。',
    'The shared fetcher handles scrolling, button clicks and fallback pagination. Scores reflect extraction after loading. Autonomous navigation and live-site success are unmeasured.',
  ],
  requirements: wxSetup,
  accessNote: wxSetup,
  accessUrl: wx + '#L179-L216',
  status: 'fixed',
  maintenanceScope: 'method',
  maintenanceUrl: wx + '#L70-L82',
  maintenance: [
    '固定提交内的生成器、公共浏览器和评分脚本。原结果的 110 个站点实例覆盖 11 种变体，本页只取加载组。',
    'Pinned generator, shared browser and scorer. The published 110 site instances cover 11 variants. This view selects the loading group.',
  ],
  partition: 'browser · loading · seeds 1–5',
  partitionUrl: wx + '#L81-L95',
  partitionNote: [
    '店铺和职位各 5 个种子，四类加载方式共 40 个实例。本地复核了 handwritten 规则基线。',
    'Five seeds for each of two sites across four loading variants, or 40 instances. The handwritten baseline was rerun locally.',
  ],
  updated: '2026-11-17',
  change: [
    '修正本地分页缓存命中后下一页绝对地址的端口，并在 Crawl4AI 模型适配器缓存中区分页面 URL。相同内容的不同页可能有不同的下一页地址。',
    'Rebind cached next links to the local server port. The Crawl4AI model adapter also distinguishes URLs in its cache because identical bodies may point to different next pages.',
  ],
  links: {
    update: 'https://github.com/rabiayrk/web-extraction-eval/commit/864660940be50c482839fc6f8d9307e36f0b9092',
    data: wex.file('wxeval/sites/data.py'),
    code: wex.snapshotRef.url,
    docs: wx,
    results: wxResults,
    license: wx + '#L304-L317',
  },
  references: [
    ref(wex.file('wxeval/sites/render.py#L74-L102'), '商品价格字段和页面结构', 'Product prices and layout'),
    ref(loadingSource, '纯 HTTP 与浏览器模式', 'HTTP and browser modes'),
    ref(wex.file('wxeval/systems/base.py#L75-L100'), '下一页的兜底查找', 'Fallback next link'),
    ref(
      'https://github.com/rabiayrk/web-extraction-eval/commit/b4ae55225bb6d74c690657e3c3b86a8cb09a1670',
      'Crawl4AI 适配器缓存修订',
      'Crawl4AI adapter cache change',
    ),
    ref(wex.file('wxeval/eval/metrics.py#L108-L204'), '记录匹配与评分', 'Alignment and scoring'),
    ref(wx + '#L281-L283', '公共加载器边界', 'Shared fetcher limitations'),
    ref(wx + '#L202-L208', '原完整运行的历史开销', 'Historical cost of the full run'),
  ],
  availability: [
    {
      scope: wxMain,
      questions: 'open',
      answers: 'open',
      source: wex.file('wxeval/sites/render.py#L229-L282'),
    },
    {
      scope: ['运行、判分及作者结果', 'Runner, scoring and results'],
      scorer: 'open',
      code: 'open',
      results: 'open',
      source: wx,
    },
  ],
  uses: [
    ...[
      ['Crawl4AI', '0.9.5'],
      ['ScrapeGraphAI', '2.3.1'],
    ].map(([name, version]) => ({
      name,
      version,
      kind: 'third',
      by: 'Rabia Yoruk',
      objectType: 'product',
      observedOn: checked,
      benchmarkVersion: 'wxeval 0.1.0 · browser',
      url: wx + '#L59-L96',
      note: [
        '作者公开了公共浏览器下的工具结果。两种 Crawl4AI 配置按同一产品计。',
        'The author reports tool results with a shared browser. Two Crawl4AI settings count as one product.',
      ],
    })),
  ],
  paths: [wxPath(), ...wxTasks.map((args) => wxPath(...args))],
  related: ['lexbench-web-fetch', 'scraping-bench', 'stagehand-frames'],
}

const stTask = (path) => stage.file('packages/evals/tasks/bench/' + path + '.ts')
const stDocs = stage.file('packages/evals/README.md')
const stAccess = ['self', 'online']
const stSetup = [
  '按 Evals 说明安装 pnpm 工作区并构建工具，选本地或 Browserbase 浏览器。测试页托管在线，模型与云浏览器费用按实际配置计算。',
  'Install and build the pnpm workspace per the Evals guide. Choose a local or Browserbase browser. Fixtures are online. Price models and hosted sessions separately.',
]
const stHost = 'https://stagehand-eval-sites.vercel.app/sites/'
const stTests = [
  [
    'js-frame',
    'extract/iframe_hn',
    '跨站 iframe 标题',
    'Cross-site iframe title',
    '在嵌入页抽取第一条新闻标题，再匹配预设子串。',
    'Extract the first story title in the embedded page and check a fixed substring.',
  ],
  [
    'js-shadow',
    'act/shadow_dom',
    'Shadow DOM 操作后读回',
    'Shadow DOM action and readback',
    '点击后抽取页面文字并核对成功提示。只测试一次状态变化。',
    'After a click, extract text and check a confirmation. One state change only.',
  ],
  [
    'js-nested-action',
    'act/nested_iframes_2',
    '两层框架中的点击',
    'Double-nested frame click',
    '点击内层按钮，由脚本读取并核对消息。未测试内容抽取。',
    'Click the inner button. A script checks the resulting message. This task does not measure content extraction.',
  ],
]
const stagehand = {
  id: 'stagehand-frames',
  name: 'Stagehand Evals · iframe & Shadow DOM',
  type: 'bench',
  target: 'agent',
  adoptionReview: {
    checked,
    ...at(
      stDocs + '#L58-L79',
      '可按选定模型运行。配置说明和测试页检查无法证明某个产品在这三个任务上报告过结果。',
      'Models are selectable. Configuration examples and fixture checks do not establish reported product results for these tasks.',
    ),
  },
  alias:
    'Browserbase Stagehand OOPIF Cross-origin iframe ShadowRoot shadow tree 跨域嵌入框架 嵌套 iframe 影子 DOM',
  org: 'Browserbase',
  country: ['US'],
  countryUrl: 'https://github.com/browserbase',
  countryNote: [
    '发布机构的 GitHub 资料列明美国，测试页的托管位置不参与判定。',
    'The publisher lists the United States on GitHub. Fixture hosting does not determine origin.',
  ],
  langs: ['en'],
  region: [],
  domains: ['search', 'agents'],
  tasks: ['page-read', 'js-page', 'js-complex', 'js-frame', 'js-xframe', 'js-shadow', 'js-nested-action'],
  access: stAccess,
  reviewedOn: checked,
  version: 'packages/evals · f61568c9',
  versionUrl: stage.snapshotRef.url,
  snapshotRef: stage.snapshotRef,
  status: 'fixed',
  maintenanceScope: 'task',
  maintenanceUrl: stTask('extract/iframe_hn'),
  maintenance: [
    '锁定三份任务脚本的提交。测试页可独立变动，复测前确认页面状态。',
    'Pinned revision of three task scripts. Hosted fixtures can change independently. Verify them before reruns.',
  ],
  desc: [
    '在指定测试页核对跨站 iframe 的新闻标题、Shadow DOM 点击后的提示，以及双层 iframe 内动作是否完成。',
    'Check a title in a cross-site iframe, read the confirmation after a Shadow DOM click, and verify an action in a nested frame.',
  ],
  io: [
    '固定测试页和英文指令 → 文本字段、界面反馈或 DOM 断言',
    'Hosted test page and English prompt → text field, confirmation or DOM assertion',
  ],
  metric: [
    '分别按首条标题包含目标文本、提示文本命中、内层消息相等判定。每项按次记录成功或失败。',
    'The title and confirmation use substring checks. The inner-frame message must match after normalization. Record pass or fail separately per trial.',
  ],
  limit: [
    '双层 iframe 只验动作。跨站标题只验一个字段。Shadow DOM 只验点击后的文字。均无法证明整页保真、任意深度解析或无限滚动。',
    'Nested frames test an action. Cross-site extraction checks a single field. Shadow DOM checks post-click text. Full-page fidelity, arbitrary depth and infinite scroll are outside scope.',
  ],
  requirements: stSetup,
  accessNote: stSetup,
  accessUrl: stDocs + '#L8-L31',
  partition: 'bench/extract + bench/act',
  partitionUrl: stTask('extract/iframe_hn'),
  partitionNote: [
    '一个 extract 任务、两个 act 任务。核对了三个在线页面的原始断言目标，未调用模型或复跑完整 Agent。',
    'One extract task and two act tasks. Fixture targets were checked in the browser without running models or the full agent.',
  ],
  updated: '2026-10-08',
  change: [
    '三个任务脚本都将测试目标从 GitHub Pages 改到 Vercel。跨站框架仍需加载另一域的内容。11 月清理注释未改变判定。',
    'All three tasks moved their evaluation pages from GitHub Pages to Vercel. The cross-site case still loads another origin. November comment cleanup left the checks unchanged.',
  ],
  links: {
    update: 'https://github.com/browserbase/stagehand/commit/0f3d0df1b028b50564bf56ff47070ddfd9fdf823',
    code: stage.snapshotRef.url,
    source: stTask('extract/iframe_hn'),
    docs: stDocs,
    demo: stHost + 'iframe-hn/',
  },
  references: [
    ref(
      'https://github.com/browserbase/stagehand/commit/780dce0946c2303830bc5b913487ce2b243dc3ad',
      '核对后续注释清理',
      'Later comment cleanup',
    ),
    ref(stTask('act/shadow_dom'), 'Shadow DOM 读回脚本', 'Shadow DOM readback script'),
    ref(stTask('act/nested_iframes_2'), '嵌套点击脚本', 'Nested click script'),
    ref(stHost + 'shadow-dom/', 'Shadow DOM 测试页', 'Shadow DOM fixture'),
    ref(stHost + 'nested-iframes-2/', '双层框架测试页', 'Nested frame fixture'),
  ],
  availability: stTests.map(([, path, zh, en]) => ({
    source: stTask(path),
    scope: [zh, en],
    code: 'open',
    questions: 'open',
    answers: 'open',
    scorer: 'open',
  })),
  paths: stTests.map(([task, path, zh, en, zn, an], i) => ({
    task,
    scope: [zh, en],
    checked,
    langs: ['en'],
    rows: [i],
    access: stAccess,
    repository: stage.repository,
    runtime: {
      flags: ['tools', 'rules', 'dynamic'],
      note: stSetup,
      url: stDocs + '#L58-L79',
      extra: stTask(path),
    },
    volume: { count: 1, unit: 'task', ...at(stTask(path), zn, an) },
    license: {
      checked,
      policy: 'upstream',
      name: 'MIT · fixture content separate',
      ...at(
        stage.file('LICENSE'),
        'MIT 覆盖仓库软件。脚本访问托管的测试页，内嵌新闻与外站素材的授权另查。',
        'MIT covers repository software. Check terms for embedded stories and externally hosted fixture material separately.',
        stTask(path),
      ),
    },
  })),
  related: ['lexbench-web-fetch', 'web-extraction-eval'],
}
export default [lexbench, wxbench, stagehand]
