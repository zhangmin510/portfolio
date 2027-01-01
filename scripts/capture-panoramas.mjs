// Optional authoring tool: records the text that panoramas render in the browser,
// for scripts/panorama-static.mjs. Recordings are committed, so builds need no browser.
//   npm run capture:panoramas              # pages whose source changed
//   npm run capture:panoramas -- --all     # every page
//   npm run capture:panoramas -- <slug>…   # named pages
// Needs Playwright. PLAYWRIGHT_MODULE and CHROMIUM_PATH select a local installation.
import { readFileSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE_URL, escapeMarkup, panoramaUrl } from './panorama-seo.mjs'
import { STORE, loadStaticText, withStaticText } from './panorama-static.mjs'

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright')
const publicDir = fileURLToPath(new URL('../public/', import.meta.url))
const manifest = JSON.parse(await readFile(new URL('./panoramas.json', import.meta.url), 'utf8'))
const names = process.argv.slice(2).filter((value) => !value.startsWith('--'))
const unknown = names.filter((slug) => !manifest.pages.some((page) => page.slug === slug))
if (unknown.length) throw new Error(`Unknown panorama: ${unknown.join(', ')}`)

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' }
const variants = new Map()
// Pages run at their public address, served from public/. Nothing else is requested.
async function respond(route, variant) {
  const url = new URL(route.request().url())
  if (url.origin !== SITE_URL) return route.abort()
  const body = variants.get(url.pathname)?.[variant]
  if (body) return route.fulfill({ contentType: TYPES['.html'], body })
  let file = join(publicDir, normalize(decodeURIComponent(url.pathname)))
  if (url.pathname.endsWith('/')) file = join(file, 'index.html')
  const bytes = file.startsWith(publicDir) && await readFile(file).catch(() => null)
  return bytes ? route.fulfill({ contentType: TYPES[extname(file)] || 'application/octet-stream', body: bytes }) : route.fulfill({ status: 404 })
}
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: process.env.CHROMIUM_PATH ? ['--no-sandbox'] : [],
})

// A few pages show one entry at a time, so most of their text appears only after a
// click. `entries` opens each of them in turn; the text is published beside the list
// in `beside`, and removed again before the page's script runs.
const settle = (page) => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => setTimeout(done, 20))))
async function hashEntries(page, hashes, selector) {
  const entries = []
  for (const hash of hashes) {
    await page.evaluate((value) => { location.hash = value }, hash)
    await settle(page)
    entries.push(await page.locator(selector).innerHTML())
  }
  return entries
}
const ENTRIES = {
  'ai-evaluation-atlas': {
    beside: '#view',
    async entries(page) {
      const routes = new Set()
      for (const route of ['', 'list']) {
        await hashEntries(page, [`/${route}`], '#view')
        for (const value of await page.locator('#view [data-route]').evaluateAll((nodes) => nodes.map((node) => node.dataset.route))) routes.add(value)
      }
      return hashEntries(page, [...routes].filter((route) => route.split('/').length === 3).map((route) => `/${route}`), '#view')
    },
  },
  'child-health': {
    beside: '#article',
    async entries(page) {
      const entries = new Map()
      for (const sex of ['boy', 'girl']) {
        await page.locator(`[data-sex="${sex}"]`).click()
        for (let age = 0; age < await page.locator('#ages [data-age]').count(); age += 1) {
          await page.locator(`#ages [data-age="${age}"]`).click()
          await settle(page)
          for (const item of await page.locator('#entries .entry').evaluateAll((nodes) => nodes.map((node) => node.dataset.item))) {
            if (entries.has(item)) continue
            await page.locator(`#entries .entry[data-item="${item}"]`).click()
            await settle(page)
            entries.set(item, await page.locator('#article').innerHTML())
          }
        }
      }
      return [...entries.values()]
    },
  },
  'mac-mini-use-cases': {
    beside: '#case-grid',
    async entries(page) {
      const hashes = await page.locator('#case-grid a[href^="#case/"]').evaluateAll((nodes) => nodes.map((node) => node.hash))
      return hashEntries(page, hashes, '#reader')
    },
  },
  'model-benchmark-atlas': {
    beside: '#catalog-list',
    entries: () => JSON.parse(readFileSync(join(publicDir, 'panoramas/model-benchmark-atlas/records.json'), 'utf8')).map((record) => [
      `<h3>${escapeMarkup(record.name)}</h3>`,
      ...[record.about, record.example, record.metric, record.method].filter(Boolean).map((text) => `<p>${escapeMarkup(text)}</p>`),
    ].join('')),
  },
}

