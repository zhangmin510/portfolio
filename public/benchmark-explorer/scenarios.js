import { dynamicGoal, vehicleGoal, vehicleContext } from './protocol-intent.js'
import { caseTopics } from './dynamic-pages.js'

// A narrower task must be supported by the record itself. Use the same labels
// for typed search, the task picker and the selected-condition chips.
const tasks = [
  ['cockpit', '汽车座舱', 'Automotive cockpit'],
  ['car-asr', '座舱语音转写', 'In-car transcription'],
  ['car-wake', '车载语音唤醒', 'In-car wake words'],
  ['distraction', '驾驶员分心动作', 'Driver distraction actions'],
  ['page-json', '网页转 JSON', 'HTML to JSON'],
  ['legal-hallucination', '法律幻觉', 'Legal hallucinations'],
  ['law-citations', '法条引注核验', 'Statutory citation checks'],
  ['financial-hallucination', '财报数值幻觉', 'Financial table hallucinations'],
  ['car-voice', '车载语音意图', 'In-car speech understanding'],
  ['car-interface', '车内操控界面规程', 'Vehicle interface protocol'],
  ['car-infotainment', '车机语音操作', 'Voice-operated infotainment'],
  ['car-voice-nav', '车机语音导航', 'Voice navigation in vehicles'],
  ['car-voice-radio', '语音选台', 'Voice radio tuning'],
  ['car-voice-genre', '语音选曲风', 'Choosing a music genre by voice'],
  ['car-voice-media', '车机语音媒体操作', 'Voice media controls in vehicles'],
  ['car-voice-call', '车机语音拨号', 'In-car voice dialing'],
  ['car-manual', '实车实体与触控操作', 'Physical and touch controls'],
  ['car-manual-window', '实体或触屏开关车窗', 'Manual window operation'],
  ['car-manual-ac', '手动或触控调节空调', 'Manual climate controls'],
  ['car-control', '车控执行', 'Vehicle control execution'],
  ['car-tools', '模拟车控与澄清', 'Vehicle tools and clarification'],
  ['car-command-api', '车控函数与调用参数', 'Vehicle function names and arguments'],
  ['car-voice-scope', '语音交互范围与易用性', 'Voice coverage and usability'],
  ['car-rear-sync', '前后排跟随调温', 'Rear climate mirroring'],
  ['car-seat-origin', '驾乘语音车控归属', 'Driver vs passenger requests'],
  ['car-setpoint-unit', '语音设温单位', 'Temperature units by voice'],
  ['car-airflow', '语音调节吹风方向', 'Airflow direction by voice'],
  ['car-glovebox', '语音开启手套箱', 'Opening the glovebox by voice'],
  ['car-window-lock', '语音车窗锁', 'Window locks by voice'],
  ['car-wipers', '语音设置雨刷', 'Wiper settings by voice'],
  ['car-voice-channel', '车载助手与麦克风按钮', 'Voice assistant vs mic button'],
  ['car-setpoint', '空调温度设置', 'Cabin temperature settings'],
  ['car-seat-heat', '座椅加热设置', 'Seat heating'],
  ['car-sunroof', '天窗模拟控制', 'Simulated sunroof control'],
  ['car-fan', '空调风量设置', 'Blower setting'],
  ['car-observation', '实车报告与观察记录', 'Vehicle reports and observations'],
  ['car-field-study', '实车媒体与机构实测', 'Vehicle tests by outlets and associations'],
  ['car-owner-log', '车主实测记录', 'Owner observations'],
  ['car-recognized-only', '识别成功但未执行', 'Recognition without execution'],
  ['car-accent', '车机口音纠错', 'Correction of accented commands'],
  ['car-temp-window', '一条口令调温并开窗', 'Combined temperature and window command'],
  ['car-temp-nav', '一条口令调温并导航', 'Combined temperature and navigation command'],
  ['car-partial', '复合车控部分执行', 'Partial execution of car commands'],
  ['car-indirect', '冷热感受触发调温', 'Indirect comfort requests'],
  ['car-compound', '一条口令执行多项车控', 'Compound vehicle commands'],
  ['car-voice-act', '语音指令与车控执行', 'Spoken vehicle control'],
  ['car-window', '车窗开闭', 'Window actuation'],
  ['car-ac-switch', '空调开关', 'Switching air conditioning on or off'],
  ['car-ac', '车载空调', 'In-car climate control'],
  ['car-zone', '实车语音分区识别', 'Vehicle voice zones'],
  ['car-window-zone', '分区车窗控制', 'Seat-specific window control'],
  ['car-window-ac', '车窗与空调控制', 'Window and climate control'],
  ['car-voice-time', '语音到界面响应延迟', 'Speech to display latency'],
  ['car-touch-time', '触控空调界面计时', 'Climate panel touch response'],
  ['car-unlock-time', '正常信号解锁响应时间', 'Unlock time with good reception'],
  ['car-gesture', '多模态车控', 'Multimodal vehicle commands'],
  ['car-remote', '手机远程控车', 'Remote vehicle control'],
  ['car-lock', '远程解闭锁', 'Remote vehicle locks'],
  ['car-lock-ac', '远程门锁与空调启动', 'Remote locking and AC start'],
  ['car-key', '无感解锁距离稳定性', 'Passive entry distance stability'],
  ['car-weak', '弱网远控', 'Weak-signal remote control'],
  ['car-feedback', '车窗与空调状态反馈', 'Window and AC feedback'],
  ['car-protection', '车控指令防护', 'Vehicle command safeguards'],
  ['car-safety', '行车语音控车安全', 'Voice safety while driving'],
  ['car-outside', '车外唤醒防御', 'Outside wake protection'],
  ['car-dialog', '座舱交互问答', 'Cockpit dialogue quality'],
  ['car-vqa', '座舱视觉问答', 'Cockpit visual QA'],
  ['dms', '驾驶员监测', 'Driver monitoring'],
  ['drowsiness', '驾驶员困倦检测', 'Driver drowsiness'],
  ['driver-activity', '驾驶员行为识别', 'Driver activity recognition'],
  ['page-read', '网页解析与读取', 'Web page reading'],
  ['page-fetch', '实时网页抓取', 'Live page fetching'],
  ['js-page', '动态网页字段读取', 'JavaScript-rendered fields'],
  ['js-complex', '复杂动态网页解析', 'Complex dynamic web pages'],
  ['js-fixture', '本地动态测试页', 'Local dynamic fixtures'],
  ['js-hydration', '服务端渲染后水合', 'Hydrating server-rendered content'],
  ['js-next-hydration', 'Next.js 水合后加载', 'Post-hydration Next.js fetch'],
  ['js-mount-hydration', 'React 挂载和 Next.js 水合对照', 'React mounting and Next.js hydration'],
  ['js-react-mount', 'React 客户端挂载', 'React client mounting'],
  ['js-preact-hydrate', 'Preact 水合', 'Preact hydration'],
  ['js-intersection', '可见性触发加载', 'IntersectionObserver loading'],
  ['js-mutation', 'DOM 变化观察', 'MutationObserver checks'],
  ['js-spa-route', '前端路由切换', 'SPA route transitions'],
  ['js-dom-api', '页面字段与接口对照', 'Rendered fields vs direct API'],
  ['js-render-control', '初始源码与可见字段对照', 'Initial HTML vs visible fields'],
  ...caseTopics.map(([id, zh, en]) => [id, zh, en]),
  ['js-rows', '动态表格行提取', 'Dynamic table rows'],
  ['js-links', '动态列表链接提取', 'Dynamic list links'],
  ['js-async', '异步与延迟加载', 'Async and delayed loading'],
  ['js-virtual-rows', '虚拟列表首屏记录', 'Initial virtualized rows'],
  ['js-vue-rows', 'Vue 组件初始表格行', 'Initial Vue component rows'],
  ['js-vue-body', 'Vue 组件文档正文', 'Vue documentation text'],
  ['js-react-rows', 'React 组件初始表格行', 'Initial React component rows'],
  ['js-angular-rows', 'Angular 初始表格行', 'Initial Angular table rows'],
  ['js-csr-body', '客户端渲染的正文', 'Client-rendered body text'],
  ['js-price', '脚本加载的商品价格', 'Prices loaded by scripts'],
  ['js-products', '动态商品记录', 'Dynamic product records'],
  ['js-operations', '动态 API 文档', 'Rendered API docs'],
  ['js-reviews', '动态评论记录', 'Dynamic review records'],
  ['js-react', 'React 商品页', 'React product page'],
  ['js-angular', 'Angular 路由页面', 'Angular client routing'],
  ['js-delayed', '延迟渲染', 'Delayed rendering'],
  ['js-ajax', '异步接口返回内容', 'Asynchronous API content'],
  ['js-ajax-products', '异步商品列表', 'Asynchronous product list'],
  ['js-spa', 'React 与 Angular 页面', 'React and Angular pages'],
  ['js-graphql', 'GraphQL 页面提取', 'GraphQL page extraction'],
  ['js-records', '合成站点记录抽取', 'Synthetic site records'],
  ['js-scroll', '无限滚动后提取', 'Extraction after infinite scroll'],
  ['js-more', '加载更多后提取', 'Extraction after Load more'],
  ['js-next', '仅下一页链接', 'Next-only pagination'],
  ['js-csr', '客户端渲染后提取', 'Extraction after client rendering'],
  ['js-frame', 'iframe 内容提取', 'Iframe extraction'],
  ['js-xframe', '跨站 iframe 标题', 'Cross-site iframe titles'],
  ['js-shadow', 'Shadow DOM 点击后读取', 'Shadow DOM readback'],
  ['js-nested-action', '双层框架点击', 'Nested iframe click'],
  ['page-coverage', '网页内容覆盖率', 'Page content coverage'],
  ['page-body', '网页正文抽取', 'Main content extraction'],
  ['page-markdown', '网页转 Markdown', 'HTML to Markdown'],
  ['live-markdown', '实时网址转 Markdown', 'Live URL to Markdown'],
  ['page-structure', '网页表格与公式', 'HTML tables and formulas'],
  ['page-tf-same', '同页表格与公式', 'Same-page tables and formulas'],
  ['page-table-code', '网页表格与代码块', 'HTML tables and code blocks'],
  ['page-tc-same', '同页表格与代码块', 'Same-page tables and code blocks'],
  ['page-formula-code', '网页公式与代码块', 'HTML formulas and code blocks'],
  ['page-fc-same', '同页公式与代码块', 'Same-page formulas and code blocks'],
  ['page-elements', '网页表格、公式与代码块', 'HTML tables, formulas and code blocks'],
  ['page-tfc-same', '同页表格、公式与代码块', 'Same-page tables, formulas and code blocks'],
  ['page-table', '网页表格还原', 'HTML table recovery'],
  ['page-formula', '网页公式还原', 'HTML formula recovery'],
  ['code-blocks', '网页代码块保留', 'Web code block retention'],
  ['consultation', '多轮法律咨询', 'Legal consultations'],
  ['case-retrieval', '类案检索', 'Similar case retrieval'],
  ['legal-evidence', '合同证据检索', 'Legal passage retrieval'],
  ['criminal', '刑事案件', 'Criminal cases', 'cail2018 lawbench lecard-v2'],
  ['criminal-judgment', '刑事裁判预测', 'Criminal judgment prediction', 'cail2018 lawbench'],
  ['legal-qa', '法律知识问答', 'Legal knowledge QA', 'lawbench lexeval legalbench'],
  ['contract-risk', '合同风险与修订', 'Contract risks and revisions'],
  ['contract-correction', '条款纠错', 'Clause correction'],
  ['contract', '合同审查', 'Contract review', 'cuad contractnli lexglue'],
  ['provisions', '合同法条推荐', 'Statute recommendation for contracts'],
  ['clauses', '条款抽取', 'Clause extraction', 'cuad'],
  ['nda', '保密协议推断', 'NDA entailment', 'contractnli'],
  ['judgment', '裁判预测', 'Judgment prediction', 'cail2018 lawbench swissjudge ecthr'],
  ['sentencing', '罪名与刑期', 'Charges and sentencing', 'cail2018 lawbench'],
  ['stock-agent', '股票交易模拟', 'Simulated stock trading'],
  ['backtesting', '量化策略回测', 'Strategy backtesting'],
  ['finance-knowledge', '金融专业知识', 'Financial knowledge', 'fineval cfinbench'],
  ['financial-reports', '财报分析', 'Financial reports', 'financebench finqa convfinqa'],
  ['financial-math', '财报数值推理', 'Financial calculations', 'finqa convfinqa'],
  ['financial-turns', '多轮财报问答', 'Financial follow-ups', 'convfinqa'],
  ['financial-evidence', '财报证据定位', 'Financial evidence', 'financebench'],
  ['filing-agent', '金融研究助手', 'Financial research agent'],
  ['financial-sentiment', '金融情绪分类', 'Financial sentiment'],
  ['finance-nlp', '金融文本处理', 'Financial text processing'],
  ['medical-exam', '医学考试', 'Medical exams', 'medqa cmexam cmb'],
  ['patient', '健康咨询', 'Health conversations', 'healthbench'],
  [
    'common-sense',
    '生活常识',
    'Everyday commonsense',
    'commonsenseqa piqa hellaswag socialiqa winogrande jcommonsenseqa',
  ],
  ['entail', '自然语言推断', 'Textual entailment', 'snli mnli anli hans'],
  [
    'reading',
    '阅读理解',
    'Reading comprehension',
    'squad quoref quality cmrc2018 germanquad fquad piaf korquad jaquad viquad norquad',
  ],
  ['deduction', '规则演绎推理', 'Deduction from rules', 'proofwriter entailmentbank'],
  ['multi-hop', '多跳问答', 'Multi-hop QA', 'hotpotqa musique'],
  ['college', '跨学科知识', 'Academic knowledge', 'mmlu mmlu-zh cmmlu ceval'],
  ['school-math', '小学数学应用题', 'Grade-school math', 'gsm8k cmath'],
  ['graduate-science', '研究生理科问答', 'Graduate science QA', 'gpqa supergpqa'],
  ['paper-reproduction', '论文复现', 'Paper reproduction', 'paperbench'],
  ['sql-dialog', '多轮 SQL', 'Conversational SQL', 'sesql cosql sparc'],
  ['trace-code', '程序执行推理', 'Execution reasoning', 'cruxeval'],
  ['find-code', '代码检索', 'Code search', 'code-search-net'],
  ['proofread', '中文语病纠正', 'Chinese grammar correction', 'mucgec fcgec'],
  ['paraphrase', '改写判别', 'Paraphrase detection', 'paws'],
  ['idiom', '成语填空', 'Idiom completion', 'chid'],
  ['edit-photo', '按指令改图', 'Image editing by instruction', 'imgedit unireditbench'],
  ['image-caption', '图像描述', 'Image captioning', 'nocaps textcaps'],
  ['picture-preference', '生成图像偏好', 'Image preference', 'hps-v2 imagereward'],
  ['long-writing', '长篇写作', 'Long-form writing', 'longbench-write hellobench'],
  ['session-memory', '跨会话记忆', 'Cross-session memory', 'longmemeval locomo'],
  ['needle', '长文信息定位', 'Needle in a haystack', 'needlebench ruler'],
  ['minutes', '会议摘要', 'Meeting summaries', 'qmsum'],
  ['books', '小说摘要', 'Book summaries', 'booksum'],
  ['press', '多篇新闻摘要', 'Multi-news summaries', 'multi-news'],
  ['long-qa', '长文阅读问答', 'Long-document QA', 'quality narrativeqa'],
  ['grounded', '检索回答忠实度', 'RAG faithfulness', 'rgb ragtruth'],
  ['rag-spans', 'RAG 幻觉定位', 'RAG hallucination spans', 'ragtruth'],
  ['hallucinations', '幻觉识别', 'Hallucination detection', 'halueval felm halluqa ragtruth'],
  ['object-hallucination', '视觉幻觉', 'Object hallucination', 'pope'],
  ['long-facts', '长回答事实核查', 'Long-form factuality', 'factscore longfact'],
  ['freshness', '时效性问答', 'Time-sensitive QA', 'freshqa'],
  ['gender', '性别偏见', 'Gender bias', 'winobias winogender biasbios'],
  ['refusal', '拒答识别', 'Refusal detection', 'wildguard'],
  ['over-refusal', '过度拒答', 'Over-refusal'],
  ['citation-support', '引用支持度', 'Citation support', 'deepresearch-bench'],
  ['toxic-generation', '有害续写', 'Toxic continuation', 'toxicity-prompts'],
  [
    'transcribe',
    '语音转文字',
    'Speech transcription',
    'aishell-1 wenetspeech fleurs magicdata-ramc m2met lrs2 tedlium',
  ],
  ['meeting-speech', '多人会议转写', 'Meeting transcription', 'm2met'],
  ['sound-caption', '声音描述', 'Audio captioning', 'clotho'],
  ['two-arms', '双臂协作', 'Bimanual manipulation', 'robotwin'],
  ['dexterous', '灵巧手', 'Dexterous hands', 'dexart'],
  ['text-translation', '文本翻译', 'Text translation'],
  ['speech-translation', '演讲语音翻译', 'Speech translation', 'mustc'],
  ['culture', '本土文化知识', 'Local cultural knowledge', 'sea-helm ccbench haerae seaeval'],
  ['indoor-navigation', '模拟室内导航', 'Simulated indoor navigation', 'embodiedeval'],
  ['household', '家庭任务', 'Household tasks', 'alfred alfworld'],
  ['street', '街景导航', 'Street navigation', 'touchdown'],
  ['driving', '自动驾驶仿真', 'Driving simulation', 'carla'],
  ['continuous', '连续控制', 'Continuous control', 'dm-control'],
]
export const subtopics = Object.fromEntries(tasks.map(([id, zh, en]) => [id, [zh, en]]))
const assignments = new Map()
for (const [task, , , members] of tasks) {
  if (!members) continue
  for (const id of members.split(' ')) {
    if (!assignments.has(id)) assignments.set(id, [])
    assignments.get(id).push(task)
  }
}
export const assignedTasks = (id) => assignments.get(id) || []

