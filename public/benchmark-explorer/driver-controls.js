// Euro NCAP lists the test bulletin and the assessment protocol separately.
// The language conflict on the last sheet remains outside hard matches.
const checked = '2026-12-18'
const index = 'https://www.euroncap.com/safe-driving/'
const bulletin =
  'https://cdn.euroncap.com/cars/assets/sd_203_driver_controls_test_procedure_v11_a8155228ca.pdf'
const assessment =
  'https://cdn.euroncap.com/cars/assets/Euro_NCAP_Protocol_Safe_Driving_Driver_Engagement_v1_2_ebce03a443.pdf'
const terms = 'https://www.euroncap.com/terms-conditions/'
const method = (n) => bulletin + '#page=' + n
const scoring = (n) => assessment + '#page=' + n
const version = 'SD 203 v1.1 · Driver Engagement v1.2'
// Each page reports 2026 category outcomes. None discloses the precise
// pair of bulletin and protocol revisions. Leave benchmarkVersion unset.
const ratings = [
  ['AION UT', 'AION UT Premium, LHD', '2026-09-02', 'aion/ut/1236/', '20%', '60%'],
  ['Audi Q7', 'Audi Q7 TDI quattro 220kW, LHD', '2026-10-12', 'audi/q7/1235/', '100%', '80%'],
  ['BMW X5', 'X5 40d xDrive, LHD', '2026-11-18', '1268/', '100%', '80%'],
  ['BMW iX3', 'BMW iX3 50 xDrive, LHD', '2026-07-08', 'bmw/ix3/1232/', '100%', '60%'],
  ['GEELY E2', 'Geely E2 Ultra, LHD', '2026-09-02', 'geely/e2/1246/', '80%', '80%'],
  [
    'GEELY MONJARO EM-i',
    "GEELY MONJARO EM-i PHEV 'Pro' 4x2, LHD",
    '2026-12-09',
    'geely/monjaro%2Bem-i/1271/',
    '60%',
    '80%',
  ],
  ['JAECOO 5', 'JAECOO 5 BEV 58.9 kWh, LHD', '2026-12-09', 'jaecoo/5/1279/', '100%', '80%'],
  ['JAECOO 8', 'JAECOO 8 PHEV, LHD', '2026-12-16', 'jaecoo/8/1277/', '60%', '80%'],
  ['Leapmotor B05', 'Leapmotor 67.1kWh Design, LHD', '2026-09-02', 'leapmotor/b05/1237/', '0%', '30%'],
  ['Lexus ES', "Lexus ES 300e 'Core' 4x2, LHD", '2026-12-09', '1259/', '100%', '100%'],
  ['Renault Twingo', 'Renault Twingo E-Tech, LHD', '2026-12-16', '1263/', '100%', '100%'],
  ['Toyota RAV4', "Toyota RAV4 HEV 'High' 4x2, LHD", '2026-12-09', '1260/', '100%', '100%'],
  ['ZEEKR 7GT', 'ZEEKR 7GT Privilege AWD, LHD', '2026-07-08', 'zeekr/7gt/1229/', '20%', '20%'],
]
const reports = ratings.map(([name, version, date, page, drive, comfort]) => ({
  kind: 'third',
  objectType: 'product',
  by: 'Euro NCAP',
  observedOn: checked,
  name,
  version,
  date,
  url: 'https://www.euroncap.com/assessments/' + page,
  note: [
    '2026 年评测，Safe Driving → Driver engagement → Driving controls。驾驶操控 ' +
      drive +
      '，舒适与信息娱乐 ' +
      comfort +
      '。属于分组得分，具体规程修订号和单句语音结果未披露。',
    '2026 assessment, Safe Driving → Driver engagement → Driving controls. Driving ' +
      drive +
      ', comfort and infotainment ' +
      comfort +
      '. Category scores only. Exact procedure revisions and individual utterance outcomes undisclosed.',
  ],
}))
const noIndividual = {
  checked,
  url: 'https://www.euroncap.com/assessments/aion/ut/1236/',
  note: [
    '在 13 份 2026 年车型评测中核对到功能组结果。未核实本分项的逐条操作、口令清单和对应规程修订号。可在上级套件查看各车原表。',
    'Thirteen 2026 vehicle reports give category results. Individual actions, prompts and matching protocol revisions are unconfirmed for this particular task. See the parent suite for all vehicle sheets.',
  ],
}
const license = {
  checked,
  policy: 'upstream',
  name: 'Euro NCAP · protocol terms',
  url: terms,
  extra: scoring(2),
  note: [
    '评分文件第二页列出非商业教学分享的条件。网站条款另行说明文字与多媒体的复制要求。未核实完整测试口令、厂商资料或实测录像的再分发授权。',
    'Page 2 specifies conditions for noncommercial educational sharing of the scoring document. The site addresses reuse of text and media separately. Redistribution rights for all prompts, manufacturer materials and recordings are unverified.',
  ],
}
const language = {
  langs: ['en', 'de', 'fr', 'it', 'nl', 'sv', 'es'],
  languageUrl: method(19),
  languageNote: [
    '仅语音部分。PDF 第 16–19 页确认英语、德语、法语、意大利语、荷兰语、瑞典语和西班牙语。第 19 页末列的节标题写加泰罗尼亚语，表头写挪威语，两者暂不参与匹配。',
    'Voice only. PDF pages 16–19 confirm English, German, French, Italian, Dutch, Swedish and Spanish. On page 19 the section title names Catalan but the column says Norwegian. Both are withheld from language matches.',
  ],
}
const references = [
  [method(5), '车辆设置和音视频记录', 'Vehicle settings and recording'],
  [method(6), '口令抽取与测试者', 'Utterance selection and testers'],
  [method(15), '实验室本地化参数', 'Localized laboratory inputs'],
  [method(16), '英德对照', 'English and German'],
  [method(17), '法意对照', 'French and Italian'],
  [method(18), '荷瑞对照', 'Dutch and Swedish'],
  [method(19), '西班牙语与末列标注冲突', 'Spanish and last-column discrepancy'],
  [scoring(20), '功能组得分规则', 'Functional scoring groups'],
  [scoring(28), '音频娱乐与语音', 'Audio and voice'],
  [scoring(29), '通话和导航', 'Calls and navigation'],
  [scoring(30), '空调及座椅控制', 'Climate and seat controls'],
  [scoring(31), '车窗与门锁', 'Windows and door locks'],
]
function driver({
  id,
  name,
  alias,
  tasks,
  section,
  scope,
  voice = false,
  suite = false,
  procedure,
  rule,
  count,
  unit,
  volume,
  desc,
  io,
  metric,
  limit,
  requirements,
}) {
  const access = ['partial', 'reference', ...(voice ? ['online'] : [])]
  const spoken = voice || suite
  const source = voice ? method(6) : method(5)
  return {
    ...(suite
      ? { type: 'suite', uses: reports }
      : { type: 'bench', parent: 'euro-ncap-controls', adoptionReview: noIndividual }),
    id,
    name,
    alias: 'Euro NCAP SD203 SD-203 欧洲新车安全评鉴协会 车辆操控 ' + alias,
    org: 'Euro NCAP',
    country: ['BE'],
    countryUrl: 'https://www.euroncap.com/contact-us/',
    countryNote: [
      '官方联系页列出的机构地址在比利时鲁汶。',
      'The official contact address is in Leuven, Belgium.',
    ],
    region: ['Europe'],
    regionUrl: index,
    regionNote: [
      '采用欧洲新车评价规程。语音示例含实验室本地电台、地名与语言。',
      'European vehicle assessment with laboratory-specific radio stations, places and languages for voice input.',
    ],
    ...(spoken ? language : { langs: [], nonverbal: true }),
    domains: spoken ? ['industry', 'audio'] : ['industry'],
    target: 'product',
    tasks: ['cockpit', ...tasks],
    reviewedOn: checked,
    access,
    version,
    versionScope: 'protocol',
    versionUrl: method(1),
    versionNote: [
      '试验公告 v1.1 标注 2025 年 10 月，评分协议 v1.2 标注 2026 年 7 月。引用两者时保留各自版本。',
      'The October 2025 procedure is v1.1. The July 2026 assessment protocol is v1.2. Record both editions.',
    ],
    partition: section,
    partitionNote: scope,
    partitionUrl: procedure,
    snapshotRef: { kind: 'protocol', url: procedure, ref: version + ' · ' + section },
    status: 'fixed',
    maintenanceScope: 'method',
    maintenanceUrl: index,
    maintenance: [
      '固定官网列出的这组试验与评分文件。公告标注自 2026-01-01 实施。最新实质修订内容与日期未单独核实。',
      'This entry fixes the paired documents on the protocol page. The bulletin took effect on 2026-01-01. The last substantive change remains unconfirmed.',
    ],
    desc,
    io,
    metric,
    limit,
    requirements,
    links: { docs: procedure, source: rule, report: index, license: terms },
    accessUrl: source,
    accessNote: [
      '可查规程、验收条件及示例。正式评估由实验室进行，需要受测车辆和厂商材料。未核实对外送评。',
      'Public procedures, criteria and examples. Formal assessment requires a lab, test vehicle and manufacturer materials. External submissions unconfirmed.',
    ],
    availability: [{ scope, source: procedure, questions: 'partial', answers: 'unknown', scorer: 'unknown' }],
    paths: [
      {
        scope,
        checked,
        langs: spoken ? language.langs : [],
        access,
        rows: [0],
        license,
        runtime: {
          url: source,
          extra: rule,
          note: requirements,
          flags: ['vehicle', 'tools', 'rules', ...(voice ? ['voiceCommand'] : [])],
        },
        volume: { count, unit, url: procedure, extra: rule, note: volume },
      },
    ],
    references: references
      .filter(
        ([url]) =>
          suite ||
          (voice
            ? url.startsWith(bulletin) || [scoring(28), scoring(29), scoring(20)].includes(url)
            : [method(5), scoring(20), scoring(30), scoring(31)].includes(url)),
      )
      .map(([url, zh, en]) => ({ url, label: [zh, en] })),
  }
}
export default [
  driver({
    id: 'euro-ncap-controls',
    suite: true,
    name: 'Euro NCAP · General Vehicle Controls',
    alias: 'Driver engagement 驾驶员交互 操控界面 极氪7GT 吉利E2 零跑B05 埃安UT',
    tasks: ['car-interface'],
    section: 'General Vehicle Controls §2',
    scope: ['驾驶及舒适娱乐', 'Driving and comfort / infotainment'],
    procedure: method(5),
    rule: scoring(20),
    count: 2,
    unit: 'group',
    volume: [
      '两类各 2.5 分，按子类别的全部相关要求评定。',
      'Two areas, 2.5 points each. Subcategories require all applicable tasks.',
    ],
    desc: [
      '查看真实车辆上哪些功能可以通过语音、触控或实体控件操作。子项区分语音信息娱乐和手动座舱控制。',
      'Check which functions in a real car accept voice, touch or physical inputs. Separate infotainment voice tests from manual cabin controls.',
    ],
    io: [
      '厂商操作资料、车辆与动作清单 → 每项输入方式、要求是否通过及录像。',
      'Manufacturer information, a car and an action list → input method, criteria checks and recording for each action.',
    ],
    metric: [
      '驾驶、舒适与信息娱乐两组共 5 分。每个子类要求相关动作满足对应要求。',
      'Driving and comfort / infotainment contribute 5 points combined. Each subcategory requires the applicable actions to meet its criteria.',
    ],
    limit: [
      '这 5 分覆盖多个输入方式，无法单独反映车载语音的准确率。',
      'The five points combine input methods and cannot isolate voice accuracy.',
    ],
    requirements: [
      '按第 1 节使用原厂设置并记录测试全过程。语音与媒体项另需联网和流媒体账号。车辆、实验室与账号费用未披露。',
      'Use factory settings and record the assessment under section 1. Voice and media checks also require connectivity and a streaming account. Vehicle, lab and account costs are undisclosed.',
    ],
  }),
  driver({
    id: 'sd203-voice',
    voice: true,
    name: 'Euro NCAP · SD 203 Voice Commands',
    alias:
      '实车语音导航 车机电台 媒体 联系人 目的地 multilingual in-car voice navigation radio playback contacts',
    tasks: [
      'car-infotainment',
      'car-voice-nav',
      'car-voice-media',
      'car-voice-radio',
      'car-voice-genre',
      'car-voice-call',
    ],
    section: 'SD 203 §1.3.1 · E',
    scope: ['实验室本地语音操作', 'Local-language voice operation'],
    procedure: method(6),
    rule: scoring(29),
    count: 7,
    unit: 'item',
    volume: [
      '实验室共获七条指令。附录 E 每项列出多个候选表达。',
      'The lab receives seven phrases. Appendix E lists several alternatives per task.',
    ],
    desc: [
      '用实验室当地语言测试车机能否选台、播放媒体、按联系人拨号、按不同目的地导航及结束导航。',
      'Test tuning, media playback, contact dialing, destination entry and stopping navigation in the local laboratory language.',
    ],
    io: [
      '母语测试者按抽取口令发出请求 → 记录对应功能、车辆回应和验收项。',
      'A native speaker gives selected prompts → record operation, vehicle response and criteria.',
    ],
    metric: [
      '记录各动作的操作方式和通过情况。音频、通话、导航各子类满分 0.5，须满足各自其他相关要求。七句口令不能直接换算为三项得分。',
      'Record input method and criteria per action. Audio, calls and navigation are worth 0.5 each with other requirements in each group. Seven phrase outcomes alone do not yield these scores.',
    ],
    limit: [
      '该组口令不覆盖用语音开窗、调温或改变雨刷档位。评分文件指向附录 D，口令表在试验公告 PDF 第 15–19 页附录 E。',
      'The voice list omits windows, climate and wipers. The scoring document points to Appendix D. The actual prompt tables are in Appendix E on PDF pages 15–19 of the bulletin.',
    ],
    requirements: [
      '按试验公告第 5–6 页准备车辆、联网、流媒体账号、母语测试人员及录音录像。费用未披露。',
      'The protocol requires a car, connectivity, streaming account, native speaker and audiovisual recording. No cost is specified.',
    ],
  }),
  driver({
    id: 'sd203-manual',
    name: 'Euro NCAP · Climate & Window Controls',
    alias:
      '实体按键 触控开窗 手动调温 空调风速 恢复原厂设置 面板 manual physical buttons direct touch windows climate fan controls',
    tasks: ['car-manual', 'car-manual-window', 'car-manual-ac'],
    section: 'Driver Engagement §2.3.4–2.3.5',
    scope: ['空调与车窗交互要求', 'Climate and window interaction requirements'],
    procedure: scoring(30),
    rule: scoring(31),
    count: 2,
    unit: 'group',
    volume: [
      '仅收录两组舒适性功能，分别对照适用车型配置。',
      'Two comfort groups with trim-specific applicability.',
    ],
    desc: [
      '实车检查空调和车窗控制区域是否易于识别，以及实体操作、直接触摸或菜单操作是否符合要求。',
      'Inspect climate and window control identification on a real car, including the permitted physical, touch and menu inputs.',
    ],
    io: [
      '车辆中的控件和目标操作 → 记录交互方式、步骤和验收结论。',
      'Vehicle controls and requested operations → input modality, steps and checks.',
    ],
    metric: [
      '空调组 0.5 分，车窗组 0.25 分。特定温控、风量和后窗的两步触控需要满足常驻、同区和功能切换等条件。',
      'Climate contributes 0.5 points and windows 0.25. Certain two-step temperature, fan and rear-window interactions require persistent access, colocation and function switching.',
    ],
    limit: [
      '适合核对人机界面操作要求。未规定语音准确率、执行器位移误差或车内实际降温时长。',
      'Use for interface checks. The rubric gives no voice accuracy, actuator travel tolerance or cabin cooling time.',
    ],
    requirements: [
      '需对应配置的实车、操作资料及记录设备。按适用动作逐一核对，车辆和实验室成本另计。',
      'Requires a correctly equipped car, operation information and recording equipment. Check each applicable action. Vehicle and lab costs are separate.',
    ],
  }),
]
