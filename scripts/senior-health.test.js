import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const html = readFileSync(new URL('../src/panoramas/senior-health.html', import.meta.url), 'utf8')
const embedded = (name) => JSON.parse(html.split('id="' + name + '">')[1].split('</script>')[0])
const refs = embedded('refs-data')
const systems = embedded('systems-data').map(([id]) => id)
const items = embedded('diseases')
const urgent = embedded('urgent-data')
const screening = embedded('screen-data').filter((row) => row.id)
const pillars = embedded('pillars-data')
const ids = new Set(items.map((item) => item.id))

describe('senior health panorama', () => {
  it('keeps every disease addressable, complete and sourced', () => {
    expect(ids.size).toBe(items.length)
    expect(html).toContain(`${items.length} 种常见病`)
    for (const item of items) {
      expect(item.id).toMatch(/^[a-z0-9-]+$/)
      expect(['all', 'male', 'female']).toContain(item.sex)
      expect(systems).toContain(item.system)
      expect([1, 2, 3]).toContain(item.freq)
      for (const flag of item.flags) expect(['urgent', 'silent']).toContain(flag)
      if (item.emph) {
        expect(item.sex).toBe('all')
        expect(['male', 'female']).toContain(item.emph)
      }
      for (const field of ['name', 'summary', 'symptoms', 'hidden', 'alert', 'prevent', 'screen']) {
        expect(item[field].trim().length, `${item.id}.${field}`).toBeGreaterThan(0)
      }
      expect(item.sources.length).toBeGreaterThan(0)
      for (const key of item.sources) expect(refs[key], `${item.id}:${key}`).toBeDefined()
    }
  })

  it('cites only https references', () => {
    for (const [label, url] of Object.values(refs)) {
      expect(label).toBeTruthy()
      expect(new URL(url).protocol).toBe('https:')
    }
  })

  it('covers every system, both sex-specific columns and the key emergencies', () => {
    for (const system of systems) expect(items.some((item) => item.system === system), system).toBe(true)
    for (const sex of ['male', 'female']) expect(items.some((item) => item.sex === sex), sex).toBe(true)
    for (const id of ['stroke', 'chd', 'delirium', 'falls', 'bph', 'glaucoma', 'aaa']) {
      expect(items.find((item) => item.id === id)?.flags, id).toContain('urgent')
    }
  })

  it('links urgent signs, screening rows and prevention pillars to known diseases and sources', () => {
    for (const sign of urgent) for (const id of sign.ids) expect(ids.has(id), id).toBe(true)
    for (const row of screening) {
      expect(['all', 'male', 'female']).toContain(row.who)
      expect(row.range[0], row.id).toBeLessThan(row.range[1])
      if (row.soft) expect(row.soft[0], row.id).toBeLessThan(row.soft[1])
      for (const id of row.ids) expect(ids.has(id), `${row.id}:${id}`).toBe(true)
      for (const key of row.refs) expect(refs[key], `${row.id}:${key}`).toBeDefined()
    }
    for (const pillar of pillars) {
      for (const id of pillar.ids) expect(ids.has(id), id).toBe(true)
      for (const key of pillar.refs) expect(refs[key], key).toBeDefined()
    }
  })
})
