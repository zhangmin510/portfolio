// Optional, offline checks against publisher files provided by the caller.
// See docs/benchmark-fixtures.md for source commits and locked build steps.
// No installation, repository checkout, vendor credentials or live URLs here.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { setTimeout as tick } from 'node:timers/promises'
import { parseArgs } from 'node:util'

const { values: args } = parseArgs({
  options: {
    spa: { type: 'string' },
    products: { type: 'string' },
    report: { type: 'string' },
    playwright: { type: 'string' },
    channel: { type: 'string' },
    help: { type: 'boolean' },
  },
})
if (args.help || !args.spa || !args.products) {
  console.log(
    'node scripts/benchmark-fixtures.mjs --spa <scraping-bench root> --products <fixture-server.mjs> [--channel chrome] [--report <out.json>]',
  )
  process.exit(args.help ? 0 : 2)
}
const files = {
  LICENSE: '38323da2747ea44b3699042fb4faabb8ea146e50f947f3840903f32d95df22ee',
  'fixtures/spa/.gitignore': '07c2e2b1867215bf2c7706812eaed49758f864a9d82afd0287044adef1e65a7c',
  'fixtures/spa/app/layout.tsx': '2970d359b2a82161ed3b6c964e9524a62470174e83e2b23c921e2d2efa041063',
  'fixtures/spa/app/r/[seed]/api/next-hydration/route.ts':
    'de6f63c6e9a1d5c3cca5ac55b015263f9aa0fabe595faf206202377c592a4812',
  'fixtures/spa/app/r/[seed]/api/react-mount/route.ts':
    '63e6eddc7ed6d4c566d025d8cad22bf24870dcb0b71ff718ccf895bf04e629c5',
  'fixtures/spa/app/r/[seed]/spa/next-hydration/page.tsx':
    '3625256e06b4b35c831cbd77cae9e2d8a76c0ceb068eebfaa3da4d1551abf3f5',
  'fixtures/spa/app/r/[seed]/spa/next-hydration/work-order.tsx':
    '55df2acd18e57bd0f5267040740e1e3bc0b96cc0a95cb620f517ac4d2a3671eb',
  'fixtures/spa/app/r/[seed]/spa/react-mount/route.ts':
    '657c6045d26ca002fd463005866606223ac8b0b34d1d8720b27fb83353868304',
  'fixtures/spa/build-react-mount.mjs': 'e16376f8a95fd3a81eb46da02b1f7a013b489a163e6d4fa03890961b55bd6f3e',
  'fixtures/spa/client/react-mount.tsx': 'e5bafb23253e2b902427e9328042da67e431300e6b79797416d23001c747532d',
  'fixtures/spa/lib/data.ts': '000ef0c58da2cbfaa99d350c7a3ef4d1433a4f12cebf9109474de8ba8f91230e',
  'fixtures/spa/next.config.mjs': '9a77474deff45222f3c61875ccac4b27e3635f93f50169da57730ff64426a9f2',
  'fixtures/spa/package-lock.json': '20df6508a5b2446e43cdc49d7cecbc6818cce16a3f34b621142302a624e53351',
  'fixtures/spa/package.json': 'cfed884d1efd2d8f2779e482ffc5fb28fde101a385775d485ed4594daee7aaea',
  'fixtures/spa/tsconfig.json': '78f2a038221a1cb278966facf2a4ea50905738016af35fde92e48cfa006ff1fd',
  'package-lock.json': 'd1e67e87e847080f39eed9def57276e02d5ce1c71a550de55833da7056450fdf',
  'package.json': '682d5ef10378198a38a8ceed4f4bcac728a2f957eb646b55cd986dfae24a935c',
  'src/core/types.ts': '8dc5d9315a15017648699da650f27b76b557803020eb712226938bd09299272e',
  'src/tasks/hydration-check.ts': '2c6d111f65ef514c6748c65fea8ab0a61dfd9158c36f4d1e4b19c3c6e06e46f1',
  'src/tasks/hydration-tasks.ts': 'ee5b67e2f1b79b05613799f1729d4f74da4c34c000557dc1c11c68bdc7fba98b',
}
const spa = resolve(args.spa)
const products = resolve(args.products)
const pin = (path, expected) => {
  const actual = createHash('sha256').update(readFileSync(path)).digest('hex')
  assert.equal(actual, expected, 'Source digest mismatch for ' + path)
}
for (const [name, digest] of Object.entries(files)) pin(resolve(spa, name), digest)
pin(products, 'ab8fded85b1e90f33692688f5cf59f070c0e8b61d8cc360b16a42a2941f701fc')
const { chromium } = await import(
  args.playwright ? pathToFileURL(resolve(args.playwright)).href : 'playwright'
)
const localModule = (name) => import(pathToFileURL(resolve(spa, name)).href)
const { generateHydrationTasks } = await localModule('src/tasks/hydration-tasks.ts')
const { checkHydrationTasks } = await localModule('src/tasks/hydration-check.ts')
const { startFixtureServer, DYNAMIC_PRODUCTS } = await import(pathToFileURL(products).href)

