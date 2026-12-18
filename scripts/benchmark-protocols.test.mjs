import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  atDecember17Review,
  byId,
  results,
  recordKind,
  intent,
} from '../public/benchmark-explorer/catalog.js'
import { eligiblePaths, usageMatches } from '../public/benchmark-explorer/conditions.js'
import vehicles from '../public/benchmark-explorer/vehicle-protocols.js'
import pages, {
  dynamicCases,
  matchingCases,
  loadingReview,
  isCaseSubset,
} from '../public/benchmark-explorer/dynamic-pages.js'
import { checkRecord } from './benchmark-editor.mjs'
import { statusIds, termsIds, extracts, reviewDate } from './benchmark-recheck.mjs'

const get = (id) => byId.get(id)
const ids = (q, filters = {}) =>
  results({ tab: 'bench', q, filters })
    .map((x) => x.id)
    .sort()
const counts = (items, key) =>
  Object.fromEntries(Object.entries(Object.groupBy(items, key)).map(([tag, group]) => [tag, group.length]))
const language = (langs) => ({ langs: [langs] })
const task = (t) => ({ tasks: [t] })
const lex = get('lexbench-web-fetch')

describe('2026-12-17 evidence cohort', () => {
  it('counts original IDs before the IVISTA reclassification and keeps joint publishers', () => {
    const all = new Set([...statusIds, ...termsIds])
    expect(all.size).toBe(131)
    expect(statusIds.filter((id) => termsIds.includes(id))).toHaveLength(14)
    for (const [set, size, cn, us, shared] of [
      [statusIds, 40, 16, 18, 2],
      [termsIds, 105, 40, 43, 3],
    ]) {
      expect(set.length).toBe(size)
      expect(new Set(set).size).toBe(size)
      const countries = set.map((id) => get(id).country)
      expect(countries.filter((c) => c.includes('CN'))).toHaveLength(cn)
      expect(countries.filter((c) => c.includes('US'))).toHaveLength(us)
      expect(countries.filter((c) => c.includes('CN') && c.includes('US'))).toHaveLength(shared)
    }
    expect([...all].filter((id) => get(id).country.some((c) => ['US', 'CN'].includes(c)))).toHaveLength(100)
    expect(termsIds).toContain('ivista-wake')
    expect(get('ivista-wake').parent).toBe('ivista-cabin')
    expect(recordKind(get('ivista-wake'))).toBe('edition')
  })
  it('keeps unresolved materials out of the commercial count', () => {
    const policies = termsIds.map((id) => {
      const checks = get(id)
        .paths.map((p) => p.license)
        .filter(Boolean)
      expect(checks.length, id).toBeGreaterThan(0)
      expect(new Set(checks.map((x) => x.policy)).size, id).toBe(1)
      for (const l of checks) {
        expect(l.checked, id).toBe(reviewDate)
        expect(l.url, id).toMatch(/^https:\/\//)
        expect(l.note.filter(Boolean), id).toHaveLength(2)
      }
      return checks[0].policy
    })
    expect(counts(policies, (v) => v)).toEqual({
      upstream: 49,
      unverified: 23,
      mixed: 17,
      research: 8,
      declared: 6,
      commercial: 2,
    })
    expect(termsIds.filter((_, i) => policies[i] === 'commercial').sort()).toEqual([
      'scraping-bench',
      'socialiqa',
    ])
    for (const id of termsIds.filter((_, i) => policies[i] !== 'commercial')) {
      expect(usageMatches(get(id), { license: ['commercial'] }), id).toBe(false)
    }
  })
  it('requires direct bilingual evidence before resolving a maintenance flag', () => {
    const checks = statusIds.map(atDecember17Review)
    for (const r of checks) {
      expect(r.reviewedOn, r.id).toBe(reviewDate)
      expect(r.inspection.checked, r.id).toBe(reviewDate)
      expect(r.inspection.url, r.id).toMatch(/^https:\/\//)
      expect(r.inspection.note.filter(Boolean), r.id).toHaveLength(2)
      expect(r.updated, r.id).not.toBe(reviewDate)
    }
    expect(
      checks
        .filter((x) => x.status === 'active')
        .map((x) => x.id)
        .sort(),
    ).toEqual(['law-citation-cn', 'wenetspeech'])
    expect(checks.filter((x) => x.status === 'fixed').map((x) => x.id)).toEqual(['q-bench'])
    expect(
      counts(
        checks.filter((x) => x.status === 'review'),
        (x) => x.inspection.kind,
      ),
    ).toEqual({ access: 13, conflict: 14, files: 3, service: 3, time: 2, errata: 2 })
  })
  it('reproduces the two public CSV extracts', () => {
    expect(extracts().map((r) => r.rows)).toEqual([40, 115])
    for (const file of extracts()) expect(readFileSync(file.path, 'utf8')).toBe(file.content)
  })
})

describe('Protocol boundaries and search', () => {
  it('distinguishes an unavailable vehicle from unconstrained hardware', () => {
    for (const q of [
      '没有实车，想在模拟器里测车控',
      '测车控，没有真车可用',
      '测仿真车控',
      '只看仿真车内控制',
      '没有车可以测车窗吗',
      "I don't have a real vehicle, can I benchmark car controls?",
      'Does car control work without a real car?',
    ]) {
      expect(intent(q).hard.runtime, q).toEqual(['simulation'])
      expect(ids(q), q).toEqual(['car-bench', 'mb-agent-comfort'])
    }
    // Simulated function calls cannot establish voice-triggered actuation.
    expect(ids('Car voice control without a real car')).toEqual([])
    expect(ids('测试语音控车，但没有实车')).toEqual([])
    for (const q of [
      '车控，实车或模拟器都行',
      '实车或仿真车都可以的车控执行',
      '测车控，不要求实车',
      'Car controls, real car optional',
      'Car controls with either a real car or a simulator',
      'Car control simulation or a real vehicle',
    ]) {
      expect(intent(q).hard.runtime, q).toBeUndefined()
      expect(ids(q), q).toEqual(ids('车控执行'))
    }
    expect(ids('I need a benchmark for executing in-car commands on an actual vehicle')).toEqual(
      ids('实车车控执行'),
    )
    expect(ids('请排除模拟或仿真车控，要求实车执行')).toEqual(ids('实车车控执行'))
  })
  it('respects command channel exclusions without dropping the requested task', () => {
    for (const q of [
      '实车车控执行，语音不考虑',
      '实车车控执行，排除语音',
      'Real vehicle control, voice commands excluded',
    ]) {
      expect(ids(q), q).toEqual(['cicap-key', 'cicap-lock', 'cicap-remote', 'ivista-remote'])
    }
    for (const q of ['实车车控执行，不接受通过手机操作', 'Real vehicle control without using a smartphone']) {
      expect(ids(q), q).toEqual(['cicap-multimodal', 'ict300-voice', 'ivista-voice-control'])
    }
    expect(ids('不要语音唤醒，只看语音控车执行')).toEqual(['ict300-voice', 'ivista-voice-control'])
    expect(ids('车载语音助手，不要语音唤醒，只看实际执行')).toEqual(['ict300-voice', 'ivista-voice-control'])
    expect(ids('想测驾驶员疲劳，不要车控执行')).toEqual(['fatigueview'])
    expect(ids('Driver fatigue detection without car control')).toEqual(['fatigueview'])
    expect(ids('测驾驶员状态，车控不考虑')).toEqual(ids('测驾驶员状态'))
  })
  it('keeps static HTML inputs out of rendered sites and remote fetch tests', () => {
    const saved = ['article-extraction', 'page2ai', 'readerlm-eval', 'webmainbench']
    expect(ids('ReadPage on static HTML without JavaScript')).toEqual(saved)
    expect(ids('ReadPage on static HTML')).toEqual(saved)
    expect(ids('解析保存好的 HTML')).toEqual(saved)
    expect(ids('提取保存的 HTML 的正文')).toEqual(['article-extraction', 'readerlm-eval', 'webmainbench'])
    expect(ids('只给静态 HTML，想测读页转 Markdown')).toEqual(['page2ai', 'readerlm-eval', 'webmainbench'])
    expect(ids('HTML content extraction without a network')).toEqual(ids('HTML extraction without a network'))
  })
  it('keeps JS-free retrieval distinct from a browser-free test installation', () => {
    expect(ids('动态 Web 页面解析')).toEqual(ids('动态网页解析'))
    expect(ids('复杂动态Web网页解析')).toEqual([
      'lexbench-web-fetch',
      'obscura-render',
      'scraping-hydration',
      'stagehand-frames',
      'web-extraction-eval',
    ])
    for (const q of [
      'ReadPage on dynamic pages without executing JavaScript',
      'ReadPage with JavaScript disabled',
      '网页解析，JS禁用',
      '只用 HTTP 解析动态页面',
    ]) {
      expect(ids(q), q).toEqual(['scraping-hydration', 'web-extraction-eval'])
      expect(intent(q).hard.runtime, q).toEqual(['httpComparison'])
    }
    for (const q of [
      '爬虫解析动态网页，不能启动浏览器',
      'We want to parse a dynamic website without using a browser',
      '解析动态网页，分离广告和正文',
    ]) {
      expect(ids(q), q).toEqual([])
      expect(intent(q).hard.pending?.length, q).toBeGreaterThan(0)
    }
  })
  it('checks editions separately and keeps inconclusive product evidence uncounted', () => {
    expect(vehicles.filter((x) => x.type === 'suite')).toHaveLength(2)
    expect(vehicles.filter((x) => x.parent)).toHaveLength(11)
    for (const raw of [...vehicles, ...pages]) {
      const r = get(raw.id)
      checkRecord(r, byId, true)
      if (r.id === 'web-extraction-eval') {
        expect(r.uses.map((u) => u.kind)).toEqual(['third', 'third'])
      } else {
        expect(r.adoptionReview.checked).toBe(reviewDate)
        expect(r.uses).toHaveLength(0)
      }
      if (r.parent) expect(get(r.parent).type).toBe('suite')
    }
  })
  it('separates remote confirmation, passive entry, seat detection and timing', () => {
    expect(ids('必须测实车物理按键控制')).toEqual(['sd203-manual'])
    const physical = ids('实车车控执行')
    expect(physical).toEqual([
      'cicap-key',
      'cicap-lock',
      'cicap-multimodal',
      'cicap-remote',
      'ict300-voice',
      'ivista-remote',
      'ivista-voice-control',
    ])
    expect(ids('车内语音开窗，必须实车执行')).toEqual(['ict300-voice', 'ivista-voice-control'])
    expect(ids('手机远程开窗，必须实车执行')).toEqual(['cicap-remote'])
    expect(ids('实车弱网远程锁车')).toEqual(['cicap-lock', 'ivista-remote'])
    expect(ids('实车手机远程解锁和开启空调')).toEqual(['ivista-remote'])
    expect(ids('IVISTA 2026 A1')).toEqual([])
    expect(ids('2023 年版 IVISTA 车内语音开窗')).toEqual(['ivista-voice-control'])
    expect(ids('C-ICAP 2024 远控车窗')).toEqual([])
    expect(ids('LexBench v5.1')).toEqual([])
    for (const [id, n] of [
      ['cicap-lock', 30],
      ['cicap-key', 120],
      ['cicap-remote', 60],
      ['ivista-zone-2026', 100],
      ['ivista-voice-control', 20],
    ]) {
      expect(get(id).paths[0].volume.count, id).toBe(n)
    }
  })
  it('preserves unsupported physical and dynamic requirements as zero matches', () => {
    for (const q of [
      '实车音区识别和车窗位移，测到毫米',
      'I need a real car voice test measuring actual cooling',
      '手机遥控开空调，实车多久开始吹冷风',
      '必须测实车物理按键控制响应速度',
      'Test the actual temperature inside a car',
      '网页解析要看关掉广告后的动态表格和正文',
      'Read the full article body in nested iframes',
      '测一测动态网页虚拟表格所有记录，不只是初始可见行',
      'Offline only, retrieve the Weibo trending links',
      'Must read dynamic pages behind a login wall',
      'Check a live page requiring autonomous infinite scrolling',
    ]) {
      expect(ids(q), q).toEqual([])
      expect(Object.keys(intent(q).hard).length, q).toBeGreaterThan(0)
    }
  })
  it('matches the cross-site frame via its own extraction path', () => {
    const frame = get('stagehand-frames')
    expect(eligiblePaths(frame, task('js-xframe')).map((p) => p.task)).toEqual(['js-frame'])
    expect(eligiblePaths(frame, task('js-xframe'), task('js-shadow'))).toEqual([])
  })
})

describe('Dynamic case index', () => {
  it('has 100 distinct IDs and 19 scope changes on 17 pages', () => {
    expect(dynamicCases).toHaveLength(100)
    expect(new Set(dynamicCases.map((x) => x.line)).size).toBe(100)
    expect(new Set(dynamicCases.map((x) => x.id)).size).toBe(100)
    expect(counts(dynamicCases, (x) => x.changedScopes.join('+'))).toEqual({
      '': 83,
      main: 3,
      full: 12,
      'main+full': 2,
    })
    expect(counts(dynamicCases, (x) => x.lang)).toMatchObject({ zh: 12, en: 53, und: 4 })
    for (const path of lex.paths) {
      const subset = matchingCases(path.task ? task(path.task) : {})
      expect(subset.length, path.task).toBe(path.volume.count)
      expect(subset.length, path.task).toBeGreaterThan(0)
      expect(new Set(path.langs)).toEqual(new Set(subset.map((x) => x.lang).filter((x) => x !== 'und')))
    }
  })
  it('uses one case for intersecting task, language and market filters', () => {
    expect(isCaseSubset('js-vue-virtual', 'js-virtual-rows')).toBe(true)
    expect(isCaseSubset('js-rows', 'js-vue-rows')).toBe(false)
    expect(matchingCases(task('js-vue-rows'), task('js-virtual-rows')).map((x) => x.line)).toEqual([151, 180])
    expect(eligiblePaths(lex, task('js-vue-rows'), task('js-virtual-rows')).map((x) => x.task)).toEqual([
      'js-vue-virtual',
    ])
    expect(matchingCases(task('js-virtual-rows')).map((x) => x.minimum)).toEqual([8, 16, 4, 4])
    expect(usageMatches(lex, task('js-rows'), language('both'))).toBe(true)
    expect(usageMatches(lex, task('js-react-rows'), language('zh'))).toBe(false)
    expect(usageMatches(lex, task('js-rows'), { langs: ['zh'], region: ['US'] })).toBe(false)
    expect(usageMatches(lex, { langs: ['en'] }, { region: ['CN'] })).toBe(false)
    expect(usageMatches(lex, task('js-frame'), task('js-graphql'))).toBe(false)
    expect(usageMatches(lex, task('js-csr-body'), language('en'))).toBe(false)
    expect(usageMatches(lex, task('js-csr-body'))).toBe(true)
  })
  it('looks up a specific source and minimum through ordinary speech', () => {
    for (const [q, line, n] of [
      ['抓取微博热搜榜上的链接', 160, 41],
      ['提取 B 站热门视频链接', 155, 16],
      ['I need ranked video links from Bilibili', 147, 80],
      ['抓取少数派首页的文章链接', 131, 8],
      ['Check a TDesign table extraction with Chinese table rows', 190, 3],
      ['Extract the USGS earthquake list', 189, 39],
      ['解析 Hacker News 的 Algolia 结果列表', 188, 24],
      ['提取 ProTable 文档正文', 156, 0],
    ]) {
      expect(ids(q), q).toEqual([lex.id])
      expect(
        matchingCases(intent(q).hard).map((x) => [x.line, x.minimum]),
        q,
      ).toEqual([[line, n]])
    }
  })
  it('pairs the local fetch modes on identical truth and compares only browser results to the publisher', () => {
    const raw = readFileSync(
      new URL('../public/benchmark-explorer/extraction-20261217.csv', import.meta.url),
      'utf8',
    ).trim()
    const [keys, ...rows] = raw.split('\n').map((row) => JSON.parse('[' + row + ']'))
    const data = rows.map((row) => Object.fromEntries(keys.map((k, i) => [k, row[i]])))
    expect(data).toHaveLength(40)
    expect(new Set(data.map((r) => r.truth_sha256)).size).toBe(40)
    expect(new Set(data.map((r) => r.published_browser_row)).size).toBe(40)
    for (const r of data) {
      expect(r.published_browser_row).toMatch(/\/results\/runs\.csv#L\d+$/)
      expect(r.system).toBe('handwritten')
      expect(r.page_errors).toBe('0')
      expect(r.llm_calls).toBe('0')
      expect(r.http_n_gold).toBe(r.browser_n_gold)
      for (const key of [
        'n_gold',
        'n_pred',
        'matched',
        'coverage',
        'field_f1',
        'duplicate_rate',
        'merge_rate',
      ]) {
        expect(+r['browser_' + key]).toBeCloseTo(+r['published_browser_' + key], 7)
      }
    }
    for (const [variant, , http, browser] of loadingReview) {
      const sample = data.filter((r) => r.variant === variant)
      expect(counts(sample, (r) => r.kind)).toEqual({ shop: 5, jobs: 5 })
      for (const [k, v] of [
        ['http', http],
        ['browser', browser],
      ]) {
        const avg = sample.reduce((sum, r) => sum + Number(r[k + '_coverage']), 0) / sample.length
        expect(avg).toBeCloseTo(v, 6)
      }
    }
  })
})
