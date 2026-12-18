// A fixture specifies the rendering mechanism and the expected fields.
// Mentioning a framework in a coding question alone must not trigger a reader test.
const renderTerms =
  /网页|读页|页面|字段|站点|渲染|抓取|读到|读取|爬虫|爬取|运单|工单|挂载|提取|解析|受控|动态页|抽取|web[ _-]?fetch|read[ _-]?page|\b(?:web|urls?|sites?|websites?|html|spas?|loading|loaders?|pages?|fields?|extract\w*|pars\w*|scrap\w*|crawl\w*|renders?|rendering|fetch\w*|browser|dom|fixtures?|mount\w*)\b/i
const hydrate = /水合|注水|激活后|\bhydrat(?:e[sd]?|ing|ion)\b/i
const nextJS =
  /\bnext\s*\.?\s*js\b|Next\s*水合|next[ -]hydration|\breact server component|\bRSC (?:payload|response)/i
const reactMount =
  /(?:\breact(?:\.js)?\b|客户端).{0,16}(?:挂载|空容器|mounted?|\bmount(?:s|ing)?)|(?:挂载|空容器|mount(?:s|ed|ing)?).{0,8}\breact\b/i
const preact = /\bpreact\b/i
const intersect =
  /Intersection[ -]?Observer|(?:元素)?(?:进入|滚入)视口|视口(?:触发|内加载)|可见性触发|\b(?:comes? into view|enters? the viewport|viewport[- ]triggered)\b/i
const mutation =
  /DOM\s*(?:变化|变动|更新)(?:后|时|触发)|Mutation[ -]?Observer|(?:监听|观察|检测|检查)\s*DOM\s*(?:更新|变化|变动)|(?:和|及|与|加上)\s*DOM\s*(?:更新|变动)/i
const routing =
  /pushState|\b(?:changing|switching|navigating between) (?:the )?routes? (?:in|on|of) (?:an? |the )?(?:single[ -]page|spa)\b|\b(?:the )?route (?:changes?|switches?) (?:in|on|of) (?:an? |the )?(?:single[ -]page|spa)\b|\b(?:JavaScript|SPA|client|app)s? (?:dynamically )?(?:change[sd]?|switch\w*) (?:the )?routes?\b|(?:SPA|前端|单页|客户端).{0,7}路由(?:变化|切换|跳转|更新)?|\b(?:spa|client[- ]side) rout(?:er?|e change|ing|e transitions?)\b/i
const api = /接口|\bapi\b/i
const rendered = /商品卡片|渲染|页面|网页|\b(?:dom|rendered|products?|cards?|browser)\b/i
const difference =
  /有啥区别|有什么区别|对比|对齐|对得上|对照|核对|一致|比较|差异|\b(?:compare|vs\.?|versus|differ\w*|match|alignment)\b/i
const local =
  /本地(?:动态|合成|构造|托管|测试|受控)(?:网页|页面|站点|网站)|\b(?:local|seeded) (?:controlled )?(?:dynamic |web )?(?:fixtures?|test pages?|test sites?|dynamic pages?)\b/i