async function localPage(browser, origin, js, visit) {
  assert.equal(new URL(origin).hostname, '127.0.0.1')
  const context = await browser.newContext({ javaScriptEnabled: js, serviceWorkers: 'block' })
  try {
    const external = []
    await context.route('**/*', (route) => {
      if (new URL(route.request().url()).origin === origin) return route.continue()
      external.push('blocked')
      return route.abort()
    })
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.setDefaultTimeout(12000)
    const result = await visit(page)
    assert.deepEqual(errors, [])
    assert.deepEqual(external, [], 'Fixture attempted to leave loopback')
    return result
  } finally {
    await context.close()
  }
}
async function hydration(browser) {
  const socket = createServer().listen(0, '127.0.0.1')
  await once(socket, 'listening')
  const port = socket.address().port
  socket.close()
  await once(socket, 'close')
  const baseUrl = 'http://127.0.0.1:' + port
  const server = spawn(
    process.execPath,
    ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)],
    {
      cwd: resolve(spa, 'fixtures/spa'),
      env: { PATH: process.env.PATH, NEXT_TELEMETRY_DISABLED: '1', CI: '1', NODE_ENV: 'production' },
      stdio: ['ignore', 'ignore', 'inherit'],
    },
  )
  const stopped = once(server, 'exit')
  try {
    const test = generateHydrationTasks({ baseUrl, seed: 'demo' })
    let ready = false
    for (let i = 0; i < 100; i++) {
      if (server.exitCode != null) throw new Error('Could not start local Next fixture')
      ready = await fetch(test[0].task.input.url, { signal: AbortSignal.timeout(1000), redirect: 'error' })
        .then((r) => r.ok)
        .catch(() => false)
      if (ready) break
      await tick(120)
    }
    assert.ok(ready, 'Next fixture did not respond')
    const verify = (row, js) =>
      localPage(browser, baseUrl, js, async (page) => {
        const requests = []
        page.on('response', (r) => {
          if (r.url() === row.dataUrl) requests.push(r.status())
        })
        const matches = async () => {
          const visible = (await page.locator('body').innerText()).replace(/\s+/g, ' ')
          return row.targets.filter((target) => visible.includes(target)).length
        }
        const response = await page.goto(row.task.input.url, { waitUntil: 'domcontentloaded' })
        assert.equal(response.status(), 200)
        const ready = await matches()
        assert.equal(ready, 0)
        if (js)
          for (const value of row.targets)
            await page.getByText(value, { exact: false }).first().waitFor({ state: 'visible' })
        else await tick(1250)
        const visible = await matches()
        assert.equal(visible, js ? 2 : 0)
        assert.deepEqual(requests, js ? [200] : [])
        return { ready, visible, dataRequests: requests.length }
      })
    const results = []
    for (const seed of ['demo', 'fixture31a', 'fixture31b']) {
      const rows = generateHydrationTasks({ baseUrl, seed })
      assert.equal(rows.length, 2)
      for (const row of rows)
        for (const url of [row.task.input.url, row.dataUrl]) assert.equal(new URL(url).origin, baseUrl)
      const checks = await checkHydrationTasks(rows)
      assert.equal(checks.length, 2)
      for (const [j, row] of rows.entries()) {
        assert.equal(row.targets.length, 2)
        const [disabled, enabled] = await Promise.all([verify(row, false), verify(row, true)])
        const { taskId, render, initialBytes, bundles } = checks[j]
        results.push({
          taskId,
          render,
          initialTextLength: initialBytes,
          bundleCount: bundles.length,
          targetCount: row.targets.length,
          disabled,
          enabled,
        })
      }
    }
    return results
  } finally {
    server.kill('SIGTERM')
    const force = setTimeout(() => server.kill('SIGKILL'), 5000)
    try {
      await stopped
    } finally {
      clearTimeout(force)
    }
  }
}

