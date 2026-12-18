import { controlledPage, measuredCabin, specificControl } from './controlled-intent.js'
// Preserve the goal (what must be scored) separately from equipment and
// protocol requirements. A simulation may implement the same window command.
const windowControl =
  /车窗|(?:后排|前排|左后|右后|左前|右前|后)(?:侧)?窗|开窗|关窗|摇窗|窗户|窗玻璃|(?:降|升|摇).{0,4}窗|\b(?:windows?|window glass)\b/i
const climate =
  /空调|冷气|暖风|调温|降温|升温|温度|制冷|\b(?:AC|A\/C|HVAC|air[ -]?con(?:dition(?:er|ing)?)?|climate|temperature|heater)\b/i
const lock = /解闭锁|开锁|锁车|闭锁|解锁|车锁|门锁|锁上车门|上锁|\b(?:un)?lock(?:s|ing|ed)?\b/i
const remote =
  /手机|移动端|远控|远程|遥控|车主端|手机端|\b(?:apps?|phones?|smartphones?|mobile|remote(?:ly)?)\b/i
const weak =
  /弱(?:网|信号)|信号(?:很差|差|很弱|弱|不好)|\b(?:weak|poor|bad|low)[ -](?:cell\w*|signal|coverage|network|reception|connectivity)/i
const simulate =
  /模拟(?:车控|车辆|车窗|器|执行|环境|调温|空调|控车|开窗|座椅)|仿真|虚拟车|\b(?:simulation|simulator|simulated|simulating|virtual (?:car|vehicle))\b/i
const voice =
  /语音|说一声|说了句|喊话|喊一声|口令|听我说|声控|一句话|用嘴|\b(?:voice|spoken|speaking|say|speech|speak|verbal)\b/i
const settings =
  /调温|设定温度|空调.{0,6}(?:设置|调到|调成|调至|几度)|\b(?:set|adjust|change).{0,15}(?:temperature|degrees)\b/i
const inside =
  /车机|座舱|副驾|车载助手|小助手|助手|车里|车内|\b(?:assistant|in[ -]car|on[ -]?board|infotainment)\b/i
const negative =
  /(?:(?:不用|不要|无需|不必|不要求|不需要|不接受|不是|(?<!能)不能|不要只有|不想用|不只是|不能只用)|\b(?:no|without|not)(?: using)?(?: a)?)\s*$/i
