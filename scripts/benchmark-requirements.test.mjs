import { describe, expect, it } from 'vitest'
import { byId, intent, preferenceKey, results } from '../public/benchmark-explorer/catalog.js'
import { candidatesMissingOne } from '../public/benchmark-explorer/selection.js'
import {
  hasEvidence,
  openMaterials,
  relatedConditions,
  usageMatches,
} from '../public/benchmark-explorer/conditions.js'
import { revisionWindows as revisionsAsOf, catalogDate } from '../public/benchmark-explorer/facets.js'
import { checkRecord } from './benchmark-editor.mjs'
import { requests, situations } from './benchmark-search-fixtures.mjs'

const ids = (q, options = {}) =>
  results({ q, tab: 'bench', ...options })
    .map((r) => r.id)
    .sort()
const filtered = (filters) => ids('', { filters })

describe('换说法后仍能按原条件找到相同范围的候选', () => {
  const normalize = (spec) =>
    Object.fromEntries(Object.entries(spec).map(([key, values]) => [key, [...values].sort()]))
  for (const [hard, pref, ...queries] of situations) {
    it(queries[0], () => {
      const expected = filtered(hard)
      for (const q of queries) {
        const match = intent(q)
        expect(normalize(match.hard), q).toEqual(normalize(hard))
        expect(normalize(match.pref), q).toEqual(normalize(pref))
        expect(ids(q), q).toEqual(expected)
      }
    })
  }
})

describe('分开核实用户要求的证据', () => {
  it('按要摘要的材料区分法案、政府报告和法律咨询', () => {
    for (const q of [
      '能不能把美国国会的法案内容概括一下？',
      '对美国法案进行总结',
      '请摘要美国议案',
      'Please sum up a bill from Congress',
      'Turn a U.S. bill into a short summary',
    ])
      expect(ids(q), q).toEqual(['billsum'])
    expect(ids('我希望用英文测试美国政府工作报告要点总结')).toEqual(['govreport'])
    for (const q of ['美国法案和美国政府报告摘要', 'Summarizing US bills and government reports'])
      expect(ids(q), q).toEqual(['billsum', 'govreport'])
    expect(ids('美国法多轮咨询')).toEqual(['dlawbench'])
    for (const q of ['Summarize medical bills', 'Summarizing a phone bill', '水电账单摘要'])
      expect(ids(q), q).toEqual([])
  })
  it('法系不能用单一国家的判例顶替，法语不引入法域', () => {
    for (const q of [
      '英美法系案例检索',
      '英美合同法的风险识别',
      '大陆法系的知识问答',
      'Review contracts under common law',
      'Find similar judgments from civil law jurisdictions',
    ]) {
      expect(intent(q).hard.pending, q).toHaveLength(1)
      expect(ids(q), q).toEqual([])
    }
    expect(intent('法语合同审查').hard).toEqual({ tasks: ['contract'], langs: ['fr'] })
    expect(intent('法国法合同审查').hard).toEqual({ tasks: ['contract'], region: ['FR'] })
    expect(ids('英国法多轮咨询')).toEqual([])
    expect(ids('中文测美国法多轮咨询')).toEqual([])
    expect(ids('英语测美国法多轮咨询')).toEqual(['dlawbench'])
  })
  it('动态正文已有对应分项，仍不能证明 Markdown 或公式保真度', () => {
    for (const q of [
      '能抓取网页正文，也能处理 JavaScript 吗',
      'Fetch the main content of a JavaScript-rendered site',
    ])
      expect(ids(q), q).toEqual(['lexbench-web-fetch'])
    for (const q of ['ReadPage 能把动态网页转成 Markdown 吗', 'Extract formulas from a dynamic web page']) {
      expect(intent(q).hard.pending, q).toBeDefined()
      expect(ids(q), q).toEqual([])
    }
    expect(ids('测动态网页的字段抽取')).toEqual([
      'lexbench-web-fetch',
      'obscura-render',
      'scraping-bench',
      'scraping-hydration',
      'stagehand-frames',
      'thunderbit-dynamic',
      'web-extraction-eval',
    ])
    expect(ids('ReadPage 解析正文，不要求执行 JavaScript')).toEqual(ids('网页正文抽取'))
  })
  it('区分评测仓库、单个下载地址和代码库修复任务', () => {
    const p = { rows: [0] }
    const row = (source, code = 'open') => ({ availability: [{ source, code }] })
    const source = 'https://github.com/opendatalab/WebMainBench'
    expect(hasEvidence(p, 'codeRepo', row(source))).toBe(true)
    expect(hasEvidence(p, 'codeRepo', row(source, 'closed'))).toBe(false)
    expect(hasEvidence(p, 'codeRepo', row('https://example.org/score.zip'))).toBe(false)
    expect(hasEvidence(p, 'codeRepo', row('https://github.com.example.org/code/tool'))).toBe(false)
    expect(hasEvidence(p, 'openCode', row(source))).toBe(false)
    expect(hasEvidence({ rows: [1] }, 'codeRepo', row(source))).toBe(false)
    expect(intent('我需要代码仓库修复的评测').hard).toEqual({ tasks: ['repo'] })
    expect(ids('网页解析，必须提供代码仓库')).toContain('webmainbench')
    expect(ids('车窗能不能关，不能是模拟器')).toEqual([
      'cicap-remote',
      'ict300-voice',
      'ivista-voice-control',
    ])
    expect(ids('车窗能不能关，不能是模拟器，必须有CAN总线记录')).toEqual([])
  })
})

