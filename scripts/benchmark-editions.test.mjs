import { describe, it, expect } from 'vitest'
import { editions, byId } from '../public/benchmark-explorer/catalog.js'
import {
  editionPair,
  partKey,
  startPair,
  protocol,
  comparisonFields,
} from '../public/benchmark-explorer/edition-compare.js'
import { editionView } from '../public/benchmark-explorer/edition-view.js'
import { partsDiff, membership, changed, snapshot } from '../public/benchmark-explorer/selection.js'

const aa = editions['aa-intelligence'],
  sc = editions['superclue-index']
const compare = (from, to) => editionPair(aa, from, to)
const exported = (id, pair, english) =>
  editionView({
    t: (z, e) => (english ? e : z),
    tr: (x) => x?.[Number(english)],
    byId,
  }).exportPair(byId.get(id), pair, 'https://example.org/#item=' + id)

describe('指数版本对比', () => {
  it('覆盖目录里每一组可选期次，交换 A 与 B 后计数一致，增减幅度相反', () => {
    let checked = 0
    for (const [id, vs] of Object.entries(editions)) {
      expect(new Set(vs.map((v) => v.version)).size).toBe(vs.length)
      for (const a of vs) {
        const parts = a.parts || []
        expect(new Set(parts.map(partKey)).size).toBe(parts.length)
        if (parts.length && parts.every((p) => p.weight?.endsWith('%')))
          expect(parts.reduce((sum, p) => sum + parseFloat(p.weight), 0)).toBe(100)
        if (id === 'superclue-index')
          for (const part of parts) expect(part.label).toEqual([expect.any(String), part.name])
        const facts = protocol(id, a)
        for (const field in comparisonFields)
          if (facts[field]) expect(facts[field]).toEqual([expect.any(String), expect.any(String)])
        for (const b of vs) {
          const f = editionPair(vs, a.version, b.version)
          if (a === b) {
            expect(f).toBeUndefined()
            continue
          }
          checked++
          const rev = editionPair(vs, b.version, a.version)
          expect(f.counts.left).toBe(rev.counts.right)
          expect(f.counts.shared).toBe(rev.counts.shared)
          expect(f.counts.unconfirmed).toBe(rev.counts.unconfirmed)
          expect(f.rows.length).toBe(f.counts.left + f.counts.right + f.counts.shared + f.counts.unconfirmed)
          expect(f.rows.filter((r) => r.left).length).toBe(parts.length)
          expect(f.rows.filter((r) => r.right).length).toBe(b.parts?.length || 0)
          if (f.partial) expect(f.counts.left + f.counts.right).toBe(0)
          for (const row of f.rows) {
            const inverse = rev.rows.find((r) => r.key === row.key)
            expect(inverse.right).toBe(row.left)
            expect(inverse.left).toBe(row.right)
            if (row.delta === undefined) expect(inverse.delta).toBeUndefined()
            else expect(row.delta + inverse.delta).toBe(0)
          }
          for (const english of [true, false]) {
            const md = exported(id, f, english)
            expect(md).not.toMatch(/undefined|NaN|\[object Object\]|null/)
            expect(md).toContain(a.url)
            expect(md).toContain(b.url)
          }
        }
      }
    }
    expect(checked).toBeGreaterThanOrEqual(590)
  })
  it('区分改版、新旧子集和权重差，不将相关子集反向算到同一版本', () => {
    const cmp = compare('v4.3', 'v5.0')
    expect(cmp.counts).toEqual({ left: 4, right: 3, shared: 6, revisions: 3, weight: 1, unconfirmed: 0 })
    expect(cmp.rows.find((r) => r.key === 'GDP.pdf')).toMatchObject({ kind: 'weight', delta: -5 })
    expect(cmp.rows.find((r) => r.key === 'HLE-Diamond').kind).toBe('right')
    expect(cmp.rows.find((r) => r.left?.id === 'hle').kind).toBe('left')
    expect(membership(editions, 'gpqa').some((x) => x.v.version === 'v4.2')).toBe(false)
    const next = compare('v5.0.1', 'v5.0.2')
    const d = partsDiff(next.a.parts, next.b.parts)
    expect(d.added).toHaveLength(0)
    expect(d.removed).toHaveLength(0)
    expect(d.revised[0]).toMatchObject({
      left: { name: 'Terminal-Bench 4.0' },
      right: { name: 'Terminal-Bench 4.1' },
    })
    expect(next.rows[0].key).toBe('Terminal-Bench')
  })
  it('期次仅披露部分栏目时不推算增删或权重', () => {
    const partial = editionPair(sc, '2024-04', '2026-11')
    expect(partial.counts.unconfirmed).toBe(5)
    expect(partial.rows.every((row) => row.delta === undefined)).toBe(true)
    expect(exported('superclue-index', partial, false)).toContain('待核实')
    expect(exported('superclue-index', partial, true)).toContain('Weight unknown')
    expect(exported('superclue-index', editionPair(sc, '2023-09', '2024-02'), false)).toContain(
      'OPEN 多轮开放问题',
    )
    expect(compare('v1.0–1.3', 'v4.0').counts.unconfirmed).toBe(10)
    expect(compare('v4.0', 'v4.1').counts.weight).toBe(0)
  })
  it('本机订阅能识别旧版本的权重修订，升级存储格式时不误报', () => {
    const r = byId.get('aa-intelligence')
    const before = snapshot(r, aa)
    const updated = structuredClone(aa)
    updated.find((v) => v.version === 'v4.3').parts[0].weight = '8.125%'
    expect(changed(before, snapshot(r, updated))).toEqual(['composition'])
    const old = structuredClone(before)
    delete old.details.composition
    expect(changed(old, before)).toEqual([])
  })
  it('没有数据、只披露一个快照和失效链接不产生默认的伪对照', () => {
    expect(startPair(editions['aa-search'])).toBeUndefined()
    expect(editionPair(undefined, 'a', 'b')).toBeUndefined()
    expect(compare('v5.0.2', 'out-of-date')).toBeUndefined()
    expect(compare('v4.0', 'v4.0')).toBeUndefined()
    expect(startPair(aa, 'missing')).toBeUndefined()
    expect(startPair(aa, '').to).toBe(aa[0].version)
    expect(startPair(aa, 'v4.3')).toEqual({ from: 'v4.2', to: 'v4.3' })
    expect(startPair(sc, sc.at(-1).version).to).toBe(sc.at(-1).version)
  })
  it('权重为零与权重未知是两个状态，禁止在不同计量方式之间运算', () => {
    const sample = (left, right) =>
      editionPair(
        [
          { version: 'a', parts: [{ name: 'metric', weight: left }] },
          { version: 'b', parts: [{ name: 'metric', weight: right }] },
        ],
        'a',
        'b',
      ).rows[0]
    expect(sample('0%', '2.65%').delta).toBe(2.65)
    expect(sample(undefined, '2.65%').delta).toBeUndefined()
    expect(sample('1/3', '0%').delta).toBeUndefined()
    expect(sample('10%', '10.0%').kind).toBe('shared')
  })
  it('导出具体分区、方法变化、权重依据和百分点，中英文使用同一个版本', () => {
    const zh = exported('aa-intelligence', compare('v4.2', 'v5.0'), false)
    expect(zh).toContain('−5 个百分点')
    expect(zh).toContain('权重依据')
    expect(zh).toContain('300 秒')
    const en = exported('aa-intelligence', compare('v5.0', 'v4.2'), true)
    expect(en).toContain('+5 pp')
    expect(en).toContain('v4-3')
    expect(en).toContain('300 seconds')
    expect(exported('aa-intelligence', compare('v4.1', 'v5.0'), true)).toContain('GPQA Diamond')
  })
})
