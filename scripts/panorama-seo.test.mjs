import { sitemapEntries } from './benchmark-pages.mjs'
import { noteURLs } from './notes.mjs'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { decoratePanorama, stripNavigation } from './navigation/render.mjs'
import { displayWidth, documentTitle, panoramaUrl, shareTitle } from './panorama-seo.mjs'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const manifest = JSON.parse(read('./panoramas.json'))
const indexable = manifest.pages.filter((page) => !page.noindex)
const headOf = (html) => html.slice(0, html.search(/<\/head>/i))
const count = (text, pattern) => (text.match(pattern) || []).length
const page = { ...manifest.pages[0], slug: 'fixture', title: '投资全景图', subtitle: '成本和风险怎么算？', description: '描述 & 说明', tags: ['投资'] }
const fonts = '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet">'

describe('panorama search metadata', () => {
  it('fills missing tags once, keeps authored ones and restores the original exactly', () => {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>投资全景图</title><meta name="description" content="作者写的描述">${fonts}<script>const t='<link href="https://fonts.googleapis.com/x" rel="stylesheet">'</script></head><body><!-- <link href="https://fonts.gstatic.com/y"> --><p>正文</p></body></html>`
    const wrapped = decoratePanorama(html, page, manifest.pages)
    const head = headOf(wrapped)
    expect(stripNavigation(wrapped)).toBe(html)
    expect(decoratePanorama(wrapped, page, manifest.pages)).toBe(wrapped)
    expect(count(head, /<title>/g)).toBe(1)
    expect(head).toContain('<title>投资全景图：成本和风险怎么算？ · ZhangMin.name</title>')
    expect(count(head, /name="description"/g)).toBe(1)
    expect(head).toContain('content="作者写的描述"')
    expect(head).toContain(`<link rel="canonical" href="${panoramaUrl('fixture')}">`)
    expect(head).toContain('<meta property="og:description" content="描述 &amp; 说明">')
    expect(head).toContain('<meta property="og:image" content="https://zhangmin.name/og.jpg">')
    // Real font tags are removed; quoted markup in scripts and comments is left alone.
    expect(count(wrapped, /<link[^>]*fonts\.(?:googleapis|gstatic)\.com/g)).toBe(2)
    expect(wrapped).toContain(`const t='<link href="https://fonts.googleapis.com/x" rel="stylesheet">'`)
    expect(wrapped).toContain('<!-- <link href="https://fonts.gstatic.com/y"> -->')
    const data = JSON.parse(head.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
    expect(data['@graph'][0]).toMatchObject({ '@type': 'WebPage', url: panoramaUrl('fixture'), dateModified: page.updatedAt })
    expect(data['@graph'][1].itemListElement.map((item) => item.item)).toEqual(['https://zhangmin.name/', 'https://zhangmin.name/panoramas/', panoramaUrl('fixture')])
  })

  it('keeps split editions out of search while leaving them shareable', () => {
    const html = '<html><head><title>Search Technology</title></head><body></body></html>'
    const head = headOf(decoratePanorama(html, { ...page, noindex: true }, manifest.pages))
    expect(head).toContain('<meta name="robots" content="noindex, follow">')
    expect(head).not.toContain('rel="canonical"')
    expect(head).not.toContain('application/ld+json')
    expect(head).toContain('property="og:title"')
  })

  it('enriches only short titles and adds the site name when it fits', () => {
    expect(documentTitle('投资全景图', page)).toBe('投资全景图：成本和风险怎么算？ · ZhangMin.name')
    expect(documentTitle('PStack 与 AI 编程工作流全景图 · ZhangMin.name', page)).toBe('PStack 与 AI 编程工作流全景图 · ZhangMin.name')
    expect(documentTitle('中美搜索产品评测全景图 · 张敏', page)).toBe('中美搜索产品评测全景图 · 张敏')
    expect(documentTitle('黎曼猜想全景图 · 数学图志', page)).toBe('黎曼猜想全景图 · 数学图志 · ZhangMin.name')
    expect(displayWidth('ab中文')).toBe(3)
  })
})

describe('published panorama metadata', () => {
  it('gives every indexable page one canonical, description, sharing card and valid structured data', () => {
    for (const { slug } of indexable) {
      const head = headOf(read(`../public/panoramas/${slug}/index.html`))
      expect(count(head, /<title\b/g), slug).toBe(1)
      expect(count(head, /rel="canonical"/g), slug).toBe(1)
      expect(head, slug).toContain(`rel="canonical" href="${panoramaUrl(slug)}"`)
      for (const tag of [/name="description"/g, /property="og:title"/g, /property="og:image"/g, /name="twitter:card"/g]) {
        expect(count(head, tag), `${slug} ${tag}`).toBe(1)
      }
      const blocks = [...head.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
      expect(blocks, slug).toHaveLength(1)
      expect(JSON.parse(blocks[0][1])['@graph'][0].url, slug).toBe(panoramaUrl(slug))
    }
  })

  it('loads no Google Fonts stylesheets', () => {
    for (const { slug } of manifest.pages) {
      const markup = read(`../public/panoramas/${slug}/index.html`)
        .replace(/<!--[\s\S]*?-->|<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
      expect(/<link\b[^>]*https?:\/\/fonts\.(?:googleapis|gstatic)\.com/i.test(markup), slug).toBe(false)
    }
  })

  it('publishes a feed of indexable pages, newest first, with a GUID per update', () => {
    const feed = read('../public/panoramas/feed.xml')
    const items = [...feed.matchAll(/<item>[\s\S]*?<\/item>/g)].map(([item]) => item)
    expect(items).toHaveLength(indexable.length)
    const dates = items.map((item) => item.match(/<guid isPermaLink="false">[^#]+#(\d{4}-\d{2}-\d{2})<\/guid>/)[1])
    expect([...dates].sort().reverse()).toEqual(dates)
    for (const entry of indexable) {
      expect(feed, entry.slug).toContain(`<guid isPermaLink="false">${panoramaUrl(entry.slug)}#${entry.updatedAt}</guid>`)
    }
    for (const entry of manifest.pages.filter((item) => item.noindex)) expect(feed).not.toContain(panoramaUrl(entry.slug))
    expect(feed).toContain(`<title>${shareTitle(indexable[0]).replaceAll('&', '&amp;')}</title>`)
  })

  it('lists every indexable page once in llms.txt below the hand-written introduction', () => {
    const [intro, section] = read('../public/llms.txt').split('\n## Panoramas\n')
    expect(intro).toContain('# ZhangMin.name')
    for (const entry of indexable) expect(count(section, new RegExp(`\\]\\(${panoramaUrl(entry.slug)}\\)`, 'g')), entry.slug).toBe(1)
  })

  it('lists each sitemap URL once, including standalone pages', () => {
    const sitemap = read('../public/sitemap.xml')
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url)
    expect(new Set(urls).size).toBe(urls.length)
    for (const pathname of ['', 'panoramas/', 'benchmark-explorer/', 'china-civ/cities/', 'cube-guide/', 'keyword-film/']) {
      expect(urls).toContain(`https://zhangmin.name/${pathname}`)
    }
    for (const note of noteURLs()) expect(urls).toContain(note.loc)
    expect(urls).toHaveLength(indexable.length + 8 + noteURLs().length + sitemapEntries().length)
  })
})