describe('空结果保留目标任务', () => {
  function suggest(q, filters = {}, skip = []) {
    const state = { q, filters, skip, tab: 'bench' }
    const before = JSON.stringify(state)
    const { hard } = intent(q)
    expect(results(state), q).toEqual([])
    const options = candidatesMissingOne(state, hard, results)
    const near = relatedConditions(state, hard, results).map(({ r }) => r.id)
    expect(JSON.stringify(state)).toBe(before)
    return { options, near }
  }
  it('只预览仍符合目标任务的记录，不建议删掉任务、领域或指定条目', () => {
    for (const [q, task, first] of [
      ['想用印尼语评测美国史', 'us-history', 'us-history'],
      ['必须离线测 Web Fetch 成功率', 'page-fetch', 'trace-fetch'],
      ['Benchmark live Web Fetch, offline only', 'page-fetch', 'trace-fetch'],
      ['我想用中文测美国法多轮咨询', 'consultation', 'dlawbench'],
      ['I need US law consultations in Chinese', 'consultation', 'dlawbench'],
      ['把同一个中文网页的表格公式代码都抽出来', 'page-tfc-same', 'webmainbench'],
      ['想测车机在实车里能不能把空调打开，必须要有 CAN 总线记录', 'car-ac', 'ivista-voice-control'],
    ]) {
      const { options, near } = suggest(q)
      expect(options.length, q).toBeGreaterThan(0)
      expect(options[0].items[0].id, q).toBe(first)
      for (const { k, items } of options) {
        expect(['tasks', 'domains', 'named', 'picked']).not.toContain(k)
        expect(
          items.every((r) => r.tasks.includes(task)),
          q,
        ).toBe(true)
      }
      expect(
        near.every((id) => byId.get(id).tasks.includes(task)),
        q,
      ).toBe(true)
    }
  })
  it('手选与输入的任务共用规则，未识别的任务不以其余条件推断候选', () => {
    const { options } = suggest('', { tasks: ['page-fetch'], access: ['offline'] })
    expect(options.map(({ type, k }) => [type, k])).toEqual([['drop', 'access']])
    for (const q of ['量子退火，必须离线', 'Benchmark quantum annealing, must work offline'])
      expect(suggest(q), q).toEqual({ options: [], near: [] })
    const named = suggest('BrowseComp，必须离线')
    expect(named.options.map(({ k }) => k)).not.toContain('named')
    expect(named.options.every(({ items }) => items.every((r) => r.id === 'browsecomp'))).toBe(true)
  })
})