const atOnce = /同一页|在一页|一个页面|一张网页|同页|\b(?:on |in )?(?:the same|a single|one) (?:web)?page\b/i
export function controlledPage(q, { present, loaders, limit, complexGap }) {
  if (!renderTerms.test(q) && !local.test(q) && !intersect.test(q) && !mutation.test(q)) return
  if (
    /实现|调试|修复|生成.{0,5}代码|\b(?:implement|develop|debug|fix|write code|generate code|hydration error)\b/i.test(
      q,
    ) &&
    !/读页|抓取|解析|Web[ -]?Fetch|Read[ -]?Page|scrap\w*|extract\w*/i.test(q)
  )
    return
  const h = present(q, hydrate),
    n = present(q, nextJS),
    m = present(q, reactMount),
    p = present(q, preact)
  const i = present(q, intersect),
    d = present(q, mutation),
    route = present(q, routing)
  const products = present(q, /商品|产品卡|\b(?:products?|catalog(?:ue)?|cards?)\b/i)
  const apiCheck = api.test(q) && rendered.test(q) && difference.test(q)
  const fields = present(
    q,
    /初始\s*(?:源码|HTML)|首屏\s*HTML|首包\s*HTML|第一份\s*HTML|原始\s*HTML|\b(?:initial|raw|first) html/i,
  )
  const browserGap = present(
    q,
    /浏览器.{0,10}(?:能看|看到|看得|有).{0,20}(?:抓不到|读不到|取不到|没有)|(?:抓不到|读不到|取不到).{0,15}浏览器.{0,10}(?:有|可见|看得见)|\bvisible in (?:the |a )?browser.{0,32}(?:missing|not|absent).{0,18}(?:html|fetch|http)\b/i,
  )
  const price = present(q, /商品价|价格|标价|单价|\b(?:prices?|price tags?|pricing fields?)\b/i)
  const rawCheck =
    browserGap ||
    (fields &&
      !price &&
      difference.test(q) &&
      /渲染|可见|浏览器|动态|加载|DOM|JavaScript|\b(?:JS|render\w*|visible|browser|dynamic)\b/i.test(q))
  const specific = n || h || m || p || i || d || route || apiCheck || rawCheck
  if (!specific && !local.test(q)) return
  const specs = []
  const gap = (hit) => {
    if (hit) specs.push(['pending', hit[0], hit])
  }
  const result = (task) => ({ task, specs, controlled: true })
  if (loaders) specs.push(['runtime', 'httpComparison', loaders])
  gap(limit)
  gap(complexGap)
  // An API comparison is not a generic structured-output test.
  if (!apiCheck) gap(present(q, /转成?\s*JSON|\b(?:to|into|convert\w* to) json\b/i))
  if (apiCheck) {
    gap(n || h || m || p || i || d || route)
    return result('js-dom-api')
  }
  if (specific) gap(products || price)
  if (n || h || m || p) {
    gap(i || d || route)
    if (n && p) gap(p)
    if (n && m) {
      gap(q.match(atOnce))
      return result('js-mount-hydration')
    }
    if (p && h) return result('js-preact-hydrate')
    if (n) return result('js-next-hydration')
    if (h) {
      if (m || /\breact\b/i.test(q)) return result('js-next-hydration')
      return result('js-hydration')
    }
    if (m) return result('js-react-mount')
    if (p) gap(p)
  }
  const events = [
    [i, 'js-intersection'],
    [d, 'js-mutation'],
    [route, 'js-spa-route'],
  ].filter(([m]) => m)
  if (events.length > 1) {
    gap(q.match(atOnce))
    for (const [hit, task] of events.slice(1)) specs.push(['alsoTasks', task, hit])
  }
  if (i) return result('js-intersection')
  if (d) return result('js-mutation')
  if (route) return result('js-spa-route')
  if (rawCheck) return result('js-render-control')
  if (local.test(q) && price) return result('js-price')
  if (local.test(q) && products) return result('js-ajax-products')
  return result('js-fixture')
}
export const measuredCabin =
  /(?:实测|测量|传感器|温度计|温差|实际|真实|真的).{0,10}(?:气温|车内温度|舱内温度|车厢温度|温度变化|降到|降至|变冷)|(?:达到|降到|降至|升到|升至).{0,5}(?:度|℃|°)|(?:车内|舱内|车厢)温度.{0,8}(?:传感器|真的|达到|误差|降到|变化)|\b(?:(?:thermometer|sensors?|measure\w*|actual|physical|measured).{0,35}(?:cabin|interior|air|inside) temperature|(?:cabin|inside|actual|interior) temperature.{0,18}(?:sensors?|readings?|reach\w*|drops?|changes?)|(?:reaches?|cools? to|warms? to) (?:the )?(?:target|\d{1,3} ?(?:degrees?|°)))\b/i
