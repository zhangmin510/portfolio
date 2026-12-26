import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { describe, expect, it } from 'vitest'
import { painFeed } from './ai-pain-points/feed.mjs'
import { stripNavigation } from './navigation/render.mjs'
import { panoramaUrl, rfc822Date } from './panorama-seo.mjs'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const slug = 'ai-pain-points'
const page = JSON.parse(read('./panoramas.json')).pages.find(entry => entry.slug === slug)
const html = read('../' + page.source)
const deployed = file => read('../public/panoramas/' + slug + '/' + file)
const block = id => html.split('<script id="pain-' + id + '"')[1].split('</script>')[0].replace(/^[^>]*>/, '')
const data = JSON.parse(block('data'))
const stats = JSON.parse(block('stats'))
const rules = runInNewContext(block('logic') + '\n;PainRules')
const ids = new Set(data.problems.map(p => p.id))
const sample = key => stats.samples.find(s => s.key === key)
const query = text => data.problems.filter(p =>
  rules.matches(p, data.groups.find(g => g.id === p.group).label, text)).map(p => p.id)

describe('AI 使用痛点与解决方案全景图', () => {
  it('publishes an independent HTML document with matching metadata and anchors', () => {
    expect(stripNavigation(deployed('index.html'))).toBe(html)
    expect(html).not.toMatch(/<script[^>]*\bsrc=|<link[^>]*stylesheet|<iframe\b/)
    expect(page.description).toContain(data.groups.length + ' 类场景')
    expect(page.description).toContain(data.problems.length + ' 个问题')
    expect(page.updatedAt).toBe(data.releases[0].date)
    expect(html).toContain('id="checked" datetime="' + data.checked + '"')
    expect(html).toContain(panoramaUrl(slug) + 'feed.xml')
    expect(block('app')).not.toMatch(/fetch\(|sendBeacon|XMLHttpRequest|WebSocket/)
    expect(html).not.toMatch(/\/Users\/|\/private\/tmp\/|@@\w+@@/)
  })

  it('finds the topic in the directory with or without spaces around AI', () => {
    const directory = read('../public/panoramas/index.html')
    const card = directory.split('class="card" href="/panoramas/' + slug + '/"')[1]
    const index = card.match(/data-search="([^"]+)"/)[1].toLowerCase()
    for (const text of ['AI使用痛点', 'AI 使用 痛点', 'AI痛点', 'AI使用问题', '费用', 'AI幻觉']) {
      expect(text.toLowerCase().split(/\s+/).every(term => index.includes(term)), text).toBe(true)
    }
  })

  it('keeps the steps, evidence, tools, checks and failure options available for each symptom', () => {
    expect(ids.size).toBe(data.problems.length)
    expect(ids.size).toBeGreaterThanOrEqual(18)
    expect(new Set(data.groups.map(g => g.id))).toEqual(new Set(data.problems.map(p => p.group)))
    const fallback = html.split('<noscript id="static-guide">')[1].split('</noscript>')[0]
    for (const p of data.problems) {
      expect(p.id).toMatch(/^[a-z][a-z0-9-]+$/)
      expect(p.steps).toHaveLength(3)
      expect(fallback).toContain('<summary>' + p.title + '</summary>')
      for (const text of [...p.steps, p.check]) expect(fallback).toContain(text)
      for (const text of [p.action, p.evidence, p.prompt, p.check, p.fallback, ...p.steps]) {
        expect(text.trim().length, p.id).toBeGreaterThan(8)
      }
      expect(p.refs.length).toBeGreaterThan(0)
      expect(Boolean(p.feature)).toBe(p.docs.length > 0)
      expect(rfc822Date(p.reviewed)).toBeTruthy()
      expect(p.reviewed <= data.checked).toBe(true)
      expect(data.releases.some(r => r.items.includes(p.id))).toBe(true)
      expect(data.events.some(e => e.issue === p.id)).toBe(true)
      for (const id of [...p.refs, ...p.docs]) expect(data.sources[id]?.label, id).toBeTruthy()
    }
    const urls = Object.values(data.sources).map(s => s.url)
    expect(urls.length).toBeGreaterThanOrEqual(44)
    expect(new Set(urls).size).toBe(urls.length)
    for (const url of urls) expect(new URL(url).protocol).toBe('https:')
    for (const [, id] of html.matchAll(/href="#issue\/([a-z-]+)"/g)) expect(ids.has(id)).toBe(true)
  })

  it('dates public evidence separately from releases and generates a topical RSS feed', () => {
    const dates = data.events.map(e => e.date)
    expect(dates).toEqual([...dates].sort().reverse())
    for (const e of data.events) {
      expect(rfc822Date(e.date)).toBeTruthy()
      expect(e.date <= data.checked).toBe(true)
      expect(ids.has(e.issue)).toBe(true)
      expect(data.sources[e.source]).toBeTruthy()
    }
    const rss = deployed('feed.xml')
    expect(rss).toBe(painFeed(html, page))
    expect(rss.match(/<item>/g)).toHaveLength(data.releases.length)
    for (const release of data.releases) {
      expect(rss).toContain('#release-' + release.date + '</guid>')
      expect(new Set(release.items).size).toBe(release.items.length)
      for (const id of release.items) expect(rss).toContain('#issue/' + id + '&quot;')
    }
    expect(() => painFeed(html, { ...page, updatedAt: '2001-01-01' })).toThrow(/date/)
  })

  it('finds everyday wordings, normalized text and intersecting search terms', () => {
    for (const [term, id] of [
      ['附件读不全', 'files'], ['AI 失忆', 'memory'], ['ＡＩ幻觉', 'citation'],
      ['信息过期', 'conditions'], ['不按要求', 'retry'], ['改图', 'local-edit'],
      ['Ｅｘｃｅｌ 算错', 'spreadsheet'], ['断点续传', 'resume'], ['误删', 'protect'],
    ]) expect(query(term), term).toContain(id)
    expect(query('填入不存在的搜索词01298765')).toEqual([])
    expect(query('')).toHaveLength(ids.size)
  })
})

