import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { directoryPath, hasPage, pagePath } from '../public/benchmark-explorer/pages.js'
import { LIMITS, checkedOn, directoryPage, entryPage, indexedRecords, isIndexed, pageRecords, sitemapEntries } from './benchmark-pages.mjs'

const site = 'https://zhangmin.name'
const count = (text, pattern) => (text.match(pattern) || []).length
const all = [false, true].flatMap((en) => pageRecords.map((r) => ({ r, en, html: entryPage(r, en) })))
const addresses = new Set([false, true].flatMap((en) => [directoryPath(en), ...pageRecords.map((r) => pagePath(r.id, en))]))

describe('benchmark pages', () => {
  it('gives every benchmark, suite and index its own address in both languages', () => {
    expect(addresses.size).toBe(2 * (pageRecords.length + 1))
    expect(pageRecords.every(hasPage)).toBe(true)
    const files = readdirSync(new URL('../public/benchmark-explorer/', import.meta.url))
    for (const { id } of pageRecords) {
      expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      expect(['all', 'en', ...files, ...files.map((name) => name.split('.')[0])]).not.toContain(id)
    }
  })

  it('writes complete pages whose links lead to existing pages', () => {
    for (const { r, en, html } of all) {
      const name = `${r.id} ${en ? 'en' : 'zh'}`
      expect(count(html, /<h1>/g), name).toBe(1)
      expect(html, name).toContain(`<html lang="${en ? 'en' : 'zh-CN'}">`)
      expect(html.replace(/<[^>]+>/g, ' '), name).not.toMatch(/\bundefined\b|\[object |\bNaN\b/)
      expect(html, name).not.toMatch(/href="(?!https:\/\/|http:\/\/|\/|#|%STYLE%)/)
      expect(html, name).not.toMatch(/ style="| on[a-z]+="/)
      for (const [, path] of html.matchAll(/href="(\/benchmark-explorer\/[^"#.]+\/)(?:#[^"]*)?"/g)) expect(addresses, `${name} → ${path}`).toContain(path)
    }
  })

  it('offers only reviewed entries to search engines, with matching language versions', () => {
    expect(indexedRecords.length).toBeGreaterThan(50)
    expect(indexedRecords.length).toBeLessThan(pageRecords.length / 2)
    for (const { r, en, html } of all) {
      const canonical = `<link rel="canonical" href="${site}${pagePath(r.id, en)}">`
      if (!isIndexed(r)) {
        expect(html, r.id).toContain('content="noindex, follow"')
        expect(html, r.id).not.toMatch(/rel="canonical"|hreflang="x-default"|ld\+json/)
        continue
      }
      expect(html, r.id).toContain(canonical)
      expect(html, r.id).toContain(`<link rel="alternate" hreflang="zh-CN" href="${site}${pagePath(r.id)}">`)
      expect(html, r.id).toContain(`<link rel="alternate" hreflang="en" href="${site}${pagePath(r.id, true)}">`)
      const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
      expect(data['@graph'][0]).toMatchObject({ '@type': 'WebPage', url: site + pagePath(r.id, en), dateModified: checkedOn(r), about: { name: r.name } })
      const text = html.slice(html.indexOf('<main>'), html.indexOf('</main>')).replace(/<[^>]+>/g, '').replace(/\s+/g, '')
      expect(text.length, r.id).toBeGreaterThan(LIMITS.text)
    }
  })

  it('gives indexed pages distinct titles and descriptions', () => {
    const indexed = all.filter(({ r }) => isIndexed(r))
    const values = (pattern) => indexed.map(({ html }) => html.match(pattern)[1])
    expect(new Set(values(/<title>(.*?)<\/title>/)).size).toBe(indexed.length)
    expect(new Set(values(/<meta name="description" content="(.*?)">/)).size).toBe(indexed.length)
  })

  it('lists the same pages in the directory and the sitemap', () => {
    const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
    const listed = [...sitemap.matchAll(/<loc>([^<]*\/benchmark-explorer\/[^<]+\/)<\/loc>/g)].map(([, loc]) => loc)
    expect(listed).toEqual(sitemapEntries().map(({ loc }) => loc))
    for (const en of [false, true]) {
      const html = directoryPage(en)
      for (const r of indexedRecords) expect(html).toContain(`<a href="${pagePath(r.id, en)}">`)
      expect(count(html, /<li><a href="/g)).toBe(indexedRecords.length)
    }
  })
})
