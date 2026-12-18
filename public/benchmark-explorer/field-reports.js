// Independent, published vehicle observations. A report does not open a submission route.
// Each source documents its own test conditions. Never pool scores across publishers.
import { publisher } from './xcx.js'
const edmunds = 'https://www.edmunds.com/car-news/volvo-ex30-tesla-model-y-comparison-small-electric-suv.html'
const sheet = 'https://docs.google.com/spreadsheets/d/1UXJLkNvr9X0maIqoHvVFT8hj4SRt7a0EIuWgMEnvges/edit'
const checked = '2026-12-18'
const autoHome = 'https://www.autohome.com.cn/drive/202604/1313930.html'
const express =
  'https://www.autoexpress.co.uk/exclusive/366020/best-car-voice-control-systems-tested-and-rated'
const adac =
  'https://www.adac.de/rund-ums-fahrzeug/ausstattung-technik-zubehoer/autonomes-fahren/technik-vernetzung/auto-sprachbedienung/'
const reports = [
  {
    ...publisher,
    id: 'xcx-four-2021',
    name: '新出行 · 四车空调语音横评',
    alias:
      'XChuxing 2021 理想 ONE Li ONE 蔚来 EC6 NIO 小鹏 P7 XPeng Tesla Model 3 我也要 后排跟随调温 多音区 吹头吹脚 HVAC rear climate follow-up',
    source: 'https://www.xchuxing.com/article/38147',
    date: '2021-10-08',
    datedUrl: 'https://m.xchuxing.com/article/38147',
    region: ['CN'],
    langs: ['zh'],
    regionNote: [
      '横评还测试了对接微信位置和本地视频应用的中国市场车机。',
      'The comparison covers Chinese-market infotainment systems including WeChat location sharing and local video apps.',
    ],
    tasks: ['car-setpoint', 'car-fan', 'car-rear-sync', 'car-airflow'],
    count: 4,
    scope: ['2021 年车机横评 · 空调操作', '2021 cockpit comparison · climate commands'],
    desc: [
      '新出行观察到蔚来 EC6、理想 ONE 和小鹏 P7 可以调节温度、风量与吹风方向。理想 ONE 还能让后排跟随前排设定。',
      'Reviewers report temperature, blower and airflow adjustments on the Nio EC6, Li ONE and XPeng P7. Rear passengers in the Li ONE could copy the front setting.',
    ],
    io: [
      '前排调温后，后排唤醒并说“我也要” → 观察后排空调设定是否跟随。',
      'After a front-seat change, a rear passenger asks for the same setting → observe whether the rear setpoint follows.',
    ],
    metric: [
      '按车型和动作查原文。四车中只有三款被明确列为完成上述常用操作，后排跟随只在理想 ONE 段落提及。',
      'Check observations by car and action. The text credits three of the four cars with these basic controls. Only the Li ONE passage describes rear mirroring.',
    ],
    limit: [
      '没有逐次日志、温度探头或统一成功率。这篇横评早于 XCX-IC Test 3.0。',
      'No per-trial log, thermometer data or standardized rate. This comparison predates XCX-IC Test 3.0.',
    ],
    requirements: [
      '原文查找“我也要”。复核时区分软件版本、前后排音区及温度设定值。',
      'Find “我也要” in the original. Check software, seating zones and displayed setpoints.',
    ],
    volumeNote: [
      '四款车参与横评，含 Model 3。不同功能的观察覆盖范围有差别。',
      'Four cars including the Model 3. Coverage varies by function.',
    ],
  },
  {
    id: 'motortrend-outback-2026',
    name: 'MotorTrend · Subaru Outback Wilderness',
    alias: 'MotorTrend 2026 斯巴鲁 傲虎 车机长测 座椅加热 双区 驾乘 voice controls',
    source:
      'https://www.motortrend.com/reviews/2026-subaru-outback-wilderness-yearlong-review-update-4-infotainment',
    date: '2026-10-05',
    org: 'MotorTrend',
    country: ['US'],
    countryUrl: 'https://www.motortrend.com/features/2027-motortrend-suv-of-the-year-introduction',
    countryNote: [
      '编辑部在年度 SUV 测试中说明总部位于洛杉矶。',
      'The publication identifies its headquarters in Los Angeles in its SUV of the Year coverage.',
    ],
    region: [],
    langs: ['en'],
    languageUrl:
      'https://www.motortrend.com/reviews/2026-subaru-outback-wilderness-yearlong-review-update-4-infotainment',
    languageNote: [
      '文中给出英语唤醒示例，未逐句转载温度和座椅口令。',
      'The source gives an English wake example. The exact temperature and seat commands are not transcribed.',
    ],
    tasks: ['car-setpoint', 'car-seat-heat', 'car-seat-origin'],
    scope: ['2026 款 Outback · 座位识别', '2026 Outback · seat recognition'],
    count: 1,
    desc: [
      '美国媒体长测实车，记录车机在调温和控制座椅加热时区分主驾与副驾的表现。',
      'A US long-term review describes how the car distinguishes driver and front-passenger requests for heat or temperature changes.',
    ],
    io: [
      '从主驾或副驾触发语音，要求调温或切换座椅加热 → 观察车机能否识别请求来自哪一侧。',
      'Activate voice on either side and request a temperature or seat-heater change → observe attribution to the correct seat.',
    ],
    metric: [
      '记录识别侧别的定性体验和两种唤起方式。没有分座位样本量。',
      'Qualitative recognition observations and two activation methods. Trial counts per seat are unknown.',
    ],
    limit: [
      '不能推算座椅发热时间、实际温度、后排效果或整车系准确率。',
      'No evidence for heating time, actual temperature, rear seats or accuracy across the Subaru range.',
    ],
    requirements: [
      '查原文 voice commands 段，留意方向盘按键与副驾屏幕入口不同。',
      'Find the voice commands passage. Steering-wheel and passenger-screen activation differ.',
    ],
    volumeNote: ['一款长测车，未披露重复次数。', 'One long-term test car. Repetition count not stated.'],
  },
  {
    id: 'edmunds-ex30-2025',
    name: 'Edmunds · Volvo EX30 voice temperature',
    alias: '沃尔沃 EX30 语音设温 温标 摄氏度 Celsius temperature units',
    source: edmunds,
    date: '2025-06-26',
    org: 'Edmunds',
    country: ['US'],
    countryUrl: 'https://www.edmunds.com/about/profile.html',
    countryNote: [
      'Edmunds 机构简介列出美国加利福尼亚州的办公地点。',
      'Edmunds identifies its California office in the company profile.',
    ],
    region: [],
    langs: [],
    languageUrl: edmunds,
    languageNote: [
      '报告为英文，未列语音口令原文和车机语言。',
      'The report is in English. The spoken wording and vehicle language are undisclosed.',
    ],
    tasks: ['car-setpoint', 'car-setpoint-unit'],
    scope: ['Volvo EX30 · 温度单位', 'Volvo EX30 · temperature units'],
    count: 1,
    desc: [
      'Edmunds 对比试驾时发现，2025 款 EX30 通过语音设温使用摄氏度。',
      'In a comparison drive, Edmunds reports that voice temperature settings on the 2025 EX30 use Celsius.',
    ],
    io: [
      '语音设定温度 → 核对采用的温标。',
      'Set the temperature by voice → inspect the temperature scale used.',
    ],
    metric: [
      '正文仅报告单位现象，未披露请求值、次数或单位切换能力。',
      'Observation of the unit only. Requested values, repetition count and support for switching scales are unknown.',
    ],
    limit: [
      '只适用于文中 EX30。一同对比的 Model Y 没有这一项语音结果。',
      'The finding is limited to the EX30. The same voice result is not reported for the Model Y in this article.',
    ],
    requirements: [
      '查正文 EX30 部分的 Celsius。复核需记录车机语言、单位和软件版本。',
      'Find Celsius in the EX30 section. Record locale, units and firmware if repeating.',
    ],
    volumeNote: [
      '文章比较两款车，这项只明确观察了 EX30。',
      'The article compares two cars but describes this behavior only for the EX30.',
    ],
    items: 'unknown',
  },
  {
    id: 'autohome-cockpit-2026',
    name: '汽车之家 · 北京车展四车语音实测',
    alias:
      'Autohome Beijing Auto Show 2026 多意图 多指令 同时 宝马 iX3 BMW 奔驰 Mercedes-Benz GLC Audi Q6L Sportback e-tron 奥迪 E5 车窗 空调',
    source: autoHome,
    date: '2026-04-26',
    org: '汽车之家 · Autohome',
    country: ['CN'],
    countryNote: [
      '原文署名汽车之家专业测试，页面列明北京车之家信息技术有限公司。',
      'The Autohome test page identifies its publishing entity in Beijing.',
    ],
    countryUrl: autoHome,
    region: ['CN'],
    regionNote: [
      '北京车展现场体验四款车型，另有五一出行建议与点外卖等本土问题。',
      'The Beijing show test includes local travel and meal ordering prompts alongside cabin controls.',
    ],
    langs: ['zh'],
    tasks: [
      'car-compound',
      'car-partial',
      'car-voice-genre',
      'car-voice-media',
      'car-window',
      'car-window-ac',
      'car-ac',
      'car-ac-switch',
    ],
    count: 4,
    scope: ['北京车展 · 4 款展车', 'Beijing Auto Show · 4 show cars'],
    desc: [
      '第三方展车实测。奥迪 Q6L 在复合口令下打开了后排车窗和空调，音乐类型没有选对。',
      'An independent show-floor test. The Audi Q6L opened the rear windows and activated climate control but selected the wrong musical genre.',
    ],
    io: [
      '音乐类型、后排开窗和空调启动组合口令 → 分项记录车机执行情况。',
      'A compound request for music, rear windows and AC → observed outcomes for each action.',
    ],
    metric: [
      '逐动作对照。原文只为部分车型披露这一口令的细节，无法换算为四车统一成功率。',
      'Check each action. The source describes this prompt for selected cars only. A four-car success rate cannot be derived.',
    ],
    limit: [
      '含工程车型。不能据此断定量产版本、其他座位或行驶状态下的表现。',
      'Includes a development vehicle. Results cannot establish behavior in production builds, other seats or moving vehicles.',
    ],
    requirements: [
      '查看奥迪 Q6L 一节。复测需记录车型、软件版本、车窗初始位置、空调初始状态和实际动作。',
      'See the Audi Q6L section. For a repeat test, log trim, software, initial window and HVAC states and observed actions.',
    ],
    volumeNote: [
      '报告覆盖 4 款展车。复合口令是其中一项观察。',
      'Four vehicles were covered. The compound command is a specific observation.',
    ],
  },
  {
    id: 'auto-express-voice-2025',
    name: 'Auto Express · In-car voice control',
    alias:
      '英国 十车实测 voice control temperature 24 degrees Ford Mustang Genesis GV60 Mercedes E-Class MG3 MINI Countryman Peugeot E-3008 Renault Scenic Skoda Superb Tesla Model 3 Volvo EC40',
    source: express,
    date: '2025-02-25',
    org: 'Auto Express',
    country: ['GB'],
    countryUrl: 'https://www.autoexpress.co.uk/contact-us',
    countryNote: ['编辑部在联系页列出伦敦地址。', 'The publisher lists its London address.'],
    region: ['GB'],
    regionNote: [
      '选择英国市场的车辆，使用伦敦、英国汽车博物馆和 BBC 电台等本土目标。',
      'The comparison covers UK-market vehicles and local destinations and radio stations.',
    ],
    langs: ['en'],
    tasks: ['car-setpoint', 'car-seat-heat'],
    count: 10,
    scope: ['英国 · 10 款车', 'UK · 10 cars'],
    desc: [
      '第三方逐车观察语音调温和座椅加热。要求设为 24 度时，报告记录 Genesis GV60 设成了 27 度。',
      'Independent observations on temperature settings and seat heating. A 24-degree request set the Genesis GV60 to 27 degrees in this test.',
    ],
    io: [
      '口述目标温度或指定座位的加热指令 → 观察设置值、是否执行及出错情况。',
      'A target temperature or seat-heating request → observed setting, completed action and errors.',
    ],
    metric: [
      '逐车查看操作记录和重试说明。原文没有提供每车重复试验的分母。',
      'Compare observations and retries by vehicle. The number of repeated trials per car is unavailable.',
    ],
    limit: [
      '设定值正确也不能证明实际温度达到目标。无传感器或总线遥测。',
      'A correct setting does not establish actual cabin temperature. No sensor or bus telemetry is provided.',
    ],
    requirements: [
      '先看 How we tested，再按车型核对结果。仅参考该期车辆及软件配置。',
      'Read How we tested, then check results for the specific vehicle. Use only the tested configurations.',
    ],
    volumeNote: [
      '10 款车，同一组语音请求。报告未披露完整原始日志。',
      'Ten cars face a common command set. Complete raw logs were not published.',
    ],
  },
  {
    id: 'adac-voice-2026',
    name: 'ADAC · Sprachbedienung im Auto',
    alias:
      '德国汽车俱乐部 German voice control test Klimatisierung HVAC climate fan seat heater temperature 40 cars 18 functions',
    source: adac,
    date: '2026-10-01',
    org: 'ADAC e.V.',
    country: ['DE'],
    countryUrl: 'https://www.adac.de/impressum-ev/',
    countryNote: ['出版说明列出 ADAC 在慕尼黑的注册地址。', 'The imprint identifies ADAC in Munich.'],
    region: [],
    langs: ['de'],
    tasks: ['car-setpoint', 'car-seat-heat', 'car-fan'],
    count: 40,
    scope: ['40 辆车 · 18 项操作', '40 vehicles · 18 actions'],
    desc: [
      '第三方实车对照。分车型查看空调、视野与辅助、信息娱乐三类语音操作的等级。',
      'An independent comparison of vehicle voice control across climate, visibility and assistance, and infotainment.',
    ],
    io: [
      '德语指令 → 尝试执行 18 项车内操作，包含温度、风量和座椅加热设置。',
      'German commands → 18 operations including temperature, blower level and seat heating.',
    ],
    metric: [
      '原表分车型给出总评与三类等级。气候栏汇总多项任务，无法读出某条命令的精确成功率。',
      'The source lists overall and category grades by model. The climate grade aggregates tasks and does not give per-command success rates.',
    ],
    limit: [
      '德文报告未完整公布逐次动作和车辆信号。没有足够依据将全部任务限定为德国本土场景。',
      'The German report does not expose all individual actions or vehicle signals. Country-specific task coverage is unconfirmed.',
    ],
    requirements: [
      '对照原表的 Klimatisierung 及下方命令列表。复测需保持联网与车内语音配置一致。',
      'Read the Klimatisierung column alongside the command list. Match connectivity and in-car voice settings for repeats.',
    ],
    volumeNote: [
      '40 辆车覆盖 18 项操作。各功能及重试次数按原表解释。',
      '40 vehicles and 18 operations. Use the source for function coverage and retries.',
    ],
    references: [
      {
        url: 'https://presse.adac.de/meldungen/adac-ev/tests/das-auto-mit-der-stimme-steuern.html',
        label: ['ADAC 测试公告', 'ADAC test announcement'],
      },
    ],
  },
]
const snapshots = reports.map(
  ({ source, date, datedUrl, scope, count, volumeNote, tasks, items = 'partial', ...record }) => {
    const note = [
      '原文仅供查阅，未提供公用送评系统或可下载的完整评测包。',
      'Read the original study. No public submission service or complete downloadable test kit is listed.',
    ]
    return {
      ...record,
      type: 'board',
      staticReport: true,
      reviewedOn: checked,
      domains: ['industry', 'audio'],
      target: 'product',
      access: ['reference'],
      tasks: ['cockpit', 'car-control', 'car-voice-act', 'car-observation', 'car-field-study', ...tasks],
      ...(record.regionNote ? { regionUrl: source } : {}),
      links: { board: source, update: datedUrl || source },
      updated: date,
      change: ['该期实测结果公布。', 'Publication of the observed results.'],
      status: 'fixed',
      maintenanceScope: 'release',
      maintenanceUrl: source,
      maintenance: [
        '此处只标记这期公开结果，后续车型和软件版本需另查。',
        'Limited to this published report. Check later vehicle and software versions separately.',
      ],
      partition: date,
      partitionUrl: source,
      partitionNote: scope,
      accessUrl: source,
      accessNote: note,
      availability: [
        { scope, source, questions: items, answers: 'unknown', scorer: 'unknown', results: 'open' },
      ],
      paths: [
        {
          checked,
          scope,
          langs: record.langs,
          rows: [0],
          access: ['reference'],
          runtime: { flags: ['vehicle', 'voiceCommand'], url: source, note: record.requirements },
          volume: { count, unit: 'entity', url: source, note: volumeNote },
        },
      ],
    }
  },
)

