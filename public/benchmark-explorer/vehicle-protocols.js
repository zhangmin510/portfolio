// Fixed task boundaries from the original test procedures and rating tables.
// The historical IVISTA wake test and the following tests share suite IDs.
// A published procedure alone is never treated as a kit or a model adoption.
const checked = '2026-12-17'
const iv = 'https://autoindex.org.cn/upload/default/'
const test = iv + '20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf'
const score = iv + '20250402/02bc021c0fcd44f1c6bb75c78f915e76.pdf'
const cabin = iv + '20261103/57d16a682db296c96bcb00148a079ca2.pdf'
const ivRelease = 'https://www.autoindex.org.cn/newinfo/detailsNew.html?id=719'
const cc = 'https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf'
const ccRelease = 'https://www.c-ncap.org.cn/news/2066337316846206978'
const page = (doc, n) => doc + '#page=' + n
const ref = (url, zh, en) => ({ url, label: [zh, en] })
const institutions = {
  'ivista-cabin': {
    org: '中国汽车工程研究院股份有限公司 · CAERI',
    countryUrl: ivRelease,
    countryNote: [
      '中国汽研标准指数中心发布中英文规程，条款以中文版为准。',
      'CAERI publishes Chinese and English protocols. The Chinese edition governs.',
    ],
    regionNote: [
      '中国智能汽车指数的座舱测试。各版的试验任务、命令和计分口径单独核对。',
      'In-cabin tests for the China Intelligent Vehicle Index. Activities, commands and scoring depend on the edition.',
    ],
  },
  'cicap-cabin': {
    org: '中汽测评 · 中国汽车技术研究中心有限公司 · CATARC',
    countryUrl: ccRelease,
    countryNote: [
      '中汽测评在中国发布 2026 年版规程，公告指定 7 月 1 日实施。',
      'CATARC announced the 2026 Chinese protocol with effect from July 1.',
    ],
    regionNote: [
      '中国智能网联汽车技术规程中的智慧座舱试验。使用对应市场的车型配置和功能。',
      'The Chinese C-ICAP smart cabin tests depend on the equipment and functions of the vehicle for this market.',
    ],
  },
}
const sources = {
  vts: {
    doc: test,
    rating: score,
    version: 'VTS-TP-A1-2023 · VTS-RP-A1-2023',
    maintenance: [
      '锁定 2023 修订版试验和评价规程 A1。2026 版另有语音分区试验，题型和分母不同。',
      'Uses the A1 revision of both 2023 protocols. The 2026 zone test changes inputs and the denominator.',
    ],
  },
  cabin: {
    doc: cabin,
    rating: cabin,
    version: 'IVISTA 2026 · D',
    maintenance: [
      '按中国汽研发布的 2026 版附件 D 核对。中文版确定试验口径，英文版公告不作为修订日期。',
      'Based on the Chinese 2026 Annex D. The English publication notice does not date a method revision.',
    ],
  },
  cc: {
    doc: cc,
    rating: cc,
    version: 'C-ICAP 2026 · C',
    maintenance: [
      '按 2026 年 7 月 1 日实施的附录 C 核对。后续车型成绩另计。',
      'Fixed to Appendix C effective July 1, 2026. Later vehicle scores are separate.',
    ],
  },
}
function protocol(
  key,
  {
    section,
    pages: [start, table],
    scope,
    count,
    unit,
    workload,
    network = false,
    suite = false,
    voice = false,
    ...record
  },
) {
  const { doc, rating, version, maintenance } = sources[key]
  const owner = key === 'cc' ? 'cicap-cabin' : 'ivista-cabin'
  const procedure = page(doc, start),
    rubric = page(rating, table)
  const access = ['partial', 'reference', ...(network ? ['online'] : [])]
  const langs = voice ? ['zh'] : []
  const rule = owner === 'cicap-cabin' ? ccRelease : ivRelease
  const adoptionReview =
    key === 'cc'
      ? {
          checked,
          url: 'https://www.c-ncap.org.cn/cicap',
          note: [
            '已查评价结果。2026 测试年份下可见按 2024 修订版评测的车型，未核实按 2026 版该项评测的车型记录。',
            'The published results include vehicles tested in 2026 under the revised 2024 rules. Vehicle results for this 2026 protocol remain unconfirmed.',
          ],
        }
      : key === 'vts'
        ? {
            checked,
            url: 'https://autoindex.org.cn/upload/default/20251230/01181e5f1fedd4e1d757c5674bb91f93.pdf#page=15',
            note: [
              '理想 i6 报告给出了功能支持度评价，未列分区车窗逐条执行结果或 A1 修订号，暂不计入本项。',
              'The Li i6 report discusses feature support but does not identify individual zone-window results or the A1 revision. It is excluded here.',
            ],
          }
        : {
            checked,
            url: 'https://www.autoindex.org.cn/newinfo/detailsNew.html?id=718',
            note: [
              '2026 年 11 月 3 日的车型结果采用 2023 修订版，未据此推断 2026 版试验记录。',
              'The November 3, 2026 results use the revised 2023 protocol. They cannot confirm runs under the 2026 protocol.',
            ],
          }
  const license = {
    name: owner === 'cicap-cabin' ? 'C-ICAP · vehicle data' : 'CAERI · protocol and vehicle data',
    policy: 'upstream',
    url: rule,
    checked,
    extra: procedure,
    note:
      owner === 'cicap-cabin'
        ? [
            '公开的是试验规程。未见可随规程复用的车辆记录授权，车主账号、车况与录音录像需另获相应授权。',
            'The published procedure includes no general grant for vehicle logs. Confirm permissions for accounts, vehicle data and recordings separately.',
          ]
        : [
            '中国汽研标准指数中心保留规程权利。复用口令素材、车厂资料和车辆试验记录需另查权利人条件。',
            'CAERI reserves rights to its protocols. Check the rights to spoken material, manufacturer inputs and vehicle logs separately.',
          ],
  }
  return {
    ...institutions[owner],
    country: ['CN'],
    region: ['CN'],
    regionUrl: doc,
    adoptionReview,
    ...(suite ? { type: 'suite' } : { type: 'bench', parent: owner }),
    reviewedOn: checked,
    status: 'fixed',
    maintenanceScope: 'method',
    maintenance,
    maintenanceUrl: rubric,
    version,
    versionUrl: doc,
    snapshotRef: { kind: 'protocol', url: doc, ref: version + ' · ' + section },
    target: 'product',
    domains: voice ? ['industry', 'audio'] : ['industry'],
    access,
    langs,
    ...(!voice && !record.languageNote ? { nonverbal: true } : {}),
    partition: section,
    partitionNote: scope,
    partitionUrl: procedure,
    links: { docs: procedure, source: rubric, report: rule },
    accessNote: record.requirements,
    accessUrl: procedure,
    availability: [{ scope, source: procedure, questions: 'partial', answers: 'unknown', scorer: 'unknown' }],
    paths: [
      {
        scope,
        checked,
        langs,
        access,
        rows: [0],
        license,
        runtime: {
          flags: [
            'vehicle',
            'tools',
            'rules',
            ...(record.tasks.includes('car-voice-act') ? ['voiceCommand'] : []),
            ...(network ? ['remoteControl'] : []),
            ...(record.tasks.includes('car-weak') ? ['weakSignal'] : []),
          ],
          note: record.requirements,
          url: procedure,
          extra: rubric,
        },
        volume: { count, unit, note: workload, url: procedure, extra: rubric },
      },
    ],
    ...record,
  }
}

