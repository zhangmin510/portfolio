// Source publication dates use the byline on the mobile article. A community
// tag's created_at time and the car's test date are different events.
const article = (id) => 'https://www.xchuxing.com/article/' + id
const dated = (id) => 'https://m.xchuxing.com/article/' + id
const source = article(81117)
const smart = 'https://www.xchuxing.com/ranking/smart'
const checked = '2026-12-18'
const scope = [
  '语音交互 · 效率、使用范围、易用性',
  'Voice interaction · efficiency, coverage and ease of use',
]
const org = '新出行 · XChuxing'
export const publisher = {
  org,
  country: ['CN'],
  countryUrl: 'https://www.xchuxing.com/privacy',
  countryNote: [
    '隐私政策第 1.1 条列明新出行网站的运营方为深圳市新出行科技有限公司。',
    'Section 1.1 identifies the site operator in Shenzhen, China.',
  ],
}
const market = {
  region: ['CN'],
  regionUrl: article(116058),
  regionNote: [
    '评测覆盖中国在售配置及 QQ 音乐、爱奇艺等本地车机应用。语音分项另列，具体口令见各期原文。',
    'The review covers Chinese-market trims and in-car services including QQ Music and iQIYI. See the individual reports for spoken prompts.',
  ],
}
const version = 'XCX-IC Test 3.0'
const shared = {
  ...publisher,
  ...market,
  reviewedOn: checked,
  langs: ['zh'],
  domains: ['industry', 'audio'],
  target: 'product',
  access: ['reference'],
  tasks: ['cockpit', 'car-voice-scope'],
}
const use = { kind: 'third', objectType: 'product', by: org, benchmarkVersion: version, observedOn: checked }
const xcTest = {
  ...shared,
  type: 'bench',
  id: 'xcx-ic-test',
  name: 'XCX-IC Test · GAMP 语音交互',
  alias:
    '新出行 GAMP 智能座舱 3.0 智能车机 语音评测 多音区 并行指令 Jiyue Ji Yue 01 Wuling Starlight voice interaction scope',
  version,
  versionScope: 'protocol',
  versionUrl: source,
  released: '2023-06-07',
  updated: '2023-06-07',
  change: [
    '3.0 调整座舱评价框架，在分项等级外加入雷达图，语音包括多音区上下文和错误反馈。',
    'The 3.0 revision pairs grades with a radar chart. Voice coverage includes cross-zone context and feedback for errors.',
  ],
  status: 'fixed',
  maintenanceScope: 'method',
  maintenanceUrl: source,
  maintenance: [
    '锁定公开的 3.0 规程。新增车型报告不会改变这版方法的日期。',
    'This record follows the published 3.0 protocol. Later car reviews do not change the date of the method.',
  ],
  partition: 'GAMP · III',
  partitionUrl: source,
  partitionNote: scope,
  snapshotRef: { kind: 'protocol', url: source, ref: version + ' · 语音交互' },
  desc: [
    '新出行座舱评测的语音分项。查看车机如何响应连续口令、区分座位并处理模糊请求。',
    'The voice section of a cockpit review. Examine consecutive requests, seat-specific context and handling of ambiguous commands.',
  ],
  io: [
    '中文口令与不同座位的对话 → 记录响应过程、执行和反馈。',
    'Mandarin requests from different seats → response, execution and feedback observations.',
  ],
  metric: [
    '按效率、使用范围和易用性看原文，G/A/M/P 是分项等级。极越报告测了连续 5 条指令，其他车型需分别核对。',
    'Inspect speed, scope and usability. G/A/M/P are category grades. The Ji Yue review tested five consecutive commands. Check each vehicle separately.',
  ],
  limit: [
    '完整口令和阈值未公开。不能从一个等级推算开窗成功率或车内的实际温度。',
    'The full prompts and thresholds are unavailable. A grade cannot establish window success rates or actual cabin temperature.',
  ],
  requirements: [
    '阅读标准第三节与车型实测。复测需要对应车型、系统版本、座位和语音配置。',
    'Read section III alongside the vehicle reports. Replication requires the matching car, software, seat and voice configuration.',
  ],
  links: { docs: source, board: smart, update: dated(81117), report: article(105427) },
  accessUrl: source,
  accessNote: [
    '公开方法与部分结果，未核实公开送评或完整自测包。',
    'Methods and selected results are public. No public submission channel or complete kit was confirmed.',
  ],
  availability: [
    { source, scope, questions: 'partial', answers: 'unknown', scorer: 'unknown' },
    { scope: ['车型评级', 'Vehicle grades'], source: smart, results: 'open' },
  ],
  paths: [
    {
      scope,
      checked,
      langs: ['zh'],
      access: shared.access,
      rows: [0, 1],
      runtime: {
        flags: ['vehicle', 'voiceCommand'],
        url: article(105427),
        note: [
          '极越 01 报告列出实车连续指令、地库、多音区和模糊请求。场地、车辆和录音成本未列。',
          'Ji Yue 01 tests include sequential commands, an underground garage, multiple zones and ambiguous requests. Vehicle, location and recording costs are unknown.',
        ],
      },
      volume: {
        count: 3,
        unit: 'group',
        url: source,
        note: [
          '语音分项的三个评价维度。未披露整套口令数。',
          'Three evaluation dimensions in the voice section. Total prompt count is undisclosed.',
        ],
      },
      license: {
        checked,
        name: 'XCX · vehicle reports',
        policy: 'upstream',
        url: source,
        extra: article(116058),
        note: [
          '文章披露了方法及部分车内实测。未见随文授权再分发原始音视频或整套口令，复用前需核对素材权利。',
          'Articles disclose methods and selected in-car observations. No blanket grant for the media or full prompt set was identified. Check the individual materials before reuse.',
        ],
      },
    },
  ],
  uses: [
    {
      ...use,
      name: '极越 01',
      date: '2023-12-07',
      url: dated(105427),
      note: [
        '第 15 期第三节记录了连续指令及模糊指令反馈。原榜另列 12 月 6 日 Max Performance 版为 V1.3.0，正文未注明同一配置。',
        'Part 15, section III covers successive commands and feedback. The December 6 listing has V1.3.0 on a Max Performance trim. The article does not identify the same build.',
      ],
    },
    {
      ...use,
      name: '五菱星光 PHEV',
      version: 'Ling OS 2.0',
      date: '2024-03-11',
      url: dated(116058),
      note: [
        '番外篇第 6 期明确使用 3.0 标准，进阶版系统实测连续对话和空调联动。榜页未单列其语音等级。',
        'Extra 6 specifies protocol 3.0. The higher trim was tested for consecutive turns and AC interaction. The listing omits its voice grade.',
      ],
    },
  ],
  references: [
    { url: article(116058), label: ['五菱星光 · 语音与空调', 'Wuling Starlight · voice and AC'] },
    { url: smart, label: ['车型系统版本与体验日期', 'Software versions and test dates'] },
  ],
}
const listing = {
  ...shared,
  type: 'board',
  id: 'xcx-gamp',
  name: 'XCX 智能座舱 · GAMP',
  alias: '新出行 XCX-IC Test 极越 01 五菱星光 Jiyue 01 Wuling Starlight cockpit grades',
  related: [xcTest.id],
  links: { board: smart, docs: source },
  status: 'review',
  maintenanceUrl: smart,
  maintenance: [
    '原页注明不定期更新。列表显示体验时间，榜单最近发布日待核实。',
    'Updates are irregular. The listing dates the vehicle tests. The last board publication date is unconfirmed.',
  ],
  desc: [
    '新出行官方榜按体验时间排列。核对车型配置、系统版本与视觉、逻辑、语音和应用等级。',
    'The publisher lists cars by test date. Check trims, firmware and grades for visuals, interaction, voice and apps.',
  ],
  io: [
    '选车型与系统版本 → 查看实际列出的 G/A/M/P 分级。',
    'Select a car and software version → inspect the reported G/A/M/P grades.',
  ],
  metric: [
    '按分项查看优秀、良好、一般或较差。原榜不按等级排位。',
    'Read category grades from good through poor. Ordering reflects test dates only.',
  ],
  limit: [
    '部分车型缺少语音等级。仅在单车报告确认时才关联具体规程版本。',
    'Some entries omit voice grades. The protocol edition needs evidence from each review.',
  ],
  requirements: [
    '先查车型，再回到对应评测文章核对当时的系统版本和操作步骤。',
    'Locate the trim, then confirm software and actions in the vehicle report.',
  ],
  accessUrl: smart,
  accessNote: ['公开可读。未核实线上送评。', 'Public results. Online submission is unconfirmed.'],
  availability: [{ scope: ['车型分项等级', 'Grades by vehicle'], source: smart, results: 'open' }],
  references: [
    { url: article(105427), label: ['极越 01 实测', 'Ji Yue 01 report'] },
    { url: article(116058), label: ['五菱星光实测', 'Wuling Starlight report'] },
  ],
}
export default [xcTest, listing]
