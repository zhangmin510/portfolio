// The scoring sheet and the dated road tests are separate evidence.
// An individual subscore cannot establish completion of a compound command.
const published = '2020-06-08'
const checked = '2026-12-18'
const standard = 'https://www.pcauto.com.cn/pingce/2089/20899347.html'
const mobile = 'https://m.pcauto.com.cn/'
const board = mobile + 'ict/ranking/b-0_pr-0_e-0_m-2_i-7_d-0_su-0_k-0_s-5?isHideTopBar=1'
const sheet = (i) => mobile + 'ict/ranking/detail/' + i
const article = (id) => mobile + 'x/' + String(id).slice(0, 4) + '/' + id + '.html'
const terms = 'https://corp.pcauto.com.cn/terms.html'
const org = '太平洋汽车 · PCauto'
const edition = 'ICT-300 · 2020-06-08'
const scope = ['语音交互 · 35 分', 'Voice interaction · 35 points']
const channels = ['语音与手机操作分项', 'Voice and remote control subscores']
const actor = (name, date, id, note) => ({
  kind: 'third',
  objectType: 'product',
  by: org,
  benchmarkVersion: edition,
  observedOn: checked,
  name,
  date,
  url: article(id),
  note,
})
const uses = [
  actor('问界 M7 · AITO M7', '2022-10-30', 33565775, [
    '两驱版。智能座舱的语音交互段记录六句联想指令均成功，包括同时降温和打开副驾车窗。未披露精确软件版本。',
    'Two-wheel-drive trim. The voice section reports all six contextual commands completed, including lowering the temperature and opening the passenger window in one request. Exact build undisclosed.',
  ]),
  actor('零跑 T03 · Leapmotor T03', '2021-10-29', 27067291, [
    '语音纠错环节能识别开窗但未执行。指定 25 度未成功，表达冷或热却有响应。降温加导航的组合只执行了导航。文中科大讯飞 3.0 指识别技术。',
    'Window opening was recognized but not executed. A specific 25-degree request failed while indirect comfort requests worked. Cooling plus navigation only started navigation. The iFlytek 3.0 label describes the speech technology.',
  ]),
  actor('丰田凯美瑞 · Toyota Camry', '2021-03-10', 24410291, [
    '语音交互段能指定导航目的地，但报告称受测配置不支持语音设置空调和车窗。',
    'The voice section reports successful destination entry but no spoken climate or window control on this test car.',
  ]),
  actor('日产天籁 · Nissan Teana', '2021-03-08', 24389211, [
    '语义联想段能理解热的表达，未能按要求同时调低温度并开窗。原文未逐项列出完成情况。',
    'The car responded to a complaint about heat. It failed the combined cooling and window request. The report does not break down the outcome by action.',
  ]),
  actor('小鹏 P7 · XPeng P7', '2021-02-22', 24237812, [
    '多轮与语义联想段。降温加开窗只执行调温，降温加导航也只完成调温。文中提到推送的系统版本，未确认实测使用的构建。',
    'In the dialogue section, cooling plus window opening and cooling plus navigation both changed only the temperature. The announced software release is unconfirmed on the test car.',
  ]),
  actor('大众高尔夫 8 · Volkswagen Golf 8', '2021-01-21', 23716714, [
    '常规功能段报告语音可控制空调温度和车窗。该段没有给出两项合并执行的成功率。',
    'The standard tasks include voice control of temperature and windows. The report gives no combined-command success rate for those functions.',
  ]),
]
// Values transcribed from each trim's cockpit section. The phone controls
// belong to a separate category outside the 35 voice points.
export const ictSheets = [
  [88, '问界 M7 · AITO M7', '2022 · 1.5T 两驱舒适版', '2022 · 1.5T 2WD Comfort', 31, 14, 5, 12, 2, 2, 1],
  [22, '小鹏 P7 · XPeng P7', '2020 · 562E 性能版', '2020 · 562E Performance', 30, 13, 9, 8, 2, 2, 1],
  [
    80,
    '福特蒙迪欧 · Ford Mondeo',
    '2022 · EcoBoost 245 ST-Line',
    '2022 · EcoBoost 245 ST-Line',
    24,
    11,
    5,
    8,
    2,
    0,
    1,
  ],
  [
    52,
    '奔驰 S 级 · Mercedes-Benz S-Class',
    '2021 · S 400 L 豪华型',
    '2021 · S 400 L Luxury',
    21,
    7,
    6,
    8,
    2,
    0,
    1,
  ],
].map(([id, name, zh, en, total, ordinary, recognition, conversation, temperature, window, phone]) => ({
  name,
  trim: [zh, en],
  url: sheet(id),
  total,
  ordinary,
  recognition,
  conversation,
  temperature,
  window,
  phone,
}))
const shared = {
  org,
  country: ['CN'],
  countryUrl: 'https://corp.pcauto.com.cn/contact.html',
  countryNote: [
    '网站在联系我们页将广州公司列为总部。',
    'The publisher identifies Guangzhou as headquarters on its contact page.',
  ],
  target: 'product',
  domains: ['industry', 'audio'],
  langs: ['zh'],
  region: ['CN'],
  languageUrl: sheet(80),
  languageNote: [
    '口令以普通话为主，单列粤式普通话纠错。',
    'Mandarin commands include separate checks on Cantonese-accented Mandarin.',
  ],
  regionUrl: article(27067291),
  regionNote: [
    '国内在售车机的普通话指令、上海本地导航和地点检索。',
    'The review covers Chinese-market in-car systems, Mandarin commands and local Shanghai navigation and place searches.',
  ],
  access: ['reference'],
  reviewedOn: checked,
  alias:
    'ICT300 ICT-300 太平洋汽车 皆电 智能车 车机 语音交互 粤式普通话 语音纠错 车型 PCauto AITO M7 问界M7 小鹏P7 XPeng P7 Ford Mondeo 福特蒙迪欧 S400L',
  tasks: [
    'cockpit',
    'car-control',
    'car-window',
    'car-window-ac',
    'car-ac',
    'car-setpoint',
    'car-voice-act',
    'car-infotainment',
    'car-voice-media',
    'car-voice-nav',
    'car-recognized-only',
    'car-accent',
  ],
  partitionNote: scope,
  partition: 'ICT-300 · Voice',
  partitionUrl: sheet(80),
  references: ictSheets.map((x) => ({
    url: x.url,
    label: [x.name + ' · ' + x.trim[0], x.name + ' · ' + x.trim[1]],
  })),
}
const runtime = {
  flags: ['vehicle', 'voiceCommand'],
  url: sheet(80),
  note: [
    '按车型和车机版本核对原报告。用同一座位、口音和指令重测时，需另备车辆、测试人员与记录设备。公开材料未给预算。',
    'Check the trim and software build. Matching the seat, accent and request requires a car, testers and recording equipment. No budget is published.',
  ],
}
const license = {
  checked,
  policy: 'upstream',
  name: 'PCauto · site terms',
  url: terms,
  extra: standard,
  note: [
    '原站使用条款列出内容权利人。评测标准页要求转载、摘编、复制或镜像须获授权。未见全套指令的独立数据许可。',
    'The site identifies rights holders and requires authorization for copying, republication and mirroring. No separate license for the full set of commands was identified.',
  ],
}
const protocol = {
  ...shared,
  type: 'bench',
  id: 'ict300-voice',
  name: 'ICT-300 · 车机语音交互',
  alias:
    shared.alias +
    ' 车控执行 语义联想 执行一半 没执行 识别了不执行 降温 复合指令 Volkswagen Toyota Camry Golf Teana Leapmotor T03',
  tasks: [...shared.tasks, 'car-compound', 'car-temp-window', 'car-partial', 'car-indirect', 'car-temp-nav'],
  version: edition,
  versionUrl: standard,
  versionScope: 'protocol',
  released: published,
  versionNote: [
    '以公开标准发布日期区分口径，原文没有另列版本号。',
    'The protocol is identified by its publication date. The authors give no separate version number.',
  ],
  snapshotRef: { kind: 'protocol', url: standard, ref: edition },
  maintenanceScope: 'method',
  maintenanceUrl: standard,
  status: 'fixed',
  maintenance: [
    '限 2020 年公开的 35 分语音口径。六篇车型报告均链接同一份标准，后续题表修订日期待核实。',
    'The published 35-point protocol is fixed for this entry. Six vehicle reviews link to the same document. Later revisions to the prompts are unconfirmed.',
  ],
  desc: [
    '在实车上区分语音听懂、执行一部分和完成全部操作。可核对调温并开窗、冷热感受、方言口音和多轮对话。',
    'Check recognition, partial execution and full completion in real cars. Covers cooling plus window opening, comfort requests, accents and follow-up turns.',
  ],
  io: [
    '在车内说出单项或复合请求 → 对照语音响应和每项操作的观察结果。',
    'Give a single or compound in-car command → compare spoken feedback and observed actions.',
  ],
  metric: [
    '常规功能 14 分、识别速度和纠错 9 分、多轮对话和语句联想 12 分。语音共 35 分，占座舱 100 分的一部分。',
    'Standard functions contribute 14 points, speed and correction 9, and dialogue and contextual understanding 12. Voice accounts for 35 of 100 cockpit points.',
  ],
  limit: [
    '分项含主观评价。语音总分不能换算成车窗动作成功率。报告没有执行器传感器或 CAN 数据，车型结论限于受测配置。',
    'The rubric includes subjective judgments. Voice points cannot establish a window actuation success rate. No actuator or CAN traces are supplied. Findings are trim-specific.',
  ],
  requirements: runtime.note,
  links: { docs: standard, board, report: article(33565775), license: terms },
  uses,
  accessUrl: standard,
  accessNote: [
    '可查方法、部分指令、车型结果和原榜，完整语料及评分工具的获取方式待核实。',
    'Methods, sample requests, test results and ranking are public. Availability of the complete corpus and scoring tools remains unclear.',
  ],
  availability: [
    { source: article(27067291), scope, questions: 'partial', answers: 'unknown', scorer: 'unknown' },
    { scope: channels, source: sheet(80), results: 'open' },
  ],
  paths: [
    {
      scope,
      checked,
      langs: ['zh'],
      access: shared.access,
      rows: [0, 1],
      runtime,
      license,
      volume: {
        count: 3,
        unit: 'group',
        url: standard,
        note: [
          '三个语音评分项。题数未完整披露。',
          'Three voice scoring areas. Total prompt count is not confirmed.',
        ],
      },
    },
  ],
}
const listing = {
  ...shared,
  type: 'board',
  id: 'ict300-voice-board',
  name: 'ICT-300 · 语音交互榜',
  tasks: [...shared.tasks, 'car-observation', 'car-field-study'],
  desc: [
    '按车型查看语音分项与总分。蒙迪欧原表注明能听懂升降窗指令，但未能执行。手机远控成绩另列。',
    'Inspect voice scores by trim. The Mondeo sheet reports recognition of the window request without execution. Phone controls are scored separately.',
  ],
  io: [
    '选择车型与年份 → 查看座舱语音得分和具体操作。',
    'Choose a model year and trim → inspect cockpit voice scores and specific commands.',
  ],
  metric: [
    '原榜按语音交互得分展示，满分 35 分。常规功能中的温度和车窗调节各 2 分，手机开窗及空调另计 1 分。',
    'The board shows voice scores out of 35. Temperature and windows are worth 2 points each within standard functions. The separate phone item is worth 1.',
  ],
  requirements: [
    '打开原榜的车型，再查看智能座舱的语音交互和智能化进阶需求。',
    'Choose a car on the source board. Check the cockpit voice and advanced feature sections.',
  ],
  limit: [
    '列表中的年款与报告发布日期分开记录。语音、手机分项的操作条件不同，未公开精确车机版本时保留未知。',
    'Model year and publication date are different. Voice and phone use different conditions. Exact software builds can be unknown.',
  ],
  links: { board, docs: standard, report: sheet(80) },
  related: [protocol.id],
  accessUrl: board,
  accessNote: ['公开车型榜。在线送评状态未披露。', 'Public trim results. Submission status undisclosed.'],
  availability: [{ source: board, scope: channels, results: 'open' }],
  paths: [{ scope: channels, checked, langs: ['zh'], access: shared.access, rows: [0], runtime, license }],
  maintenanceUrl: board,
  status: 'review',
  maintenance: [
    '可查原榜及车型分表。榜单最近成绩更新日期未核实。',
    'The board and trim sheets are accessible. The last results update date is unconfirmed.',
  ],
}
export default [protocol, listing]
