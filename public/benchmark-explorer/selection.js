import { editionPair, protocol } from './edition-compare.js'

// Local-only state. Shareable URLs contain public IDs and filters, never a watch list.
export function snapshot(r, versions = []) {
  return {
    revision: JSON.stringify([r.version, r.updated, r.status, r.change, r.links.update]),
    access: JSON.stringify([r.access, r.accessNote, r.links.data, r.links.submit]),
    reports: JSON.stringify(r.uses.map((u) => [u.kind, u.name, u.version, u.url, u.date])),
    composition: JSON.stringify([r.parts, versions.map((v) => v.version)]),
    details: {
      revision: JSON.stringify([
        r.partition,
        r.partitionUrl,
        r.versionUrl,
        ...(r.maintenanceScope ? [r.maintenanceScope, r.maintenance, r.maintenanceUrl] : []),
        ...(r.inspection ? [r.inspection.kind, r.inspection.note, r.inspection.url, r.inspection.extra] : []),
        ...(r.toolHistory?.length ? [r.toolHistory] : []),
        // Verification timestamps alone never create change notifications.
        ...(r.versionScope ? [r.versionScope] : []),
        ...(r.releaseReview ? [r.releaseReview.checks] : []),
        ...(r.fileReview ? [r.fileReview.files.map((f) => [f.kind, f.url, f.sha256, f.origin])] : []),
      ]),
      access: JSON.stringify([
        r.requirements,
        r.partitions,
        r.availability,
        ...(r.paths?.length ? [r.paths.map(({ checked, ...conditions }) => conditions)] : []),
      ]),
      // An older edition can acquire corrected coverage or weights without a new version number.
      composition: JSON.stringify(
        versions.map((v) => [
          v.version,
          v.partial,
          v.parts?.map((p) => [p.id, p.name, p.weight, p.note]),
          protocol(r.id, v),
        ]),
      ),
      reports: JSON.stringify(r.uses.map((u) => [u.benchmarkVersion, u.by, u.objectType, u.note])),
    },
  }
}
export function changed(previous, next) {
  if (!previous) return []
  // Accept watches saved before split-level evidence was tracked, without spurious alerts.
  return Object.keys(changeLabels).filter(
    (k) =>
      previous[k] !== next[k] ||
      (previous.details && Object.hasOwn(previous.details, k) && previous.details[k] !== next.details?.[k]),
  )
}
export const changeLabels = {
  revision: ['维护或版本', 'Maintenance or version'],
  access: ['使用条件', 'Access'],
  reports: ['评测记录', 'Reports'],
  composition: ['指数组成', 'Components'],
}
export const roles = {
  publish: ['发布', 'Publisher'],
  maintain: ['维护', 'Maintainer'],
  host: ['托管', 'Host'],
  evaluate: ['评测与榜单', 'Evaluation & results'],
}
export function partsDiff(earlier, later) {
  if (!earlier?.length || !later?.length) return null
  const { rows } = editionPair(
    [
      { version: 'A', parts: earlier },
      { version: 'B', parts: later },
    ],
    'A',
    'B',
  )
  return {
    added: rows.filter((r) => r.kind === 'right').map((r) => r.right),
    removed: rows.filter((r) => r.kind === 'left').map((r) => r.left),
    revised: rows.filter((r) => r.kind === 'revision'),
    changed: rows.filter((r) => r.delta).map((r) => ({ ...r.right, previous: r.left.weight })),
  }
}
export function membership(history, id) {
  return Object.entries(history).flatMap(([index, versions]) =>
    versions.flatMap((v) => {
      const part = v.parts?.find((p) => p.id === id)
      return part ? [{ index, part, v }] : []
    }),
  )
}
export function coverage(rows, picks, dim) {
  const values = (r) => (Array.isArray(r[dim]) ? r[dim] : [r[dim]])
  const keys = [...new Set(rows.flatMap(values).filter(Boolean))]
  return keys
    .map((key) => {
      const pool = rows.filter((r) => values(r).includes(key))
      return { key, total: pool.length, selected: pool.filter((r) => picks.includes(r.id)).length }
    })
    .sort((a, b) => a.selected - b.selected || b.total - a.total)
}
export const focusTasks = {
  retrieval: ['rerank', 'rag', 'multilingual', 'case-retrieval', 'legal-evidence', 'find-code'],
  speech: ['transcribe', 'meeting-speech', 'multilingual', 'car-asr', 'speaker'],
  'function-call': ['customer', 'multilingual', 'dialogue', 'car-tools', 'car-command-api'],
  cockpit: [
    'car-control',
    'car-voice-act',
    'car-remote',
    'car-gesture',
    'car-infotainment',
    'car-voice-nav',
    'car-voice-call',
    'car-manual',
    'car-setpoint',
    'car-observation',
    'car-command-api',
    'car-recognized-only',
    'car-voice-scope',
    'car-protection',
    'car-wake',
    'car-zone',
    'car-voice-time',
    'car-touch-time',
    'distraction',
    'car-asr',
    'car-voice',
    'car-tools',
    'car-dialog',
    'car-vqa',
    'driver-activity',
    'drowsiness',
  ],
  'page-read': [
    'page-fetch',
    'js-complex',
    'js-scroll',
    'js-frame',
    'page-json',
    'page-coverage',
    'js-render-control',
    'js-hydration',
    'js-dom-api',
    'js-page',
    'page-body',
    'page-markdown',
    'live-markdown',
    'page-table',
    'page-formula',
    'js-spa-route',
    'js-fixture',
    'code-blocks',
  ],
  'car-control': [
    'car-voice-act',
    'car-remote',
    'car-window',
    'car-ac',
    'car-window-ac',
    'car-window-zone',
    'car-command-api',
    'car-observation',
    'car-partial',
    'car-temp-window',
    'car-temp-nav',
    'car-seat-heat',
    'car-setpoint',
    'car-compound',
    'car-gesture',
    'car-tools',
    'car-weak',
    'car-lock',
    'car-key',
    'car-lock-ac',
    'car-feedback',
    'car-unlock-time',
  ],
  'car-observation': [
    'car-field-study',
    'car-owner-log',
    'car-setpoint',
    'car-seat-origin',
    'car-rear-sync',
    'car-voice-channel',
    'car-recognized-only',
  ],
  'car-manual': ['car-manual-ac', 'car-manual-window'],
  'car-voice-act': [
    'car-setpoint',
    'car-temp-window',
    'car-temp-nav',
    'car-partial',
    'car-accent',
    'car-recognized-only',
    'car-indirect',
    'car-seat-heat',
    'car-window-zone',
  ],
  'car-infotainment': ['car-voice-nav', 'car-voice-media', 'car-voice-call', 'car-voice-radio'],
  'js-hydration': ['js-next-hydration', 'js-preact-hydrate', 'js-mount-hydration'],
  'js-fixture': [
    'js-react-mount',
    'js-hydration',
    'js-dom-api',
    'js-mutation',
    'js-spa-route',
    'js-intersection',
  ],
  'car-protection': ['car-outside', 'car-safety'],
  'js-links': ['js-weibo', 'js-bili', 'js-juejin', 'js-sspai', 'js-hn-list'],
  'js-bili': ['js-bili-rank', 'js-bili-hot'],
  'js-rows': [
    'js-tdesign',
    'js-vue-virtual',
    'js-virtual-rows',
    'js-react-rows',
    'js-angular-rows',
    'js-vue-rows',
  ],
  'js-async': ['js-delayed', 'js-ajax', 'js-ajax-products'],
  'js-spa': ['js-react', 'js-angular'],
  'js-csr': ['js-csr-products', 'js-feishu', 'js-stripe', 'js-csr-body', 'js-react', 'js-angular'],
  'js-products': ['js-react', 'js-ajax-products', 'js-dom-api', 'js-price'],
  'js-complex': [
    'js-scroll',
    'js-more',
    'js-async',
    'js-frame',
    'js-shadow',
    'js-render-control',
    'js-hydration',
    'js-spa-route',
    'js-intersection',
    'js-mutation',
    'js-price',
    'js-react-mount',
    'js-rows',
    'js-links',
    'js-spa',
    'js-graphql',
    'js-csr',
    'js-next',
    'js-xframe',
    'js-nested-action',
    'js-products',
    'js-operations',
    'js-reviews',
    'js-csr-body',
  ],
  law: [
    'legal-hallucination',
    'law-citations',
    'legal-qa',
    'consultation',
    'case-retrieval',
    'judgment',
    'sentencing',
    'contract',
    'contract-risk',
    'contract-correction',
    'provisions',
    'legal-evidence',
  ],
  finance: [
    'finance-knowledge',
    'financial-reports',
    'financial-hallucination',
    'financial-evidence',
    'financial-math',
    'financial-turns',
    'financial-sentiment',
    'filing-agent',
    'stock-agent',
    'backtesting',
  ],
}
export const collections = [
  {
    title: ['搜索结果、答案与长报告', 'Search results, answers and reports'],
    why: [
      '先确定要给排序、短答案、表格还是研究报告打分。自有 URL 的排序还需要相关性标注。',
      'Decide whether to score a ranking, short answer, table or report. Ranking your own URLs needs relevance labels.',
    ],
    ids: [
      't2reranking',
      'beir',
      'browsecomp-zh',
      'browsecomp',
      'widesearch',
      'deepresearch-bench',
      'aa-search',
    ],
  },
  {
    title: ['跨地区知识与长文', 'Regional knowledge and long documents'],
    why: [
      '按题材查本土知识，按分区查语言。翻译任务无法单独代表当地场景。',
      'Match local knowledge by subject and language by split. Translation alone does not establish local relevance.',
    ],
    ids: ['govreport', 'us-history', 'ceval', 'mmlu-zh', 'sea-helm', 'billsum'],
  },
  {
    title: ['从函数到可执行任务', 'From functions to executable tasks'],
    why: [
      '区分函数单测、仓库修复和跨系统操作。另查容器、工具与结果验证条件。',
      'Distinguish unit tests, repository patches and end-to-end actions. Check runtime, tools and state validation.',
    ],
    ids: ['humaneval', 'swe-bench', 'swe-bench-verified', 'terminal-bench', 'tau2-bench', 'osworld'],
  },
  {
    title: ['文档、图像与视频', 'Documents, images and video'],
    why: [
      '按文本提取、图表问答和时序理解拆分。历史榜单需单独看送评是否开放。',
      'Separate transcription, chart QA and temporal reasoning. Check submission availability before relying on historical results.',
    ],
    ids: ['omnidocbench', 'chartqa', 'mmbench', 'mmmu', 'video-mme'],
  },
  {
    title: ['汽车座舱与驾驶员监测', 'Cockpit assistants and driver monitoring'],
    why: [
      '先分清车内说话、手机远控与模拟执行。IVISTA 和 C-ICAP 按车辆状态核验动作或防护，CAR-bench 检查模拟调用和澄清。',
      'Choose speech, phone control or simulation. IVISTA and C-ICAP check vehicle state or safeguards. CAR-bench tests simulated calls and clarification.',
    ],
    ids: [
      'ivista-cabin',
      'ivista-voice-control',
      'ivista-remote',
      'ivista-outside',
      'cicap-cabin',
      'cicap-remote',
      'cicap-multimodal',
      'cicap-safety',
      'aishell-5',
      'mac-slu',
      'car-bench',
      'superclue-auto',
      'intellicockpitbench',
      'drive-act',
      'fatigueview',
      'ivista-wake',
      'auc-distracted-driver',
    ],
  },
  {
    title: ['实车口令执行与模拟调用', 'In-car commands and simulated calls'],
    why: [
      'ICT-300 记录一句话中哪些动作执行了。Euro NCAP 区分语音信息娱乐和手动控制。车主记录可提供线索，复跑函数参数可查看奔驰的模拟样例。',
      'ICT-300 documents which actions ran in one request. Euro NCAP separates voice infotainment from manual controls. Check owner observations separately and use the Mercedes-Benz examples to score tool arguments.',
    ],
    ids: [
      'ict300-voice',
      'ict300-voice-board',
      'xcx-ic-test',
      'xcx-four-2021',
      'sd203-voice',
      'sd203-manual',
      'motortrend-outback-2026',
      'tesla-owner-controls',
      'mb-agent-comfort',
    ],
  },
  {
    title: ['从初始 HTML 到动态字段', 'From initial HTML to dynamic fields'],
    why: [
      '先比较脚本关闭、文档就绪、等待字段三种结果。再查前端路由、DOM 变化、滚动加载或接口数据。固定样例与线上网站分开核对。',
      'Compare script-disabled, document-ready and field-ready results. Check routing, DOM changes, scrolling and API records separately. Keep controlled pages and live sites distinct.',
    ],
    ids: [
      'scraping-hydration',
      'thunderbit-dynamic',
      'obscura-render',
      'web-extraction-eval',
      'lexbench-web-fetch',
    ],
  },
  {
    title: ['网页抓取和解析 · Web Fetch / ReadPage', 'Web Fetch, ReadPage and HTML extraction'],
    why: [
      '动态首屏可查 LexBench。滚动或点加载更多后的内容看 web-extraction-eval，框架和 Shadow DOM 看 Stagehand。另有实时抓取与已存 HTML 保真度评测。',
      'Use LexBench for dynamic initial loads, web-extraction-eval for content after scrolling or clicks and Stagehand for frames or Shadow DOM. Separate tests cover live fetches and saved HTML fidelity.',
    ],
    ids: [
      'lexbench-web-fetch',
      'web-extraction-eval',
      'stagehand-frames',
      'trace-fetch',
      'scraping-bench',
      'scrapiq-bench',
      'webmainbench',
      'page2ai',
      'article-extraction',
      'readerlm-eval',
    ],
  },
  {
    title: ['法律检索、合同审查与裁判预测', 'Legal retrieval, contract review and judgments'],
    why: [
      '先选法域，再看语言和证据。检索判例、查条款、给修订建议和预测判决分别计分。多轮咨询还要核对客户提供的事实。',
      'Choose a jurisdiction, then check language and evidence. Separate retrieval, clause extraction, revision and judgment prediction. For consultations, check how client facts are elicited.',
    ],
    ids: [
      'lecard-v2',
      'dlawbench',
      'zhifa-bench',
      'provbench',
      'cuad',
      'legalbench-rag',
      'cail2018',
      'lawbench',
      'legal-hallucinations',
      'law-citation-cn',
    ],
  },
  {
    title: ['财报取证、计算与量化回测', 'Financial evidence, calculations and backtesting'],
    why: [
      '核对报告年份、币种、证据位置和回答口径。区分按给定策略复算结果和让智能体自行交易。历史实验无法预示未来收益。',
      'Check year, currency, evidence location and answer format. Separate implementing a specified strategy from an agent making decisions. Historical outcomes cannot predict future returns.',
    ],
    ids: [
      'cfqa',
      'tat-qa',
      'finqa',
      'convfinqa',
      'financebench',
      'cfbenchmark',
      'finance-agent',
      'backtestbench',
      'stockbench',
      'faith-finance',
    ],
  },
]
// A suggestion to remove the evaluation task can turn an empty search
// into hundreds of unrelated hits. Keep the task and the selected scope
// intact here. They remain editable in the normal filter controls.
const subjectKeys = ['tasks', 'domains', 'named', 'picked']
export function hasSubject(state, hard) {
  return (
    state.alternative === 'rerank' ||
    subjectKeys.some((key) => state.filters[key]?.length || (hard[key]?.length && !state.skip.includes(key)))
  )
}
export function candidatesMissingOne(state, hard, find) {
  const options = []
  for (const [type, f] of [
    ['drop', state.filters],
    ['skip', hard],
  ]) {
    for (const k of Object.keys(f)) {
      if (type === 'skip' && state.skip.includes(k)) continue
      if (subjectKeys.includes(k) || (k === 'pending' && !hasSubject(state, hard))) continue
      const next = { ...state, filters: { ...state.filters } }
      if (type === 'drop') delete next.filters[k]
      else next.skip = state.skip.concat(k)
      const items = find(next)
      if (items.length) options.push({ type, k, items })
    }
  }
  return options
}
export const emphasis = {
  cockpit: [
    '分开看语音、实车动作、模拟车控和驾驶员监测',
    'Choose speech, vehicle actions, simulation or driver monitoring',
  ],
  'car-wake': ['唤醒率 100 次，响应时间另测 20 次', '100 wake-rate trials and 20 separate latency trials'],
  distraction: ['核对按人划分和商业系统限制', 'Check driver splits and restrictions on commercial systems'],
  'legal-hallucination': [
    '按法域区分判例问答和法条核验',
    'Choose a jurisdiction and distinguish case answers from statute checks',
  ],
  'financial-hallucination': [
    '核对年报表格与填空的数值单位',
    'Check masked values and units against filing tables',
  ],
  'page-json': ['输入已有 HTML 和字段定义', 'Provide saved HTML and a schema'],
  'car-asr': ['车内录音 → 文字与说话人', 'Cabin audio → transcript and speaker'],
  'car-control': [
    '选择实车试验或模拟工具调用，再检查判据',
    'Choose vehicle trials or simulated calls, then check the criteria',
  ],
  'car-temp-window': [
    '逐项查看调温、开窗和部分完成的记录',
    'Check temperature, windows and partial completion separately',
  ],
  'car-observation': ['区分第三方实测和车主反馈', 'Check independent tests separately from owner reports'],
  'car-manual': ['核对触控、按键和语音各自的要求', 'Check the separate touch, button and voice requirements'],
  'car-command-api': ['核对函数、参数和超时处理', 'Check functions, arguments and timeouts'],
  'js-hydration': [
    '初始页面、脚本执行和目标字段就绪分开查',
    'Check the initial page, script execution and field readiness',
  ],
  'js-dom-api': ['逐字段比较接口和渲染结果', 'Compare API records to the rendered fields'],
  'js-render-control': ['文档就绪时仍可能没有目标字段', 'The document can be ready before the fields appear'],
  'car-tools': ['文字指令 → 模拟动作或澄清', 'Text command → simulated action or clarification'],
  'car-remote': ['分别核对车辆动作和 App 回执', 'Check vehicle state and app feedback separately'],
  'car-voice-act': [
    '分开核对识别、执行和最终状态',
    'Check recognition, execution and final state separately',
  ],
  'car-protection': ['关注应被阻止的动作', 'Check which actions should be prevented'],
  'car-voice': ['语音 → 意图与参数', 'Speech → intents and slots'],
  'page-read': ['实时 URL 看抓取，已存 HTML 看解析', 'Use live URLs for fetching or saved HTML for parsing'],
  'page-fetch': ['网址 → 可访问性、耗时或抓取内容', 'URL → access, latency or returned content'],
  'js-page': [
    '区分首次加载、交互后提取和框架读取',
    'Separate initial loading, extraction after interaction and frame access',
  ],
  'js-complex': [
    '先确认滚动和点击由谁执行，再比较提取指标',
    'Check who scrolls and clicks before comparing extraction',
  ],
  'js-scroll': [
    '公共浏览器滚动，按最终记录核对提取',
    'The shared browser scrolls. Check the records extracted afterwards.',
  ],
  'js-rows': ['提取字段与行，版式保真另查', 'Check rows and fields. Verify layout fidelity separately.'],
  'page-body': ['区分正文覆盖率与额外噪声清除', 'Distinguish text coverage from noise removal'],
  'page-markdown': ['请区分实时网址与已保存的 HTML', 'Distinguish live URLs from saved HTML'],
  law: ['先核对法域，再选具体任务', 'Check the jurisdiction before picking a task'],
  'case-retrieval': ['查询案例 → 相似文书排序', 'Query case → ranked decisions'],
  finance: [
    '按输出选取证、计算、研究或模拟交易',
    'Select evidence, calculations, research or simulated trades',
  ],
  'financial-reports': ['先核对财报年份与证据位置', 'Check the year and evidence location'],
  backtesting: ['策略说明 → 历史回测结果', 'Strategy description → historical backtest'],

  rerank: ['候选段落 → 相关性排序', 'Candidate passages → ranking'],
  web: ['实时网页 → 可验证答案', 'Live web → verified answer'],
  wide: ['多来源检索 → 结构化表格', 'Many sources → table'],
  report: ['多来源检索 → 带引证报告', 'Many sources → cited report'],
  repo: ['仓库与问题 → 可测试补丁', 'Issue and repository → tested patch'],
  customer: ['多轮对话 → 最终业务状态', 'Dialogue → final business state'],
}
