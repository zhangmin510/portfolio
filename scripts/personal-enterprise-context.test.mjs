import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { describe, expect, it } from 'vitest'
import { stripNavigation } from './navigation/render.mjs'

const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8')
const slug = 'personal-enterprise-context'
const page = JSON.parse(read('./panoramas.json')).pages.find((p) => p.slug === slug)
const html = read(`../${page.source}`)
const data = JSON.parse(html.match(/<script id="context-data"[^>]*>([\s\S]*?)<\/script>/)[1])
const rules = html.match(/<script id="context-rules">([\s\S]*?)<\/script>/)[1]
const { scenarios, evaluateContext, nextCondition } = runInNewContext(
  rules + '\n;({ scenarios, evaluateContext, nextCondition })',
)

describe('个人与企业上下文全景图', () => {
  it('publishes the same article and counts that appear in the directory', () => {
    expect(stripNavigation(read(`../public/panoramas/${slug}/index.html`))).toBe(html)
    expect(page.description).toContain(`${data.research.length} 项研究`)
    expect(page.description).toContain(`${data.products.length} 项产品与工具`)
    expect(page.description).toContain(`${data.cases.length} 个实践案例`)
    expect(page.updateSummary).toContain(`${data.charts.length} 组论文图表`)
    expect(html).toContain(`全部 ${data.checks.length} 对用例`)
  })

  it('keeps every source identifiable and resolves citations from the examples and the UI', () => {
    const refs = new Map(data.refs.map((r) => [r.id, r]))
    const links = new Set(data.refs.map((r) => r.url))
    expect(refs.size).toBe(data.refs.length)
    expect(links.size).toBe(data.refs.length)
    for (const r of data.refs) {
      expect([r.by, r.title, r.date, r.kind].every(Boolean), r.id).toBe(true)
      expect(new URL(r.url).protocol).toBe('https:')
    }
    for (const { id, date, edition } of data.research) {
      expect(refs.get(id)).toMatchObject({ kind: '研究', date, edition })
      expect(date <= page.updatedAt).toBe(true)
    }
    const used = [
      ...data.research.map((r) => r.id),
      ...data.cases.map((c) => c.id),
      ...data.products.flatMap((p) => p.refs),
      ...data.checks.map((t) => t.ref),
      ...Object.values(scenarios).flatMap((s) => s.refs),
      ...Array.from(html.matchAll(/data-ref="([^"]+)"/g), (m) => m[1].split(' ')).flat(),
    ]
    for (const id of used) expect(refs.has(id), id).toBe(true)
    for (const [, href] of html.matchAll(/href="(https:[^"]+)"/g)) {
      expect(links.has(href), href).toBe(true)
    }
  })

  it('keeps both series aligned to the original tables and preserves negative changes', () => {
    for (const chart of data.charts) {
      const paper = data.refs.find((r) => r.id === chart.id)
      expect(chart.url).toContain(paper.url.split('/').at(-1))
      expect(new URL(chart.url).hash).toMatch(/^#(S\w+\.T\d+|page=\d+)$/)
      expect(chart.key).toHaveLength(2)
      for (const [, rows] of chart.versions) {
        expect(rows).toHaveLength(chart.cols.length)
        for (const pair of rows) {
          expect(pair).toHaveLength(2)
          for (const value of pair) {
            expect(value).toBeGreaterThanOrEqual(chart.id === 'tiles' ? -8 : 0)
            expect(value).toBeLessThanOrEqual(chart.id === 'tiles' ? 70 : 100)
          }
        }
      }
    }
    const first = (id) => data.charts.find((c) => c.id === id).versions[0][1]
    expect(first('tiles')).toEqual([[64.3, 63.6], [18.1, 16], [0.5, -4]])
    expect(first('pctx').at(-1)).toEqual([64.16, 4.76])
    expect(first('life').at(-1)).toEqual([70.2, 85.7])
    expect(first('saga').slice(0, 2)).toEqual([[35.31, 45.13], [43.97, 29.55]])
    expect(first('deputy')[1]).toEqual([59.3, 92.7])
  })

  it('connects each chart to two distinct products and a first-hand or vendor case', () => {
    const ids = data.products.map((item) => item.id)
    const stories = data.cases.map((item) => item.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const { practice } of data.charts) {
      expect(practice.pair).toHaveLength(2)
      expect(new Set(practice.pair).size).toBe(2)
      for (const product of practice.pair) expect(ids).toContain(product)
      expect(stories).toContain(practice.story)
      expect(practice.prompt).toBeTruthy()
    }
  })

  for (const [scene, { controls }] of Object.entries(scenarios)) {
    it(`applies the information and permission rules for all ${scene} combinations`, () => {
      const combinations = controls.reduce((rows, [, ...options]) =>
        rows.flatMap((prior) => options.map((_, i) => [...prior, i])), [[]])
      expect(combinations.length).toBe(scene === 'reading' ? 12 : 8)
      for (const values of combinations) {
        const [x, y, z] = values
        const { text, ready, rows } = evaluateContext(scene, values)
        if (scene === 'brief') {
          expect(ready).toBe(z === 1)
          expect(text.includes('卡顿')).toBe(x === 1)
          expect(text.startsWith('请')).toBe(y === 0)
        } else if (scene === 'reading') {
          expect(ready).toBe(y === 0 && z === 0)
          expect(/早晨|傍晚/.test(text)).toBe(y === 0)
          expect(/07:30|18:30/.test(text)).toBe(z === 0)
          if (ready) expect(text).toContain(x === 0 ? '07:30' : '18:30')
          if (y === 2) expect(rows[0][2]).toContain('清空')
        } else {
          expect(ready).toBe(x === 1 && y === 0 && z === 1)
          expect(text.includes('75%')).toBe(y === 0)
          expect(text.includes('林岚')).toBe(ready)
          expect(rows.at(-1)[0] === '选入').toBe(ready)
        }
      }
    })
  }

  it('requires fresh confirmation after a change of recipient, content, identity or data', () => {
    for (const scene of ['brief', 'renewal']) {
      const approved = [1, 0, 1]
      expect(nextCondition(scene, approved, 0, 0)).toEqual([0, 0, 0])
      expect(nextCondition(scene, approved, 1, 1)).toEqual([1, 1, 0])
      expect(nextCondition(scene, approved, 0, 1)).toEqual([1, 0, 1])
      expect(approved).toEqual([1, 0, 1])
    }
  })
})