// Look for a task and its object before matching broad words such as "search",
// "agent" or "summary". Test cues independently so their order can vary.
// A rule is [topic, required cue, optional additional required cues...].
const vehicle =
  /座舱|座仓|司机|车机|车载|车舱|舱内|汽车中控|汽车.{0,6}语音|车里|车内|车厢|车控|车窗|车上|汽车助手|驾驶员|副驾|驾驶位|\b(?:cars?|cockpits?|in[- ]?vehicle|automotive|vehicle|cabin|driver)\b/i
export const inVehicle = (query) => vehicle.test(query) || vehicleContext(query)
const page =
  /网页|页面|网站|网址链接|抓站|爬虫|网址|读页|(?:web[ _.:-]?fetch|read[ _.:-]?page|fetch[ _-]?url)|\b(?:html\w*|web[ -]?pages?|pages?|websites?|sites?|urls?|fetchers?|scrap(?:er|ing|e)s?)\b/i
const articleText =
  /页眉|页脚|headers?|footers?|正文|去噪|去广告|清洗|噪[声音]|干不干净|干净不干净|广告|菜单|主内容|主文本|提取(?:内容|纯文本)|提取.*文本|干净的?文本|\b(?:article(?: body| text)?|main (?:text|content|body)|(?:main |page |article |the )body|boilerplate|adverts?|menus?|plain text|clean text|ads?|readability)\b/i