describe('条件作用范围与偏好', () => {
  it('保留同时出现的不同强度条件，取消优先级不会放开硬条件', () => {
    for (const q of [
      '网页解析，必须自测，最好能离线',
      'Web page parsing, I need to run it myself and preferably offline',
    ]) {
      const spec = intent(q)
      expect(spec.hard.access, q).toEqual(['self'])
      expect(spec.pref.access, q).toEqual(['offline'])
      expect(preferenceKey(spec, 'access')).toBe('pref-access')
      expect(ids(q, { skip: ['pref-access'] })).toEqual(filtered({ tasks: ['page-read'], access: ['self'] }))
      expect(ids(q, { skip: ['access'] })).toEqual(filtered({ tasks: ['page-read'] }))
      expect(ids(q, { filters: { access: ['offline'] } })).toEqual(
        filtered({ tasks: ['page-read'], access: ['self', 'offline'] }),
      )
    }
  })
  it('不把句末偏好当硬条件，仍尊重明确的必须字样', () => {
    for (const q of [
      '网页解析，离线能跑就更好',
      '网页解析，能离线最好',
      'HTML extraction, offline if possible',
      'Page extraction, offline would be great',
      'Web page extraction, would be nice if it worked offline',
    ]) {
      expect(intent(q).pref, q).toEqual({ access: ['offline'] })
      expect(ids(q), q).toEqual(ids('网页解析'))
    }
    expect(intent('HTML extraction, must work offline if possible').hard.access).toEqual(['offline'])
    expect(intent('评测财报，偏向美国团队，但不强求').pref.country).toEqual(['US'])
  })
  it('排除项按具体任务、发布地和语言过滤', () => {
    const other = '不要法律和金融，其他专业领域有哪些'
    expect(intent(other).hard.exclude).toEqual(['tasks:law', 'tasks:finance'])
    expect(ids(other)).toEqual(
      filtered({ domains: ['industry'] }).filter((id) =>
        byId.get(id).tasks.every((t) => !['law', 'finance'].includes(t)),
      ),
    )
    for (const q of [
      '合同审查，不要中国团队',
      'I need contract review benchmarks, no Chinese teams please',
    ]) {
      expect(intent(q).hard.exclude).toEqual(['country:CN'])
      expect(ids(q)).toEqual(['contractnli', 'cuad', 'lexglue'])
    }
    expect(intent('我想评估合同审查，不要诉讼预测').hard.exclude).toEqual(['tasks:judgment'])
    expect(intent('网页解析，不要英文').hard.exclude).toEqual(['langs:en'])
  })
  it('无记录的任务加已知条件，保留待核对的任务，避免误报全领域匹配', () => {
    for (const q of ['我想测量子退火，必须离线', 'Benchmark quantum annealing, must work offline']) {
      expect(intent(q).hard.pending[0]).toMatch(/量子退火|quantum annealing/i)
      expect(intent(q).hard.access).toEqual(['offline'])
      expect(ids(q)).toEqual([])
    }
  })
  it('并列否定不把后半句反转为必须使用模型裁判', () => {
    const expected = filtered({ tasks: ['page-read'], access: ['offline'], runtime: ['rules'] })
    expect(expected.length).toBeGreaterThan(0)
    for (const q of [
      '网页解析，禁用联网和大模型裁判',
      '网页解析不依赖网络和大模型裁判',
      '网页解析，不能联网或用模型打分',
      '网页解析，不能使用网络，也不能让大模型判分',
      '我不想用模型裁判，也不能联网，想测网页解析',
      '离线抽取HTML，不要用模型当裁判',
      'No internet access or LLM judge for web extraction',
      'Test web page parsing without a network connection or an LLM judge',
      'Test HTML extraction with neither internet access nor an LLM judge',
      'Webpage extraction, no network and no AI judge',
      'No LLM-as-a-judge or internet connection for web page extraction',
    ]) {
      expect(intent(q).hard, q).toEqual({ access: ['offline'], runtime: ['rules'], tasks: ['page-read'] })
      expect(ids(q), q).toEqual(expected)
    }
  })
  it('金额上限与未核实的付费 API 限制分别处理', () => {
    expect(intent('网页解析，预算不超过10美元').hard.budget).toEqual(['run:USD:lte:10'])
    for (const q of ['网页解析，不能调用付费 API', 'Web page reading, no paid APIs']) {
      expect(intent(q).hard.pending, q).toHaveLength(1)
      expect(ids(q)).toEqual([])
    }
  })
})