const targetSetting =
  /空调.{0,12}(?:调[为到成至]|设为|设置|[0-9]{2}\s*[°℃度]|温度)|设置.{0,5}(?:空调|温度)|温度.{0,5}(?:设定|调节|设置|调到|调为)|(?:调[为到成至]|设[成为]|调高|调低|调节).{0,4}(?:\d{1,3}\s*[°℃度]|温度)|调温|\b(?:set[ -]?points?|temperature (?:setting|control|setpoint)s?|(?:set|adjust|change|turn|lower|raise)\w*.{0,25}(?:temperature|degrees?|°)|climate settings?)\b/i
const compound =
  /同一(?:条)?(?:口令|指令)|一次(?:性|说|调|下发|执行|打开|开|关)|说一次|一次能|[一1]句话|同时|一起|多(?:个|条)?(?:意图|命令|指令)|复合(?:口令|指令)|组合指令|\b(?:in (?:one|a single) (?:voice )?(?:go|utterance|request|command)|at once|simultaneous\w*|multi[ -]?(?:intent|command)|compound (?:command|instruction|request))\b/i
export function specificControl(
  q,
  { present, win, ac, phone, spoken, door, low, gap, want, goal, sim, noCar, specs },
) {
  const set = present(q, targetSetting),
    seat = present(
      q,
      /座椅(?:加热|制热)|加热.{0,6}座椅|\b(?:heated seats?|seat (?:heaters?|heating)|heat (?:the )?.{0,12}seats?)\b/i,
    )
  const roof = present(q, /天窗|\b(?:moon|sun)[- ]?roofs?\b/i)
  const fan = present(q, /风量|风速档|\b(?:fan (?:level|speed)|blower (?:level|speed))\b/i)
  const fn = present(
    q,
    /函数(?:调用|名)|工具(?:名|参数)|调用参数|参数.{0,4}(?:对不对|正确|准确)|\b(?:function[ -]call\w*|tool[ -](?:arguments?|parameters?|names?)|mock(?:ed)? (?:tools?|api)|argument (?:matching|accuracy))\b/i,
  )
  const many = present(q, compound)
  const examples = present(
    q,
    /实测(?:报告|结果|对比)|对照报告|真车横评|实车横评|实车.{0,5}报告|\b(?:vehicle|car|voice control) (?:tests?|comparison) (?:reports?|results?)\b/i,
  )
  const combined = present(
    q,
    /并且?|再|并且还|又|一起|加上|和|既.{1,12}(?:又|还)|\b(?:then|together|both|and)\b/i,
  )
  const temperatureChange =
    set ||
    (many && present(q, /\btemperature\b/i)) ||
    present(q, /降温|升温|调冷|调暖|更冷|更热|\b(?:cool(?:ing)?|warm(?:ing)?)(?: down| up)?\b/i)
  const navigation = present(q, /导航|\b(?:directions|navigat\w*)\b/i)
  const partial = present(
    q,
    /只(?:能|有)?(?:执行|做|完成|实现)(?:了)?(?:一半|一部分|一项|一个|部分)|只(?:完成了?)?调温.{0,7}没(?:有)?开窗|漏(?:执行|做|掉)了?(?:一个|一条|一项)|部分执行|\b(?:partial(?:ly)? (?:execution|completion|completed?|execute\w*)|only (?:did|completed|performed|executes?) (?:one|half))\b/i,
  )
  const understood = present(
    q,
    /(?:识别|听懂|听明白|理解|听清).{0,15}(?:不|却没|没有|没|无法|未|但没|不去|不能)(?:有|去|能|真的|实际)?(?:执行|完成|动|开窗|打开|升降|反应|落实|动作)|\b(?:recogniz\w*|recognis\w*|underst\w*).{0,36}(?:doesn['’]t|didn['’]t|does not|cannot|can['’]t|not|without|fails? to) (?:act\w*|execut\w*|open\w*|perform\w*)\b/i,
  )
  const vagueHeat = present(
    q,
    /我(?:感觉|有点|很|好|太)(?:热|冷)|(?:有点|有些)(?:热|冷)|\b(?:I['’]m|I am|it['’]s) (?:very |too |a bit )?(?:hot|cold)\b/i,
  )
  const accent = present(q, /粤式普通话|广普|(?:广东|粤语)口音|\bCantonese[- ]accented Mandarin\b/i)
  const multiWindow = win && ac && many && !phone
  if (
    !phone &&
    (partial ||
      understood ||
      vagueHeat ||
      accent ||
      (temperatureChange && (win || navigation) && (many || combined)))
  ) {
    const needs = []
    if (partial) needs.push(['car-partial', partial])
    if (understood) needs.push(['car-recognized-only', understood])
    if (accent) needs.push(['car-accent', accent])
    if (vagueHeat) needs.push(['car-indirect', vagueHeat])
    if (temperatureChange && win && (many || combined)) needs.push(['car-temp-window', temperatureChange])
    else if (win) needs.push(['car-window', q.match(/车窗|窗户|开窗|关窗|windows?/i)])
    if (temperatureChange && navigation && (many || combined)) needs.push(['car-temp-nav', temperatureChange])
    if (navigation && win) gap(navigation)
    if (roof || seat || fan || fn || door) gap(roof || seat || fan || fn || q.match(/锁|lock/i))
    if (spoken) want('voiceCommand', spoken)
    for (const [task, m] of needs.slice(1)) specs.push(['alsoTasks', task, m])
    return goal(needs[0][0])
  }
  const controls = [
    [
      'car-window-lock',
      /车窗(?:锁|上锁|解锁)|(?:锁住|锁上|解锁|锁定)车窗|\b(?:window locks?|(?:un)?lock(?:ing)? (?:the |my |car )*windows?)\b/i,
    ],
    ['car-glovebox', /手套箱|\bglove[- ]?(?:compartment|box)(?:es)?\b/i],
    ['car-wipers', /雨刷|雨刮|\bwipers?\b/i],
    [
      'car-rear-sync',
      /(?:后排|后座)跟(?:主驾|前排).{0,6}(?:调温|温度|同步)|(?:后排|后座|前后排|调温|空调).{0,18}(?:跟着|跟随|我也要|同步|一样|相同|对齐)|我也要.{0,12}(?:后排|温度|空调)|\b(?:(?:rear|back seat).{0,48}(?:cop(?:y|ies)|mirror\w*|match\w*|same|follow\w*|sync\w*)|(?:copy|match|sync\w*|mirror\w*).{0,36}rear.{0,20}(?:temperature|climate|setpoint))\b/i,
    ],
    [
      'car-setpoint-unit',
      /(?:温度单位|温标|摄氏度|华氏度)(?!数)|\b(?:Celsius|Fahrenheit|temperature units?)\b/i,
    ],
    [
      'car-airflow',
      /吹头|吹脚|吹风方向|风向调节|\b(?:airflow direction|direct (?:the )?air (?:to|towards))\b/i,
    ],
    [
      'car-voice-channel',
      /麦克风按钮|麦克风按键|原车语音.{0,8}(?:Grok|对比)|Grok.{0,12}原车语音|\b(?:mic(?:rophone)? button|Grok vs\.? (?:the )?(?:stock|built[ -]?in|native))\b/i,
    ],
    [
      'car-seat-origin',
      /主驾|副驾|驾驶员.{0,6}副驾|\b(?:driver['’]s?|front[ -]passenger|driver|passenger.{0,16}driver)\b/i,
    ],
    [
      'car-voice-scope',
      /语音.{0,12}(?:效率|易用性|使用范围|多音区上下文|并行指令)|语音交互(?:测试|评测)?\s*(?:车载)?$|(?:连续口令|连续指令|模糊请求|模糊指令|多音区上下文)|\b(?:ambiguous (?:voice |spoken )?(?:requests?|commands?)|consecutive (?:voice |spoken )?commands?|voice (?:coverage|usability))\b/i,
    ],
  ]
    .map(([task, rx]) => [task, present(q, rx)])
    .filter(
      ([t, m]) =>
        m &&
        (t === 'car-seat-origin'
          ? (seat || set) && !win
          : t === 'car-setpoint-unit'
            ? !/\d\s*摄氏度|\d\s*华氏度|\d\s*degrees?\s*(?:celsius|fahrenheit)/i.test(q) ||
              /温度单位|温标|单位|unit/i.test(q)
            : t === 'car-rear-sync'
              ? !win && (ac || /温|我也要|climate|setpoint/i.test(q))
              : t === 'car-wipers'
                ? spoken ||
                  /档|调|语音|速度|车控|控车|执行|口令|指令|实车|操作|车机|grok|settings?|control|command|switch|speed|activat|turn/i.test(
                    q,
                  )
                : true),
    )
  // Mirroring the front setpoint and identifying which front seat spoke are different tasks.
  if (
    !seat &&
    controls.some(([tag]) => tag === 'car-rear-sync') &&
    !/区分|分辨|识别|辨别|distinguish|attribute|identify/i.test(q)
  ) {
    const idx = controls.findIndex(([tag]) => tag === 'car-seat-origin')
    if (idx >= 0) controls.splice(idx, 1)
  }
  if (
    !set &&
    !seat &&
    !roof &&
    !fan &&
    !fn &&
    !multiWindow &&
    !examples &&
    !controls.length &&
    !/复合(?:指令|口令)|compound (?:commands?|requests?)/i.test(q)
  )
    return
  if (phone) want('remoteControl', phone)
  if (low) want('weakSignal', low)
  if (spoken) want('voiceCommand', spoken)
  const windowLock = controls.some(([t]) => t === 'car-window-lock')
  if (door && !windowLock) gap(q.match(/解锁|闭锁|锁车|上锁|\block|unlock/i))
  if (fn) {
    if (many || /多轮|追问|澄清|clarif\w*|multi[ -]turn/i.test(q)) gap(fn)
    return goal('car-command-api')
  }
  if (examples && (win || ac || seat || set || roof || fan || controls.length || multiWindow))
    specs.push(['alsoTasks', 'car-observation', examples])
  if (
    many &&
    !win &&
    !ac &&
    !controls.length &&
    !seat &&
    !roof &&
    !fan &&
    /复合(?:指令|口令)|compound (?:commands?|requests?)/i.test(q)
  )
    return goal('car-compound')
  if (multiWindow) {
    if (set || seat || roof || fan) gap(set || seat || roof || fan)
    return goal('car-compound')
  }
  if (
    (win || many) &&
    (set || seat || roof || fan) &&
    !/(?:开|打开)空调.{0,6}(?:设置|调到|调为)|turn on (?:the )?ac and set/i.test(q)
  )
    gap(set || seat || roof || fan)
  if ([set, seat, roof, fan].filter(Boolean).length > 1) gap(q.match(/同时|同一|一次|[一1]句|\bin one\b/i))
  if (seat) controls.push(['car-seat-heat', seat])
  if (roof) controls.push(['car-sunroof', roof])
  if (fan) controls.push(['car-fan', fan])
  if (set) {
    if (!sim && !noCar && !spoken && /车内语音|车机实测|in.car voice/i.test(q)) want('voiceCommand', set)
    controls.push(['car-setpoint', set])
  }
  if (controls.length) {
    if (
      controls.length > 1 &&
      many &&
      !controls.some(
        ([task]) => task === 'car-seat-origin' || task === 'car-setpoint-unit' || task === 'car-rear-sync',
      )
    )
      gap(many)
    if (win && !windowLock && !roof) gap(q.match(/车窗|窗户|开窗|关窗|\bwindows?\b/i))
    if (
      controls.length > 1 &&
      /或(?:者)?|任一|二选一|\bor\b/i.test(q) &&
      !controls.some(([task]) => task === 'car-seat-origin')
    ) {
      return { tasks: controls.map(([t]) => t), specs }
    }
    for (const [task, m] of controls.slice(1)) specs.push(['alsoTasks', task, m])
    return goal(controls[0][0])
  }
  if (!ac && !win) return goal('car-observation')
}

// Keeping the range of names narrow avoids confusing an AI vendor's report
// with a third-party owner's study of the embedded in-car assistant.
const vehicleSources = [
  [/太平洋汽车(?:网)?|\bPCauto\b|\bICT[ -]?300\b/i, ['ict300-voice', 'ict300-voice-board']],
  [
    /问界\s*M7|\bAITO\s*M7\b|福特蒙迪欧|\bFord Mondeo\b|\bS ?400 ?L\b/i,
    ['ict300-voice', 'ict300-voice-board'],
  ],
  [
    /零跑\s*T03|\bLeapmotor T03\b|丰田凯美瑞|\bToyota Camry\b|日产天籁|\bNissan Teana\b|高尔夫\s*8|\bGolf 8\b/i,
    ['ict300-voice'],
  ],
  [/小鹏\s*P7\b|\bXPeng P7\b/i, ['xcx-four-2021', 'ict300-voice', 'ict300-voice-board']],
  [/新出行|XChuxing/i, ['xcx-ic-test', 'xcx-gamp', 'xcx-four-2021']],
  [/汽车之家|Autohome/i, ['autohome-cockpit-2026']],
  [/\bMotorTrend\b|斯巴鲁.{0,4}傲虎|\bSubaru Outback\b/i, ['motortrend-outback-2026']],
  [/\bEdmunds\b|(?:沃尔沃|\bVolvo)?\s*EX30\b/i, ['edmunds-ex30-2025']],
  [/\bADAC\b/i, ['adac-voice-2026']],
  [/\bAuto Express\b/i, ['auto-express-voice-2025']],
  [/理想\s*ONE\b|Li\s+ONE\b|蔚来\s*EC6\b/i, ['xcx-four-2021']],
  [/极越\s*01|五菱星光|Ji\s?Yue\s*01\b|Wuling Starlight/i, ['xcx-ic-test', 'xcx-gamp']],
  [/特斯拉|\bTesla\b|\bGrok\b/i, ['tesla-owner-controls']],
]
export function cabinRequest(input, hard, pref, isPreference) {
  let q = input
  const voice =
    /ICT[ -]?300|太平洋汽车|PCauto|问界\s*M7|零跑\s*T03|福特蒙迪欧|车主|雨[刷刮]|调温|开窗|关窗|车窗|语音|座舱|车机|车控|控车|副驾|后排|主驾|口令|指令|Grok.{0,8}Tesla|Tesla.{0,8}Grok|手套箱|座椅|空调|汽车|实车|\b(?:car|vehicle|seat|cockpit|climate|voice|window|glove\s*box|wiper|infotainment|temperature|seat heaters?)s?\b/i.test(
      input,
    )
  if (!voice) return q
  // Preserve requested evidence type even when a publisher's name is masked.
  const inCar =
    /车主|车里|语音控车|座舱|车机|车控|控车|特斯拉|雨[刷刮]|开窗|车窗|主驾|后排|手套箱|座椅|调温|车载|空调|副驾|汽车|真车|实车|\b(?:cars?|vehicles?|tesla|cockpit|cabin|glove\s*box|wipers?|infotainment|seat (?:heating|heaters?))\b/i.test(
      input,
    )
  const targetVoice = (s, i) =>
    /语音|\bvoice\b/i.test(input) && !isPreference(input.slice(0, i), input.slice(i + s.length))
  const mark = (rx, key, value) => {
    if (!inCar) return
    q = q.replace(rx, (s, i) => {
      if (key) {
        const target = isPreference(input.slice(0, i), input.slice(i + s.length)) ? pref : hard
        if (!target[key]?.includes(value)) (target[key] ??= []).push(value)
      }
      if (key === 'alsoTasks' && targetVoice(s, i)) return '车控'.padEnd(s.length)
      return ' '.repeat(s.length)
    })
  }
  mark(/(?:不要求|不用非得)(?:媒体|机构|车主)(?:的)?(?:报告|实测|测试|记录)/gi)
  mark(
    /(?:不要|排除|不看|不算|不考虑|不接受|别给我)(?:看|只给|只看)?(?:个人|车主|社区)(?:的)?(?:说法|评测|实测|测试|记录|反馈|报告|分享|观察|体验)*|(?:个人|社区|车主)(?:的)?(?:说法|实测|反馈|记录|报告|观察|分享|体验)*(?:不算|不要|不看|除外)|\b(?:no|without|exclude|excluding|skip|not) (?:individual |community )?owner(?:s|['’]s)?(?:[ -](?:logs?|notes?|tests?|reports?|observations?|feedback))?\b/gi,
    'exclude',
    'tasks:car-owner-log',
  )
  mark(
    /(?:只看|只要|想看)?(?:车主|社区)(?:的)?(?:反馈|记录|实测|试用|评价|体验|报告|观察|分享)+|\b(?:car |vehicle )?owner(?:s|['’]s)?[ -](?:logs?|notes?|reports?|observations?|feedback)\b/gi,
    'alsoTasks',
    'car-owner-log',
  )
  mark(
    /(?:原始|媒体|机构|独立媒体)(?:的)?(?:测试|评测|实测|横评)(?:结果|记录|报告)?|(?:实测报告|实测结果|横评报告)|\b(?:(?:independent|published|media|actual|in-car) )?(?:(?:car|vehicle|voice control) )?(?:field (?:reports?|tests?)|test (?:reports?|results?))\b/gi,
    'alsoTasks',
    'car-field-study',
  )
  for (const [rx, ids] of vehicleSources) {
    const match = q.match(rx)
    if (!match) continue
    if (
      /^Grok$/i.test(match[0]) &&
      !/车主|雨[刷刮]|调温|开窗|关窗|车窗|座舱|车机|车控|控车|副驾|后排|主驾|手套箱|座椅|空调|汽车|实车|\b(?:car|vehicle|seat|cockpit|climate|voice command|window|glove ?box|wiper|infotainment|temperature)s?\b/i.test(
        input,
      )
    )
      continue
    const target = isPreference(input.slice(0, match.index), input.slice(match.index + match[0].length))
      ? pref
      : hard
    if (ids[0] === 'tesla-owner-controls') {
      // A named trim cannot inherit results for an unspecified vehicle.
      const trim = input.match(/Model\s*(?:S|X|Y|3|三)|Cybertruck/i)
      if (trim && !/(?:横评|comparison)/i.test(input)) (target.pending ??= []).push(trim[0])
      q = q.replace(/特斯拉|\bTesla\b|\bGrok\b|^\s*voice commands?\s*$/gi, (m) => ' '.repeat(m.length))
    } else q = q.replace(rx, (m) => ' '.repeat(m.length))
    if (ids.includes('ict300-voice')) {
      const onBoard = /榜单|榜|排名|leaderboard|ranking/i.test(input)
      if (/(?:语音交互|车载语音|车机语音)(?:测试|评测|排行榜|排名|榜)?\s*$/i.test(q))
        q = q.replace(/语音交互|车载语音|车机语音/, '语音车控')
      if (onBoard || /(?:只要|只看)?(?:的)?基准|\bprotocol\b/i.test(input)) {
        const id = onBoard ? 'ict300-voice-board' : 'ict300-voice'
        if (ids.includes(id) && !target.named?.includes(id)) (target.named ??= []).push(id)
        else if (!ids.includes(id)) (target.pending ??= []).push(match[0])
        continue
      }
    }
    const group = ids[0] === 'xcx-ic-test' && /2021|四车横评/.test(q) ? ['xcx-four-2021'] : ids
    for (const id of group) if (!target.named?.includes(id)) (target.named ??= []).push(id)
  }
  if (hard.named?.includes('xcx-four-2021') && /2021|四车横评/.test(q) && !/车窗|空调|调温|风量/.test(q))
    q = q.replace(/语音/, '实测报告')
  if (hard.named?.includes('tesla-owner-controls') || pref.named?.includes('tesla-owner-controls'))
    q = q.replace(/\bvoice commands?\b|语音(?:口令|控制|控车|指令)|语音车控/gi, (m) => ' '.repeat(m.length))
  return q
}