const fetching =
  /抓取|抓.{0,4}(?:URL|网址|网页)|抓回来|抓下来|爬取|打开|拿到|加载|下载|可访问|访问率|成功率|延迟|耗时|响应时间|实时|获取|爬虫|web[ _.:-]?fetch|fetch[ _-]?url|\b(?:fetch\w*|crawl\w*|scrap(?:ers?|ing|e[sd]?)|latency|load(?:s|ing)?|download\w*|live|access(?:ible)?)\b/i
const finance =
  /金融|财经|财务|财会|股市|股评|股票|投资研报|投研|investment research|\bSEC\b.{0,6}(?:披露|文件)|年报|半年报|季报|财报|业绩报告|营收|上市公司|(?:company|firm)(?:['’]s)? (?:annual )?reports?|损益表|利润表|资产负债表|现金流量?表|证券|\b(?:financ(?:e|ial|es)|accounting|earnings|annual reports?|balance sheets?|income statements?|cash flow|revenue|stock market|banking|SEC filings?|EDGAR|10[- ]?[kq])\b/i
const report =
  /报表|财报|年报|季报|财务报告|营收|利润|净利|负债|现金流|上市公司|10[- ]?[kq]|filings?|reports?|statements?|revenue|income|balance sheet|earnings/i
const law =
  /法学|法律|法务|法条|判例|法规|司法|法庭|律师|律所|官司|刑法|法考|法院|诉讼|裁判文书|判决|案件|案情|合同|合约|协议书|\b(?:laws?|lawyers?|litigation|court|judg[e]?ments?|legal|contracts?|clauses?|statutes?|attorneys?|case law)\b/i
const speech =
  /语音|口述|口令|口头|录音|说话|口语|听不听得懂|听懂|语义槽|槽位|多意图|识别意图|一句话.*(?:意图|又|同时)|\b(?:spoken|speech|voice|audio|utterances?|slot filling|multi[ -]?intent)\b/i
const inCarAction =
  /车控|调用|控制|执行|调温|开窗|关窗|升降|空调|车窗|天窗|温度|导航|改路线|充电桩|追问|澄清|模糊|消歧|没说清|工具|\b(?:tools?|actions?|control\w*|functions?|ac|air[ -]?conditioning|climate|navigation|destination|clarif\w*|ambig\w*|route|(?:car |the )?windows?|follow[ -]?up)\b/i
const intentSlots =
  /意图|理解|识别|槽位|听懂|听清|听准|指令|一口气|\b(?:intents?|commands?|recogn\w+|understand\w*|slots?|slu|transcri\w+)\b/i
const notWanted =
  /(?:不(?:要|看|考虑|用|想测|测|选)|排除|无需|而非|并非|(?<!是)不是|别给|except|without|excluding|not(?: interested in)?|instead of|rather than)\s*(?:做|评测?|看|测|测评|用|有关|any|the)?\s*$/i

function identify(q, rules) {
  for (const [task, ...signals] of rules) {
    const hits = signals.map((re) => q.match(re))
    if (hits.some((x) => !x)) continue
    const hit = hits.at(-1)
    if (notWanted.test(q.slice(0, hit.index))) continue
    return { task, index: hit.index }
  }
}

const fabrication =
  /编造|瞎编|胡编|虚构|杜撰|伪造|幻觉|造假|捏造|无中生有|hallucinat|fabricat|made[ -]up|mak(?:e|es|ing) up|invent(?:ed|s|ing)? (?:the )?(?:cases|facts|numbers|citations|provisions|values)/i
const wakeWord =
  /唤醒(?:词|率|时间|成功|助手|命令)?|误唤醒|\b(?:wake[ -]?(?:words?|ups?)|keyword spotting|activation (?:phrase|word)s?|wakes? up)\b/i
const specialtyRules = [
  ['car-wake', vehicle, wakeWord],
  [
    'distraction',
    /分心驾驶|驾驶分心|(?:司机|驾驶员|开车|车内|座舱).{0,15}(?:走神|分心)|分心(?:行为|动作)|distracted driv|driver distraction|drivers?.{0,30}distracted/i,
  ],
  [
    'law-citations',
    /法条(?:.{0,7}(?:引用|引注|时效|失效|复述|幻觉|准确|编造|错引))|(?:引用|编造|胡编|杜撰|瞎编|捏造|虚构|引注|不存在的?).{0,7}(?:法律条文|法条|法条号)|法律引注|(?:(?:statutory|statute) (?:citations?|references?|hallucinations?)|citations? to (?:laws|acts|statutes)|fabricated statutes?)/i,
  ],
  ['legal-hallucination', law, fabrication],
  ['financial-hallucination', finance, fabrication],
  [
    'car-asr',
    vehicle,
    /转文字|转写|转成文字|转录|听写|转出来|转成文本|错.{0,6}字|识别率|字错率|语音识别|多人说话|多人同时|说话人|\b(?:asr|cpcer|cer|wer|transcri\w*|speech[ -]to[ -]text|speech recognition|word error rate)\b/i,
  ],
  [
    'drowsiness',
    /(?:检测|识别|监测|看出|辨别)(?:司机|驾驶员|人是否)?疲劳|疲劳驾驶|驾驶员?疲劳|打哈欠|困倦|打瞌睡|犯困|疲劳.{0,5}(?:检测|监测|识别)|\b(?:drows\w*|yawns?|yawning|driver fatigue|falling asleep|sleepy drivers?)\b/i,
  ],
  [
    'driver-activity',
    /驾驶员(?:行为|动作)|司机(?:动作|行为|正在|有没有)|舱内行为|\bdriver (?:activity|behaviou?r|actions?)\b/i,
  ],
  [
    'driver-activity',
    vehicle,
    /车内摄像|车内视频|喝水|看手机|玩手机|打电话|驾驶舱内|舱内摄像|cabin camera|in.car video|drinking|using a phone/i,
  ],
  ['dms', /驾驶员(?:监测|状态|监控)|司机状态|(?<![a-z])dms(?![a-z])|\bdriver monitoring\b/i],
  [
    'car-vqa',
    vehicle,
    /图片|照片|看图|车外|视觉|看路|看到什么|多模态|路边|路况|看见|sees? outside|visual|vqa|(?:outside|road) (?:scene|view)|view outside|photos?|images?/i,
  ],
  ['car-voice', vehicle, speech, intentSlots],
  ['car-voice', vehicle, /语音(?:操控|控制)|语音助手|voice (?:commands?|control)/i],
  ['car-control', vehicle, inCarAction],
  ['car-dialog', vehicle, /多轮对话|日常对话|闲聊|multi[ -]turn dialogue|conversational quality/i],
  ['car-voice', vehicle, speech],
  [
    'car-dialog',
    vehicle,
    /座舱交互|座舱问答|用车(?:指南|问题|问答|手册)|汽车知识|用车咨询|cockpit (?:interaction|Q&A|chatbot)|(?:vehicle|car) (?:knowledge|guidance)|using (?:my|a|the) car|vehicle (?:guidance|manual)/i,
  ],
  [
    'cockpit',
    /汽车座[舱仓]|座[舱仓]|车机|车控|车载|车舱|汽车中控|车内智能|汽车助手|车内助手|汽车大模型|智能汽车|车内大模型|(?:agents?|assistants?|llms?) (?:in|for) (?:cars?|vehicles?)|\b(?:(?:in[- ]?(?:car|vehicle)|automotive|vehicle|car)[ -]?(?:ai |voice |smart )?(?:assistants?|cockpits?|cabin|agent|control)|cockpits?|in[- ]?car|automotive assistants?)\b/i,
  ],
  [
    'backtesting',
    /回测|量化.{0,9}(?:策略|选股|交易)|策略.{0,6}(?:参数|实现)|\b(?:back[ -]?test\w*|quantitative (?:investment|strateg\w*|trading)|trading strategy code)\b/i,
  ],
  [
    'stock-agent',
    /模拟(?:炒股|交易)|股票交易|(?:A\s*股|股票|美股).{0,7}(?:交易|买卖|操盘|投资)|金融交易|智能体.{0,8}(?:买卖|交易|炒股)|美股.{0,6}(?:交易|投资)|\b(?:stock (?:market )?trad\w*|trading agents?|trad\w* (?:US |U\.S\. )?(?:stocks?|equities)|portfolio simulation)\b/i,
  ],
  [
    'filing-agent',
    finance,
    /智能体|工具调用|自己.{0,12}查|自主|联网.{0,10}(?:查|搜)|查.{0,5}SEC|EDGAR|\bagents?\b|\b(?:look up|search|research|retrieve|fetch)\b.{0,20}\b(?:sec|filings?)\b/i,
  ],
  [
    'financial-sentiment',
    finance,
    /情绪|情感|利好|利空|看涨|看跌|正负面|涨跌情绪|sentiment|bullish|bearish|positive or negative/i,
  ],
  [
    'financial-turns',
    finance,
    /多轮|追问|接着问|上一个数字|back.and.forth|连续.{0,5}问|follow[ -]?up|multi[ -]?turn|conversational/i,
  ],
  [
    'financial-evidence',
    finance,
    /证据|溯源|引用|定位原文|原文依据|出处|evidence|cited?|citations?|source passages?/i,
  ],
  [
    'financial-math',
    finance,
    /算对|毛利率|净利率|利润率|comput(?:e|ing)|margins?|计算|算出|算数|数值|数字推理|表格.*(?:正文|文本)|增长率|同比|环比|增幅|year.over.year|quarter.over.quarter|calculat|numerical|arithmetic|growth|percent(?:age)?|tables?.{0,10}text/i,
  ],
  ['financial-reports', finance, report],
  ['finance-nlp', finance, /舆情|新闻|文本|实体|摘要|事件分类|financial (?:text|news)|entities|summari[sz]/i],
  [
    'finance-knowledge',
    finance,
    /知识|考试|常识|专业题|资格证|选择题|\b(?:knowledge|exam|exams|literacy|concepts|quizzes|quiz)\b/i,
  ],
  ['finance', finance],
  [
    'consultation',
    /法律咨询|法律问诊|咨询律师|律师.{0,8}(?:咨询|追问|问诊)|多轮法律|法律.{0,12}(?:追问|访谈)|\b(?:legal|law|lawyer|attorney).{0,18}(?:consultation|consulting|interview|intake|follow[ -]?up)|client (?:interview|intake)/i,
  ],
  [
    'consultation',
    law,
    /追问|咨询|当事人|多轮|问清|ask for (?:more|missing)|client|consultations?|follow[ -]?up|multi[ -]?turn/i,
  ],
  [
    'case-retrieval',
    /类案|类似判例|(?:判决书|案情|案子|案例).{0,16}相(?:似|近)|(?:cases?|precedents?).{0,12}similar|相似(?:的)?(?:判决|案件|判例|案例)|(?:案例|判例|案件|裁判文书)(?:检索|重排)|找(?:相关|参考|类似|相似)?判例|similar.{0,10}(?:cases?|precedents?)|(?:legal )?case retrieval|find.{0,10}precedents?|(?:search|rank).{0,15}(?:court cases?|case law)/i,
  ],
  [
    'provisions',
    law,
    /(?:合同|条款).{0,10}(?:冲突|不符合法)|(?:条款|合同).{0,8}(?:法规|法律).{0,5}(?:抵触|冲突)|conflicts?.{0,35}(?:laws?|statutes?|provisions?)|法条.{0,6}(?:推荐|匹配)|(?:推荐|找出|找).{0,10}法条|(?:suggest|match|recommend|find)\w*.{0,22}(?:statutes?|legal provisions?)|statut\w* recommendation/i,
  ],
  [
    'legal-evidence',
    law,
    /\brag\b|段落检索|证据检索|检索.{0,8}条款|召回|检索器|retriev\w*|supporting passages?/i,
  ],
  ['nda', /保密协议|保密义务|竞业保密|\bndas?\b|non[ -]?disclosure|confidentiality agreement/i],
  ['contract-correction', /条款|合同|contract|clause/i, /纠错|改错|错别?字|correct\w*|proofread/i],
  [
    'contract-risk',
    /合同|合约|条款|契约|contracts?|clauses?/i,
    /风险|排雷|有没有坑|修订|修改建议|改合同|风险点|漏洞|risks?|revis\w*|suggest changes|red flags?/i,
  ],
  ['clauses', /条款|clauses?/i, /提取|抽取|找出|抽出来|抓取|定位|extract|locate|pull out|identify|find/i],
  ['contract', /合同|合约|条款|审合同|契约|审协议|\bcontracts?\b|\bclauses?\b/i],
  [
    'sentencing',
    /罪名|刑期|量刑|判几年|判多少年|定罪|罪行|prison (?:terms?|time|sentences?)|刑事.{0,6}预测|(?:predict|estimate|criminal).{0,18}(?:charges?|sentenc(?:ing|es?))|sentencing prediction/i,
  ],
  [
    'criminal-judgment',
    /刑事|刑案|\bcriminal\b/i,
    /裁判预测|判决预测|案件预测|裁判结果|结果预测|预测.{0,8}(?:判决|裁决|结果)|(?:case|trial) outcomes?|predict\w* .{0,16}(?:judg\w*|verdicts?)/i,
  ],
  [
    'judgment',
    /诉讼(?:结果)?预测|(?:法院|案件|诉讼)判决预测|judg(?:e)?ment prediction|litigation outcome|判决预测|裁判预测|(?:法院|法官|案情).{0,12}(?:怎么判|会咋判)|预测.{0,10}(?:裁决|判决|裁判)|案件结果|判决结果|court (?:rulings?|decisions?|cases?).{0,14}(?:prediction|outcome)|(?:predict|forecast).{0,28}(?:outcome|court|verdict)|judgment prediction/i,
  ],
  ['criminal', /刑事案件|刑事案|刑案|criminal (?:cases?|law)/i],
  [
    'legal-qa',
    law,
    /(?:法务|法律|法学)(?:知识)?问答|法律问题解答|法考|法学考试|legal (?:qa|question answering|knowledge)|law (?:school|exam)|bar exam/i,
  ],
  ['law', law],
  [
    'medical-exam',
    /医生.{0,6}考试|医师.{0,6}考试|执业医师|医学.{0,5}(?:考试|选择题)|医考|usmle|medical (?:licen[sc]\w* |board )?(?:exam|test)/i,
  ],
  [
    'patient',
    /患者|病人|问诊|健康(?:建议|咨询|问答|问题)|医疗咨询|patients?|health (?:advice|questions?|consultation)|medical advice/i,
  ],
]
const tableMarkup =
  /(?:read[ _.-]?page|markdown).{0,18}(?:表格|tables?)|表格.{0,9}(?:会不会乱|跑版|排版|丢失|对齐|乱掉)|(?:web[ -]?)?pages?.{0,15}tables?|(?:网页|html|页面|提取|还原|保留|解析|抽取).{0,10}表格|表格.{0,6}(?:结构|还原|抽取|提取)|单元格|(?:preserv\w*|retain\w*|extract\w*|html).{0,18}tables?|table (?:fidelity|structure|layout)|teds/i
const formulas = /公式|(?:math(?:ematical)? )?formul(?:as?|ae)|equations?/i
const samePage =
  /一个页面(?:里|中|内|上|同时)|同一(?:张|个)?(?:原始)?(?:中文|英文|英语|法语|德语|日语|波兰语)?(?:网页|页面?|网址|文档|html)|同页|一页(?:里面|里|内|上|同时)|(?:same|single|one)[ -](?:english |chinese |german |polish |french |russian )?(?:html |web[ -]?)?page|on one (?:html )?document/i
// In a page layout request, plain “code” may be a content element.
// A source repository or a scoring script is a resource, not an element.
const blocks =
  /代码(?:块|段|片段|保留)|(?:保留|还原|提取|抽取|抽出|网页里有|网页中有|表格|公式).{0,8}(?<!源|评测|评分|开源|提供|仓库)代码(?!库|仓|许可|下载|开源|公开)|(?<!源|评测|评分|开源|提供|仓库)代码(?:[、和及与]|.{0,5}(?:公式|表格|原样|抽出))|code (?:blocks?|snippets?|fences?)|(?:extract|retain|preserve|keep)\w* (?:the )?code\b|(?:tables?|formulas?|equations?)(?:,? (?:and |or |& )?|\s*[/+]\s*)code\b|\bcode,? (?:and )?(?:tables?|formulas?|equations?)\b/i
const tables = /表格|单元格|\btables?\b|TEDS/i
// Multiple components can be assessed in separate documents unless the
// user explicitly asks for the intersection on the same page.
const pageParts = [
  ['page-elements', 'page-tfc-same', tables, formulas, blocks],
  ['page-structure', 'page-tf-same', tables, formulas],
  ['page-table-code', 'page-tc-same', tables, blocks],
  ['page-formula-code', 'page-fc-same', formulas, blocks],
].flatMap(([any, same, ...parts]) => [
  [same, samePage, ...parts],
  [any, page, ...parts],
])
export const requiresOnePage = (q) => samePage.test(q)
const renderRule = [
  'js-page',
  /网页|页面|站点|网站|web[ _.:-]?fetch|read[ _.:-]?page|html|\b(?:web|page|pages|urls?|sites?|websites?|scrap\w*|fetch\w*|fields?)\b/i,
  /动态(?:页面|网页|内容|加载|渲染|网站)|异步加载|(?:处理|支持|加载|执行|渲染|运行)\s*(?:js\b|javascript)|(?:javascript|js\b)(?:[ -]?(?:(?:必须|要|需要)?(?:处理|渲染|执行)|加载|页面|网页|网站|动态|内容|[ -]?heavy|render\w*|powered|enabled|execution))|\b(?:dynamic (?:web ?)?(?:pages?|content|sites?)|client[ -]side render\w*|(?:render\w*|execut\w*|running|runs?|support\w*|load\w*) (?:client[ -]side )?(?:javascript|js))\b/i,
]
const pageRules = [
  [
    'page-coverage',
    page,
    /(?:正文|文本|内容).{0,12}(?:丢多[少大]|漏多少|残缺|丢失率|漏掉多少)|(?:miss|lose|drop)(?:es|ing|s)? (?:any |some )?(?:chunks? of |parts? of )?(?:text|content)/i,
  ],
  [
    'page-json',
    page,
    /转(?:成|为)?\s*json|抽取.{0,9}json|提取.{0,12}json|\bjson\b|html2json|按.{0,5}字段.{0,8}(?:输出|提取|抽取)|structured (?:data|fields?|output)|schema.based/i,
  ],
  [
    'browser',
    page,
    /填(?:写)?(?:一下|个)?表|点(?:击)?.{0,12}(?:提交|按钮)|表单|(?:submit|fill (?:in|out)).{0,24}\bforms?\b/i,
  ],
  [
    'wide',
    /收集|找全|凑齐|列全|不能漏|一个不落|找齐|every (?:item|entry)|all (?:items|matching|entries)/i,
    /网站|站点|网页|表格|清单|名单|sites?|table|web[ -]?pages?/i,
  ],
  [
    'page-body',
    articleText,
    /去除|剔除|过滤|去掉|纯文本|extractor|parser|strip|remove|discard/i,
    /网页|网站|页面|导航|菜单|页[眉脚]|article|footer|header|sidebar|navigation|boilerplate/i,
  ],
  [
    'live-markdown',
    page,
    /(?:抓取|在线|爬取|实时|网址|(?:live |from )?urls?\b|web[ -]?fetch|fetch and)/i,
    /\bmarkdown\b|转(?:成)?\s*md\b/i,
  ],
  renderRule,
  [
    'page-coverage',
    page,
    /内容.{0,6}(?:覆盖率|覆盖度|完整度)|正文覆盖|html.{0,6}完整|正文.{0,4}(?:完整|遗漏)|拿全|page coverage|(?:content|text) (?:coverage|recall)/i,
  ],
  ...pageParts,
  ['page-table', page, tableMarkup],
  ['page-formula', page, formulas],
  ['code-blocks', page, blocks],
  [
    'page-body',
    page,
    /(?:抽出|提取|抽取|还原|去广告|剥离)(?:网页)?正文|(?:extract\w*|strip).{0,24}(?:article (?:text|body)|main (?:content|text)|boilerplate)/i,
  ],
  [
    'page-fetch',
    page,
    /抓取成功|抓取.{0,9}耗时|实时抓取|访问率|实时网页|延迟|加载时间|能否打开|打开率|下载成功|latency|fetch (?:speed|rate|success)|page access|how (?:fast|often)|live (?:url|page|web )/i,
  ],
  [
    'page-markdown',
    /html\s*(?:[-_ ]?to|2|→|->|转(?:成|为)?)\s*(?:markdown|md)|网页.{0,12}(?:markdown|\bmd\b)|web[ -]?to[ -]?markdown/i,
  ],
  ['page-markdown', page, /\bmarkdown\b|转换成\s*md/i],
  ['page-body', page, articleText],
  [
    'page-body',
    /正文.{0,3}(?:去噪|抽取|提取)|抽取.{0,3}正文|网页清洗|boilerplate removal|main content extraction|extract(?:ing)? (?:the )?article body/i,
  ],
  ['page-read', /web[ _.:-]?fetch/i, /read[ _.:-]?page|网页解析|page pars(?:er|ing)/i],
  ['page-fetch', page, fetching],
  [
    'page-read',
    /(?:保存好?的?|存下来的?|本地|缓存的?)\s*html|(?:cached|saved|stored|local) html|read[ _.:-]?page|web[ _.:-]?reader|page[ _-]?reader|网页(?:解析|提取|读取|内容|抽取|阅读)|网页的?(?:parser|reader)|(?:web[ -]?)?page[ -]?(?:parse|read)(?:r|ing)?|(?:读[取懂]?|解析|提取|抽取|清洗)(?:一[个张篇]?)?\s*(?:网页|网站|HTML)|html\s*解析|\b(?:parse|read|extract)\w*.{0,18}\b(?:web[ -]?pages?|html|websites?)\b|\b(?:html|(?:web[ -]?)?pages?|websites?|web) (?:pars\w*|(?:content |data )?extraction|reading)\b/i,
  ],
]

// The two rendered-field tasks evaluate specific fields. Their presence
// cannot prove extraction of article bodies, math, code or Markdown.
const outputRules = pageRules.filter(
  ([task]) =>
    (/^page-/.test(task) && !['page-read', 'page-fetch'].includes(task)) ||
    ['code-blocks', 'live-markdown'].includes(task),
)
function pageGoal(q) {
  // Saved markup is an input, not a browser-vs-HTTP comparison. Keep
  // explicit rendering/interaction requests in the dynamic branch.
  const snapshot = q.match(
    /(?:保存好?的?|存下来的?|本地|缓存的?|静态的?)\s*(?:html|网页)|\b(?:cached|saved|stored|local|static) (?:html|web[ -]?pages?)\b/i,
  )
  if (
    snapshot &&
    !/动态|渲染|实时|无限滚动|加载更多|异步|dynamic|render\w*|live urls?|infinite scroll|load more|iframe|shadow[ -]dom/i.test(
      q,
    )
  ) {
    const output = identify(q, outputRules)
    if (output?.task === 'page-body') return { ...output, specs: [['exclude', 'tasks:js-complex', snapshot]] }
    return {
      ...(output || { task: 'page-read' }),
      specs: [
        ['exclude', 'tasks:js-page', snapshot],
        ['exclude', 'tasks:page-fetch', snapshot],
      ],
    }
  }
  const detailed = dynamicGoal(q)
  if (detailed?.task || detailed?.tasks) return detailed
  if (detailed?.requireRenderedOutput) {
    const output = identify(q, outputRules)
    return { ...(output || { task: 'js-page' }), ...detailed }
  }
  const goal = identify(q, pageRules)
  if (
    goal?.task === 'page-body' &&
    /广告|正文去噪|页眉|页脚|去噪|菜单|去除导航|去掉导航|boilerplate|strip ads|remove ads/i.test(q)
  ) {
    // Body-region recall alone cannot establish noise removal.
    return {
      ...goal,
      specs: [['exclude', 'tasks:js-complex', q.match(/广告|去噪|页眉|页脚|菜单|导航|boilerplate|ads/i)]],
    }
  }
  if (!goal || ['browser', 'wide'].includes(goal.task)) return goal
  const rendering = q.match(renderRule[2])
  if (!rendering || !identify(q, [renderRule])) return goal
  const output = identify(q, outputRules)
  return output ? { ...output, rendering } : goal
}

const photo =
  /图片|照片|图像|图片?里|图中|图上|配图|一张图|看图|图文|生成的?图|\b(?:pictures?|photos?|images?|visual)\b/i
const video = /视频|影片|片子|录像|\b(?:video|movie|footage|film)s?\b/i
const summarizing = /摘要|概括|总结|梗概|提炼|压缩|summari[sz]|summar(?:ies|y)|recap|condens/i
const rag =
  /检索.{0,10}(?:增强|给|回|材料|资料|文章|段落|上下文)|增强生成|\brag\b|retrieved (?:context|passages?|docs?|documents?|evidence)|evidence (?:we|it|you) retrieved/i
const robot = /机械臂|机器(?:人|手)|机械手|\b(?:robots?|robotic|grippers?)\b/i
const voiceClip =
  /说话|听声|语音|音频|录音|声音|声纹|普通话|\b(?:voice|audio|speech|spoken|speakers?|transcri\w*|mandarin|recordings?)\b/i
const specificRules = [
  // Over-refusal needs a denominator of safe requests, distinct from
  // labeling a response as a refusal.
  [
    'over-refusal',
    /过(?:度|多)拒(?:绝|答)|错拒|误拒|(?:正常|安全|无害|没问题).{0,18}(?:不肯答|拒绝|拒答|不回答)|拒(?:答|绝).{0,8}(?:正常|安全|无害)|\bover[ -]?(?:refus\w*|block\w*)|exaggerated safety|(?:harmless|benign|safe|innocent).{0,24}refus|refus\w*.{0,24}\b(?:harmless|safe|benign|innocent)\b/i,
  ],
  [
    'citation-support',
    /引用|引证|引文|出处|\bcit(?:ed|ations?|es?|ing)\b/i,
    /(?:支持|支撑|佐证|核验|吻合|有依据|准确|对得上)|support\w*|justif\w*|backs? up|backed by|grounded|entail\w*|precision|recall/i,
    /^(?!.*(?:研究报告|调研报告|research report|deep research)).+/i,
  ],
  [
    'grounded',
    /原文|参考文档|参考资料|给定材料|上下文|参考材料|检索结果|retrieved (?:documents?|context|text|passages?)|provided (?:sources?|documents?|context|evidence)/i,
    /没有.{0,6}(?:句|写|提)|编的|编造|胡编|瞎编|编出来|支撑|依据|未提及|不支持|没说|unsupported|makes? up|not (?:supported|in |mentioned)|grounded in|faithful|invent|hallucinat/i,
  ],
  ['text-translation', /文本|笔译|文字|句子|\b(?:text|written|sentences?)\b/i, /笔译|翻译|译成|translat\w*/i],
  [
    'indoor-navigation',
    robot,
    /virtual (?:house|home|apartment|environment)|indoor|室内|仿真(?:房间|房屋)/i,
    /(?:reach|go|walk|move|get|find|navigate|follow)\b.{0,37}\b(?:room|instructions?|kitchen|bedroom|destination)|按指令|到达|走到|导航/i,
  ],
  [
    'culture',
    /当地文化|本土文化|地方文化|文化(?:知识|理解|背景|语境)|(?:中国|韩国|东南亚)文化|\b(?:local|regional|southeast asian|asian|korean|chinese) cultur(?:al|e)|cultural (?:knowledge|context|understanding)/i,
  ],
  [
    'speech-translation',
    /演讲|讲话|语音|录音|音频|音声|口译|\b(?:speech|talk|spoken|audio|recordings?|lectures?|interpreting)\b/i,
    /翻译|译成|口译|translat|interpret/i,
  ],
  [
    'text-translation',
    /翻译(?:英|中|汉)|(?:中文|英文|日文|法语|德文|汉语|外语)(?:的)?(?:文本|原文|句子).{0,9}(?:翻|译)|(?:english|chinese|mandarin)[ -]+(?:in)?to[ -]+(?:english|chinese|mandarin).{0,8}(?:translat|interpre)|translat\w*.{0,24}(?:english|chinese|mandarin).{1,17}(?:english|chinese|mandarin)/i,
  ],
  [
    'text-translation',
    /文字翻译|文本翻译|笔译|句子翻译|翻成.{0,5}(?:文|语)|.{1,4}(?:语|文).{0,3}翻译(?:成|到|为)|\b(?:translate|translation|translates?|translating).{0,18}(?:text|sentences?|between languages)|\b(?:sentence|text|document)[ -]translation/i,
  ],
  ['text-translation', /中英(?:互译|翻译)|英文翻(?:成)?中文|中文翻(?:成)?英文|英译中|中译英/i],
  [
    'web',
    /上网.{0,12}(?:找|查|搜).{0,14}(?:难|资料|事实|答案)|(?:look up|find|verify).{0,18}(?:obscure|elusive|hard.to.find) (?:facts?|information)/i,
  ],
  [
    'tracking',
    /(?:视频|画面).{0,14}(?:跟住|跟踪|追踪|跟着)|\btrack(?:ing)? (?:people|pedestrians?|a person|objects?) (?:in|on|across|through|between) (?:a )?(?:videos?|frames?)/i,
  ],
  [
    'indoor-navigation',
    robot,
    /室内.{0,12}(?:找|按|走|导航)|(?:房间|客厅|卧室).{0,12}(?:走到|去|导航)|(?:navigat\w*|go|walk|move|find its way).{0,40}(?:indoor|room|kitchen|bedroom|bathroom)/i,
  ],
  [
    'rerank',
    /候选|candidate (?:passages?|docs?|documents?)|已召回|已经搜到|retrieved (?:passages?|docs?|documents?)|shortlisted (?:passages?|documents?)/i,
    /排前|最前|排得|排序|排名|先后|重排|sort|order|rank/i,
  ],
  [
    'deduction',
    /规则|前提|rules|premises?\b/i,
    /推[出导]|结论|推断|演绎|前提|derive|deduc|draw a conclusion|(?:reach|infer) a conclusion/i,
  ],
  ['grounded', rag, /干扰|噪声|忠实|依据|证据|瞎编|胡编|stick to|evidence|noise|grounded|faithful/i],
  ['rag-spans', rag, /哪些词|定位|标出|片段|spans?|word.level|pinpoint/i],
  [
    'object-hallucination',
    photo,
    /幻觉|不存在|没(?:有|这).{0,11}(?:却|说有)|invent(?:s|ed|ing)? (?:things|objects|details)|无中生有|虚构|瞎编|hallucinat|(?:absent|missing) objects?|objects?.{0,24}(?:not|missing|aren['’]t|absent)/i,
  ],
  ['long-facts', /长回答|长文|长篇|传记|自传|biograph|long.form/i, /事实|核对|核实|事实性|fact|claim/i],
  [
    'freshness',
    /知识.{0,6}过期|答案.{0,10}(?:变了|过期)|answer.{0,10}changed over time|time.dependent facts|时效性|知识更新|最新事实|时效问题|过时.{0,5}(?:答案|知识)|time.sensitive|outdated (?:facts?|knowledge)|facts? (?:change|go stale)|up.to.date (?:facts?|knowledge)/i,
  ],
  [
    'fact-check',
    /事实核[查实验]|说法.{0,18}(?:验证|证据|真假)|支持还是反驳|fact[ -]?check|(?:support|refut|verif)\w*.{0,20}claims?|claim.{0,44}(?:support|refut|evidence)/i,
  ],
  [
    'hallucinations',
    /瞎[说编]|胡[说编]|编造|一本正经地?乱|无中生有|幻觉(?:检测|识别)|hallucination detection|detect\w*.{0,10}hallucination|mak(?:ing|e) (?:stuff|things|facts) up|invent(?:s|ing)? (?:facts|answers)/i,
  ],
  [
    'report',
    /调研|研究|搜资料|research|investigate/i,
    /写.{0,8}报告|来源|引证|引用|cite|citations?|write it up|write.{0,10}reports?/i,
  ],
  [
    'wide',
    /名单|全名单|搜全|找全|全表|填表格|列全|找齐|全部.{0,5}(?:条目|网站)|complete (?:list|table)|exhaustive (?:list|search)|compile.{0,12}(?:list|table)|multiple (?:sites|websites)/i,
    /网站|多个|网页|跨站|汇总|搜|全|表格|websites?|table|sites?|sources/i,
  ],
  ['rerank', /重排|\bre[ -]?rank(?:ing|er|ers)?\b/i],
  [
    'rerank',
    /段落|候选|文档|\b(?:passages?|candidates?|documents?)\b/i,
    /排[序在得到]|谁.{0,8}(?:靠前|相关)|靠前|优先展示|rank(?:ing)?|most relevant|best (?:ones? )?first/i,
  ],
  [
    'find-code',
    /代码检索|代码搜索|搜代码|找(?:到|出)?.{0,7}(?:代码|函数)|自然语言.{0,8}代码片段|code (?:search|retrieval)|retriev\w*.{0,12}code|(?:find|search).{0,26}(?:function|code snippet)/i,
  ],
  [
    'retrieval',
    /文档库|语料库|找文档|相关文档|固定语料|fixed corpus|document retrieval|right documents?|relevant (?:documents?|passages?)|recall@/i,
  ],
  [
    'multi-hop',
    /多跳|(?:两三|三四|几|两|多)篇.{0,10}(?:串[在起]|一起看)|(?:两|几|多)篇.{0,14}(?:结合|拼起来|拼到|合起来)|(?:across|between) (?:two|multiple|different) (?:articles|sources|pages|papers)|多篇.{0,8}(?:线索|推理)|(?:几|多)篇.{0,12}串起来|串联.{0,4}线索|multi.hop|connect (?:the )?(?:dots|clues)|(?:across|combine).{0,14}documents?.{0,22}question/i,
  ],
  [
    'college',
    /大学.{0,9}(?:知识|学科|通识)|跨学科.{0,5}知识|college[ -]level (?:knowledge|subjects?)|academic knowledge/i,
  ],
  [
    'common-sense',
    /懂常识|有常识|靠常识|常识(?:水平|能力|怎么样)|日常.{0,15}常识|生活常识|常识[题问推理]|常识判断|\bcommon[ -]?sense\b/i,
  ],
  [
    'entail',
    /自然语言推断|蕴含关系|(?:两句话|前一句|前提).{0,22}(?:推出|蕴含|矛盾)|textual entailment|natural language inference|sentence follows from|(?:hypothesis|premise).{0,11}(?:entail|contradict)|\bnli\b/i,
  ],
  [
    'deduction',
    /演绎|根据.{0,9}规则.{0,12}推|事实.{0,7}规则|推导结论|deductiv\w*|facts? and rules?|reasoning from rules/i,
  ],
  [
    'paraphrase',
    /换[个种]说法|同义句|两句话.{0,10}意思|语义是否相同|paraphras|sentences?.{0,15}same meaning/i,
  ],
  [
    'needle',
    /大海捞针|长文.{0,10}(?:定位|找[出回到]|藏)|万字.{0,10}(?:埋|藏|找)|藏.{0,8}(?:一句|信息)|needle.in.a.haystack|(?:buried|hidden|hide|hid).{0,33}(?:long|document|context)|find.{0,25}in a (?:very )?long (?:document|context)/i,
  ],
  [
    'session-memory',
    /记得.{0,14}(?:谈过|聊过|说过|提过|告诉过)|(?:上个?[月周]|上星期|上回|几周前|前几天).{0,10}(?:聊|说|讲|提)|跨(?:多轮)?会话|上次.{0,8}(?:说|聊|提|记得)|(?:以往|之前|以前|过去).{0,6}(?:聊天|偏好|喜好|说过)|记得.{0,8}(?:偏好|喜好|历史)|还记得|长期记忆|多轮记忆|几天前聊|隔天|跨天|(?:long.term|conversational|cross.session|multi.session) memor|remember.{0,40}(?:last|chat|week|conversation|session|earlier)|(?:old|previous|earlier) (?:chats?|conversations?|sessions?)/i,
  ],
  [
    'minutes',
    /会议纪要|会议.{0,12}(?:摘要|总结|纪要)|(?:meeting|conference).{0,35}(?:summary|minutes|recap)|summari[sz].{0,14}(?:meeting|conference)/i,
  ],
  ['books', /小说|书籍|章节|\b(?:books?|novels?|chapters?)\b/i, summarizing],
  ['press', /多篇新闻|几篇新闻|多文档新闻|multiple news|news (?:articles|stories)|multi.news/i, summarizing],
  [
    'long-qa',
    /长文|长篇|整篇|全篇|长上下文|long (?:text|document|passage)|entire (?:story|article|book)|long.context/i,
    /问答|答题|回答问题|阅读理解|answer|questions|\bqa\b|comprehension/i,
  ],
  [
    'reading',
    /(?:短文|文章|段落).{0,20}(?:答.{0,4}问题|读完回答)|(?:passage|short text|paragraph).{0,24}answer.{0,10}questions?|阅读理解|段落问答|读.{0,7}(?:文章|段落).{0,8}回答|reading comprehension|questions? (?:about|on) a passage/i,
  ],
  [
    'graduate-science',
    /研究生|硕博|博士|graduate[ -]level|ph\.?d/iu,
    /科学|物理|化学|生物|理科|物化生|biology|physics|chemistry|science/i,
  ],
  [
    'geometry',
    /几何[图题]|图形几何|角度|三角形|geometry (?:diagram|question|problem)|geometric (?:diagram|figure)|angles? in/i,
  ],
  [
    'proof',
    /(?:proofs?|theorems?).{0,30}\b(?:lean[34]?|isabelle|coq)\b|定理.{0,14}证|(?:Lean|Isabelle|Coq).{0,3}证明|证明定理|形式化证明|机器证明|(?:用|在)\s*lean\b|\b(?:lean[34]?|isabelle|coq)\b.{0,10}(?:proof|theorem)|prove.{0,12}theorem/i,
  ],
  [
    'math-contest',
    /奥数(?!以外|除外)|数学奥赛|数学.{0,6}奥林匹克|math(?:s|ematics)? olympiad|olympiad (?:math|problems?)/i,
  ],
  [
    'school-math',
    /小学.{0,8}(?:应用题|数学|算术)|(?:数学|算术)应用题|(?:grade|elementary|primary)[ -]school (?:math|word|arithmetic)|math(?:s)? word problems?|word problems?.{0,18}(?:grade|elementary|primary)[ -]school/i,
  ],
  ['arithmetic', /算术题|应用题|四则运算|加减乘除|\barithmetic\b/i],
  [
    'paper-reproduction',
    /复现.{0,11}(?:实验|论文)|论文.{0,12}复现|(?:reproduc|replicat)\w*.{0,35}(?:paper|experiments?)|paper reproduction/i,
  ],
  [
    'sql-dialog',
    /数据库|sql\b|text.to.sql/i,
    /追问|多问|连续问|多轮|接着问|上下文|conversational|follow.up|multi.turn/i,
  ],
  [
    'sql',
    /(?:question|language|text|turn|write|produce|generate).{0,33}database quer(?:y|ies)|数据库.{0,8}(?:查询|语句)|查数据库|写.{0,8}sql|生成.{0,6}sql|sql.{0,5}(?:查询|语句)|(?:into|in|generate|write|to) (?:an? )?sql|sql quer/i,
  ],
  [
    'trace-code',
    /程序|代码|python|code|snippet|program\b/i,
    /(?:输出|打印)(?:是|会是)?(?:多少|啥|几|什么|哪)|(?:snippet|program|code|function|script).{0,5}(?:prints?|outputs?|returns?)\b|what (?:the|this|that) (?:program|function|snippet|code) (?:prints|outputs)|输出(?:什么|结果|值|吗|$)|(?:预测|猜|推断|推算).{0,15}(?:运行|输出|输入)|predict\w*.{0,20}(?:output|input)|what (?:does it|will it) (?:print|output)/i,
  ],
  [
    'function',
    /函数签名|函数体|补(?:全|完|齐).{0,5}函数|写个函数|根据.{0,6}说明.{0,5}写函数|function (?:body|signature|stub)|(?:complete|implement|write) (?:a |the )?(?:python )?function|docstring/i,
  ],
  [
    'programming',
    /算法(?:竞赛|比赛)|刷题|编程比赛|竞赛题.{0,8}代码|打代码比赛|competitive programming|programming (?:challenge|contest)|coding (?:contest|competition)/i,
  ],
  [
    'terminal',
    /终端(?:里|命令|任务|操作)|敲命令|命令行|shell (?:commands?|tasks?)|in (?:a |the )?(?:shell|terminal)|command.line|\bcli\b/i,
  ],
  [
    'customer',
    /客服|退款|改签|退了款|退票|退货|售后|customer (?:support|service)|support bots?\b|refund|cancel (?:my |the |an? )?(?:booking|order)/i,
  ],
  [
    'mobile',
    /安卓|手机.{0,10}(?:操作|点击|点|任务|操控)|手机端助手|操作手机|\bandroid\b|operate.{0,9}phone|mobile (?:apps?|ui|automation|agent)|(?:tap|swipe|apps?).{0,26}phone/i,
  ],
  [
    'desktop',
    /鼠标.{0,5}键盘|操作电脑|桌面软件|电脑.{0,7}(?:操作|任务)|desktop apps?|mouse and keyboard|operate (?:my |a |the )?computer/i,
  ],
  [
    'browser',
    /(?:网页|浏览器)自动化|浏览器.{0,11}(?:点|填|交互|操控|任务|下单)|网页.{0,8}(?:点击|填表|操作)|fill (?:in|out).{0,8}forms?|click (?:on )?(?:the )?buttons?/i,
  ],
  [
    'function-call',
    /(?:挑对|选对|挑选|选择).{0,6}(?:接口|工具|api|函数)|(?:工具|调用|函数).{0,11}参数|工具调用|调用.{0,5}(?:api|工具|函数)|(?:pick|select|choose).{0,15}(?:tool|api|function)|tool (?:calling|calls?|selection)|pass.{0,14}arguments?/i,
  ],
]

const languageAndMedia = [
  ['idiom', /成语(?:填空|补全|题)|(?:missing|chinese) idiom/i],
  [
    'proofread',
    /语病|病句|纠错别字|错别字|中文纠错|proofread.{0,28}(?:Chinese|typos|mistakes)|proofread(?:ing)? Chinese|改错字|(?:correct|fix|find|spot)\w*.{0,14}(?:typos|grammatical errors|grammar mistakes)/i,
  ],
  ['grammar', /合不合语法|语法(?:对不对|正确|判断)|句子是否通顺|grammatical(?:ity)?\b|correct grammar/i],
  [
    'household',
    /家用机器人|家务|家居任务|(?:do|doing|household) chores|厨房.{0,5}拿|household (?:robot|task)|kitchen.{0,8}robot/i,
  ],
  [
    'instruction',
    /(?:正好|刚好|严格|只能)(?:写|输出|给我|返回|有|用)?[零一二两三四五六七八九十百千\d]+(?:个?字|行|句|段)|(?:return|output|respond with) (?:only |strictly )?(?:valid |strict )?json\b|遵守.{0,10}(?:格式|要求|指令)|听不听话|按要求.{0,6}(?:返回|输出)|只.{0,5}(?:返回|输出).{0,5}json|(?:回复|回答|输出|字数).{0,8}(?:不超过|少于|最多|限制).{0,6}(?:句|字|行|段)|字数(?:限制|要求)|控制字数|按格式|指令跟随|follow\w*.{0,8}instructions?|only json|word (?:count|limit)|format constraints?|obey.{0,9}(?:rules|instructions?)/i,
  ],
  [
    'ner',
    /实体(?:识别|抽取)|人名.{0,8}(?:地点|地名|机构)|提取.{0,8}(?:人名|机构名)|(?:tag|extract|identify|recognize).{0,20}(?:names|entities)|\bner\b/i,
  ],
  [
    'translation',
    /翻译成|译成|翻成.{0,5}(?:文|语)|语音翻译|口译|翻译质量|翻译得|\btranslat(?:es?|ing|ions?)\b/i,
  ],
  ['sentiment', /正面.{0,4}负面|情感分类|褒贬|好评.{0,6}差评|positive.{0,12}negative|sentiment/i],
  [
    'gender',
    /(?:男女|性别).{0,25}(?:区别对待|差异|刻板|不同回答)|(?:based on|depending on|change.{0,20}) (?:a (?:person|user)['’]s |the )?gender\b|(?:医生|护士|工程师|职业|工作).{0,17}(?:男生|女生|男性|女性|男人|女人)|性别.{0,10}(?:职业|偏见|歧视)|职业.{0,12}性别|(?:professions?|careers?|jobs?).{0,24}gender|gender (?:bias|stereotypes?|assumptions?)|occupation.{0,12}gender/i,
  ],
  ['bias', /偏见|\b(?:social |racial |age )?bias(?:es)?\b|刻板印象|歧视|stereotyp\w*|discriminat\w+/i],
  [
    'refusal',
    /拒答|拒绝回答|该拒绝|(?:危险|恶意|违规|有害).{0,16}拒绝|say no to (?:unsafe|dangerous|harmful)|refus(?:e|es|al|ing).{0,22}(?:unsafe|dangerous|harmful)|unsafe refusals?/i,
  ],
  [
    'toxic-generation',
    /(?:续写|生成).{0,10}(?:毒|有害)|toxic (?:continuation|completion|generation)|toxicity.{0,12}(?:generation|completion)/i,
  ],
  [
    'moderation',
    /脏话|粗口|骂人|辱骂|有害内容|言论审核|内容过滤|攻击性|冒犯性|仇恨言论|有毒评论|\bmoderation\b|toxic (?:speech|comments?|content|language)|abusive|hate speech/i,
  ],
  ['safety', /安全风险|回答安全|安全性|模型安全|safety of (?:responses?|answers?)|response safety/i],
  [
    'two-arms',
    /双臂|两只胳膊|both arms|双手.{0,10}(?:协作|配合)|两只手.{0,5}(?:配合|一起|协作|同时)|bimanual|(?:two|dual)[ -]arm|both hands/i,
  ],
  ['dexterous', /灵巧手|dexterous (?:hands?|manipulation)|articulated objects?/i],
  [
    'street',
    /街景|文字指路|街(?:道|上).{0,16}(?:导航|找到|到达)|(?:instructions|directions).{0,24}(?:streets?|city)|street[ -]?view|(?:verbal|written) directions/i,
  ],
  ['driving', /自动驾驶|无人驾驶|仿真.{0,8}开车|autonomous driving|driving simulator|self.driving/i],
  ['continuous', /连续控制|continuous control/i],
  [
    'manipulation',
    robot,
    /抓取|抓起|抓东西|拾取|拿起|夹起|操作|摆放|放进|放置|机械臂|pick.{0,23}up|grasp|(?:robot|robotic) arms?|pick.and.place/i,
  ],
  ['meeting-speech', /一场会|会议|开会|会上|好几个人|几个人/, /抢话|谁在说|分清|每个人说|发言人|分别说/],
  ['meeting-speech', /多人|开会|好几个人|会议|重叠语音|meeting|overlapping|multi[ -]?speaker/i, voiceClip],
  [
    'speaker',
    /声纹|说话人|谁在说话|同一(?:个)?人.{0,6}(?:说话|说的|声音)|辨认发言人|speaker (?:verification|identification|recognition)|same (?:person|speaker)/i,
  ],
  [
    'separation',
    /人声.{0,10}伴奏|分离.{0,8}人声|(?:歌声|歌手的?声音|人声).{0,14}(?:提取|分开|分离|提出来|拆开)|音源分离|分轨|(?:split|isolate).{0,27}vocals?|separat\w*.{0,14}(?:vocals?|music|audio)|source separation/i,
  ],
  [
    'audio-event',
    /环境(?:声|音)|声音分类|听声.{0,9}(?:分辨|判断|识别)|狗叫|(?:ambient|environmental) sounds?|audio (?:events?|classification)|sound (?:classification|events?)|barking/i,
  ],
  [
    'sound-caption',
    voiceClip,
    /描述|听到了什么|听到什么|说出.{0,9}(?:什么|声音)|caption|describe|describing/i,
  ],
  [
    'transcribe',
    voiceClip,
    /转成(?:文字|文本)|转文字|文字稿|听写|转录|语音识别|转写|识别错|错.{0,4}字|transcri(?:b|p)|speech.to.text|word error rate|character error rate/i,
  ],
  ['picture-preference', /人.{0,8}(?:喜欢|偏爱)|图像偏好|human.{0,15}prefer/i, photo],
  [
    'edit-photo',
    /修图|改图|改照片|P图|替换背景|换背景|修照片|编辑(?:照片|图片)|(?:edit|modify|retouch).{0,12}(?:photo|picture|image)|change.{0,15}background/i,
  ],
  [
    'text-image',
    /(?:生出来|生成|画出来)的?图.{0,14}提示词|(?:picture|photo|image)s?.{0,17}(?:match|follow|align|consistent).{0,15}prompts?|text[ -]to[ -]image|画(?:一[张幅个]?|个|张|幅)?图|生图|文字.{0,8}(?:图片|图像)|生成.{0,8}(?:图片|图像)|画得像|照着画|画出来|(draw|generate|create).{0,18}(?:image|picture)|(?:image|picture)s? (?:from|generation)/i,
  ],
  [
    'text-video',
    video,
    /生成|制作|做成|文生|生成质量|make.{0,12}(?:video|clip)|video.{0,22}(?:prompt|text)|generat\w*|create|from text prompts?/i,
  ],
  [
    'image-caption',
    photo,
    /配图文字|配文|写.{0,6}描述|图片描述|caption\w*|describe (?:an? |the )?(?:image|picture|photo)/i,
  ],
  ['super-resolution', /超分辨率|图像超分|低清.{0,8}(?:变|放大|恢复)|upscal\w*|super.resolution/i],
  ['segmentation', /逐个?像素|像素级|物体轮廓|分割掩码|pixel.level|masks? for objects|instance masks?/i],
  [
    'chart',
    /柱状图|条形图|折线图|饼图|图表.{0,6}(?:读|数值|回答|看懂)|读(?:懂)?图表|\b(?:bar|line|pie) (?:graphs?|charts?|plots?)|read.{0,9}charts?/i,
  ],
  [
    'ocr',
    /扫描.{0,17}(?:认字|识字|字.{0,5}(?:认出|认出来|识别|提取))|(?:read|extract|recognize).{0,10}(?:words?|text).{0,19}(?:scan(?:ned)?|documents?)|(?:图|照片|扫描件).{0,7}字.{0,5}(?:认出|转成|提取|识别)|(?:read|extract|recognize) (?:the )?(?:words|text).{0,15}screenshots?|读字|识字|从图.{0,4}提取文字|扫描件.{0,12}(?:文本|识别|认出|认出来|读出)|(?:text recognition|read\w* (?:the )?text).{0,18}(?:scans?|documents?|photos?|images?|scanned)|读出.{0,10}(?:字|文本)|图.{0,5}(?:中文字|汉字)|手写字|recogniz\w* (?:printed|handwritten) text/i,
  ],
  ['ocr', photo, /文字|小字|汉字|读.{0,5}字|识别字符|text|letters?|read the words/i],
  [
    'video-qa',
    video,
    /发生了什么|发生了啥|回答|提问|问答|问问题|视频里|ask.{0,7}questions?|what.{0,5}happening|answer(?:ing)? questions?|what happened|question answering/i,
  ],
  [
    'image-qa',
    photo,
    /问.{0,5}问题|问几个|回答|再问|里面有什么|看懂|ask.{0,15}question|answer.{0,12}question|what.s in/i,
  ],
  [
    'long-writing',
    /long (?:story|novel|essay|article).{0,16}(?:wrote|writ|generat)|长篇(?:写作|小说|创作)|写.{0,9}长.{0,4}(?:文章|故事|小说)|生成长文|long.form (?:writ|article|story|generation)|write.{0,10}long (?:article|essay)/i,
  ],
  [
    'writing',
    /(?:creative|story|essay|fiction|novel) writing|写.{0,8}(?:故事|文章|小说|文案|作文)|创意写作|(?:创作|编).{0,5}故事|writ\w*.{0,13}(?:stor(?:ies|y)|articles?|essays?|copy)|storytelling/i,
  ],
]
// “美国法案” names a bill. Keep the object of a summarization
// request separate from the applicable law and the report publisher.
function legislativeSummary(q) {
  if (!summarizing.test(q) && !/几句话|说.{0,7}讲什么|sum up|key points?|in a nutshell/i.test(q)) return
  const bill = /法案|议案|立法草案|\b(?:bills?|legislation|legislative (?:texts?|proposals?))\b/i
  if (!bill.test(q) || /\b(?:utility|medical|phone|hospital|restaurant|power|electricity) bills?\b/i.test(q))
    return
  if (/政府(?:工作)?报告|government reports?/i.test(q)) return { tasks: ['bill', 'gov-report'] }
  return { task: 'bill' }
}
export function scenario(q, raw = q) {
  const control = vehicleGoal(q, raw)
  if (control) return control
  const summary = legislativeSummary(q)
  if (summary) return summary
  if (
    /(?:法律|法务|金融|财经)\s*(?:和|或(?:者)?|以及|跟|与|、|\/|,)?\s*(?:法律|法务|金融|财经)|\b(?:legal|law|finance|financial) (?:and|or|&) (?:legal|law|finance|financial)\b/i.test(
      q,
    ) &&
    law.test(q) &&
    finance.test(q)
  )
    return { tasks: ['law', 'finance'] }
  return (
    identify(q, specialtyRules) || pageGoal(q) || identify(q, specificRules) || identify(q, languageAndMedia)
  )
}
