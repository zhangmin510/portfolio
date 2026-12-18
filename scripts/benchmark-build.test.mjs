import { describe, it, expect, afterAll, beforeAll } from 'vitest'
import { mkdtemp, rm, readFile, readdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildCatalog } from './benchmark-build.mjs'

describe('published assets', () => {
  let dir, names
  const page = (name) => readFile(join(dir, 'benchmark-explorer', name), 'utf8')
  const asset = (name) => readFile(join(dir, 'assets', 'benchmark-explorer', name), 'utf8')
  const source = new URL('../public/benchmark-explorer/', import.meta.url)
  beforeAll(async () => {
    dir = await mkdtemp(join(tmpdir(), 'public-catalog-'))
    names = await buildCatalog(dir)
  }, 30000)
  afterAll(async () => {
    if (dir) await rm(dir, { recursive: true, force: true })
  })

  it('keeps the catalog and help independent and gives each immutable asset a versioned URL', async () => {
    const allReferences = new Set()
    for (const [name, js] of [
      ['index.html', ['app', 'evidence', 'start']],
      ['help.html', ['help']],
    ]) {
      const text = await page(name)
      const links = [...text.matchAll(/(?:src|href)="([^"]+)"/g)].map((a) => a[1])
      const files = new Set(
        links.filter((x) => x.startsWith('../assets/benchmark-explorer/')).map((x) => x.split('/').at(-1)),
      )
      expect(links.filter((s) => s.startsWith('./') && /\.(?:js|css|svg)(?:[?#]|$)/.test(s))).toEqual([])
      expect(
        [...files]
          .filter((s) => s.endsWith('.js'))
          .map((s) => s.split('-')[0])
          .sort(),
      ).toEqual(js)
      expect(files.size).toBe(name === 'index.html' ? 5 : 2)
      for (const f of files) {
        expect(f).toMatch(/^(?:[a-z]+-[a-zA-Z\d_-]{16}\.js|[a-z]+-[0-9a-f]{20}\.(?:css|svg))$/)
        expect((await asset(f)).length).toBeGreaterThan(100)
        allReferences.add(f)
      }
    }
    expect([...allReferences].sort()).toEqual([...names].sort())
    const entry = await asset(names.find((n) => n.startsWith('start-')))
    const app = await asset(names.find((n) => n.startsWith('app-')))
    expect(entry).toContain('./' + names.find((n) => n.startsWith('app-')))
    expect(app).toContain('./' + names.find((n) => n.startsWith('evidence-')))
    expect(entry).toContain('Reload')
    for (const name of ['intent', 'results', 'topics', 'domains', 'langs'])
      expect(app).toMatch(new RegExp('export\\s*\\{[^}]*\\b' + name + '\\b'))
    expect(entry.length).toBeLessThan(6000)
    expect(await page('index.html')).toContain('rel="modulepreload"')
    expect(await page('index.html')).toContain(
      '<script type="module" fetchpriority="high" src="../assets/benchmark-explorer/start-',
    )
    expect(await page('help.html')).toContain('<script type="module" src="../assets/benchmark-explorer/help-')
  })
  it('keeps original module paths and published evidence bytes intact', async () => {
    const files = await readdir(source)
    for (const f of files.filter((s) => !s.endsWith('.html'))) {
      const original = await readFile(new URL(f, source), 'utf8')
      expect(await page(f), f).toBe(original)
    }
  })
})
