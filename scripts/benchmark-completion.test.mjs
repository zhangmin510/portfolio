import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { coverage } from './benchmark-coverage.mjs'
import { byId, projects, records, results } from '../public/benchmark-explorer/catalog.js'
import { fitsBudget, hasEvidence, workloadUnits } from '../public/benchmark-explorer/conditions.js'
import { estimate } from '../public/benchmark-explorer/planner.js'
import { steps, topics, examples } from '../public/benchmark-explorer/guide.js'
import { exampleHash, helpMarkdown } from '../public/benchmark-explorer/handbook.js'
import { changed, snapshot } from '../public/benchmark-explorer/selection.js'

const stats = coverage()
const find = (documented) =>
  results({ q: '', tab: 'bench', filters: { targetType: ['bench'], documented: [documented] } })
const positive = (r, k) => r.paths.some((p) => hasEvidence(p, k))
const inspect = (id) => byId.get(id)
const filtered = (status) =>
  projects
    .filter((r) => r.inspection && r.status === status)
    .map((r) => r.id)
    .sort()

describe('使用资料和维护专项复核', () => {
  it('175 个旧缺口和全部主档均有同一路径下可复核的运行说明和工作量', () => {
    expect(stats.usageAudit).toMatchObject({
      projects: 175,
      withUsagePath: 175,
      withRuntime: 175,
      withWorkload: 175,
    })
    expect(stats.usageAuditCN.projects).toBe(44)
    expect(stats.usageAuditUS.projects).toBe(80)
    for (const r of projects) {
      const v = r.paths.find((p) => p.runtime && p.volume)
      expect(v, r.id).toBeDefined()
      expect(Object.hasOwn(workloadUnits, v.volume.unit), r.id).toBe(true)
      expect(v.volume.count, r.id).toBeGreaterThan(0)
      for (const record of [v.runtime, v.volume]) {
        expect(record.url, r.id).toMatch(/^https:\/\//)
        expect(record.note.length, r.id).toBe(2)
        expect(
          record.note.every((t) => t.trim()),
          r.id,
        ).toBe(true)
      }
    }
    for (const code of ['all', 'CN', 'US']) {
      const scope = stats[code]
      expect(scope.withRuntime).toBe(scope.projects)
      expect(scope.withWorkload).toBe(scope.projects)
      expect(scope.withAnyTerms).toBeGreaterThanOrEqual(
        Math.max(scope.withDataTerms, scope.withRepositoryTerms),
      )
      expect(scope.withAnyTerms).toBeLessThanOrEqual(scope.projects)
    }
  })
  it('数据许可和仓库条款分别过滤，未核实的标签不算数据许可', () => {
    for (const key of ['license', 'repository', 'runtime', 'volume', 'price']) {
      const genuine = projects
        .filter((r) => positive(r, key))
        .map((r) => r.id)
        .sort()
      expect(
        find(key)
          .map((r) => r.id)
          .sort(),
        key,
      ).toEqual(genuine)
    }
    const unknown = inspect('alfred')
    expect(positive(unknown, 'repository')).toBe(true)
    expect(positive(unknown, 'license')).toBe(false)
    const m = inspect('mmbench')
    expect(positive(m, 'repository')).toBe(true)
    expect(positive(m, 'license')).toBe(true)
    expect(m.license).toEqual(['upstream'])
    expect(m.licenseName).toEqual([])
    expect(results({ q: 'MMBench 必须能商用' }).map((r) => r.id)).not.toContain('mmbench')
    expect(hasEvidence({ license: { policy: 'unverified' } }, 'license')).toBe(false)
    expect(hasEvidence({}, 'constructor')).toBe(false)
    expect(find('license').length).toBe(stats.all.withDataTerms)
    expect(find('repository').length).toBe(stats.all.withRepositoryTerms)
    expect(find('price').length).toBe(stats.all.withCost)
  })
  it('许可待核实和历史价格可单查，保留模型、金额、样本及单位', () => {
    const findText = (q) =>
      results({ q, tab: 'bench', filters: { targetType: ['bench'] } })
        .map((r) => r.id)
        .sort()
    const missing = projects
      .filter((r) => !positive(r, 'license'))
      .map((r) => r.id)
      .sort()
    for (const q of ['数据许可未核实', 'unverified dataset terms']) expect(findText(q)).toEqual(missing)
    for (const id of missing) {
      const row = inspect(id).paths.find((p) => p.license?.policy === 'unverified')
      expect(row.license.url, id).toMatch(/^https:/)
      expect(inspect(id).licenseName, id).toEqual([])
    }
    expect(inspect('appworld').license).toEqual(['mixed'])
    const historical = projects
      .filter((r) => r.paths.some((p) => p.price?.historical))
      .map((r) => r.id)
      .sort()
    for (const q of ['历史费用样例', 'historical costs']) expect(findText(q)).toEqual(historical)
    for (const [q, code] of [
      ['中国团队有费用依据', 'CN'],
      ['US team with published costs', 'US'],
    ]) {
      expect(findText(q)).toEqual(
        projects
          .filter((r) => r.country.includes(code) && positive(r, 'price'))
          .map((r) => r.id)
          .sort(),
      )
    }
    const rate = inspect('gaokao-bench').paths.find((p) => p.price?.currency === 'CNY')
    expect(rate.price).toMatchObject({
      currency: 'CNY',
      unit: 'request',
      amount: 0.02485122,
      historical: true,
    })
    expect(rate.price.note[1]).toMatch(/143 original requests/)
    expect(fitsBudget(rate.price, 'request:CNY:lte:1')).toBe(false)
    expect(inspect('mle-bench').paths.find((p) => p.volume?.unit === 'hour').volume.count).toBe(1800)
  })
  it('40 条独立复核均有出处，限定维护结论的影响范围', () => {
    expect(stats.maintenanceAudit).toMatchObject({ projects: 40, withInspection: 40 })
    expect(stats.maintenanceAuditCN.withInspection).toBe(14)
    expect(stats.maintenanceAuditUS.withInspection).toBe(19)
    for (const r of projects.filter((r) => r.inspection)) {
      expect(r.inspection.url, r.id).toMatch(/^https:\/\//)
      expect(
        r.inspection.note.every((s) => s.trim()),
        r.id,
      ).toBe(true)
      expect(r.inspection.checked, r.id).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(r.proof.includes('unresolved'), r.id).toBe(r.status === 'review')
    }
    expect(filtered('fixed')).toEqual(expect.arrayContaining(['financebench', 'math', 'webwalkerqa']))
    expect(inspect('mmbench')).toMatchObject({ status: 'archived', maintenanceScope: 'service' })
    expect(inspect('vggsound')).toMatchObject({ status: 'archived', maintenanceScope: 'access' })
    expect(inspect('math').maintenanceScope).toBe('split')
    expect(inspect('halueval').inspection.note[0]).toContain('4,506')
    expect(inspect('seed-bench').inspection.note.join('')).toMatch(/49,?914/)
    const row = inspect('halueval')
    const later = structuredClone(row)
    later.inspection.checked = '2026-12-20'
    expect(changed(snapshot(row), snapshot(later))).toEqual([])
    later.inspection.note[0] += '勘误已更正'
    expect(changed(snapshot(row), snapshot(later))).toEqual(['revision'])
  })
  it('按实际分区和逻辑行取数量，历史费用不用于硬预算', () => {
    for (const [id, n] of Object.entries({
      webwalkerqa: 680,
      financebench: 150,
      'seed-bench': 17990,
      hellobench: 647,
      'mmt-bench': 3127,
      'mmbench-video': 1998,
      repositorybench: 49684,
    }))
      expect(
        inspect(id).paths.some((p) => p.volume?.count === n),
        id,
      ).toBe(true)
    expect(inspect('air-bench').paths.map((p) => p.volume.count)).toEqual([24683, 2200])
    for (const [id, amount] of [
      ['swe-bench-multilingual', 0.351836],
      ['swe-bench-verified', 0.753908],
    ]) {
      const price = inspect(id).paths.find((p) => p.price).price
      expect(price).toMatchObject({ unit: 'item', currency: 'USD', historical: true, amount })
      expect(fitsBudget(price, 'item:USD:lte:1')).toBe(false)
    }
    for (const { price } of records.flatMap((r) => r.paths).filter((p) => p.price)) {
      if (price.historical || price.op === 'estimate')
        expect(fitsBudget(price, [price.unit, price.currency, 'lte', '1000000'].join(':'))).toBe(false)
      if (price.unit === 'dataset') expect(fitsBudget(price, 'run:USD:lte:1')).toBe(false)
    }
  })
})
describe('帮助文档和本地费用估算', () => {
  const plan = {
    unit: 'item',
    currency: 'USD',
    count: '100',
    repeats: '3',
    rate: '0.02',
    judge: '.01',
    fixed: '5',
  }
  it('判分按重复次数计，一次性成本只计一次，缺少必填项时不显示零费用', () => {
    expect(estimate(plan)).toEqual({
      currency: 'USD',
      totalUnits: 300,
      total: 14,
      setup: 5,
      grading: 3,
      execution: 6,
      variable: 9,
    })
    expect(estimate({ ...plan, unit: 'hour', count: '1.25', rate: '4', judge: '', fixed: '' }).total).toBe(15)
    expect(estimate({ ...plan, rate: '0', judge: '', fixed: '' }).total).toBe(0)
    for (const patch of [
      { count: '0' },
      { count: '2.5' },
      { repeats: '-1' },
      { repeats: '1.1' },
      { rate: '' },
      { rate: '  ' },
      { rate: '1e6' },
      { judge: '-1' },
      { fixed: 'NaN' },
      { currency: 'ABC' },
      { unit: 'toString' },
      { count: '999999999999', repeats: '100000' },
    ])
      expect(estimate({ ...plan, ...patch })).toBeUndefined()
  })
  it('两种语言的上手例子均能直接找到目标，章节与条目链接可用', () => {
    expect(steps).toHaveLength(3)
    expect(new Set(topics.map((t) => t.id)).size).toBe(topics.length)
    for (const ex of examples)
      for (const en of [true, false]) {
        const q = new URLSearchParams(exampleHash(ex, en)).get('q')
        expect(q).toBe(ex.q[+en])
        expect(results({ q, tab: 'bench' })[0].id).toBe(ex.id)
      }
    for (const t of topics) {
      for (const pair of [t.title, ...t.paragraphs]) {
        expect(pair.length).toBe(2)
        expect(pair.every((x) => x.trim())).toBe(true)
      }
      for (const [s] of t.links) {
        const h = new URLSearchParams(s)
        for (const id of [h.get('item'), ...(h.get('compare')?.split(',') || [])].filter(Boolean))
          expect(byId.has(id), t.id + ' ' + id).toBe(true)
        if (h.has('documented')) expect(find(h.get('documented')).length).toBeGreaterThan(0)
      }
    }
  })
  it('仓库帮助页与网页的下载文档来自同一份指引', () => {
    const base = 'https://zhangmin.name/benchmark-explorer/'
    const file = readFileSync(new URL('../docs/benchmark-help.md', import.meta.url), 'utf8')
    expect(file).toBe([false, true].map((en) => helpMarkdown(en, base)).join('\n---\n\n'))
  })
})
