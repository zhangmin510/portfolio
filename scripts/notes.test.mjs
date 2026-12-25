import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { notePages, notes } from './notes.mjs'
import { lessons } from './notes-content.mjs'
const asset = (relative) =>
  readFileSync(new URL('../public/' + relative, import.meta.url))
const manifest = JSON.parse(
  readFileSync(new URL('./panoramas.json', import.meta.url), 'utf8'),
)

describe('public reader', () => {
  it('publishes all formats from the same lesson data', () => {
    const outputs = notePages()
    for (const [name, text] of outputs)
      expect(asset('notes/' + name).toString(), name).toBe(text)
    for (const n of notes) {
      const article = outputs.get(n.slug + '/index.html')
      const md = outputs.get(n.slug + '/article.md')
      expect(outputs.get('feed.xml')).toContain(n.title)
      expect(article).toContain('href="' + n.lab + '"')
      expect(md).toContain(lessons[n.slug].source[1])
      expect(md).toContain(lessons[n.slug].quiz.at(-1))
      expect(article).toContain(lessons[n.slug].quiz.at(-1))
      expect(
        asset('panoramas/' + n.related + '/index.html').toString(),
      ).toContain('/notes/' + n.slug + '/')
    }
  })
  it('keeps both the header link and next topic on every panorama', () => {
    for (const p of manifest.pages) {
      const html = asset('panoramas/' + p.slug + '/index.html').toString()
      expect(html).toContain('data-pano-reader')
      if (html.includes('data-visualize-standalone')) {
        expect(html).toContain('<script data-pano-reader>')
      } else {
        expect(html).toContain('/panoramas/reading.js')
      }
      expect(html).toContain('data-pano-save="' + p.slug + '"')
      expect(html).toContain('data-pano-share')
      expect(html).toContain('class="portfolio-guide-next"')
    }
  })
  it('provides distinct live assets for every sharing card', () => {
    const covers = new Set()
    // Read the source HTML of the two built apps as well. CI runs tests
    // before the production build has copied these files to public/.
    const pages = [
      '../index.html',
      'benchmark-explorer/index.html',
      'benchmark-explorer/help.html',
      '../sites/china-civ/index.html',
      '../sites/china-civ/cities/index.html',
      'cube-guide/index.html',
      'keyword-film/index.html',
      ...manifest.pages.map((p) => 'panoramas/' + p.slug + '/index.html'),
      'panoramas/index.html',
      'notes/index.html',
      ...notes.map((n) => 'notes/' + n.slug + '/index.html'),
    ]
    for (const page of pages) {
      const html = asset(page).toString().split('</head>')[0]
      const img = html.match(
        /<meta property="og:image" content="https:\/\/zhangmin.name\/([^"]+)/,
      )?.[1]
      expect(img, page).toBeTruthy()
      expect(img, page).not.toBe('og.jpg')
      expect(html, page).toContain('name="twitter:image" content="https://zhangmin.name/' + img + '"')
      expect(html, page).toMatch(/property="og:image:alt" content="[^"]+"/)
      expect(html, page).toMatch(/name="twitter:image:alt" content="[^"]+"/)
      expect(html.indexOf('property="og:image:alt"'), page).toBeGreaterThan(html.indexOf('property="og:image"'))
      expect(covers.has(img), page).toBe(false)
      covers.add(img)
      const bytes = asset(img)
      expect(bytes.length).toBeGreaterThan(1024)
      if (img.startsWith('lab/')) {
        expect(bytes.readUInt32BE(16)).toBe(1200)
        expect(bytes.readUInt32BE(20)).toBe(630)
      }
    }
  })
})