const present = (q, re) => {
  const m = q.match(re)
  return m && !negative.test(q.slice(0, m.index)) ? m : null
}
// Mask absence of equipment before the positive runtime parser sees the
// words "real car". Optional hardware alone must allow either protocol.
export const unavailableVehicle =
  /(?<!有)(?:没(?:有)?|缺少|用不了)(?:一辆)?(?:实车|真车|车(?=可以|可用|[,，]))(?:可用)?|(?:实车|真车)(?:不可用|用不了)|\b(?:without (?:access to )?|(?:(?:i|we) )?(?:don['’]t|do not) have (?:access to )?|no (?:access to )?)(?:an? )?(?:real|physical) (?:car|vehicle)s?(?: available)?\b/i
const noPhysical =
  /(?:不需要|不用|无需|不要|不必)(?:用|上|在)?(?:实车|真车)|\bno (?:real |physical )?(?:car|vehicle) (?:needed|required)/i
const vehicles =
  /控车|车控|车门|车窗|天窗|座椅加热|手套箱|雨[刮刷]|特斯拉|后座.{0,16}(?:调温|同步|空调|温度)|后排(?:空调|调温|跟随|乘客)|后排.{0,18}(?:温度|空调|我也要|调温)|前后排|\b(?:glove ?boxes?|glove ?box|wipers?|Tesla|(?:back|rear) (?:seats?|passengers?))\b|空调调到|空调设置|\b(?:sunroofs?|cabin temperature|heated seats?)\b|车机|车载|座舱|车外|车内|车里|车上|开车|远程(?:开|关)窗|(?:手机|App).{0,6}(?:关窗|开窗)|实车|真车|行车|行驶中|副驾|主驾|锁车|解闭锁|车锁|车钥匙|手机钥匙|数字钥匙|无感解锁|车主|远程启动空调|远程开空调|汽车|车子|\b(?:cars?|automotive|cockpit|vehicle|driver|in[ -]car|passenger|on[ -]?board)\b/i
// Standalone "windows" can also mean the operating system. Look for
// physical action and a channel before interpreting an unqualified noun.
export function vehicleContext(q) {
  return (
    vehicles.test(q) ||
    (/(?:开窗|关窗|升窗|降窗)|\bwindows?\b/i.test(q) &&
      (remote.test(q) || voice.test(q)) &&
      motive.test(q)) ||
    (lock.test(q) && (weak.test(q) || climate.test(q)) && remote.test(q)) ||
    /手机.{0,5}(?:开车门|解锁车门)|远程(?:开启|启动|关闭)?(?:汽车|车载)?空调/i.test(q)
  )
}
const zone =
  /分区识别|语音分区|音区|声源定位|分清座位|哪个座位|半开|一半|50%|[座位]置.{0,3}车窗|\b(?:voice zone|speaker locali[sz]ation|seating zone|half[ -]?open|halfway|which seat|seat[- ]specific)\b/i
const timing =
  /延迟|耗时|时延|执行时间|执行时长|开锁速度|解锁速度|动作时长|响应时(?:间|长)|多久|多长时间|多快|快不快|要几秒|反应速度|响应速度|\b(?:latency|response time|delay|execution time|time to (?:roll|open|close|unlock|lock|actuate|activate|turn)|time from|how (?:long|fast|quickly))\b/i
const touch =
  /空调(?:页面|界面|面板|图标)|(?:climate|AC) (?:panel|icon|screen)|触摸屏|触控|触屏|中控屏.*(?:点击|点按|轻触)|屏幕(?:延迟|点击)|\b(?:touch[ -]?screens?|touch (?:latency|response|delay)|tap(?:ping)? (?:on )?(?:the )?(?:screen|AC|climate))\b/i
const unsupported =
  /CAN\s*(?:总线|信号|数据|记录|反馈|报文)|OBD\s*(?:信号|记录|数据)|ECU\s*(?:信号|记录|回传)|(?:车窗|玻璃).{0,6}(?:位移|行程|升降速度|防夹|毫米|误差|精度)|(?:座舱|车内|空调).{0,6}(?:实测温度|真实温度|实际温度|温度误差|温度传感器|降温速度|达到目标|温度.{0,3}(?:到|达到)(?:了)?(?:目标|设定)|制冷(?:效果|速度))|(?:执行器|传感器).{0,4}(?:反馈|日志|信号|行程|电流)|(?:实车|车控).{0,5}(?:台架|制动|刹车|油门|转向)|压缩机|出风口|吹冷风|降温(?:效果|几度)|(?:是否|有无|有没有|真有|真的|实际)(?:开始)?(?:制冷|降温)|电机电流|车窗.{0,9}(?:升到位|开到位).{0,4}(?:时长|时间)|\b(?:actual(?:ly)? cool(?:ing|s)?|compressor|motor current|actual (?:cabin )?temperature|reach (?:the )?target temperature|temperature (?:change|reading)|cooling (?:effect|rate|time)|CAN(?:[ -]?bus|\s+(?:logs?|frames?|signals?))|OBD[- ]?II|ECU (?:signals?|logs?)|actuator (?:travel|current|feedback|telemetry)|window (?:displacement|travel|speed|position error|latency)|measur(?:e|es|ed|ing) (?:the )?(?:actual |cabin |in-car |physical )*temperature|anti[- ]pinch|braking|steering wheel angles?)\b/i
const motive =
  /执行|控制|开关|开了|打开|开启|调节|关闭|调到|降没降|真.{0,4}动|是否执行|\b(?:close|open|roll|control|execute|actuat\w*|activat\w*|turn|actual(?:ly)?)\b/i
export function vehicleGoal(q, raw = q) {
  if (!vehicleContext(q) && !vehicleContext(raw)) return
  const win = windowControl.test(q) || /(?:actual|physical|real) (?:car |vehicle )?window movement/i.test(raw)
  const ac = climate.test(q)
  const door = lock.test(q)
  const phone = present(
    q.replace(/\bphone calls?\b/gi, (s) => ' '.repeat(s.length)),
    remote,
  )
  const spoken = present(q, voice)
  const low = present(q, weak)
  const controls =
    win ||
    ac ||
    door ||
    zone.test(q) ||
    /控车|车控|执行指令|指令执行|车内控制|执行情况|实际执行|\b(?:controls?|actuat\w*|vehicle actions?|execu(?:te|ting|tion of) (?:the )?(?:(?:in[ -]car|car|vehicle|cockpit) )?commands?|command execution)\b/i.test(
      q,
    )
  const specs = []
  const returnGoal = (task) => ({ task, specs })
  const want = (code, m) => {
    if (m) specs.push(['runtime', code, m])
  }
  const gap = (m) => {
    if (m) specs.push(['pending', m[0], m])
  }
  // Keep optional measurement requirements separate from checking a displayed setpoint.
  const measurement = q
    .replace(
      /(?:不必|不用|无需|不要求|不需要|不要)(?:测量?|检查|核对|验证|读取)?(?:真实|实际)(?:车内|舱内|车厢)?温度|(?:do not need|without|no need (?:for|to)) (?:to )?(?:measure )?(?:the )?actual (?:cabin )?temperature/gi,
      (s) => ' '.repeat(s.length),
    )
    .replace(
      /(?:actual (?:cabin )?temperature|(?:真实|实际)(?:车内|舱内)?温度)\s*(?:not needed|not required|不需要|不用测)/gi,
      (m) => ' '.repeat(m.length),
    )
  const unverified = present(measurement, unsupported) || present(measurement, measuredCabin)
  gap(unverified)
  const physicalButton = present(
    q,
    /实体(?:控件|按键|按钮|开关)|物理(?:按键|按钮|开关)|硬按键|\b(?:physical (?:controls?|buttons?|switches?)|hardware buttons?)\b/i,
  )
  const knob = present(q, /手动旋钮|实体旋钮|\b(?:physical|manual) knobs?\b/i)
  gap(knob)
  const sim = present(q, simulate)
  const noCar = raw.match(unavailableVehicle) || raw.match(noPhysical)
  if (sim || noCar) want('simulation', sim || noCar)
  const delay = present(q, timing)
  const proximity = present(
    q,
    /无感(?:解锁|进入|开锁|解闭锁)|解锁距离|被动解锁|手机钥匙|数字钥匙|\b(?:phone (?:as (?:a )?)?key|digital key|proximity unlock\w*|passive (?:entry|unlock\w*)|keyless entry|unlock(?:ing)? distance)\b/i,
  )
  const manual =
    physicalButton ||
    ((win || ac) && present(q, /\btouch[ -]?screens?\b|触摸屏|触控屏/i)) ||
    present(
      q,
      /直接触控|手动控制|手动调温|触(?:摸|控|屏).{0,5}(?:空调|调温|车窗|开窗|关窗)|\b(?:manual|direct touch|touchscreen|touch) (?:climate|ac|controls?|windows?|input)\b/i,
    )
  const media = present(
    q,
    /调频|选台|电台|媒体播放|播放(?:音乐|媒体)|点歌|曲风|音乐类型|\b(?:tune (?:the )?radio|play (?:a song|music|media)|media playback|radio stations?)\b/i,
  )
  const calls = present(
    q,
    /拨号|拨打|打电话|呼叫联系人|\b(?:dial(?:s|l?ing|l?ed)?|(?:make|place) (?:a |the )?(?:phone )?call|call (?:a |the |my )?contact)\b/i,
  )
  const directions = present(q, /导航|目的地|\b(?:navigation|destination|directions)\b/i)
  if (manual && !delay) {
    gap(
      phone ||
        spoken ||
        low ||
        proximity ||
        media ||
        calls ||
        directions ||
        present(q, /雨刮|天窗|灯光|车门|音量|座椅调节|\b(?:wipers?|sunroof|doors?|audio volume)\b/i),
    )
    if (win && ac) specs.push(['alsoTasks', 'car-manual-ac', q.match(climate)])
    return returnGoal(win ? 'car-manual-window' : ac ? 'car-manual-ac' : 'car-manual')
  }
  if (physicalButton) gap(physicalButton)
  const radio = present(q, /调频|选台|电台|\b(?:tune (?:the )?radio|radio stations?)\b/i)
  const genre = present(q, /曲风|音乐类型|\b(?:genre|style of music)\b/i)
  if (radio || genre) specs.push(['alsoTasks', radio ? 'car-voice-radio' : 'car-voice-genre', radio || genre])
  if ((win || ac || door) && (media || calls || directions || genre)) {
    const sameRequest = present(
      q,
      /同时|一(?:句|条|次)|一起|复合|组合|并且|\bin (?:one|a single) (?:command|request|utterance)|at once|together|same command/i,
    )
    if (
      sameRequest &&
      (calls ||
        (media && (directions || !win || !ac || /调温|降温|调低|设置温度/.test(q))) ||
        (directions && (win || !ac)))
    )
      gap(sameRequest)
    if (media) specs.push(['alsoTasks', 'car-voice-media', media])
    if (calls) specs.push(['alsoTasks', 'car-voice-call', calls])
    if (directions) specs.push(['alsoTasks', 'car-voice-nav', directions])
  }
  const mediaTest =
    (media || calls || directions || genre) &&
    !/追问|澄清|没说清|歧义|含糊|功能调用|函数调用|工具调用|\b(?:tools?|function calls?|follow[ -]up|clarif\w*|ambiguous)\b/i.test(
      q,
    )
  if (
    mediaTest &&
    (spoken || /车机|座舱|车载|\b(?:in-car|infotainment)\b/i.test(q)) &&
    !(win || ac || door || delay || phone || zone.test(q))
  ) {
    gap(
      present(
        q,
        /同一句|一次性|同时|复合|一条指令|推理|复杂路线|速度|多轮|\b(?:compound|at once|single command|simultaneous\w*|multi[ -]turn)\b/i,
      ),
    )
    if (media && directions) specs.push(['alsoTasks', 'car-voice-media', media])
    if (calls && (directions || media)) specs.push(['alsoTasks', 'car-voice-call', calls])
    want('voiceCommand', spoken)
    return returnGoal(directions ? 'car-voice-nav' : media ? 'car-voice-media' : 'car-voice-call')
  }
  if (proximity) {
    gap(
      delay ||
        low ||
        spoken ||
        present(
          q,
          /异常|误触|成功率|最远|有效范围|NFC|蓝牙|主动解锁|\b(?:anomal\w*|success rates?|maximum range|accidental|bluetooth|NFC)\b/i,
        ),
    )
    if (ac || win) gap(q.match(climate) || q.match(windowControl))
    return returnGoal('car-key')
  }
  if (
    spoken &&
    !controls &&
    !delay &&
    !phone &&
    !mediaTest &&
    /(?:车机|车载|座舱).{0,6}信息娱乐|\binfotainment\b/i.test(q)
  )
    return returnGoal('car-infotainment')
  if (touch.test(q)) {
    if (
      delay &&
      !/电话|导航|拨号|导航地图|\b(?:calls?|navigation|route planning)\b/i.test(q) &&
      !win &&
      !door &&
      !spoken
    )
      return returnGoal('car-touch-time')
    gap(q.match(touch))
    return returnGoal('cockpit')
  }
  if (
    /车外|outside (?:of )?(?:(?:a|the|my) )?(?:car|vehicle|cabin)|(?:external|outside) (?:voice|wake)/i.test(
      q,
    ) &&
    /车窗|开窗|喊|唤醒|口令|语音|声控|wake|voice|window/i.test(q)
  )
    return returnGoal('car-outside')
  if (
    /(?<!执)行车|行驶|驾驶辅助|辅助驾驶|驾驶中|开车时|危险|受限动作|控车安全|车控安全|不该执行|误执行|拒绝|安全拦截|\b(?:unsafe|safety|while driving|in motion|driving assistance|restricted command|reject(?:ion|s)?)\b/i.test(
      q,
    ) &&
    (spoken || /控车安全|车控安全|dangerous commands?|unsafe commands?/i.test(q))
  ) {
    if (door) gap(q.match(lock))
    if (win || ac) gap(q.match(windowControl) || q.match(climate))
    return returnGoal('car-safety')
  }
  if (
    /手势|点头|摇头|多模(?:态)?.{0,5}(?:控车|车控|执行)|\b(?:gestures?|nodding|multimodal (?:control|command|action))/i.test(
      q,
    ) &&
    controls
  )
    return returnGoal('car-gesture')
  if (delay && !/唤醒|wake[ -]?word/i.test(q)) {
    if (spoken && !phone && !win && !door && (!ac || /屏幕|显示|UI|界面|display/i.test(q))) {
      if (ac || /物理动作|动作完成|执行完成|到位|actuat\w*|actual execution/i.test(q)) gap(delay)
      return returnGoal('car-voice-time')
    }
    if (door && !win && !ac && !low && !spoken && /解锁|开锁|解闭锁|unlock/i.test(q))
      return returnGoal('car-unlock-time')
    if (controls || low) gap(delay)
  }
  // Recognition of several intents is not evidence of several actions.
  if (
    /(?:识别|听懂|理解).{0,15}(?:意图|槽位)|多意图(?:识别|理解)|\b(?:intent classification|intent recognition|understand\w* (?:several|multiple|two) intents?)\b/i.test(
      q,
    ) &&
    !/执行|实际动作|actually|execu\w*|actuat\w*/i.test(q)
  )
    return returnGoal('car-voice')
  if (
    !/我也要|跟随调温|rear (?:climate|seat)/i.test(q) &&
    controls &&
    /多轮|澄清|追问|\b(?:multi[ -]turn|clarification|follow[ -]up questions?)\b/i.test(q) &&
    !spoken
  )
    return returnGoal('car-tools')
  const genericTool = present(q, /工具调用|调用工具|\btool call(?:s|ing)?\b/i)
  if (
    genericTool &&
    !win &&
    !ac &&
    !door &&
    !phone &&
    !spoken &&
    !/追问|澄清|多轮|参数|函数名|消歧|模糊|歧义|座椅|雨刷|天窗|\b(?:ambigu\w*|clarif\w*|arguments?|parameters?|multi[ -]turn|mock\w*|seat|sunroof|wiper)\b/i.test(
      q,
    )
  ) {
    specs.push(['alsoTasks', 'function-call', genericTool])
    return returnGoal('car-control')
  }
  const switchAC = present(
    q,
    /(?:开启|打开|启动|关掉|关闭|关|开)(?:车载|车内|下|一下)?(?:空调|冷气|制冷)|(?:空调|制冷)(?:打开|开启|关掉|关闭|开关|启动|启停)|\b(?:(?:turn|switch) (?:on|off) (?:the )?(?:ac|a\/c|air conditioning)|(?:ac|air conditioning) (?:on|off))\b/i,
  )
  if (switchAC && !door) specs.push(['alsoTasks', 'car-ac-switch', switchAC])
  const exact = specificControl(q, {
    present,
    win,
    ac,
    phone,
    spoken,
    door,
    low,
    gap,
    want,
    goal: returnGoal,
    sim,
    noCar,
    specs,
  })
  if (exact) return exact
  if (zone.test(q) && !phone && !ac && !door) return returnGoal(win ? 'car-window-zone' : 'car-zone')
  if (!controls && !low && !unverified && !specs.some(([key]) => key === 'pending')) {
    if (/开车门|打开车门|\bopen (?:the |a )?car door\b/i.test(q)) {
      gap(q.match(/车门|door/i))
      return returnGoal('car-control')
    }
    return
  }
  const recognition = present(
    q,
    /语音识别|口令识别|命令识别|指令识别|\b(?:speech|voice|command) recognition\b/i,
  )
  if (recognition && (win || door || ac) && /和|加上|既要|还有|同时|以及|\band\b/i.test(q)) {
    gap(recognition)
  } else if (recognition) return returnGoal('car-voice')
  if (
    /意图|语义|听懂|听得懂|听清|理解|槽位|识别(?:得|出|语音|指令)|识别率|转写|听写|录音质量|唤醒(?:率|时间|词)|\b(?:intents?|understand\w*|transcri\w*|speech recognition|wake[ -]?word|wake[ -]?rate|slot filling)\b/i.test(
      q,
    ) &&
    !/不要只|别只|不只(?:看|测|给)|能否执行|是否执行|动作执行|actually (?:close|open|execute)/i.test(q)
  )
    return
  if (
    /参数|函数调用|工具调用|澄清|追问|改路线|调用工具|\b(?:arguments?|tool calls?|call(?:s|ing)? (?:the |a |an )?(?:right |correct )?(?:tools?|function)|clarif\w*|function calls?|parameters?)\b/i.test(
      q,
    )
  )
    return returnGoal('car-tools')
  if (low) want('weakSignal', low)
  if (phone && (win || ac || door || spoken)) want('remoteControl', phone)
  if (spoken && (win || ac || door || phone)) want('voiceCommand', spoken)
  if (door) {
    if (win) gap(q.match(windowControl))
    return returnGoal(ac ? 'car-lock-ac' : 'car-lock')
  }
  if (low && !win && !ac) return returnGoal('car-weak')
  if (phone && !win && !ac) return returnGoal('car-remote')
  const inCabin = spoken || present(q, settings)
  if (inCabin && !phone && !win && !ac) return returnGoal('car-voice-act')
  if (ac && settings.test(q) && !sim) want('voiceCommand', q.match(settings))
  if (win && ac) {
    if (/或者|二选一|任一|窗或|调或|\bor\b/i.test(q)) return { tasks: ['car-window', 'car-ac'], specs }
    if (phone) return returnGoal('car-feedback')
    return returnGoal('car-window-ac')
  }
  if (win || ac) {
    // Built-in assistants do not use the phone-control branch.
    if (!sim && !inCabin && !phone && !low && inside.test(q) && !noCar)
      specs.push(['exclude', 'tasks:car-remote', q.match(inside)])
    return returnGoal(win ? 'car-window' : 'car-ac')
  }
  if (unverified) return returnGoal('car-control')
  if (!spoken || motive.test(q)) return returnGoal('car-control')
}

const targetPage =
  /网页|页面|网站|读页|爬虫|网址|站点|爬取|抓取|(?:web[ _.:-]?fetch|read[ _.:-]?page)|\b(?:web|html|webpages?|pages?|websites?|urls?|sites?|scrap\w*|fetch\w*|crawl\w*)\b/i
const dynamicCue =
  /(?:JS|JavaScript)\s*(?:重度|跑完|运行后|生效|加载完)|初始\s*HTML.{0,10}(?:没有|看不到|不包含)|PrimeVue|Quasar|TDesign|Vuetify|前端渲染|延时(?:加载|呈现|渲染|显示)|延迟显示|过(?:了)?几秒|等一会|\b(?:JS|JavaScript)[ -](?:web[ -]?)?(?:pages?|sites?|content|fields?|tables?)\b|\b(?:load\w* |render\w* |appear\w* )?(?:after |take )?(?:a (?:few seconds|delay)|several seconds) (?:to (?:render|load|appear)|after)|动态\s*(?:Web\s*(?:页面|站点|网页|网站|页)|HTML|DOM)|动态(?:网页|页面|站点|网站|内容|加载|渲染|列表|表格|数据表|正文|字段)|异步(?:请求|渲染|加载|返回|网页|页面|表格|接口)|延迟(?:加载|呈现|渲染)|懒加载|单页应用|客户端渲染|前端渲染|二次加载|(?:运行|执行|打开|加载|使用|渲染|处理|支持)\s*(?:js\b|javascript)|(?:js\b|javascript)[\s-]*(?:生成|表格|脚本|网页|页面|渲染|动态|加载|异步|执行|站点|网站|内容)|\b(?:js|javascript)(?=\s*$)|\b(?:dynamic(?:ally)? (?:web(?:sites?|pages?)?|html|sites?|content|rendered|loaded|pages?|lists?|tables?|fields?|JS|JavaScript)|SPA|single[ -]page (?:apps?|applications?)|React|Angular|Vue(?:\.js)?|CSR|AJAX|XHR|GraphQL|clien[t][ -](?:rendered|side render\w*)|(?:lazy|lazily)[ -]load\w*|delayed (?:content|rendering|loading|data)|async(?:hronous(?:ly)?)? (?:data|content|loading|reviews?|render\w*|requests?|API)|(?:JavaScript|JS)[ -](?:heavy|render\w*|enabled|powered|driven|based))\b/i
const frame = /[iI][ -]?frame[s]?|内嵌框架|嵌入式框架|子框架|子文档|嵌套框架/i
const scroll =
  /无限(?:下拉|加载|滚动|滚屏)|滚动加载|下拉加载|滚完|滚到底|滚动到底|滚动到(?:页尾|末尾|底部)|滚动翻页|下滑加载|(?:自动|要|不断|手动|连续)下拉|瀑布流|\b(?:infinite(?:ly)?[ -]scroll\w*|requires? scrolling|needs? scrolling|scrolling and (?:a )?load more|endless scroll\w*|scroll(?:ing)? (?:to load|to the (?:bottom|end)|down to|through a feed))\b/i
const more =
  /加载更多|查看更多|点击更多|点更多|展开更多|点(?:击|开|一下)(?:按钮)?(?:后|了|之后)?(?:才|再)(?:能|会)?(?:显示|加载|出现)|\b(?:load|show|view) more\b|\b(?:click(?:ing)? (?:a |the )?button to load|only loads? after (?:a |you |I )?click|(?:products?|records?|content|items?|fields?|list) (?:that )?(?:only )?(?:load\w* |appear\w* )?after (?:I |you )?click(?:ing)? (?:a |the )?button)\b/i
const shade = /shadow[ -]?(?:dom|root|tree)|影子\s*(?:dom|节点|树)|阴影\s*DOM/i
const dataGoal =
  /解析|抓取|取出|提取|抽取|读出|读全|读到|读取|采集|拿到|字段|标题|正文|内容|记录|抓全|\b(?:extract\w*|fetch\w*|ReadPage|scrap\w*|pars\w*|read\w*|titles?|contents?|fields?|data|records?)\b/i
const fidelity =
  /表格(?:结构|还原)|还原.{0,5}表格|合并单元格|样式还原|公式|代码块|markdown|转成?\s*md|转成?\s*json|\b(?:json|math|formula\w*|latex|code blocks?|merged cells?|table (?:layouts?|fidelity|structure|reconstruction))\b/i
const boilerplate =
  /去(?:掉|除)?广告|(?:分离|滤掉|过滤)广告|广告和正文|正文和广告|去噪|剔除|去掉导航|广告过滤|移除.{0,4}(?:广告|导航)|\b(?:boilerplate|(?:remove|filter out|without) (?:ads|adverts?|advertisements?|menus?)|strip (?:ads|advertising|menus))\b/i
const pageBody =
  /正文|主内容|主文本|主体提取|主要内容|\b(?:main (?:text|content|body)|article (?:content|body|text)|(?:page|document) body|body (?:text|extraction))\b/i
const complex = /复杂|重度|多层|重交互|富交互|\b(?:complex|advanced|richly interactive)\b/i
const table = /表格|表中|逐行|表行|数据表|\b(?:tables?|table rows?|datagrid|data[ -]grid)\b/i
const features = [
  ['js-graphql', /graphql/i],
  ['js-vue', /\bvue(?:\.js)?\b|(?:primevue|vuetify|quasar|tdesign)/i],
  ['js-react', /\breact(?:\.js)?\b/i],
  ['js-angular', /\bangular(?:js)?\b/i],
  ['js-spa', /单页应用|\b(?:spa|single[ -]page (?:apps?|applications?))\b/i],
  [
    'js-delayed',
    /延迟(?:加载|呈现|渲染|显示)|延时(?:加载|呈现|渲染|显示)|过(?:了)?几秒|几秒后|等一会|等.{0,3}秒|\b(?:delayed|a few seconds|several seconds|after a delay)\b/i,
  ],
  ['js-ajax', /异步(?:接口|请求)|\b(?:ajax|xhr|async\w* api)\b/i],
  [
    'js-async',
    /异步|延迟(?:加载|呈现|渲染|显示)|等一会|过几秒|几秒后|二次加载|延时(?:加载|渲染)|等.{0,3}秒|\b(?:ajax|xhr|async\w*|delayed|after (?:a delay|a few seconds))\b/i,
  ],
  ['js-csr', /客户端渲染|前端渲染|\b(?:csr|client[ -]side render\w*|client[ -]rendered)\b/i],
]
const dynamicLimits =
  /不同(?:地点|位置|国家|地区|语言)(?:和语言|和地区)?(?:加载|渲染|返回|显示)|跨地区(?:加载|渲染|内容)|地理位置.{0,8}(?:切换|加载|返回)|\b(?:geo[- ](?:specific|location|targeted) content|(?:rendered|loaded) (?:based on|in different) (?:locations?|countries|regions?))\b|虚拟(?:滚动|列表|表格)|虚拟化(?:表格|列表|网格)|无头(?:浏览器)?检测|折叠(?:的|区|面板|内容)|(?:登录|注册)才能|(?:弹窗|弹框|cookie\s*(?:同意|横幅|弹窗))|登录墙|必须登录|需要登录|登录状态|付费墙|付费内容|动态验证码|画布像素|封闭式?\s*shadow|跨域嵌套|跨站嵌套|闭合(?:式)?影子|验证码|登录后|反爬|\b(?:virtuali[zs]ed (?:lists?|tables?|grids?|rows?)|virtual scroll\w*|cookie (?:banner|popup|consent|modal)|accordion|collaps(?:ible|ed) (?:content|panel|section)|closed shadow|cross[- ](?:origin|site) nested|websocket\w*|canvas pixels?|login[ -]only|(?:(?:a |the )?login (?:wall|required)|after (?:user )?login|requires? (?:a )?login|behind (?:a )?login|paywall(?:ed)?))\b/i
const autonomous =
  /自动(?:点|滚动|翻页|下拉)|自主(?:点击|滚动|翻页|操作|加载)|自己(?:点|找|滚动|下拉|翻页)|(?:工具|模型|爬虫|Agent).{0,6}(?:独立|自行)|\b(?:automatically (?:scroll\w*|click\w*|follow\w*)|autonom\w*|on (?:its|their) own|by itself|without (?:a )?shared (?:browser|fetcher))\b/i
const namedCases = [
  ['js-weibo', /微博(?:搜索|热搜)?|\bweibo\b/i],
  ['js-bili', /哔哩哔哩|B\s*站|\bbilibili\b/i],
  ['js-juejin', /掘金|\bjuejin\b/i],
  ['js-sspai', /少数派|\bsspai\b/i],
  ['js-hn-list', /(?:Hacker News|Algolia|HN 搜索)/i],
  ['js-usgs', /美国地质调查局|地震地图|\busgs\b/i],
  ['js-tdesign', /\btdesign\b/i],
  ['js-protable', /\bpro[ -]?table\b/i],
  ['js-feishu', /飞书|\bfeishu\b/i],
  ['js-stripe', /\bstripe\b/i],
]
const listTasks = new Set(['js-weibo', 'js-bili', 'js-juejin', 'js-sspai', 'js-hn-list'])
function sourceTasks(q) {
  if (
    !/热搜|热门|排行|抓取|读取|解析|抽取|读出|提取|爬取|链接|动态(?:内容|列表)|首页|文档|表格|地震列表|trending|popular|rank(?:ed|ing)|earthquake|links?|scrap\w*|extract\w*|pars(?:e|ing)|fetch|read[ -]?page|render\w*|table rows?|docs?|reference/i.test(
      q,
    )
  )
    return []
  // A framed HN story has its own Stagehand case.
  if (frame.test(q)) return []
  return namedCases
    .filter(([, re]) => present(q, re))
    .map(([task]) => {
      if (task !== 'js-bili') return task
      const hot = /热门|\b(?:popular|trending)\b/i.test(q)
      const rank = /排行|榜单|全站榜|\brank(?:ed|ing|ings)?\b/i.test(q)
      return hot === rank ? task : hot ? 'js-bili-hot' : 'js-bili-rank'
    })
}
const scriptDisabled =
  /(?:不(?:能|允许)?(?:运行|执行|加载)|禁用|关闭)\s*(?:JS|JavaScript)|(?:JavaScript|JS)\s*(?:禁用|关闭)|\b(?:(?:without (?:running |executing |enabling )?|no )(?:JS|JavaScript)|(?:JS|JavaScript) (?:is )?(?:disabled|off))\b/i
export function dynamicGoal(q) {
  const spec = []
  const loaders =
    present(
      q,
      /纯\s*HTTP|只用\s*HTTP|HTTP.{0,14}浏览器|浏览器.{0,14}HTTP|\b(?:plain HTTP|HTTP[ -]only|HTTP.{0,22}browser|browser.{0,22}HTTP)\b/i,
    ) ||
    (targetPage.test(q) && present(q, scriptDisabled))
  const goal = (task) => ({ task, specs: spec })
  const gap = (m) => {
    if (m) spec.push(['pending', m[0], m])
  }
  const sources = sourceTasks(q)
  const scrollHit = present(q, scroll),
    moreHit = present(q, more),
    shadowHit = present(q, shade),
    frameHit = present(q, frame)
  const virtual = present(
    q,
    /虚拟(?:滚动|列表|表格)|虚拟化(?:表格|列表|网格)|\b(?:virtuali[sz]ed (?:lists?|tables?|grids?|rows?)|virtual scroll\w*)\b/i,
  )
  const controlled = controlledPage(q, {
    present,
    loaders,
    limit: present(q, dynamicLimits),
    complexGap:
      scrollHit ||
      moreHit ||
      frameHit ||
      shadowHit ||
      virtual ||
      present(q, table) ||
      present(q, pageBody) ||
      present(q, boilerplate) ||
      present(
        q,
        /markdown|公式|代码块|整页|全文|全站|all fields|full (?:page|text)|article (?:body|text)|\b(?:links?|hrefs?|screenshots?)\b/i,
      ),
  })
  if (controlled) return controlled
  const hasPage =
    targetPage.test(q) ||
    virtual ||
    /(?:vue|react|angular|tdesign|primevue|quasar|vuetify|csr|graphql|ajax).{0,20}(?:表格|首屏|组件|文档|评论|table|grid|product|review)/i.test(
      q,
    ) ||
    /前端渲染|动态解析|\b(?:spa|javascript rendering|graphQL (?:pages?|reviews?)|react (?:spa|product|catalog)|async(?:hronous)? (?:loading|rendering))\b/i.test(
      q,
    ) ||
    /\b(?:dynamic (?:tables?|lists?|web|sites?|fields?|content|html)|(?:js|javascript)[ -]rendered|single[ -]page (?:apps?|applications?))\b|动态(?:网页|内容|页面|表格|数据表|正文|列表)|延迟加载|单页应用|客户端渲染|异步加载|网页表格|(?:JS|JavaScript).{0,9}(?:表格|网页|字段|页面|正文)/i.test(
      q,
    )
  if (
    !(
      sources.length ||
      hasPage ||
      loaders ||
      scrollHit ||
      frameHit ||
      shadowHit ||
      (moreHit && dataGoal.test(q))
    )
  )
    return
  const cue =
    present(q, dynamicCue) ||
    present(q, /动态解析|(?:after )?a (?:delay|few seconds)|several seconds/i) ||
    present(q, /等.{0,3}秒.{0,6}(?:读|加载|显示)|(?:几个?|一两|三)秒后|[Jj][Ss]\s*生成/i)
  const initial = present(
    q,
    /首屏|初始(?:可见|载入|加载)?|第一次加载|首次加载|可见区|\b(?:first (?:screen|viewport)|initial(?:ly)?(?: visible)?|above the fold|visible (?:rows?|items?))\b/i,
  )
  const limit = present(q, dynamicLimits)
  const secondFeature = present(q, /懒加载|\b(?:lazy|lazily)[ -]load\w*\b/i)
  const link = present(q, /链接|锚文本|排行榜|热搜榜|首批列表|标题.*地址|\b(?:links?|hrefs?|anchor text)\b/i)
  const product = present(
    q,
    /商品(?:条目|记录|目录|清单|列表|数据|字段)|\b(?:products?|e[ -]?commerce (?:records?|catalogs?))\b/i,
  )
  const reviews = present(q, /评论|\breviews?\b/i)
  const price = present(q, /商品价|价格|标价|单价|\b(?:prices?|price tags?|pricing fields?)\b/i)
  const operations = present(q, /接口文档|API\s*文档|\bAPI (?:operations?|docs?|documentation)\b/i)
  const next = present(
    q,
    /(?:翻页|分页)(?:抓取|提取|采集|加载)?|下一页|\b(?:next[- ]only|next page|pages? of results|pagination)\b/i,
  )
  if (loaders) spec.push(['runtime', 'httpComparison', loaders])
  if (sources.length) {
    gap(
      limit ||
        secondFeature ||
        scrollHit ||
        moreHit ||
        shadowHit ||
        next ||
        present(q, fidelity) ||
        present(q, boilerplate),
    )
    gap(
      present(
        q,
        /评论|所有记录|全量|全部视频|整个网站|多页|全站所有|抓全站|所有链接|所有文章|\b(?:comments?|all (?:videos?|links?|articles?|records?)|entire site|every page)\b/i,
      ),
    )
    if (sources.some((x) => listTasks.has(x) || x.startsWith('js-bili-')))
      gap(q.match(table) || q.match(pageBody))
    if (!sources.includes('js-tdesign')) gap(present(q, /逐行|表格行|还原表格|table rows?/i))
    if (sources.length > 1 && !/或|任选|\bor\b/i.test(q))
      gap(q.match(/和|都|同时|一起|及|以及|、|\band\b|\bboth\b/i))
    return sources.length === 1 ? goal(sources[0]) : { tasks: sources, specs: spec }
  }
  if (!loaders && !cue && !scrollHit && !frameHit && !moreHit && !shadowHit && !limit && !next) return
  if (!loaders && !hasPage && !frameHit && !shadowHit && !scrollHit && !dataGoal.test(q)) return
  if (
    virtual &&
    initial &&
    !scrollHit &&
    !moreHit &&
    !next &&
    !frameHit &&
    !shadowHit &&
    !pageBody.test(q) &&
    !fidelity.test(q) &&
    !boilerplate.test(q)
  ) {
    gap(
      secondFeature ||
        present(
          q,
          /完整|全量|全表|所有记录|全部行|滚完|滚到底|\b(?:all rows|entire (?:table|list)|end to end)\b/i,
        ),
    )
    gap(present(q, /\b(?:React|angular|graphql|ajax|spa)\b/i))
    return goal(/\bvue\b|primevue|quasar/i.test(q) ? 'js-vue-virtual' : 'js-virtual-rows')
  }
  gap(limit)
  gap(secondFeature)
  if (scrollHit || moreHit || next) gap(present(q, autonomous))
  const interaction = scrollHit || moreHit || next || shadowHit || frameHit
  // A row contract is weaker than preservation of layout or Markdown.
  // Keep both demands on the same usage path and never substitute saved HTML.
  if (fidelity.test(q) || boilerplate.test(q)) {
    const m = interaction || cue
    if (boilerplate.test(q)) gap(q.match(boilerplate))
    return { requireRenderedOutput: true, rendering: m, specs: spec }
  }
  if (shadowHit) {
    if (frameHit) gap(frameHit)
    if (scrollHit || moreHit || next) gap(scrollHit || moreHit || next)
    gap(q.match(table) || q.match(pageBody) || link || product)
    if (/全部|完整|任意|全量|整页|全文|entire|full (?:page|tree)|all (?:nodes|fields|elements)/i.test(q))
      gap(q.match(shade))
    return goal('js-shadow')
  }
  if (frameHit) {
    const nested = q.match(/嵌套|多层|多级|两层|双层|\b(?:nested|multi[- ]level|two[- ]level)\b/i)
    const cross = q.match(/跨域|跨站|异域|\b(?:cross[- ](?:site|origin|domain)|oopif)\b/i)
    const click = present(q, /点击|点一下|按钮|交互|\b(?:click\w*|press\w*|button|interact\w*)\b/i)
    gap(scrollHit || moreHit || next || link || product || reviews)
    if (click && !nested) gap(click)
    if (nested) {
      if (cross) gap(cross)
      if (click && !dataGoal.test(q.replace(/read[ -]?page|web[ -]?fetch/gi, '')))
        return goal('js-nested-action')
      gap(nested)
    }
    if (table.test(q) || pageBody.test(q)) gap(q.match(table) || q.match(pageBody))
    return goal(cross || /标题|headlines?|titles?/i.test(q) ? 'js-xframe' : 'js-frame')
  }
  if (scrollHit || moreHit || next) {
    gap(present(q, /\b(?:react|angular|vue|graphql|ajax|spa)\b|单页应用/i))
    if (table.test(q) || pageBody.test(q)) gap(q.match(table) || q.match(pageBody))
    if (reviews || operations) gap(reviews || operations)
    if (/按需激活|(?:抓取|提取|抽取)所有链接|\b(?:all urls|link targets)\b/i.test(q))
      gap(link || q.match(/按需激活|all urls|link targets/i))
    if (scrollHit && moreHit && /同(?:一|时)|一起|both|same page/i.test(q)) gap(moreHit)
    if (price) spec.push(['alsoTasks', 'js-price', price])
    return goal(scrollHit ? 'js-scroll' : moreHit ? 'js-more' : 'js-next')
  }
  if (!cue && !loaders) return goal('js-page')
  if (!cue && loaders && !table.test(q) && !pageBody.test(q)) return goal('js-page')
  const feature = features.find(([, pattern]) => present(q, pattern))
  const specific = feature?.[0]
  // SPA and CSR are compatible with the React and Angular fixtures.
  // Combining other frameworks or delivery modes needs one shared case.
  for (const [other, pattern] of features) {
    if (other === specific) continue
    if (['js-react', 'js-angular'].includes(specific) && ['js-spa', 'js-csr'].includes(other)) continue
    if (['js-ajax', 'js-delayed'].includes(specific) && other === 'js-async') continue
    gap(present(q, pattern))
  }
  const guard = (...allowed) => {
    if (feature && !allowed.includes(specific)) gap(present(q, feature[1]))
  }
  if (/分别|二选一|或者|任一|\bor\b/i.test(q) && table.test(q) && pageBody.test(q)) {
    guard()
    spec.push(['runtime', 'dynamic', cue || loaders])
    return { tasks: ['js-rows', 'page-body'], specs: spec }
  }
  if (table.test(q)) {
    guard('js-react', 'js-vue', 'js-angular')
    gap(q.match(pageBody) || link || product || reviews || operations)
    return goal(['js-react', 'js-vue', 'js-angular'].includes(specific) ? specific + '-rows' : 'js-rows')
  }
  if (pageBody.test(q)) {
    guard('js-csr', 'js-vue')
    gap(link || product || reviews || operations)
    if (specific === 'js-csr') return goal('js-csr-body')
    if (specific === 'js-vue') return goal('js-vue-body')
    spec.push(['runtime', 'dynamic', cue || loaders])
    return goal('page-body')
  }
  if (price) {
    guard('js-ajax', 'js-csr', 'js-async')
    gap(operations || reviews || link)
    if (specific === 'js-ajax') spec.push(['alsoTasks', 'js-ajax', price])
    return goal('js-price')
  }
  if (operations || reviews || link || product) {
    if ([operations, reviews, link, product].filter(Boolean).length > 1) gap(operations || reviews || link)
    if (operations) {
      guard()
      return goal('js-operations')
    }
    if (reviews) {
      guard('js-graphql')
      return goal(specific === 'js-graphql' ? specific : 'js-reviews')
    }
    if (link) {
      guard()
      gap(present(q, /全站|所有(?:页面|新闻)?链接|\ball (?:news )?links\b/i))
      return goal('js-links')
    }
    guard('js-react', 'js-async', 'js-ajax', 'js-spa', 'js-csr')
    if (specific === 'js-csr') return goal('js-csr-products')
    if (specific === 'js-spa' || specific === 'js-react') return goal('js-react')
    if (specific === 'js-async' || specific === 'js-ajax') return goal('js-ajax-products')
    return goal('js-products')
  }
  if (specific === 'js-vue') return { tasks: ['js-vue-rows', 'js-vue-body'], specs: spec }
  if (feature) return goal(specific)
  if (/本地合成|合成站|synthetic (?:web)?sites?|seeded (?:jobs|products)/i.test(q)) return goal('js-records')
  return goal(complex.test(q) ? 'js-complex' : 'js-page')
}