// This public, editable worksheet is a record of owner observations.
// We keep aggregate checks and source coordinates only, no author details.
const controls = sheet + '#range=A7:F178'
const channels = ['Grok 与原车麦克风按钮 · 第 7–178 行', 'Grok and microphone button · rows 7–178']
const limits = [
  '动态表。按 2026-12-18 查阅时的范围统计，后续行号和内容可能变化。各行日期是测试日，整表修订日待核实。',
  'Live sheet. Counts reflect the range seen on 2026-12-18. Rows can change. Dates refer to trials and do not establish the last sheet revision.',
]
const tesla = {
  type: 'board',
  id: 'tesla-owner-controls',
  name: 'Tesla · Grok Voice Commands',
  alias:
    '特斯拉 Grok 车主 语音口令 车窗锁 手套箱 空调调温 风量 雨刷 雨刮 座椅加热 Tesla owner window lock glovebox wipers mic button',
  org: 'Grok Voice Commands · community',
  country: [],
  countryUrl: sheet,
  countryNote: [
    '表格未注明发布者所在国家。品牌总部和报道媒体所在地均不代填。',
    'The publisher’s country is not identified. Neither the brand location nor the reporting outlet establishes it.',
  ],
  langs: ['en'],
  region: [],
  reviewedOn: checked,
  target: 'product',
  domains: ['industry', 'audio'],
  access: ['reference'],
  tasks: [
    'cockpit',
    'car-control',
    'car-voice-act',
    'car-observation',
    'car-owner-log',
    'car-setpoint',
    'car-fan',
    'car-ac',
    'car-seat-heat',
    'car-window-lock',
    'car-glovebox',
    'car-wipers',
    'car-voice-channel',
  ],
  status: 'review',
  maintenanceUrl: sheet,
  maintenance: limits,
  partition: 'A7:F178',
  partitionUrl: controls,
  partitionNote: channels,
  desc: [
    '车主逐条比较 Grok 和麦克风按钮。表中调温、开手套箱可用。车窗锁一项，Grok 只打开设置页。',
    'An owner compares Grok with the microphone button. Temperature and glovebox actions are reported to work. For window locks Grok only opens settings.',
  ],
  io: [
    '英文口令 → 对照触发渠道、操作备注及测试日。第 103 行另列 Grok 对后排座椅加热的限制。',
    'English command → compare activation method, notes and test date. Row 103 flags a rear seat heater limitation for Grok.',
  ],
  metric: [
    '第 7–178 行共 172 条模板。D 列两者均可 132、仅 Grok 3、仅按钮 32，其余 5 条为空白、问号或 N。表头的 135 是渠道计数，无法推算动作成功率。',
    'Of 172 templates in rows 7–178, column D marks 132 as both, 3 as Grok and 32 as microphone. Five are blank, unclear or N. The header’s 135 counts channel coverage. An execution rate cannot be inferred.',
  ],
  limit: [
    '车主观察，缺少统一车辆配置与执行器信号。表头写 37 条需按钮，逐行仅 32 条明确标为 Mic。不能据此计算车系通过率。',
    'Owner observations lack standardized trim or actuator logs. The header counts 37 microphone-only cases but only 32 rows explicitly say Mic. No fleet pass rate can be inferred.',
  ],
  requirements: [
    '核对第 21–23、32–33、67、71、103、171–178 行的 D、E 列，同时看硬件与日期。',
    'Check columns D and E in rows 21–23, 32–33, 67, 71, 103 and 171–178 along with hardware and date.',
  ],
  links: {
    board: controls,
    report: 'https://driveteslacanada.ca/news/tesla-grok-voice-commands-vehicle-controls/',
  },
  references: [
    { url: sheet + '#range=A71:F71', label: ['车窗锁 · 第 71 行', 'Window lock · row 71'] },
    { url: sheet + '#range=A103:F103', label: ['座椅加热 · 第 103 行', 'Seat heater · row 103'] },
  ],
  accessUrl: sheet,
  accessNote: [
    '可浏览社区表。媒体文章记录的是较早版本，按表格逐行核对当前范围。',
    'Public community table. The accompanying news report describes an earlier count. Check current rows in the sheet.',
  ],
  availability: [
    {
      scope: channels,
      source: controls,
      questions: 'open',
      answers: 'unknown',
      results: 'open',
      scorer: 'unknown',
    },
  ],
  paths: [
    {
      checked,
      scope: channels,
      langs: ['en'],
      access: ['reference'],
      rows: [0],
      volume: {
        count: 172,
        unit: 'template',
        url: controls,
        note: [
          'B 列 172 条非重复口令模板，包含可替换参数。',
          '172 distinct command templates in column B, including variable parameters.',
        ],
      },
      runtime: {
        flags: ['vehicle', 'voiceCommand'],
        url: controls,
        note: [
          '对照车辆硬件、语音入口及测试日期，未见全量回放环境。',
          'Check the hardware, voice channel and dates. A full replay setup is unavailable.',
        ],
      },
    },
  ],
}
export default [...snapshots, tesla]
