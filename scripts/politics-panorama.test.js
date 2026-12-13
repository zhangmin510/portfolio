import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { describe, expect, it } from 'vitest'

const html = readFileSync(new URL('../src/panoramas/politics-panorama.html', import.meta.url), 'utf8')
// The page keeps all facts in one DATA object; evaluate just those assignments.
const script = html.split('<script>\n{')[1].split('const $=')[0]
const DATA = vm.runInNewContext(`${script};DATA`)
const nodeIds = new Set(DATA.nodes.map((node) => node.id))

describe('politics panorama', () => {
  it('links only existing causal-map nodes', () => {
    expect(nodeIds.size).toBe(DATA.nodes.length)
    for (const [from, to] of DATA.links) {
      expect(nodeIds.has(from), from).toBe(true)
      expect(nodeIds.has(to), to).toBe(true)
    }
  })

  it('sources every timeline event and labels its evidence', () => {
    for (const event of DATA.uscn.events) {
      expect(['us', 'cn']).toContain(event.c)
      expect(['v', 'i']).toContain(event.ev)
      expect(event.p.trim().length, event.t).toBeGreaterThan(0)
      expect(event.s.length, event.t).toBeGreaterThan(0)
      for (const [label, url] of event.s) {
        expect(label).toBeTruthy()
        if (url) expect(new URL(url).protocol).toBe('https:')
      }
    }
  })

  it('cites only https references', () => {
    for (const source of DATA.src) {
      if (source.u) expect(new URL(source.u).protocol).toBe('https:')
    }
  })
})
