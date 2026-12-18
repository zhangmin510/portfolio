import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const published = slug => read(`../public/panoramas/${slug}/index.html`)
const manifest = JSON.parse(read('./panoramas.json'))

describe('panorama collection', () => {
  it('matches page dates in the sitemap and renders each supplied update summary', () => {
    const gallery = read('../public/panoramas/index.html')
    const sitemap = read('../public/sitemap.xml')
    for (const { slug, updatedAt, updateSummary, noindex } of manifest.pages) {
      if (noindex) {
        expect(sitemap, slug).not.toContain(`/panoramas/${slug}/`)
        expect(published(slug), slug).toContain('<meta name="robots" content="noindex, follow">')
      } else {
        expect(sitemap, slug).toContain(`/panoramas/${slug}/</loc><lastmod>${updatedAt}</lastmod>`)
      }
      if (updateSummary) {
        const card = gallery.split(`class="card" href="/panoramas/${slug}/"`)[1].split('</a>')[0]
        expect(card, slug).toContain(`datetime="${updatedAt}"`)
        expect(card, slug).toContain('card-change')
      }
    }
  })

  it('keeps search node counts, cross-references and split editions consistent', () => {
    const html = published('search-panorama')
    const data = JSON.parse(html.split('id="atlas-data" type="application/json">')[1].split('</script>')[0])
    const nodes = [...data.technology, ...data.evaluation]
    const historical = nodes.filter(node => node.era <= 5).length
    expect(html).toContain(`id="history-total">${historical}</strong>`)
    expect(html).toContain(`id="trend-total">${nodes.length - historical}</strong>`)
    for (const mode of ['technology', 'evaluation']) {
      const ids = new Set(data[mode].map(node => node.id))
      expect(ids.size).toBe(data[mode].length)
      for (const era of data.eras) {
        for (const id of era[mode + 'Ids']) expect(ids.has(id), id).toBe(true)
      }
      const split = published('search-' + mode)
      for (const node of data[mode]) {
        expect(split).toContain(node.id)
        expect(split).toContain(node.sources[0][1].replaceAll('&', '&amp;'))
      }
    }
  })
})