describe('资料与许可不能跨分区推断', () => {
  it('三项材料必须同时有依据，允许同一路径下的共享评分工具', () => {
    for (const q of [
      '网页读取，必须提供题目、答案和评分脚本',
      'I need web page parsing with questions, answers and a grading script',
    ]) {
      const expected = [
        'article-extraction',
        'lexbench-web-fetch',
        'obscura-render',
        'page2ai',
        'scraping-bench',
        'scraping-hydration',
        'stagehand-frames',
        'thunderbit-dynamic',
        'web-extraction-eval',
        'webmainbench',
      ]
      expect(intent(q).hard.available, q).toEqual(['questions', 'answers', 'scorer'])
      expect(ids(q)).toEqual(expected)
      expect(ids('网页解析，必须提供题目', { filters: { available: ['answers', 'scorer'] } })).toEqual(
        expected,
      )
    }
    expect(ids('WebMainBench，有参考答案和评分器')).toEqual(['webmainbench'])
    const r = {
      availability: [{ questions: 'open' }, { answers: 'open' }, { scorer: 'open', code: 'open' }],
      paths: [{ rows: [0, 1, 2] }],
    }
    expect(openMaterials(r, ['questions', 'answers', 'scorer'])).toBe(false)
    expect(usageMatches(r, { available: ['questions'] }, { available: ['answers'] })).toBe(false)
    r.availability[0].answers = 'open'
    expect(openMaterials(r, ['questions', 'answers', 'scorer', 'code'])).toBe(true)
    r.paths = [{ rows: [0] }, { rows: [2] }]
    expect(usageMatches(r, { available: ['questions', 'answers'] }, { available: ['code'] })).toBe(false)
  })
  it('公开代码与代码许可是两项证据，均不可代替数据许可', () => {
    for (const [, task, zh, en] of requests) {
      for (const q of [zh + '，得提供开源的评分脚本', en + ', with an open-source scoring script']) {
        expect(intent(q).hard, q).toEqual({ tasks: [task], available: ['scorer'], documented: ['openCode'] })
        expect(ids(q), q).toEqual(
          filtered({ tasks: [task], available: ['scorer'], documented: ['openCode'] }),
        )
      }
    }
    for (const q of ['网页解析，开源的评测代码', 'HTML parsing, I need open-source code']) {
      expect(intent(q).hard, q).toMatchObject({ documented: ['openCode'], available: ['code'] })
    }
    const p = { rows: [0], repository: { name: 'MIT', url: 'https://example.org/license' } }
    const r = { availability: [{ code: 'open' }] }
    expect(hasEvidence(p, 'openCode', r)).toBe(true)
    expect(hasEvidence({ ...p, repository: { name: 'MIT' } }, 'openCode', r)).toBe(false)
    expect(hasEvidence({ ...p, repository: { ...p.repository, name: 'unknown' } }, 'openCode', r)).toBe(false)
    expect(hasEvidence(p, 'openCode', { availability: [{ code: 'closed' }] })).toBe(false)
    expect(hasEvidence(p, 'license', r)).toBe(false)
  })
  it('未知国家或语种必须有说明和来源，不能满足指定值', () => {
    for (const [id, field, source] of [
      ['law-citation-cn', 'countryNote', 'countryUrl'],
      ['readerlm-eval', 'languageNote', 'languageUrl'],
    ]) {
      const r = byId.get(id)
      for (const key of [field, source])
        expect(() => checkRecord({ ...r, [key]: undefined }, byId, true)).toThrow()
    }
    expect(ids('HTML→JSON')).toEqual(['readerlm-eval'])
    expect(ids('只要中文，网页转JSON')).toEqual([])
    expect(ids('法律引注幻觉，中国团队')).toEqual([])
    expect(ids('法律幻觉，只看中国场景，必须能离线')).toEqual(['law-citation-cn'])
    expect(ids('I want an offline benchmark for legal citation hallucinations in mainland China')).toEqual([
      'law-citation-cn',
    ])
    expect(ids('金融幻觉，必须新加坡团队，美国本土')).toEqual(['faith-finance'])
  })
})

