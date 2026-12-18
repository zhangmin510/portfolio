import { describe, expect, it } from 'vitest'
import { byId, topics, intent, results } from '../public/benchmark-explorer/catalog.js'
import { focusTasks } from '../public/benchmark-explorer/selection.js'
import fieldwork from '../public/benchmark-explorer/fieldwork.js'
import { checkRecord } from './benchmark-editor.mjs'
const ids = (q, filters = {}) =>
  results({ q, filters, tab: 'bench' })
    .map((r) => r.id)
    .sort()
import { follow, followUp } from './benchmark-search-fixtures.mjs'
describe('按实际输出区别相近的任务', () => {
  for (const [expected, ...qs] of follow) {
    it(qs[0], () => {
      const correct = expected.split(' ')
      for (const q of qs) {
        const spec = intent(q).hard
        const { tasks, domains } = spec
        expect(tasks || domains, q).toEqual(correct)
        const rows = results({ q, tab: 'bench' })
        expect(rows.length, q).toBeGreaterThan(0)
        expect(
          rows.every((r) => correct.some((id) => (tasks ? r.tasks : r.domains).includes(id))),
          q,
        ).toBe(true)
      }
    })
  }
})
describe('口语需求复查', () => {
  for (const [task, zh, en] of followUp) {
    it(zh, () => {
      for (const q of [zh, en]) {
        const spec = intent(q)
        expect(spec.hard.tasks, q).toEqual([task])
        const rows = results({ q, tab: 'bench' })
        if (task === 'speaker') {
          expect(spec.hard.access).toEqual(['offline'])
          expect(rows).toEqual([])
          expect(ids('', { tasks: [task] }).length).toBeGreaterThan(0)
        } else {
          expect(rows.length, q).toBeGreaterThan(0)
          expect(
            rows.every((r) => r.tasks.includes(task)),
            q,
          ).toBe(true)
        }
        if (task === 'contract-risk') expect(spec.hard.exclude).toEqual(['region:US'])
        if (task === 'school-math') expect(spec.hard.runtime).toEqual(['rules'])
        if (task === 'text-translation') expect(spec.hard.langs).toEqual(['both'])
        if (task === 'over-refusal') expect(ids(q)).toEqual(['xstest'])
        if (task === 'citation-support') expect(rows[0].id).toEqual('alce')
      }
    })
  }
})
describe('公开来源、分项和限制', () => {
  it('新增主档的严格编辑校验、双向入口、可追溯材料与使用路径', () => {
    const repo = /^https:\/\/github\.com\/[^/]+\/[^/]+\/tree\/[a-f0-9]{40}$/
    expect(fieldwork).toHaveLength(33)
    expect(new Set(fieldwork.map((r) => r.id)).size).toBe(fieldwork.length)
    for (const item of fieldwork) {
      const r = byId.get(item.id)
      checkRecord(r, byId, true)
      expect(r.reviewedOn, r.id).toBe('2026-12-17')
      expect(r.uses.length, r.id).toBeGreaterThan(0)
      expect(
        [r.accessUrl, r.partitionUrl, r.maintenanceUrl, ...r.uses.map((u) => u.url)].every((s) =>
          s?.startsWith('https://'),
        ),
        r.id,
      ).toBe(true)
      if (r.snapshotRef?.kind === 'repository') expect(r.snapshotRef.url, r.id).toMatch(repo)
      for (const path of r.paths) {
        expect(path.license?.url, r.id).toMatch(/^https:\/\//)
        expect(path.volume?.url, r.id).toMatch(/^https:\/\//)
        expect(path.runtime?.url, r.id).toMatch(/^https:\/\//)
        if (path.task) expect(r.tasks, r.id).toContain(path.task)
      }
    }
    for (const [root, children] of Object.entries(focusTasks))
      for (const child of children) {
        expect(results({ q: topics[root][1], filters: { tasks: [child] } }).length, child).toBeGreaterThan(0)
      }
  })
  it('法律、金融、网页和座舱都可以从两种语言的总入口查到所有相关主档', () => {
    for (const [task, zh, en] of [
      ['law', '法律评测有哪些', 'Any legal benchmarks?'],
      ['finance', '想看下金融的评测', 'How can I evaluate financial skills?'],
      ['page-read', '网页解析', 'Web fetch and ReadPage'],
      ['cockpit', '智能汽车座舱', 'In-car AI assistants'],
    ]) {
      const expected = ids('', { tasks: [task] })
      expect(ids(zh), zh).toEqual(expected)
      expect(ids(en), en).toEqual(expected)
    }
  })
  it('具体网页任务不继承全量语种，在线与静态正文互不替代', () => {
    expect(ids('Web fetch')).toEqual(['lexbench-web-fetch', 'scraping-bench', 'scrapiq-bench', 'trace-fetch'])
    expect(ids('ReadPage')).toHaveLength(13)
    expect(ids('HTML to Markdown')).toEqual(['page2ai', 'readerlm-eval', 'scrapiq-bench', 'webmainbench'])
    expect(ids('offline HTML to Markdown')).toEqual(['page2ai', 'webmainbench'])
    expect(ids('实时 URL 转 Markdown')).toEqual(['scrapiq-bench'])
    expect(ids('抓取网页，需测 JS 渲染字段')).toEqual([
      'lexbench-web-fetch',
      'scraping-bench',
      'stagehand-frames',
    ])
    expect(ids('read page must render javascript')).toEqual([
      'lexbench-web-fetch',
      'obscura-render',
      'scraping-bench',
      'scraping-hydration',
      'stagehand-frames',
      'thunderbit-dynamic',
      'web-extraction-eval',
    ])
    expect(ids('网页解析英文，不支持JS也行')).toHaveLength(12)
    expect(ids('Fetch web pages and strip boilerplate, must use live URLs')).toEqual([])
    expect(ids('WebFetch，禁止出网')).toEqual([])
    expect(ids('只要能断网跑的中文网页正文抽取')).toEqual(['webmainbench'])
    expect(ids('网页表格，法语')).toEqual([])
    expect(ids('French HTML table extraction')).toEqual([])
    expect(ids('French HTML formula extraction')).toEqual(['webmainbench'])
    expect(ids('网页解析', { langs: ['fr'], tasks: ['page-table'] })).toEqual([])
    expect(ids('法语', { tasks: ['page-formula'] })).toEqual(['webmainbench'])
    expect(ids('网页表格还原', { langs: ['fr'] })).toEqual([])
    expect(ids('中文网页代码块保留')).toEqual(['webmainbench'])
    expect(ids('日文 HTML 表格提取')).toEqual([])
    expect(ids('HTML 表格还原，中英均有且离线自测')).toEqual(['webmainbench'])
    expect(ids('ReadPage', { mode: ['web'] })).toEqual(ids('Web fetch'))
    expect(ids('ReadPage', { mode: ['corpus'] })).toEqual(ids('网页解析，离线'))
  })
  it('在同一法律咨询与判分分区核对语言、法域、商业许可与运行要求', () => {
    expect(ids('法律咨询，要同时支持中文和英文')).toEqual(['dlawbench'])
    for (const q of [
      '中文美国法律咨询',
      'US legal consultations in Chinese',
      'English consultations under Chinese law',
    ])
      expect(ids(q), q).toEqual([])
    expect(ids('法律咨询，必须中英双语', { region: ['US'] })).toEqual([])
    expect(ids('中文法律咨询', { region: ['US'] })).toEqual([])
    expect(ids('中文合同风险检测，不需要模型裁判')).toEqual([])
    expect(ids('中文条款纠错，不需要模型裁判')).toEqual(['zhifa-bench'])
    expect(ids('中文合同风险检测，必须商用')).toEqual([])
    expect(ids('中文合同风险检测，最好可商用')).toEqual(['zhifa-bench'])
    expect(ids('法律服务，必须支持中国刑事案件')).toContain('cail2018')
    expect(ids('只能评刑事案件的判决预测')).not.toContain('swissjudge')
    expect(ids('法条推荐，必须自测')).toEqual([])
    expect(ids('法务需要类案检索')).toEqual(['lecard-v2'])
    expect(ids('中国团队的美股交易评测')).toEqual(['stockbench'])
    expect(ids('美国团队的美股交易评测')).toEqual([])
    expect(ids('A 股量化策略回测，要英文任务')).toEqual(['backtestbench'])
    expect(ids('回测，必须中文')).toEqual([])
    expect(ids('A 股财报问答')).toEqual(['cfqa'])
    expect(ids('Financial statement analysis, must support both English and Chinese')).toEqual([])
    expect(ids('财报必须要支持中文和英文')).toEqual([])
  })
  it('实车控制只命中实际执行规程，取消条件后才允许模拟任务', () => {
    for (const q of ['车载空调，要求真车实测', 'Test AC control on a real car']) {
      expect(ids(q)).toEqual(['cicap-remote', 'ict300-voice', 'ivista-remote', 'ivista-voice-control'])
      expect(
        results({ q, tab: 'bench', skip: ['runtime'] })
          .map((r) => r.id)
          .sort(),
      ).toEqual(['car-bench', ...ids(q)])
    }
    expect(ids('汽车座舱，必须自测，禁止上网')).toEqual(['aishell-5', 'drive-act', 'mac-slu'])
    expect(ids('能自测的驾驶员困倦检测')).toEqual([])
    expect(ids('在车里语音识别')).toEqual(['aishell-5'])
    expect(ids('能不能听懂车载语音指令')).toEqual(['mac-slu'])
    expect(ids('DMS')).toEqual(['auc-distracted-driver', 'drive-act', 'fatigueview'])
    expect(ids('Can an assistant close the car windows?')).toEqual([
      'car-bench',
      'ict300-voice',
      'ivista-voice-control',
      'mb-agent-comfort',
    ])
    expect(intent('Can the robot use its arm to pick something up?').hard.runtime).toBeUndefined()
    expect(intent('Which tests check markdown output quality?').hard.named).toBeUndefined()
  })
})
