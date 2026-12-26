import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import worker from './index.js'

const headersFile = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8')
const { assets } = JSON.parse(
  readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8').replace(/^\s*\/\/.*$/gm, ''),
)

const escape = (text) => text.replace(/[.+?^${}()|[\]\\]/g, '\\$&')

// Reads _headers the way Cloudflare's asset worker does: a line starting with "/"
// begins a rule, "! Name" removes a header, and other lines are "Name: value".
function parseRules(text) {
  const rules = []
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (!line || line.startsWith('#')) continue
    if (line.startsWith('/')) {
      rules.push({ path: line, set: [], unset: [] })
      continue
    }
    const rule = rules.at(-1)
    if (!rule) throw new Error(`Header before any path: ${line}`)
    if (line.startsWith('! ')) {
      rule.unset.push(line.slice(2).trim())
      continue
    }
    const separator = line.indexOf(':')
    if (separator < 1) throw new Error(`Malformed _headers line: ${line}`)
    rule.set.push([line.slice(0, separator).trim(), line.slice(separator + 1).trim()])
  }
  return rules
}

const rules = parseRules(headersFile)

// "*" matches anything and ":name" one path segment. Matching rules apply in
// file order: removals first, then a header set again by a later rule is appended.
function staticHeaders(pathname) {
  // Cloudflare sends this Cache-Control on assets before applying _headers.
  const headers = new Headers({ 'Cache-Control': 'public, max-age=0, must-revalidate' })
  const seen = new Set()
  for (const rule of rules) {
    const source = rule.path.split('*').map(escape).join('.*').replace(/:\w+/g, '[^/]+')
    if (!new RegExp(`^${source}$`).test(pathname)) continue
    rule.unset.forEach((name) => headers.delete(name))
    for (const [name, value] of rule.set) {
      if (seen.has(name.toLowerCase())) headers.append(name, value)
      else headers.set(name, value)
      seen.add(name.toLowerCase())
    }
  }
  return headers
}

async function workerHeaders(pathname, contentType) {
  const env = { ASSETS: { fetch: async () => new Response('asset', { headers: { 'Content-Type': contentType } }) } }
  return (await worker.fetch(new Request(`https://zhangmin.name${pathname}`), env)).headers
}

const NAMES = [
  'Cache-Control',
  'Content-Security-Policy',
  'Cross-Origin-Opener-Policy',
  'Permissions-Policy',
  'Referrer-Policy',
  'Strict-Transport-Security',
  'X-Content-Type-Options',
  'X-Frame-Options',
  'X-Robots-Tag',
]
const pick = (headers) => Object.fromEntries(NAMES.map((name) => [name, headers.get(name)]))

describe('static asset headers', () => {
  it('stays within the limits Cloudflare applies to _headers', () => {
    expect(rules.length).toBeLessThanOrEqual(100)
    headersFile.split('\n').forEach((line) => expect(line.length).toBeLessThanOrEqual(2000))
    for (const rule of rules) {
      expect(rule.path.split('*').length - 1).toBeLessThanOrEqual(1)
      expect(rule.set.length + rule.unset.length).toBeGreaterThan(0)
    }
  })

  it.each([
    ['/', 'text/html'],
    ['/benchmark-explorer/', 'text/html'],
    ['/benchmark-explorer/updates.xml', 'application/rss+xml'],
    ['/china-civ/cities/', 'text/html'],
    ['/keyword-film/', 'text/html'],
    ['/panoramas/', 'text/html'],
    ['/panoramas/eval-quest/', 'text/html'],
    ['/panoramas/ai-infra-book/chapters/3', 'text/html'],
    ['/panoramas/ai-infra-book/chapters/3.html', 'text/html'],
    ['/cube-guide/', 'text/html'],
    ['/assets/index-DSSFtLXP.js', 'text/javascript'],
    ['/og.jpg', 'image/jpeg'],
    ['/favicon.png', 'image/png'],
    ['/favicon-32.png', 'image/png'],
    ['/apple-touch-icon.png', 'image/png'],
    ['/sitemap.xml', 'application/xml'],
  ])('gives %s the headers the Worker sets', async (pathname, contentType) => {
    expect(pick(staticHeaders(pathname))).toEqual(pick(await workerHeaders(pathname, contentType)))
  })
})

describe('Cloudflare Web Analytics', () => {
  const directives = (policy) => Object.fromEntries(
    policy.split(';').map((part) => part.trim().split(/\s+/)).map(([name, ...values]) => [name, values]),
  )

  it.each(['/', '/panoramas/eval-quest/', '/cube-guide/'])('lets %s load the beacon and report to this origin', async (pathname) => {
    const policies = [
      staticHeaders(pathname).get('Content-Security-Policy'),
      (await workerHeaders(pathname, 'text/html')).get('Content-Security-Policy'),
    ]
    for (const policy of policies) {
      expect(directives(policy)['script-src']).toContain('https://static.cloudflareinsights.com')
      expect(directives(policy)['connect-src']).toContain("'self'")
    }
  })
})

describe('Worker routing on Cloudflare', () => {
  const runsWorker = (pathname) => assets.run_worker_first.some((rule) =>
    new RegExp(`^${rule.split('*').map(escape).join('.*')}$`).test(pathname))

  it('runs the Worker for the private room, feedback and keyword-film videos', () => {
    expect(runsWorker('/private')).toBe(true)
    expect(runsWorker('/private/')).toBe(true)
    expect(runsWorker('/private/open')).toBe(true)
    expect(runsWorker('/api/feedback')).toBe(true)
    expect(runsWorker('/keyword-film/keywords-2020-2026.mp4')).toBe(true)
    for (const pathname of [
      '/',
      '/404.html',
      '/assets/index-DSSFtLXP.js',
      '/keyword-film/',
      '/keyword-film/poster.jpg',
      '/og.jpg',
      '/panoramas/',
      '/panoramas/eval-quest/',
      '/sitemap.xml',
    ]) {
      expect(runsWorker(pathname)).toBe(false)
    }
  })

  it('lets Cloudflare answer unknown paths with the custom page and a real 404', () => {
    expect(assets.not_found_handling).toBe('404-page')
    expect(existsSync(new URL('../public/404.html', import.meta.url))).toBe(true)
  })
})