// Loads one version of a page and returns each container's markup and the whole body.
async function render(slug, variant, { width = 1280, days = 0, entries = null } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, locale: 'zh-CN', timezoneId: 'Asia/Shanghai' })
  if (days) await context.clock.install({ time: Date.now() + days * 864e5 })
  await context.route('**/*', (route) => respond(route, variant))
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto(panoramaUrl(slug), { waitUntil: 'load' })
  // Some pages load their records or modules after the document.
  await page.waitForLoadState('networkidle')
  if (days) await context.clock.runFor(500)
  else await page.waitForTimeout(500)
  const result = await page.evaluate(() => {
    const clean = (root) => {
      const copy = root.cloneNode(true)
      const walker = document.createTreeWalker(copy, NodeFilter.SHOW_COMMENT)
      const comments = []
      while (walker.nextNode()) comments.push(walker.currentNode)
      comments.forEach((node) => node.remove())
      copy.querySelectorAll('[data-static-slot]').forEach((node) => node.removeAttribute('data-static-slot'))
      // Charts are redrawn on load, and their sizes are written in varying order.
      copy.querySelectorAll('canvas').forEach((node) => ['width', 'height', 'style'].forEach((name) => node.removeAttribute(name)))
      return copy
    }
    const textOf = (root) => {
      const copy = root.cloneNode(true)
      copy.querySelectorAll('script,style,template,noscript,.portfolio-navigation').forEach((node) => node.remove())
      return copy.textContent.replace(/\s+/g, ' ').trim()
    }
    const slots = {}
    const repeated = new Set()
    for (const node of document.querySelectorAll('[data-static-slot]')) {
      const id = node.dataset.staticSlot
      if (slots[id]) repeated.add(id)
      slots[id] = {
        tag: node.localName,
        selector: node.id && `#${node.id}`,
        html: clean(node).innerHTML.trim(),
        text: textOf(node).length,
        usable: !node.querySelector('script,style,iframe,object,[data-static-slot]'),
      }
    }
    for (const id of repeated) delete slots[id]
    return { slots, body: clean(document.body).innerHTML, text: textOf(document.body).length }
  })
  const opened = entries && await page.evaluate((list) => list.map((html) => {
    // Reading text only: no icons, controls or styling hooks.
    const root = new DOMParser().parseFromString(html, 'text/html').body
    root.querySelectorAll('svg,img,button,input,select,script,style,[hidden]').forEach((node) => node.remove())
    root.querySelectorAll('*').forEach((node) => {
      for (const { name } of [...node.attributes]) if (name !== 'href') node.removeAttribute(name)
      if (!node.textContent.trim()) node.remove()
    })
    return `<section>${root.innerHTML.replace(/\s+/g, ' ').trim()}</section>`
  }), await entries(page))
  await context.close()
  return { ...result, errors, opened }
}

const MIN_TEXT = 20
const signature = (rendered) => rendered.body.replace(/\s+/g, ' ').replace(/> </g, '><')

async function capture(page) {
  const html = await readFile(join(publicDir, 'panoramas', page.slug, 'index.html'), 'utf8')
  const path = `/panoramas/${page.slug}/`
  // Mark every empty container so its rendered counterpart can be found again.
  const marked = (fragments) => withStaticText(html, fragments, (index) => ` data-static-slot="${index}"`)
  variants.set(path, { original: marked([]) })
  const extra = ENTRIES[page.slug]
  const [now, later, phone, open] = await Promise.all([
    render(page.slug, 'original'),
    render(page.slug, 'original', { days: 45 }),
    render(page.slug, 'original', { width: 390 }),
    extra && render(page.slug, 'original', { entries: extra.entries }),
  ])
  // Options are controls rather than reading matter. Text that depends on the
  // date or on chance would be wrong by the time somebody reads it.
  let fragments = Object.entries(now.slots)
    .filter(([id, slot]) => slot.usable && slot.text >= MIN_TEXT && slot.tag !== 'select' && later.slots[id]?.html === slot.html)
    .map(([id, slot]) => ({ index: Number(id), tag: slot.tag, html: slot.html }))
  if (extra) {
    const [id, slot] = Object.entries(now.slots).find(([, { selector }]) => selector === extra.beside) ?? []
    if (!id || !open.opened.length) throw new Error(`${page.slug}: no entries were found for ${extra.beside}`)
    fragments = fragments.filter(({ index }) => index !== Number(id))
    fragments.push({ index: Number(id), tag: slot.tag, html: [slot.html, ...open.opened].join('\n'), clear: true })
  }
  // Static text must never show in the finished page: the result has to match the
  // page without it, on desktop and on a phone. Containers that the page's script
  // adds to are emptied first, and left out if that is not enough.
  const stable = signature(now) === signature(later)
  for (;;) {
    variants.get(path).filled = marked(fragments)
    const [desktop, mobile] = await Promise.all([
      render(page.slug, 'filled'), render(page.slug, 'filled', { width: 390 }),
    ])
    const differs = ({ index }) => (
      desktop.slots[index]?.html !== now.slots[index].html || mobile.slots[index]?.html !== phone.slots[index]?.html
    )
    if (!fragments.some(differs)) {
      const same = signature(desktop) === signature(now) && signature(mobile) === signature(phone)
      if (stable && !same) throw new Error('static text changes the finished page')
      if (desktop.errors.join() !== now.errors.join()) throw new Error(`new script error: ${desktop.errors.join('; ')}`)
      break
    }
    fragments = fragments.flatMap((fragment) => {
      if (!differs(fragment)) return fragment
      if (!fragment.clear) return { ...fragment, clear: true }
      console.log(`  ${page.slug}: left out container ${fragment.index}`)
      return []
    })
  }
  variants.delete(path)
  return { fragments: fragments.sort((a, b) => a.index - b.index), stable }
}

await mkdir(STORE, { recursive: true })
const queue = []
for (const page of manifest.pages) {
  if (page.noindex || (names.length && !names.includes(page.slug))) continue
  if (!names.length && !process.argv.includes('--all') && (await loadStaticText(page.slug))?.source === page.sourceSha256) continue
  queue.push(page)
}
let failed = 0
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let page = queue.shift(); page; page = queue.shift()) {
    const file = new URL(`${page.slug}.json`, STORE)
    try {
      const { fragments, stable } = await capture(page)
      // Pages that already ship their text keep an empty recording, so they are not checked again.
      await writeFile(file, `${JSON.stringify({ source: page.sourceSha256, fragments }, null, 1)}\n`)
      console.log(`${page.slug}: ${fragments.length} containers, ${fragments.reduce((sum, { html }) => sum + html.length, 0)} characters${stable ? '' : ' (page varies between loads)'}`)
    } catch (error) {
      failed += 1
      await rm(file, { force: true })
      console.error(`${page.slug}: ${error.message}`)
    }
  }
}))
await browser.close()
if (failed) process.exitCode = 1
