import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { guides } from './navigation/guides.mjs'

const read = (file) => readFileSync(new URL(file, import.meta.url))
const manifest = JSON.parse(read('./panoramas.json'))
const slugs = manifest.pages.map((page) => page.slug)
describe('guide coverage and social cards', () => {
  it('ships a guide for every topic and valid follow-on destinations', () => {
    expect(Object.keys(guides).sort()).toEqual([...slugs].sort())
    for (const slug of slugs) {
      const [first, practice, next] = guides[slug]
      expect(first.length).toBeGreaterThan(8)
      expect(practice.length).toBeGreaterThan(12)
      if (next) {
        expect(next).not.toBe(slug)
        expect(slugs).toContain(next)
      }
      const page = read(`../public/panoramas/${slug}/index.html`).toString()
      expect(page, slug).toContain('popovertarget="portfolio-guide"')
    }
  })
  it('uses the new 1200x630 covers on the selected pages', () => {
    for (const slug of [
      'home',
      'emerging-languages',
      'ai-pain-points',
      'personal-enterprise-context',
      'human-ai-agreement',
      'ai-search-benchmark-paper',
      'llm-train-infer-pipeline',
    ]) {
      const png = read(`../public/lab/${slug}.png`)
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
      const html = read(
        slug === 'home'
          ? '../index.html'
          : `../public/panoramas/${slug}/index.html`,
      ).toString()
      for (const property of ['og:image', 'twitter:image']) {
        expect(html, slug).toContain(
          `"${property}" content="https://zhangmin.name/lab/${slug}.png"`,
        )
      }
    }
  })
})