describe('口语表达中的测量边界', () => {
  it('语音唤醒与实车动作分别核对，模拟器必须由用户接受', () => {
    for (const q of ['语音唤醒必须真车实测', 'Test in-car wake words, no simulator'])
      expect(ids(q), q).toEqual(['ivista-wake'])
    for (const q of [
      '我得看车窗在真车上到底降没降',
      '想测车机在实车里能不能把空调打开',
      '不能只用模拟器，要实车开窗',
      'I need to measure physical window movement on a real car, not a simulator.',
      'I want to see if the windows are rolling down in a real car',
      'Can I test on-board air conditioning in an actual vehicle?',
    ]) {
      expect(intent(q).hard.runtime, q).toContain('vehicle')
      expect(ids(q), q).toContain('ivista-voice-control')
      expect(ids(q), q).not.toContain('car-bench')
      expect(ids(q, { skip: ['runtime'] }), q).toContain('car-bench')
    }
    for (const q of ['不用真车，测车载空调', '测车载空调，不用真车']) expect(ids(q), q).toEqual(['car-bench'])
    expect(ids('Simulated car control is fine, real car not required')).toEqual([
      'car-bench',
      'mb-agent-comfort',
    ])
  })
  it('录音质量、降噪、误唤醒、人群和联合覆盖条件不得由相邻任务顶替', () => {
    for (const q of [
      '车机误唤醒率',
      '测一下小孩声音能不能唤醒车机',
      '我想测车载麦克风录音质量',
      'in car microphone noise suppression',
      '我想测试驾驶员监控，分心和疲劳都要覆盖',
      'I need driver monitoring for both drowsiness and distraction',
      'False wake-up rate of in-car voice assistants',
      'Test in-car wake words for children’s voices',
    ]) {
      expect(intent(q).hard.pending, q).toBeDefined()
      expect(ids(q), q).toEqual([])
    }
    expect(ids('企业产品车内打电话驾驶分心，必须能商用')).toEqual([])
  })
  it('区分工具被测、厂商采用和分项还原', () => {
    expect(ids('第三方Jina Reader 网页解析')).toEqual(['scraping-bench'])
    expect(ids('Firecrawl web extraction, vendor reports only')).toEqual([])
    expect(intent('想评估 ReadPage 拿到 Markdown 后表格会不会乱掉').hard.tasks).toEqual(['page-table'])
    expect(
      intent('I need a benchmark to extract the body from a page; ideally it should run locally').hard.tasks,
    ).toEqual(['page-body'])
  })
  it('按指定语言分别核实各类网页结构及同页交集', () => {
    const web = byId.get('webmainbench')
    for (const [task, count, langs] of [
      ['page-tfc-same', 3, ['en']],
      ['page-tf-same', 84, ['en', 'zh', 'ru']],
      ['page-tc-same', 37, ['en', 'zh', 'de', 'pl']],
      ['page-fc-same', 16, ['en']],
    ]) {
      const scope = web.paths.find((p) => p.task === task)
      expect(scope.volume.count).toBe(count)
      expect([...scope.langs].sort()).toEqual(langs.sort())
    }
    for (const q of [
      '表格、公式和代码块要在同一页，中文',
      'Tables, formulas and code blocks on the same Chinese page',
      '中文网页解析，表格公式代码块必须同页',
      'Check formulas and code blocks on one German web page',
    ]) {
      expect(intent(q).hard.tasks[0], q).toMatch(/-same$/)
      expect(ids(q), q).toEqual([])
    }
    for (const q of [
      '中文网页里要有表格、公式和代码块，不要求同页',
      '英文同页表格、公式和代码块',
      'Can it preserve tables and formulas on the same Chinese page?',
      'ReadPage should keep tables and code blocks in one Polish HTML page',
    ])
      expect(ids(q), q).toEqual(['webmainbench'])
    expect(ids('表格、公式和代码块要在同一页', { filters: { langs: ['zh'] } })).toEqual([])
    expect(ids('Table and formula extraction on the same page, must work in English and Chinese')).toEqual([
      'webmainbench',
    ])
    for (const q of [
      'Web pages with tables and code blocks and formulas on the same page, must work in English and Chinese',
      '同页表格、公式和代码块，必须提供中文和英文',
    ]) {
      expect(intent(q).hard.langs, q).toEqual(['both'])
      expect(ids(q), q).toEqual([])
    }
  })
  it('翻译能力、语音翻译和译制版本分开', () => {
    expect(ids('English to Chinese translation')).toEqual(['flores-200'])
    expect(ids('语音翻译')).toEqual(['mustc'])
    expect(ids('speech translation')).toEqual(['mustc'])
    expect(ids('中文翻译版，美国团队发布')).toEqual(['mmlu-zh'])
  })
})

