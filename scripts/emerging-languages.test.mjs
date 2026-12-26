import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8')
const html = read('../src/panoramas/emerging-languages.html')
const extract = (source) =>
  JSON.parse(
    source.match(/<script id="language-data" type="application\/json">([\s\S]*?)<\/script>/)[1],
  )
const data = extract(html)
const items = new Map(data.entries.map((entry) => [entry.id, entry]))
const sources = (item) =>
  new Set([...item.projects, ...item.refs].map((row) => row.at(-1)))

describe('emerging languages atlas', () => {
  it('keeps the public snapshot, map counts and role labels in agreement', () => {
    const release = read('../public/panoramas/emerging-languages/index.html')
    expect(extract(release)).toEqual(data)
    expect(items.size).toBe(data.entries.length)
    expect(data.routes).toHaveLength(7)
    data.routes.forEach((_, i) => {
      expect(data.entries.filter((e) => e.group === i)).toHaveLength(6)
    })
    const page = JSON.parse(read('./panoramas.json')).pages.find(
      ({ slug }) => slug === 'emerging-languages',
    )
    expect(page.updatedAt).toBe(data.date)
    expect(page.description).toContain(data.entries.length + ' 种')
    expect(page.updateSummary).toContain(data.pairs.length + ' 种选型')
    expect(page.updateSummary).toContain(data.stories.length + ' 个项目')
    for (const [index, kind] of ['全部', '编程语言', '领域语言', '运行时'].entries()) {
      const count = data.entries.filter((e) => !index || e.kind === kind).length
      expect(html).toMatch(new RegExp('data-kind="' + index + '".*' + kind + ' <b>' + count + '</b>'))
    }
    expect(items.get('rust').kind).toEqual('编程语言')
    expect(items.get('bun').kind).toEqual('运行时')
    expect(items.get('rattle').by).toContain('Anthropic')
    expect(items.get('rattle').cost).toContain('研究预览')
    expect(items.get('rattle').projects.every((p) => p[1] === '实验原型')).toBe(true)
    expect(html).toContain(data.entries.flatMap((e) => e.projects).length + ' 条技术与项目')
    expect(html).toContain(data.terms.length + ' 个常见概念')
  })

  it('has a background, a trade-off, a project and traceable sources for every entry', () => {
    for (const e of data.entries) {
      expect(e.id).toMatch(/^[a-z0-9-]+$/)
      expect(data.routes[e.group]).toBeDefined()
      expect(e.year).toBeLessThanOrEqual(Number(data.date.slice(0, 4)))
      for (const key of ['name', 'event', 'by', 'why', 'how', 'run', 'tools', 'cost', 'pilot']) {
        expect(e[key]?.trim(), e.id + '.' + key).toBeTruthy()
      }
      expect(e.projects.length).toBeGreaterThan(0)
      expect(e.refs.length).toBeGreaterThanOrEqual(2)
      for (const url of sources(e)) expect(new URL(url).protocol).toBe('https:')
    }
    for (const [i, event] of data.news.entries()) {
      expect(event.day <= (i ? data.news[i - 1].day : data.date)).toBe(true)
      expect(sources(items.get(event.id)).has(event.url)).toBe(true)
    }
  })

  it('resolves case study steps, comparison scenarios and deep links', () => {
    const links = new Set(data.entries.flatMap((e) => [...sources(e)]))
    const pairs = new Set()
    for (const [a, b, task, tip] of data.pairs) {
      expect(items.has(a) && items.has(b) && a !== b).toBe(true)
      expect(task && tip).toBeTruthy()
      pairs.add([a, b].sort().join('/'))
    }
    expect(pairs.size).toBe(data.pairs.length)
    expect(pairs.has('rattle/rust')).toBe(true)
    expect(pairs.has('bun/rattle')).toBe(true)
    expect(pairs.has('antt/rattle')).toBe(true)
    for (const [id, , , , steps, , left, right, refs] of data.stories) {
      for (const key of [id, left, right, ...steps.map((s) => s[0])]) {
        expect(items.has(key), key).toBe(true)
      }
      expect(refs.length).toBeGreaterThan(0)
      for (const [, url] of refs) expect(links.has(url)).toBe(true)
    }
    expect(html).toContain('href="#rattle"')
    expect(html).toContain('href="#lab/contract"')
  })

  it('distinguishes type checking, execution, borrowing and a simulated contract', () => {
    const samples = Object.fromEntries(data.labs.map((l) => [l.file, l.results]))
    for (const tool of ['bun', 'deno', 'node']) {
      expect(samples['literal.ts'][tool]).toEqual([0, '21'])
      expect(samples['json.ts'][tool]).toEqual([0, '21'])
      expect(samples['guard.ts'][tool]).toEqual([0, '需要数字'])
    }
    for (const tool of ['tsc', 'bun check', 'deno check']) {
      expect(samples['literal.ts'][tool][1]).toBe('TS2322')
      expect(samples['json.ts'][tool][0]).toBe(0)
    }
    expect(samples['borrow.rs'].rustc).toEqual([1, 'E0502'])
    for (const file of ['owned.rs', 'early.rs']) {
      expect(samples[file].stdout).toEqual([0, 'Bun'])
    }
    expect(html).toContain('没有运行 Rattle 编译器')
  })

  it('uses each survey question’s own denominator and all four published segments', () => {
    const denominators = { languages: 14099, 'web-framework': 10281, 'cloud-plat': 10889 }
    for (const [question, rows] of Object.entries(data.survey)) {
      expect(rows[0].n).toBe(denominators[question])
      expect(rows.map((r) => r.name)).toEqual([
        'all-respondents', '1-5-yrs-work-exp', '6-15-yrs-work-exp', '16-yrs-work-exp',
      ])
      for (const { n, data: subset } of rows) {
        expect(Object.keys(subset).sort()).toEqual(Object.keys(rows[0].data).sort())
        for (const [name, [count, pct]] of Object.entries(subset)) {
          expect(data.entries.some((e) => e.name === name), name).toBe(true)
          expect(Math.abs((count / n) * 100 - pct)).toBeLessThanOrEqual(0.051)
        }
      }
    }
    expect(data.survey.languages[0].data.Rust).toEqual([2542, 18])
    expect(data.survey['cloud-plat'][0].data.Bun).toEqual([949, 8.7])
  })
})