async function catalog(browser) {
  const { baseUrl, close } = await startFixtureServer()
  try {
    const url = baseUrl + '/dynamic/catalog'
    const api = baseUrl + '/api/dynamic-products'
    const json = await fetch(api, { redirect: 'error' }).then((r) => r.json())
    assert.equal(json.length, 8)
    assert.deepEqual(json, DYNAMIC_PRODUCTS)
    const original = await fetch(url, { redirect: 'error' }).then((r) => r.text())
    for (const row of json) assert.ok(!original.includes(row.name))
    const verify = (js) =>
      localPage(browser, baseUrl, js, async (page) => {
        const requests = []
        page.on('response', (r) => {
          if (r.url() === api) requests.push(r.status())
        })
        const response = await page.goto(url, { waitUntil: 'domcontentloaded' })
        assert.equal(response.status(), 200)
        const cards = page.locator('#dynamic-products article')
        const initial = await cards.count()
        assert.equal(initial, 0)
        if (js) await cards.last().waitFor()
        else await tick(1000)
        const rows = await cards.evaluateAll((entries) =>
          entries.map((entry) => ({
            id: Number(entry.dataset.productId),
            name: entry.querySelector('h2').innerText,
            category: entry.querySelector('.category').innerText,
            price: Number(entry.querySelector('.price').innerText.slice(1)),
            rating: parseFloat(entry.querySelector('.rating').innerText),
          })),
        )
        const fields = ['id', 'name', 'category', 'price', 'rating']
        const reference = json.map((row) => Object.fromEntries(fields.map((k) => [k, row[k]])))
        assert.deepEqual(rows, js ? reference : [])
        assert.deepEqual(requests, js ? [200] : [])
        return {
          ready: initial,
          visible: rows.length,
          dataRequests: requests.length,
          fieldsMatched: rows.length * fields.length,
        }
      })
    const [disabled, enabled] = await Promise.all([verify(false), verify(true)])
    return { apiRecords: json.length, disabled, enabled }
  } finally {
    await close()
  }
}

const browser = await chromium.launch({ channel: args.channel, headless: true })
try {
  const report = {
    checkedAt: new Date().toISOString(),
    node: process.version,
    browser: browser.version(),
    channel: args.channel || 'chromium',
    sources: [
      'https://github.com/opencoredev/scraping-bench/tree/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/fixtures/spa',
      'https://github.com/thunderbit-operations/scraper-benchmark/blob/f01471d6eafb345df0f009f1fb517622c43a1dd7/tools/playwright/fixture-server.mjs',
    ],
    hydration: await hydration(browser),
    catalog: await catalog(browser),
  }
  if (args.report) writeFileSync(args.report, JSON.stringify(report, null, 2) + '\n')
  console.log(
    'OK',
    report.hydration.length,
    'render pairs,',
    report.catalog.enabled.fieldsMatched,
    'product fields',
  )
} finally {
  await browser.close()
}