describe('短句与真实使用条件', () => {
  it('保留只有筛选条件的问法并识别必须同时具备的材料', () => {
    for (const [q, filters] of [
      ['美国团队发布的英文版', { country: ['US'], langs: ['en'] }],
      ['only English tasks from a US group', { country: ['US'], langs: ['en'] }],
      ['Chinese language, from the US', { country: ['US'], langs: ['zh'] }],
      ['哪些英文 benchmark 有数据有代码', { available: ['questions', 'code'], langs: ['en'] }],
      ['有什么不用联网就能测的', { access: ['offline'] }],
      [
        'Chinese open source benchmarks for self-evaluation',
        { langs: ['zh'], documented: ['openCode'], access: ['self'] },
      ],
      [
        'Open-source code and a scorer are a must',
        { available: ['code', 'scorer'], documented: ['openCode'] },
      ],
      ['找能够离线跑的，必须有数据和代码', { access: ['offline'], available: ['questions', 'code'] }],
      ['有更新的中文评测', { langs: ['zh'], proof: ['revision'] }],
    ]) {
      expect(ids(q), q).toEqual(filtered(filters))
      expect(ids(q).length, q).toBeGreaterThan(0)
    }
  })
  it('实车触控响应可核对空调页面计时，触控精度仍无直接依据', () => {
    for (const q of ['想评测车机屏幕的触控延迟，需要中国本土场景', 'In-car touchscreen response time']) {
      expect(intent(q).hard.tasks, q).toEqual(['car-touch-time'])
      expect(ids(q), q).toEqual(['cicap-touch-ac'])
    }
  })
  it('未知任务或没有资料支持的子任务不回退到宽领域或只应用语言条件', () => {
    for (const q of [
      '量子退火，必须离线',
      'Neutrino oscillation, must work offline',
      '太空旅游的，优先美国团队',
      'Any benchmarks in English for RNA folding?',
      '区块链智能合约审计，必须中文',
      'Smart contract reviews, English only',
      '想评测车机屏幕的触控精度，需要中国本土场景',
      'In-car touch accuracy',
      'Web Fetch retry success rate',
      '想看网页抓取被限流时的重试成功率',
      '在安卓手机上调用 ReadPage 解析网页，不要联网',
      'I need webpage extraction running on iOS',
    ]) {
      expect(intent(q).hard.pending, q).toBeDefined()
      expect(ids(q), q).toEqual([])
    }
    expect(intent('没有标注的网页排序，想评召回').hard.available).toBeUndefined()
    expect(intent('没有标注的网页排序，想评召回').rankingBlock).toBe('labels')
    expect(ids('评测驾驶员状态，能不能检测疲劳？')).toEqual(['fatigueview'])
  })
  it('不需要商用权限与明确筛选许可限制分开处理', () => {
    for (const q of [
      '合同审查，不做商业用途，纯研究',
      '合同评测，不需要允许商用',
      'Contract review, no commercial rights needed',
      "We don't need a commercial license, I need contract review",
    ]) {
      expect(intent(q).hard.license, q).toBeUndefined()
      expect(ids(q), q).toEqual(ids('合同审查'))
    }
    for (const q of [
      '合同审查，仅限非商业用途',
      'Contract review, for non-commercial academic research only',
    ]) {
      expect(intent(q).hard.license, q).toEqual(['research'])
      expect(ids(q), q).toEqual(['zhifa-bench'])
    }
    expect(ids('合同审查，必须可商用')).toEqual(['contractnli'])
  })
  it('专业知识不借用财报计算的代码、语言或授权', () => {
    expect(ids('我想测金融专业知识')).toEqual(['cfinbench', 'fineval'])
    expect(ids('I need to test financial knowledge in Chinese')).toEqual(['cfinbench', 'fineval'])
    expect(ids('评测金融知识的，开源且可商用，必须离线')).toEqual([])
  })
  it('按日历月回溯，日期精度不足以判断边界时不冒充符合', () => {
    const revisionWindows = (date) => revisionsAsOf(date, '2026-12-17')
    expect(revisionsAsOf(catalogDate)).toContain('month')
    expect(revisionsAsOf('2026-11-17', '2026-12-18')).not.toContain('month')
    expect(revisionsAsOf('2026-11-18', '2026-12-18')).toContain('month')
    expect(revisionsAsOf('2024-02-28', '2024-03-31')).not.toContain('month')
    expect(revisionsAsOf('2024-02-29', '2024-03-31')).toContain('month')
    expect(revisionsAsOf('2025-02-28', '2025-03-31')).toContain('month')
    expect(revisionWindows('2026-06')).not.toContain('half')
    expect(revisionWindows('2026-06-17')).toContain('half')
    expect(revisionWindows('2026-07')).toContain('half')
    expect(revisionWindows('2026-11-17')).toContain('month')
    expect(revisionWindows('2025-12')).not.toContain('year')
    expect(revisionWindows('2025-12-17')).toEqual(['year'])
    expect(revisionWindows('2025-12-16')).toEqual(['older'])
    expect(revisionWindows('2026-12-18')).toEqual([])
    for (const [key, zh, en] of [
      ['month', '近一个月实质更新', 'revised during the past month'],
      ['quarter', '近三个月有更新', 'updated in the past 3 months'],
      ['half', '最近半年有更新', 'revised within the last six months'],
    ]) {
      for (const q of [zh, en]) {
        expect(intent(q).hard.revisionWindow, q).toEqual([key])
        expect(ids(q), q).toEqual(filtered({ revisionWindow: [key] }))
        expect(ids(q).length, q).toBeGreaterThan(0)
      }
    }
    expect(ids('最近半年有更新的法律评测')).toEqual(filtered({ tasks: ['law'], revisionWindow: ['half'] }))
  })
  it('按实质更新和按评测报告时间分别命中，可与现有条件交叉', () => {
    const revised = ids('近一年有实质更新'),
      reported = ids('近一年采用记录')
    expect(revised).toEqual(ids('Which benchmarks were updated in the past twelve months?'))
    expect(reported).toEqual(ids('evaluation reports from the past year'))
    expect(revised).toContain('sea-helm')
    expect(reported).not.toContain('sea-helm')
    expect(reported).toContain('browsecomp-zh')
    expect(revised).not.toContain('browsecomp-zh')
    expect(ids('近一年有更新的基准', { filters: { recency: ['year'] } })).toEqual(
      revised.filter((id) => reported.includes(id)),
    )
    expect(ids('优先近一年有实质更新的法律基准')).toEqual(ids('法律'))
    expect(ids('最近一年有更新的金融评测')).toEqual(
      filtered({ tasks: ['finance'], revisionWindow: ['year'] }),
    )
  })
})
