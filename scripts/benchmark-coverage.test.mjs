import { describe, it, expect } from 'vitest'
import { projects, byId, matches } from '../public/benchmark-explorer/catalog.js'
import { coverage, cell } from './benchmark-coverage.mjs'
import { completeness } from './benchmark-acceptance.mjs'

describe('复核清单', () => {
  it('以复核前的项目确定分母，按独立主档统计', () => {
    const report = coverage()
    expect(report.initialAccess.projects).toBe(43)
    expect(report.initialMaintenance.projects).toBe(337)
    expect(report.all.projects).toBe(projects.length)
    expect(report.all.allCoreFields).toBe(completeness().numerator)
    expect(report.all.excludingImplementation).toBeLessThan(report.all.allCoreFields)
    for (const group of [report.initialAccess, report.initialMaintenance, report.all, report.CN, report.US]) {
      expect(Object.values(group.accessGroups).reduce((a, b) => a + b, 0)).toBe(group.projects)
      expect(group.withStatus + (group.statuses.unknown || 0) + (group.statuses.review || 0)).toBe(
        group.projects,
      )
    }
    for (const key of ['CN', 'US']) {
      const items = projects.filter((r) => r.country.includes(key))
      expect(report[key].withVendor).toBe(items.filter((r) => matches(r, { role: ['vendor'] })).length)
      expect(report[key].reports.third).toBe(
        items.flatMap((r) => r.uses.filter((u) => u.kind === 'third')).length,
      )
    }
  })
  it('区分自然语言、网格、控制与形式化语法', () => {
    for (const r of projects) {
      if (!r.langs.length && !r.nonverbal) {
        expect(r.languageNote, r.id).toHaveLength(2)
        expect(r.languageUrl, r.id).toMatch(/^https:/)
        expect(matches(r, { langs: ['en', 'zh'] }), r.id).toBe(false)
      } else expect(Boolean(r.langs.length), r.id).toBe(!r.nonverbal)
    }
    for (const id of ['minif2f', 'arc-prize', 'dexart']) expect(byId.get(id).nonverbal).toBe(true)
    for (const id of ['robotwin', 'robomind']) {
      expect(matches(byId.get(id), { langs: ['en'] })).toBe(true)
      expect(matches(byId.get(id), { langs: ['both'] })).toBe(false)
    }
  })
  it('保留引号和换行，导出的普通文本不会被表格工具当作公式', () => {
    expect(cell('a,"b"\nc')).toBe('"a,""b""\nc"')
    expect(cell('  =1+1')).toBe('"\'  =1+1"')
    expect(cell('@test')).toBe('"\'@test"')
    expect(cell(undefined)).toBe('""')
  })
})
