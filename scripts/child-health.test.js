import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const html = readFileSync(new URL('../src/panoramas/child-health.html', import.meta.url), 'utf8')
const embedded = (name) => JSON.parse(html.split('id="' + name + '">')[1].split('</script>')[0])
const items = embedded('illnesses')
const stats = embedded('outpatient')

describe('child health handbook', () => {
  it('keeps each record addressable, sourced, and complete', () => {
    expect(new Set(items.map(item => item.id)).size).toBe(items.length)
    for (const item of items) {
      expect(item.id).toMatch(/^[a-z0-9-]+$/)
      expect(['all', 'boy', 'girl']).toContain(item.sex)
      expect(['observe', 'visit', 'today', 'emergency']).toContain(item.level)
      for (const field of ['name', 'window', 'symptoms', 'care', 'alert']) {
        expect(item[field].trim().length).toBeGreaterThan(0)
      }
      expect(item.freq).toHaveLength(6)
      expect(item.freq.some(Boolean)).toBe(true)
      for (const n of item.freq) expect([0, 1, 2, 3, 4]).toContain(n)
      expect(item.sources.length).toBeGreaterThan(0)
      for (const [label, url] of item.sources) {
        expect(label).toBeTruthy()
        expect(new URL(url).protocol).toBe('https:')
      }
    }
  })
  it('includes stage-specific and urgent topics across all six ages for each sex', () => {
    for (let i = 0; i < 6; i++) {
      for (const sex of ['boy', 'girl']) {
        const group = items.filter(item => item.freq[i] && ['all', sex].includes(item.sex))
        expect(group.some(item => item.sex === sex)).toBe(true)
        expect(group.some(item => item.level === 'emergency')).toBe(true)
      }
    }
    for (const id of ['anaphylaxis', 'testicular-torsion', 'ovarian-torsion', 'meningitis', 'intussusception']) {
      expect(items.find(item => item.id === id)?.level).toBe('emergency')
    }
  })
  it('matches the same age, sex and diagnosis codes in both years', () => {
    const prior = embedded('outpatient-2023')
    expect(prior.total).toEqual([389643,363814,521346,485269,507394,469537,515099,477806])
    expect(prior.groups.map(row => row.slice(0, 2))).toEqual(stats.groups.map(row => row.slice(0, 2)))
    expect(prior.groups.find(([code]) => code === 'A09')[2]).toEqual([94836,79268,83355,69597,43444,33206,32524,30683])
    for (const [, , counts] of prior.groups) {
      expect(counts).toHaveLength(8)
      expect(counts.every((n,i) => Number.isInteger(n) && n >= 0 && n <= prior.total[i])).toBe(true)
    }
  })
  it('keeps 2024 outpatient denominators and male/female column order intact', () => {
    expect(stats.total).toEqual([369021,343735,503017,467378,515973,479017,501945,467062])
    expect(new Set(stats.groups.map(([code]) => code)).size).toBe(24)
    expect(stats.groups.find(([code]) => code === 'J00-J11')[2]).toEqual(
      [335567,309568,474481,440284,449484,410219,405939,374445],
    )
    for (const [, , counts] of stats.groups) {
      expect(counts).toHaveLength(8)
      expect(counts.every((n,i) => Number.isInteger(n) && n >= 0 && n <= stats.total[i])).toBe(true)
    }
  })
})