describe('2026 年 12 月 10 日公开访谈快照', () => {
  it('accounts for overlaps and missing scene labels without counting missing tags as successes', () => {
    expect(stats.version).toBe('2026-12-10')
    expect(stats.interviews).toBe(187098)
    expect(stats.chinese).toBe(2426)
    expect(sample('zh').n).toBe(1877)
    expect(sample('total').n).toBe(147503)
    const scenes = stats.samples.filter(s => s.scene)
    expect(scenes).toHaveLength(32)
    expect(scenes.reduce((n, s) => n + s.n, 0)).toBe(144772)
    expect(stats.groups).toBe(9)
    expect(stats.tags).toHaveLength(33)
    for (const s of stats.samples) {
      expect(s.counts.length).toBe(stats.tags.length)
      expect(data.reading[s.key]).toHaveLength(2)
      for (const key of data.reading[s.key]) expect(ids.has(key)).toBe(true)
      expect(s.counts.every(([n,m]) => 0 <= m && m <= n && n <= s.n)).toBe(true)
      for (const depth of [1,2]) {
        const main = rules.chartRows(stats, s, depth, 1)
        expect(main.reduce((n,r) => n + r.count, 0)).toBe(s.n)
        const rows = rules.chartRows(stats, s, depth, 0)
        expect(rows.every((row,i) => i === 0 || row.pct <= rows[i-1].pct)).toBe(true)
      }
    }
    const csv = rules.statsCSV(stats)
    expect(csv.charCodeAt(0)).toBe(0xfeff)
    expect(csv.trim().split('\r\n')).toHaveLength(1 + 38 * 33)
  })

  it('reproduces the visible examples using integer counts and the correct denominators', () => {
    for (const [key, name, depth, mode, n, matched, share] of [
      ['total','没有按要求做',1,0,147503,37272,'25.3'],
      ['total','信息有误',1,1,147503,21971,'14.9'],
      ['retries','没有按要求做',1,0,25242,11345,'44.9'],
      ['retries','信息有误',1,0,25242,5090,'20.2'],
      ['other_retry','没有按要求做',1,0,16839,7376,'43.8'],
      ['Writing and editing text','内容空泛或雷同',2,0,5797,2372,'40.9'],
    ]) {
      const s = sample(key)
      expect(s.n).toBe(n)
      const row = rules.chartRows(stats, s, depth, mode).find(r => r.name === name)
      expect(row.count).toBe(matched)
      expect(row.pct.toFixed(1)).toBe(share)
    }
  })
})

describe('private follow-up records', () => {
  const time = '2026-12-26T04:00:00.000Z'
  const event = { time, edition: '2026-12-26', product: 'Example', memo: '第一轮', solution: '复查条件', result: '部分有效' }
  const record = { id: 'spreadsheet', title: '表格核对', history: [event] }
  const parse = records => rules.parseArchive(JSON.stringify({schema:'pain-journal-1', records}),ids)

  it('merges repeated imports once, keeps history and flags only changed public guidance', () => {
    const newer = { ...event, time: '2026-12-27T04:00:00.000Z', result: '已验证有效', memo:'第二轮' }
    const merged = rules.merge(parse([record]), parse([{...record, history: [event, newer]}]))
    expect(merged[0].history).toEqual([newer,event])
    expect(rules.merge(merged,merged)).toEqual(merged)
    expect(rules.needsReview(record, [{ date: '2026-12-27', items:['spreadsheet'] }])).toBe(true)
    expect(rules.needsReview(record, [{ date: '2026-12-27', items:['voice'] }])).toBe(false)
    expect(rules.needsReview(record, [{ date: '2026-12-26', items:['spreadsheet'] }])).toBe(false)
    expect(parse([{...record,id:'custom-abc456'}])).toHaveLength(1)
  })

  it('rejects invalid backups before changing existing records', () => {
    expect(() => parse([record,record])).toThrow()
    for (const id of ['invalid','custom-a"><b>','__proto__',['custom-abc456']]) {
      expect(() => parse([{...record,id}])).toThrow()
    }
    for (const invalid of [{result:'未知'}, {time:'yesterday'}, {memo:'a'.repeat(501)}, {edition: 'later'}]) {
      expect(() => parse([{...record,history:[{...event,...invalid}]}])).toThrow()
    }
    expect(() => rules.parseArchive('{"records":[]}',ids)).toThrow()
  })
})