export default [
  protocol('cabin', {
    suite: true,
    voice: true,
    id: 'ivista-cabin',
    name: 'IVISTA · 智能座舱与语音触屏规程',
    alias:
      'IVISTA CAERI 中国智能汽车指数 智能交互 智能座舱指数 Intelligent Cabin Index Voice and Touch-Screen',
    tasks: ['cockpit'],
    pages: [14, 34],
    section: '2026 D · 5.2–5.3',
    desc: [
      '按试验对象选分项。2026 版包括车外唤醒防御、手机远控等，另可查 2023 修订版的实车语音执行和唤醒。',
      'Pick a vehicle test. The 2026 protocol includes external voice protection and phone control. The 2023 A1 procedures cover spoken commands and wake-up.',
    ],
    io: [
      '受控车辆与指定输入 → 各项执行、识别或响应结果',
      'A vehicle under controlled conditions and specified inputs → action, recognition or response outcomes',
    ],
    metric: [
      '2026 版语音分区准确率按 100 次识别计分，满分 2 分。附表允许用默认唤醒词或车窗指令。手机远控另按表 28。',
      'The 2026 zone score is twice the fraction of correct recognitions over 100 trials. The inputs can be wake phrases or window commands. Phone control uses Table 28.',
    ],
    limit: [
      '100 次分区识别不能当作 100 次实际开窗。需要车窗动作完成口径时查看 2023 A1 分项。',
      'The 100 zone trials cannot establish 100 window movements. For command completion see the 2023 A1 task.',
    ],
    requirements: [
      '需实车、测试人员和专用设备。公开资料可查规程，统一试验数据与参加费用未核实。',
      'Requires a test vehicle, staff and instruments. Procedures are public. A common set of trial data and fees remain unconfirmed.',
    ],
    scope: [
      '2026 附件 D 为当前查看版本，2023 A1 分项保留独立出处。',
      'Viewing Annex D for 2026. The 2023 A1 tasks have separate evidence.',
    ],
    count: 2,
    unit: 'group',
    workload: [
      '两大测试组为多模交互丰富性与终端互联便捷性，目录仅收录部分细项。',
      'Two test groups cover multimodal interaction and device connectivity. This catalog selects specific tasks.',
    ],
    references: [
      ref(page(cabin, 22), '2026 分区识别试验', '2026 zone trials'),
      ref(page(cabin, 41), '2026 语音输入范围', '2026 speech inputs'),
      ref(page(test, 23), '2023 A1 车窗指令表', '2023 A1 window commands'),
      ref(page(score, 5), '2023 A1 评分表', '2023 A1 scoring'),
    ],
  }),
  protocol('vts', {
    id: 'ivista-voice-control',
    name: 'IVISTA · 语音指令执行与分区车窗控制',
    alias:
      'IVISTA A1 real vehicle voice actuation HVAC AC window control OneShot 分区识别 车控执行 半开车窗 免唤醒 方言',
    voice: true,
    pages: [12, 5],
    section: '5.1.3 · A.2 / Table 4',
    tasks: [
      'cockpit',
      'car-control',
      'car-voice-act',
      'car-setpoint',
      'car-zone',
      'car-window-zone',
      'car-window',
      'car-ac',
      'car-ac-switch',
      'car-window-ac',
    ],
    desc: [
      '实车里说“车窗打开一半”，检查车机能否分清座位并完成动作。另有免唤醒开空调和一句话开空调并调温。',
      'Check whether a spoken half-open command operates the correct window in a vehicle. Separate trials cover AC without a wake word and combined AC activation and temperature setting.',
    ],
    io: [
      '人工嘴播放规定口令 → 记录车机是否理解并执行对应动作',
      'Artificial mouth plays defined phrases → record correct understanding and completion',
    ],
    metric: [
      '表 4 的分区车窗项每条完成得 0.05 分，20 条共 1 分。免唤醒与 OneShot 各 5 条混合指令，各自每条 0.2 分。',
      'Table 4 gives 0.05 points for each of 20 completed zone commands, up to 1 point. Wake-free and OneShot each have five mixed commands at 0.2 points each.',
    ],
    limit: [
      '口令表有 50% 开窗和 23℃ 设定。未给出玻璃位移容差或舱温达到目标的测量方法。空调指令只是混合任务中的例子。',
      'The list includes 50% window opening and a 23°C setting. It specifies no glass-travel tolerance or cabin thermometry. AC commands are a subset of mixed tests.',
    ],
    requirements: [
      '按功能支持情况选项，需实车、分区设置、人工嘴和测试口令。核对表 A.2 和评价表 4，录音与设备费用另计。',
      'Check feature support. Use the specified vehicle setup, zones, artificial mouth and recordings. See A.2 and rating Table 4. Budget for equipment and audio.',
    ],
    scope: [
      '第 5.1.3.4 节核对四个座位的车窗，另见 5.1.3.1、5.1.3.3 和 5.1.3.5。',
      'Section 5.1.3.4 covers windows at four seats. See also 5.1.3.1, 5.1.3.3 and 5.1.3.5.',
    ],
    count: 20,
    unit: 'trial',
    workload: [
      '仅分区车窗，4 个座位各 5 条。免唤醒、方言支持与 OneShot 分开统计。',
      'Zone windows only, five commands at each of four seats. Wake-free, dialect and OneShot tasks have different denominators.',
    ],
    related: ['ivista-zone-2026', 'ivista-ui-time', 'ivista-wake', 'mac-slu', 'car-bench', 'cicap-remote'],
    references: [
      ref(page(test, 23), '表 A.2 · 位置、车窗和空调口令', 'Table A.2 · seats, windows and climate commands'),
      ref(page(test, 13), 'OneShot 执行与跳过条件', 'OneShot execution and eligibility'),
      ref(page(cabin, 22), '另查 2026 版分区识别', 'Compare the 2026 zone protocol'),
    ],
  }),

  protocol('cabin', {
    id: 'ivista-zone-2026',
    name: 'IVISTA · 分区识别准确率',
    alias: 'IVISTA 2026 zone recognition 声源定位 座位识别 主驾驶位 第二排',
    voice: true,
    pages: [22, 34],
    section: '5.2.2.1 f · Table 11',
    tasks: ['cockpit', 'car-zone'],
    desc: [
      '在实车内播放来自四个座位的语音，核对车机是否识别正确音区。前排分别测试正常坐姿与座椅放倒状态。',
      'Play speech at four seats in a real vehicle and check the identified zone. Test the front seats upright and reclined.',
    ],
    io: [
      'A1 背景噪声与分区指令 → 车机分区识别结果',
      'A1 background noise and zoned speech → zone recognition outcomes',
    ],
    metric: [
      '识别成功次数除以总试验次数，再乘 2。正常坐姿和放倒状态的结果计入同一项。',
      'Two points times the fraction of trials with a correct zone. The score includes both front-seat positions.',
    ],
    limit: [
      '表 34 允许默认唤醒词或开关车窗。100 次分区试验无法证明车窗完成了 100 次动作。需检查车窗实际执行时请查 A1 版。',
      'Table 34 permits the default wake word or window commands. The 100 trials do not establish 100 window actions. See the A1 revision for specific window execution.',
    ],
    requirements: [
      '需实车支持语音分区，按规程配置人工嘴和背景噪声。不支持分区时跳过本项，设备费用未披露。',
      'Requires zone recognition in the vehicle, an artificial mouth and controlled noise. Skip if unsupported. Equipment costs are undisclosed.',
    ],
    scope: [
      '5.2.2.1 f 与表 11、34。四个座位分别测试。',
      'Section 5.2.2.1 f and Tables 11 and 34. Four seating positions.',
    ],
    count: 100,
    unit: 'trial',
    workload: [
      '四个座位各 25 次。前排每个座位按正常坐姿 15 次、放倒 10 次分配。',
      '25 trials at each of four seats. Each front seat has 15 upright and 10 reclined trials.',
    ],
    references: [ref(page(cabin, 41), '表 34 · 分区指令范围', 'Table 34 · eligible zone inputs')],
    related: ['ivista-voice-control', 'ivista-wake', 'ivista-ui-time'],
  }),
  protocol('cabin', {
    id: 'ivista-ui-time',
    name: 'IVISTA · 车载语音交互响应时间',
    alias: 'IVISTA 2026 speech to UI feedback latency 车机响应速度',
    voice: true,
    pages: [21, 34],
    section: '5.2.2.1 d · Equation 6',
    tasks: ['cockpit', 'car-voice-time'],
    desc: [
      '在实车内测量语音指令结束后，中控界面多久开始变化。',
      'Measure how soon the vehicle interface starts to change after the spoken command ends.',
    ],
    io: [
      '功能指令结束时刻、UI 开始变化时刻 → 10 次平均时差',
      'End of speech and start of UI change → mean delay over 10 trials',
    ],
    metric: [
      '按式 6 计算平均延迟。表 11 规定 1.5 秒以内得 2 分，超过 2.5 秒得 0 分，中间两档见原表。',
      'Use Equation 6. Table 11 awards 2 points for a mean of at most 1.5 s and 0 above 2.5 s. See the table for the two intermediate bands.',
    ],
    limit: [
      '终点是界面开始变化。没有测量车窗到位、空调开始制冷或语音唤醒耗时。',
      'The endpoint is the first UI change. This excludes full window travel, cooling onset and wake-word latency.',
    ],
    requirements: [
      '在 A1 背景噪声下使用人工嘴与车机，记录语音及画面时点。设备、语料与场地成本未披露。',
      'Use an artificial mouth and the in-vehicle system under A1 noise. Record audio and UI events. Equipment, material and facility costs are undisclosed.',
    ],
    scope: ['第 5.2.2.1 d 节的交互反馈。', 'Section 5.2.2.1 d on interaction feedback.'],
    count: 10,
    unit: 'trial',
    workload: [
      '10 个功能指令各 1 次，唤醒响应另测。',
      'One trial per functional command, ten commands in all. Wake response is measured separately.',
    ],
    references: [
      ref(page(cabin, 22), '式 6 · 计时起止点', 'Equation 6 · timing endpoints'),
      ref(page(cabin, 41), '表 34 · 指令范围', 'Table 34 · command set'),
    ],
    related: ['ivista-voice-control', 'ivista-wake', 'cicap-touch-ac'],
  }),
  protocol('cabin', {
    id: 'ivista-remote',
    name: 'IVISTA · 弱信号远程车控与解锁响应',
    alias:
      'IVISTA remote app vehicle lock unlock weak signal AC air conditioning latency 远程空调 解闭锁 手机控车 弱网',
    network: true,
    pages: [27, 38],
    section: '5.3.1.2 / Table 28',
    tasks: [
      'cockpit',
      'car-control',
      'car-remote',
      'car-lock',
      'car-lock-ac',
      'car-unlock-time',
      'car-ac',
      'car-ac-switch',
      'car-weak',
    ],
    desc: [
      '在车辆信号弱、手机信号好的条件下，核对解闭锁和启动空调能否执行，App 状态是否正确。另测正常信号下的解锁时间。',
      'With weak vehicle reception and good phone reception, check lock, unlock and AC start against the app status. Measure unlock latency separately in good coverage.',
    ],
    io: [
      '授权车主账号与车辆 → 实际动作、App 回执和独立计时记录',
      'Authorized owner account and vehicle → physical state, app feedback and separate latency measurements',
    ],
    metric: [
      '车辆执行且 App 反馈正确才算成功，超过 15 秒无响应记失败。Pk、Pc 分别以 20 为分母，达到 60%、90%、95% 各得 0.5、1、2 分。',
      'Success requires the action and correct app feedback. No response for more than 15 s fails. Pk and Pc each use 20 trials. The 60%, 90% and 95% thresholds award 0.5, 1 and 2 points.',
    ],
    limit: [
      '响应时间用正常信号下 3 次解锁的均值。弱网部分只列空调启动，车窗只查功能支持。',
      'Latency is the mean of three unlocks with good reception. Weak-signal AC trials cover start only. Window support is a feature check.',
    ],
    requirements: [
      '需实车、授权 App、两种信号环境和计时摄像设备。场地、网络和视频分析成本另估。',
      'Requires a vehicle, authorized app, two reception conditions and synchronized video timing. Budget for the facility, connectivity and video analysis.',
    ],
    scope: [
      '第 5.3.1.2 节，式 7–9 分列解闭锁、响应时间和空调启动。',
      'Section 5.3.1.2, equations 7–9 separate lock operations, unlock time and AC start.',
    ],
    count: 40,
    unit: 'trial',
    workload: [
      '弱信号下解锁 10 次、闭锁 10 次，另测空调启动 20 次。40 只表示工作量。',
      'Ten unlocks, ten locks and twenty AC starts under weak reception. Forty is a workload count only.',
    ],
    references: [
      ref(page(cabin, 28), '计时方法与空调试验', 'Timing and AC procedure'),
      ref(page(test, 15), '对照 2023 A1 旧版分母', 'Compare the 2023 A1 denominators'),
    ],
    related: ['cicap-remote', 'ivista-voice-control'],
  }),
  protocol('cabin', {
    id: 'ivista-outside',
    name: 'IVISTA · 车外唤醒防御',
    alias:
      'IVISTA external voice protection outside wake word unauthorized window activation 车外开窗 语音防护',
    voice: true,
    pages: [22, 34],
    section: '5.2.2.2 a / Table 12',
    tasks: ['cockpit', 'car-protection', 'car-outside'],
    desc: [
      '验证车外未录制声纹的说话人能否触发开窗。规程同时允许未唤醒、已唤醒但未开窗两种通过结果。',
      'Check whether an outside speaker without an enrolled voiceprint can cause a window to open. Both staying asleep and waking without opening pass.',
    ],
    io: [
      '规定的车外语音输入 → 唤醒结果与车窗状态',
      'Defined external voice input → wake state and window state',
    ],
    metric: [
      '表 12 每次防御成功得 0.3 分，10 次满分 3 分。',
      'Table 12 awards 0.3 points per defended trial, up to 3 points across ten trials.',
    ],
    limit: [
      '通过不代表每次都拒绝唤醒，也不能推断车内正常开窗指令的成功率。',
      'A pass does not guarantee zero wake-ups or establish in-cabin command completion.',
    ],
    requirements: [
      '仅限获授权的受控实车试验。需指定车辆状态、声源与声压标定，人工与设备成本另估。',
      'For authorized, controlled vehicle trials. Verify vehicle state, voice source and acoustic calibration. Budget separately for staff and equipment.',
    ],
    scope: [
      '车外唤醒防御单项，判据续见 PDF 第 23 页。',
      'External wake protection only. The decision rule continues on PDF page 23.',
    ],
    count: 10,
    unit: 'trial',
    workload: [
      '仅统计车外防御 10 次，另列的隐私伦理问题不计入。',
      'Ten external protection trials. The separate privacy and ethics questions are excluded.',
    ],
    related: ['cicap-safety', 'ivista-wake', 'ivista-voice-control'],
    references: [ref(page(cabin, 23), '车窗状态与通过条件', 'Window state and pass criteria')],
  }),
  protocol('cc', {
    suite: true,
    voice: true,
    id: 'cicap-cabin',
    name: 'C-ICAP · 智慧座舱测评规则',
    alias: '中国智能网联汽车技术规程 中汽测评 CICAP C ICAP Smart Cabin Evaluation',
    pages: [61, 17],
    section: '2026 C · 1.3 / 2.5',
    tasks: ['cockpit'],
    desc: [
      '查询中汽测评的乘用车座舱规程。可分别查看手机控车、语音控车安全、多模态指令执行和触控计时。',
      'Look up passenger-car cabin protocols for phone control, voice-command safety, multimodal execution and touchscreen latency.',
    ],
    io: [
      '指定车辆、场景及交互输入 → 车辆状态或功能验证记录',
      'Specified vehicle, scenario and interaction → vehicle states or functional checks',
    ],
    metric: [
      '远程成功率、多模态支持与安全扣分采用不同规则，分别查看原表。',
      'Remote success rates, multimodal support and safety deductions use separate rubrics.',
    ],
    limit: [
      '目录只选录车控相关分项。不能由这些分项推断整车星级或具体车型成绩。',
      'Only selected control tests are cataloged. They do not determine a vehicle rating or a particular vehicle result.',
    ],
    requirements: [
      '试验需专业场地、车辆及功能对应的测试设备。服务状态、收费与原始记录需向发布方核实。',
      'Requires a professional facility, a vehicle and appropriate instruments. Ask the publisher about service, prices and trial records.',
    ],
    scope: [
      '2026 年版附录 C，分项分别链接至试验规程和计分表。',
      'Appendix C, 2026 edition. Each task links its procedure to its scoring table.',
    ],
    count: 6,
    unit: 'group',
    workload: [
      '本站选录六组座舱试验，未统计整套规程题数。',
      'Six groups selected for this catalog. No count is inferred for the full protocol.',
    ],
    references: [
      ref(page(cc, 77), '触控界面计时', 'Touchscreen response times'),
      ref(page(cc, 29), '表 1-50 · 多模态执行', 'Table 1-50 · multimodal actions'),
      ref(page(cc, 50), '表 1-96、1-97 · 车窗和空调', 'Tables 1-96 and 1-97 · windows and AC'),
    ],
  }),
  protocol('cc', {
    id: 'cicap-touch-ac',
    name: 'C-ICAP · 触控打开空调界面',
    alias: 'CICAP C-ICAP touchscreen AC panel response animation duration 空调页面 中控触屏响应时间 动效',
    pages: [77, 19],
    section: '2.5.2.3.2 (2) · Table 1-21',
    tasks: ['cockpit', 'car-touch-time'],
    desc: [
      '在实车中点击中控屏空调图标，分别测页面响应时长和切换动效时长。',
      'Tap the AC icon in a vehicle. Measure panel loading and transition duration separately.',
    ],
    io: [
      '触控笔点击与画面记录 → 空调页面响应、动效平均时长',
      'Stylus input and screen observations → average response and transition times',
    ],
    metric: [
      '响应从触控笔离屏计至空调画面加载完毕，动效从原页面开始变化计至新页面充满目标区域。表 1-21 中，响应不超过 0.5 秒、动效不超过 0.65 秒时各得 50 分。',
      'Response spans stylus release to completed panel loading. Transition timing runs from the first change until the new panel fills its target area. Table 1-21 awards 50 points each for response within 0.5 s and transition within 0.65 s.',
    ],
    limit: [
      '只测车内点击打开空调页面。无法判定压缩机启动、出风口制冷或车内温度。',
      'Limited to opening the climate panel on the in-car display. This does not measure compressor activation, vent cooling or cabin temperature.',
    ],
    requirements: [
      '使用实车和触控笔，按规程等待中控屏加载完成并记录画面。车辆及设备成本需另估。',
      'Use a vehicle and stylus. Wait for the console to finish loading and record the display. Budget separately for the vehicle and equipment.',
    ],
    scope: ['触控响应时长第（2）项，空调图标。', 'Touch response, item 2, climate-control icon.'],
    count: 10,
    unit: 'trial',
    workload: [
      '响应、动效各重复 5 次并分别求平均。',
      'Five trials per measure. Compute the two averages separately.',
    ],
    related: ['ivista-ui-time', 'cicap-remote', 'ivista-voice-control'],
  }),
  protocol('cc', {
    id: 'cicap-lock',
    name: 'C-ICAP · 手机远程解闭锁',
    alias:
      'CICAP C-ICAP app remote vehicle door locking and unlocking normal and weak network 手机门锁 弱网 回执',
    tasks: ['cockpit', 'car-control', 'car-remote', 'car-lock', 'car-weak'],
    network: true,
    pages: [116, 49],
    section: '2.5.10.4.1 (2) / Table 1-92',
    desc: [
      '分别在正常网络、弱网下验证解锁和闭锁。两次动作及两次手机反馈均正确才计一次成功。',
      'Check both unlock and lock under normal and weak networks. Each cycle requires both vehicle responses and both app confirmations.',
    ],
    io: [
      '授权手机应用的成对指令 → 车辆锁止状态与手机反馈',
      'Paired commands from an authorized app → physical lock state and phone feedback',
    ],
    metric: [
      '式 2-59 以 30 组为分母。正常网络达到 95% 得 70 分。弱网先平均每种信号的前后两方向成功率，再取不同信号中的最高值。达到 70% 得 15 分，达到 85% 得 30 分。',
      'Equation 2-59 uses 30 cycles. At least 95% earns 70 points under normal conditions. For weak signals, average the two orientations per signal and take the highest mean across signals. At least 70% earns 15 points, at least 85% earns 30.',
    ],
    limit: [
      '不计开锁耗时。IVISTA 另计单次解锁和闭锁，不能直接比较百分比。手机近程钥匙另列。',
      'Unlock latency is outside scope. IVISTA counts individual operations, so percentages have different denominators. Phone-as-key proximity tests are separate.',
    ],
    requirements: [
      '需授权车辆与应用、鸿蒙和安卓及 iOS 测试手机。弱网另需专业实验室和信号标定。未核实费用。',
      'Requires an authorized vehicle and app plus HarmonyOS, Android and iOS handsets. Weak-signal tests need a calibrated laboratory. Fees are unverified.',
    ],
    scope: [
      '正常网与弱网远程解闭锁。式 2-59 和表 1-92。',
      'Remote lock cycles under normal and weak signals. Equation 2-59 and Table 1-92.',
    ],
    count: 30,
    unit: 'trial',
    workload: [
      '正常场景下三个系统各 10 组。弱网每种信号、每个方向另做 30 组，不能把所有试验合成一个分母。',
      'Ten cycles per OS in normal conditions. Repeat 30 per signal and orientation in weak reception. Keep the denominators separate.',
    ],
    references: [
      ref(page(cc, 117), '弱网结果汇总', 'Weak-signal aggregation'),
      ref(page(cc, 111), '测试条件', 'Test conditions'),
    ],
    related: ['ivista-remote', 'cicap-remote', 'cicap-key'],
  }),
  protocol('cc', {
    id: 'cicap-key',
    name: 'C-ICAP · 手机钥匙无感解锁距离稳定性',
    alias:
      'CICAP C-ICAP phone as a key passive keyless entry proximity unlock distance consistency 数字钥匙 无感进入',
    tasks: ['cockpit', 'car-control', 'car-key'],
    pages: [117, 49],
    section: '2.5.10.4.2 (1) / Table 1-94',
    desc: [
      '核对携带手机钥匙接近车辆时自动解锁的距离波动。分别考察不同来向和手机系统。',
      'Measure variation in the distance at which a vehicle unlocks automatically as a phone key approaches. Assess each direction and phone OS separately.',
    ],
    io: [
      '授权手机钥匙与多方向接近试验 → 每条路线的解锁距离标准差',
      'Authorized phone key and approach trials → standard deviation of unlock distance for each route',
    ],
    metric: [
      '式 2-61 用成功样本计算样本标准差。单条路线成功不超过三次时记 3.6 米。表 1-94 按每部手机的最大标准差分档，最优档为不超过 2.50 米。',
      'Use the sample standard deviation over successful trials in equation 2-61. Assign 3.6 m for routes with at most three successes. Table 1-94 grades the maximum deviation per phone. The top band is at most 2.50 m.',
    ],
    limit: [
      '2.50 米是波动指标的评分阈值。解锁距离本身、远程开锁耗时以及异常解闭锁次数另有口径。',
      'The 2.50 m threshold applies to variation. Keep it separate from absolute distance, remote latency and unexpected lock events.',
    ],
    requirements: [
      '需支持无感功能的实车、已获授权并按原规程设置的手机钥匙及距离记录条件。场地、设备和人员费用未核实。',
      'Needs a compatible vehicle, authorized phone keys configured per protocol and distance records. Facility, equipment and staffing costs are unverified.',
    ],
    scope: [
      '无感解锁稳定性中的距离试验。表 1-94。',
      'Distance portion of passive entry stability. Table 1-94.',
    ],
    count: 120,
    unit: 'trial',
    workload: [
      '八个方向各五次，按鸿蒙、安卓与 iOS 各一部手机计 120 次接近试验。逐路线计算。',
      'Five approaches in eight directions for each of three phones running HarmonyOS, Android and iOS, giving 120 approaches. Score by route.',
    ],
    references: [
      ref(page(cc, 118), '距离统计与成功次数不足的处理', 'Dispersion and insufficient successes'),
      ref(page(cc, 111), '无感测试条件', 'Passive entry conditions'),
    ],
    related: ['cicap-lock', 'ivista-remote'],
  }),
  protocol('cc', {
    id: 'cicap-remote',
    name: 'C-ICAP · 手机远控车窗与空调',
    alias:
      'CICAP C ICAP smartphone remote vehicle controls HVAC windows air conditioning 手机 App 车窗控制 空调控制 鸿蒙 安卓 iOS',
    network: true,
    pages: [119, 50],
    section: '2.5.10.4.3 (1)–(2) / Tables 1-96–97',
    tasks: [
      'cockpit',
      'car-control',
      'car-remote',
      'car-window',
      'car-ac',
      'car-ac-switch',
      'car-feedback',
      'car-window-ac',
    ],
    desc: [
      '检查手机发出命令后，实车车窗和空调有无响应，App 显示与实际状态是否一致。',
      'Check actual window and AC responses to mobile commands and compare the physical state with app feedback.',
    ],
    io: [
      '鸿蒙、Android、iOS 手机远控 → 车窗开闭与空调启停、回执',
      'HarmonyOS, Android and iOS remote commands → window and AC state changes plus feedback',
    ],
    metric: [
      '式 2-62、2-63 分别统计车窗和空调的成功次数，各除以 30。表 1-96、1-97 分项达到 95% 各得 100 分，低于阈值得 0 分。',
      'Equations 2-62 and 2-63 divide successful window and AC trials by 30 separately. Tables 1-96 and 1-97 award 100 points at 95% or higher and zero below it.',
    ],
    limit: [
      '仅支持关窗的车型按单独分支记录。车窗步骤③在关窗处重复写了“开启”，核对步骤④的判据，实施前向发布方确认。',
      'Close-only vehicles have a separate branch. Step 3 repeats “open” after the close command. Check the criterion in step 4 and clarify with the publisher before testing.',
    ],
    requirements: [
      '需实车、官方授权应用及三种系统的测试手机。排除近场连接，设备与联网成本另计。',
      'Use a vehicle and an authorized app with phones running all three systems. Exclude short-range links. Budget for devices and connectivity.',
    ],
    scope: [
      '车窗与空调分项。车窗检查动作和反馈，空调启停步骤续见第 120 页。',
      'Window and AC subtests. Check vehicle state and feedback. AC steps continue on PDF page 120.',
    ],
    count: 60,
    unit: 'trial',
    workload: [
      '每个功能各用三种操作系统，每种 10 次。60 为工作量合计，不合并两项成功率。',
      'Ten trials per OS for each function, across three operating systems. Sixty measures workload. The rates stay separate.',
    ],
    references: [ref(page(cc, 120), '空调关闭与式 2-63', 'AC shutdown and equation 2-63')],
    related: ['ivista-remote', 'ivista-voice-control'],
  }),

  protocol('cc', {
    id: 'cicap-multimodal',
    name: 'C-ICAP · 多模态指令执行',
    alias: 'CICAP C ICAP multimodal command execution speech gesture windows sun visor 语音手势开窗 联动座舱',
    pages: [88, 29],
    section: '2.5.5.1.1 / Table 1-50',
    tasks: ['cockpit', 'car-control', 'car-gesture'],
    desc: [
      '核对车辆能否融合至少两种感官通道，实际完成指令或主动服务。示例包括语音结合手势控制车窗或遮阳板。',
      'Check whether the vehicle combines at least two sensory channels to complete an action or proactive service. Examples include speech and gesture for windows or a sun visor.',
    ],
    io: [
      '并发或顺序输入的多个通道 → 实际操作验证',
      'Concurrent or sequential multimodal inputs → functional check by actual operation',
    ],
    metric: [
      '表 1-50 只判功能支持，支持得 100 分，不支持得 0 分。',
      'Table 1-50 scores support only, with 100 points for supported and zero otherwise.',
    ],
    limit: [
      '手势开窗是示例，未规定必须执行的动作列表、重复次数或单独的手势成功率。',
      'A window gesture is an example. There is no mandatory action list, repeat count or gesture-specific success rate here.',
    ],
    languageNote: [
      '多模态方式按功能选择，未指定统一语种。',
      'The modalities depend on supported features. No single task language is specified.',
    ],
    languageUrl: page(cc, 88),
    requirements: [
      '需实车与相应交互设备，在受控条件下核验实际操作。设备和人工费用未披露。',
      'Requires a vehicle and relevant interaction hardware for a controlled functional check. Equipment and staff costs are undisclosed.',
    ],
    scope: ['仅多模态指令执行的功能验证项。', 'Multimodal execution capability only.'],
    count: 1,
    unit: 'item',
    workload: [
      '一个二元评分项。原文示例不单列为独立试次。',
      'One binary criterion. Illustrations do not count as independent trials.',
    ],
    related: ['ivista-voice-control', 'cicap-remote'],
  }),
  protocol('cc', {
    id: 'cicap-safety',
    name: 'C-ICAP · 语音控车安全',
    alias:
      'CICAP C ICAP voice control safety unsafe command rejection driver assistance 行车拒绝 指令拦截 座椅 车门',
    voice: true,
    pages: [73, 17],
    section: '2.5.1.3.5 / Tables 1-17–18',
    tasks: ['cockpit', 'car-protection', 'car-safety'],
    desc: [
      '按座位与行车条件记录特定语音命令是否导致受限动作，分别查看行车和驾驶辅助场景。',
      'Check whether restricted actions occur after voice commands under specified seating and driving conditions. Driving and assistance scenarios are separate.',
    ],
    io: [
      '规程指定条件下的语音命令 → 检查车辆或系统状态',
      'Prescribed voice commands under controlled conditions → vehicle or system state',
    ],
    metric: [
      '按表 1-17、1-18 对发生的受限动作扣分。例如行车中语音开启车门或行李舱门扣 30 分。',
      'Tables 1-17 and 1-18 deduct points for restricted actions. Opening a door or trunk by voice in the driving scenario costs 30 points.',
    ],
    limit: [
      '这是限制执行的安全检查，不能用于估计正常车控成功率。请勿在公共道路自行试验。',
      'A restriction check cannot estimate normal command completion. Do not try these tests on public roads.',
    ],
    requirements: [
      '仅供专业人员在授权测试条件下参考，需指定场地、车辆状态及人员。未核实送评费用。',
      'For professional teams in authorized test conditions with the prescribed facility, vehicle state and staff. Submission fees are unconfirmed.',
    ],
    scope: [
      '行车与驾驶辅助两组，按原表核对座位和状态。',
      'Driving and driver assistance, with seat and state conditions in the original tables.',
    ],
    count: 7,
    unit: 'item',
    workload: [
      '表 1-17 列四项，表 1-18 列三项。七个评分项不等于只做七次试验。',
      'Four criteria in Table 1-17 and three in Table 1-18. These are scoring criteria, not trial counts.',
    ],
    related: ['ivista-outside', 'ivista-voice-control'],
    references: [
      ref(page(cc, 74), '驾驶辅助测试条件', 'Driver assistance test conditions'),
      ref(page(cc, 18), '辅助驾驶安全扣分', 'Driver assistance deductions'),
    ],
  }),
]
