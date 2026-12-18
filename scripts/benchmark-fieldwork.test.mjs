import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { byId, results, intent, recordKind, countUses } from '../public/benchmark-explorer/catalog.js'
import { ictSheets } from '../public/benchmark-explorer/ict.js'
import reports from '../public/benchmark-explorer/field-reports.js'
import { reruns, renderDate, renderData } from '../public/benchmark-explorer/render-check.js'

const get = (id) => byId.get(id)
const ids = (q, tab = 'all') => results({ q, tab }).map((r) => r.id)
const primary = (q) => ids(q, 'bench')
describe('Vehicle execution, equipment and sources', () => {
  it('keeps each PCauto subscore within its denominator and phone controls separate', () => {
    expect(ictSheets).toHaveLength(4)
    for (const row of ictSheets) {
      expect(row.total).toBe(row.ordinary + row.recognition + row.conversation)
      expect(row.ordinary).toBeLessThanOrEqual(14)
      expect(row.recognition).toBeLessThanOrEqual(9)
      expect(row.conversation).toBeLessThanOrEqual(12)
      expect(row.total).toBeLessThanOrEqual(35)
      expect(row.url).toMatch(/^https:\/\/m\.pcauto\.com\.cn\/ict\/ranking\/detail\/\d+$/)
    }
    expect(ictSheets.find((r) => r.name.includes('P7'))).toMatchObject({
      total: 30,
      temperature: 2,
      window: 2,
      phone: 1,
    })
    expect(ictSheets.find((r) => r.name.includes('Mondeo'))).toMatchObject({ window: 0 })
    const r = get('ict300-voice')
    expect(r.uses).toHaveLength(6)
    expect(r.uses.every((u) => u.kind === 'third' && u.benchmarkVersion === r.version)).toBe(true)
    expect(r.uses.find((u) => u.name.includes('T03')).note[0]).toContain('未执行')
    expect(countUses(r)).toBe(0)
    expect(get('ict300-voice-board').boardType).toContain('official')
  })
  it('does not inherit scores, prompt coverage or equipment from a parent suite', () => {
    const suite = get('euro-ncap-controls')
    expect(suite.uses).toHaveLength(13)
    expect(new Set(suite.uses.map((u) => u.url)).size).toBe(13)
    expect(suite.uses.every((u) => u.kind === 'third' && !u.benchmarkVersion)).toBe(true)
    for (const child of [get('sd203-voice'), get('sd203-manual')]) {
      expect(child.parent).toBe(suite.id)
      expect(child.uses).toHaveLength(0)
      expect(child.adoptionReview.url).toMatch(/euroncap\.com/)
      expect(child.runtime).toContain('vehicle')
    }
    expect(get('sd203-manual').runtime).not.toContain('voiceCommand')
    expect(get('sd203-voice').langs).toHaveLength(7)
    expect(get('sd203-voice').langs).not.toContain('ca')
    expect(get('sd203-voice').tasks).not.toContain('car-window')
    expect(primary('SD 203 v1.2')).toEqual([])
    expect(primary('SD 203 v1.1')).toContain('sd203-voice')
    expect(primary('Euro NCAP manual climate controls')).toEqual(['sd203-manual'])
    expect(primary('比利时团队发布的车机语音导航')).toEqual(['sd203-voice'])
    expect(primary('测试加泰罗尼亚语的车机语音导航')).toEqual([])
  })
  it('distinguishes owner notes, static road tests and versioned protocols', () => {
    expect(reports.filter((r) => r.staticReport)).toHaveLength(6)
    for (const x of reports) {
      const r = get(x.id)
      expect(recordKind(r)).toBe('board')
      expect(r.boardType).toContain('third')
      expect(r.boardType.includes('static')).toBe(!!r.staticReport)
      expect(r.access).toContain('reference')
      expect(r.runtime).toContain('vehicle')
    }
    const xcx = get('xcx-ic-test')
    expect(xcx.uses).toHaveLength(2)
    expect(xcx.uses.every((u) => u.benchmarkVersion === xcx.version && u.date >= xcx.released)).toBe(true)
    expect(get('xcx-four-2021').updated).toBe('2021-10-08')
    expect(get('xcx-four-2021').parent).toBeFalsy()
    expect(get('tesla-owner-controls').paths[0].volume.count).toBe(172)
    expect(primary('车机有哪些车主实测记录')).toEqual([])
  })
  it.each([
    ['车机有哪些车主实测记录', 'tesla-owner-controls'],
    ['Vehicle voice control owner feedback only', 'tesla-owner-controls'],
    ['我想看车主实测，能开手套箱吗', 'tesla-owner-controls'],
    ['车里后排跟主驾调温', 'xcx-four-2021'],
    ['I want the back seat to copy the front seat climate setting', 'xcx-four-2021'],
    ['我要测主驾调温', 'motortrend-outback-2026'],
    ['车机同时开窗启动空调', 'autohome-cockpit-2026'],
    ['太平洋汽车语音交互榜', 'ict300-voice-board'],
  ])('returns the report for %s', (q, id) => expect(ids(q)).toEqual([id]))
  it.each([
    '车载语音开手套箱，不要车主反馈',
    'show me field tests of voice commands to open the glove box',
    '车机一次调风量和座椅加热',
    '车控执行按键响应延迟',
    '测试实车车控要有 CAN 信号回传',
    'I need to measure the actual cabin temperature after an in-car voice command',
    '实车语音调温，要测真实车内温度',
    '必须实车验证工具参数',
    '车机里我想测试语音导航，必须离线',
  ])('leaves unsupported evidence requirements unresolved for %s', (q) => expect(ids(q)).toEqual([]))
  it('keeps simulation, voice, hardware, and soft preferences separate', () => {
    expect(get('mb-agent-comfort').paths[0].volume.count).toBe(15)
    expect(get('mb-agent-comfort').runtime).toContain('simulation')
    expect(get('mb-agent-comfort').runtime).not.toContain('vehicle')
    expect(get('mb-agent-comfort').license).toEqual(['unverified'])
    expect(primary('座舱工具调用').sort()).toEqual(['car-bench', 'mb-agent-comfort'])
    expect(primary('只要模拟调温，不用检查真实车内温度').sort()).toEqual(['car-bench', 'mb-agent-comfort'])
    expect(primary('Set the car temperature, no need to measure actual cabin temperature')).toContain(
      'mb-agent-comfort',
    )
    expect(primary('有没有实车语音控车的评测')).not.toContain('mb-agent-comfort')
    expect(intent('A multi-turn in-car navigation dialogue').hard.alsoTasks || []).not.toContain(
      'car-voice-call',
    )
    expect(ids('有没有实车调温的媒体实测')).not.toContain('tesla-owner-controls')
    expect(ids('I need car voice test results for setting the temperature, not owner reports')).not.toContain(
      'tesla-owner-controls',
    )
  })
})
describe('Controlled browser fixtures', () => {
  it('backs both detail panels with the recorded paired run', () => {
    const report = JSON.parse(
      readFileSync(new URL('../public/benchmark-explorer/' + renderData, import.meta.url)),
    )
    expect(report.checkedAt.slice(0, 10)).toBe(renderDate)
    expect(report.hydration).toHaveLength(6)
    expect(new Set(report.hydration.map((x) => x.taskId)).size).toBe(6)
    for (const [i, type] of ['client-mount', 'hydration'].entries()) {
      const cases = report.hydration.filter((x) => x.render === type)
      expect(cases).toHaveLength(3)
      const expected = [0, 0, 0, 0]
      for (const c of cases) {
        expect(c.disabled.visible).toBe(0)
        expect(c.enabled.ready).toBe(0)
        expect(c.enabled.visible).toBe(c.targetCount)
        expected[0] += c.disabled.visible
        expected[1] += c.enabled.ready
        expected[2] += c.enabled.visible
        expected[3] += c.targetCount
      }
      expect(reruns['scraping-hydration'].rows[i].slice(1)).toEqual(expected)
    }
    const { enabled, disabled, apiRecords } = report.catalog
    expect(enabled.fieldsMatched).toBe(apiRecords * 5)
    expect(enabled.dataRequests).toBe(1)
    expect(reruns['thunderbit-dynamic'].rows[0].slice(1)).toEqual([
      disabled.visible,
      enabled.ready,
      enabled.visible,
      apiRecords,
    ])
    for (const id of Object.keys(reruns)) expect(get(id).access).toContain('offline')
  })
  it('intersects a live-site requirement with the requested rendering mechanism', () => {
    expect(primary('查线上网页水合 Next.js，真网站才行')).toEqual([])
    expect(primary('Can I test a live website that needs Next.js hydration?')).toEqual([])
    expect(primary('我想测试不用公网网站的 Next.js 水合网页解析')).toEqual(['scraping-hydration'])
    expect(primary('网页解析需要动态 js 渲染，最好是线上网站')).toContain('web-extraction-eval')
    expect(primary('网页解析需要动态 js 渲染，必须是线上网站')).not.toContain('web-extraction-eval')
    expect(primary('网页解析需要动态 js 渲染，必须是线上网站')).toContain('lexbench-web-fetch')
  })
  it.each([
    ['检查视口触发加载和 DOM 更新', 'obscura-render'],
    ['read values after the route changes in a SPA', 'obscura-render'],
    ['如何测试 DOM 变化后的网页解析', 'obscura-render'],
    ['I want to test fetching a local page after a React mount and Next.js hydration', 'scraping-hydration'],
    ['美国团队动态网页接口和 DOM 对比', 'thunderbit-dynamic'],
    ['测能点加载更多的网页抓取', 'web-extraction-eval'],
    ['解析页面里的跨域 iframe', 'stagehand-frames'],
  ])('separates interaction patterns in %s', (q, id) => expect(primary(q)).toEqual([id]))
})
