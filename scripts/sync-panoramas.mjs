import { painFeed } from './ai-pain-points/feed.mjs'
import { notePages, noteURLs } from './notes.mjs'
import { decoratePanorama, stripNavigation, navigation, css } from './navigation/render.mjs'
import { COLLECTION_URL, SITE_URL, directoryHeadTags, escapeMarkup, isIndexable, llmsText, panoramaFeed, panoramaUrl, sitemapXml } from './panorama-seo.mjs'
import { restoreReaderAssets, splitReaderAssets } from './reader-assets.mjs'
import { equitySnapshot } from '../sites/ai-equity-atlas/build.mjs'
import { fedAtlasSnapshot } from '../sites/fed-rate-cycles/build.mjs'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Canonical sources are relative to portfolio/, never to a user Downloads folder.
// A clean portfolio checkout can recover the originals from its published copies:
// undoing the publication transforms restores their recorded SHA-256.
const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const manifestPath = path.join(projectDir, 'scripts/panoramas.json')
const manifestText = await readFile(manifestPath, 'utf8')
const manifest = JSON.parse(manifestText)
const check = process.argv.includes('--check')
const outputDir = path.join(projectDir, 'public/panoramas')
const errors = []
let restored = 0

if (manifest.version !== 1 || manifest.basePath !== '/panoramas/') {
  throw new Error('Unsupported panorama manifest version or basePath')
}
const slugs = new Set()
for (const page of manifest.pages) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(page.slug) || slugs.has(page.slug)) {
    throw new Error(`Invalid or repeated panorama slug: ${page.slug}`)
  }
  if (!page.title || !page.description || !page.category || !page.source) {
    throw new Error(`Incomplete panorama entry: ${page.slug}`)
  }
  if (page.noindex !== undefined && typeof page.noindex !== 'boolean') {
    throw new Error(`noindex must be true or false: ${page.slug}`)
  }
  slugs.add(page.slug)
}

const hash = (bytes) => createHash('sha256').update(bytes).digest('hex')
const exists = async (file) => access(file).then(() => true, () => false)
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character])
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function replaceScriptSrc(html, from, to) {
  const pattern = new RegExp(`(<script\\b[^>]*?\\bsrc\\s*=\\s*)(["'])${escapeRegExp(from)}\\2`, 'gi')
  return html.replace(pattern, (_match, prefix, quote) => `${prefix}${quote}${to}${quote}`)
}

const exportPrefix = `(["']<!DOCTYPE html>\\\\n["']\\s*\\+\\s*)`
const exportExpression = '(clone\\.outerHTML|document\\.documentElement\\.outerHTML)'
const exportReplacements = manifest.vendors.map((vendor) => (
  `.replaceAll(${JSON.stringify(`${manifest.basePath}vendor/${vendor.file}`)}, ${JSON.stringify(vendor.url)})`
)).join('')

function preserveStandaloneDownloads(html) {
  // Match only the authored doctype + document serialization used by HTML
  // download functions. Minified libraries and other outerHTML uses are untouched.
  const pattern = new RegExp(`${exportPrefix}${exportExpression}`, 'g')
  return html.replace(pattern, (_match, prefix, expression) => (
    `${prefix}(${expression})${exportReplacements}`
  ))
}

function restoreDownloadExpressions(html) {
  const pattern = new RegExp(`${exportPrefix}\\(${exportExpression}\\)${escapeRegExp(exportReplacements)}`, 'g')
  return html.replace(pattern, (_match, prefix, expression) => `${prefix}${expression}`)
}

function localize(html) {
  const localized = manifest.vendors.reduce((result, vendor) => replaceScriptSrc(
    result, vendor.url, `${manifest.basePath}vendor/${vendor.file}`,
  ), html)
  return preserveStandaloneDownloads(localized)
}

function restoreOriginal(html) {
  html = stripNavigation(html)
  return manifest.vendors.reduce((result, vendor) => replaceScriptSrc(
    result, `${manifest.basePath}vendor/${vendor.file}`, vendor.url,
  ), restoreDownloadExpressions(html))
}

async function saveOrCheck(file, expected) {
  const current = await readFile(file).catch(() => null)
  const bytes = Buffer.isBuffer(expected) ? expected : Buffer.from(expected)
  if (current?.equals(bytes)) return
  if (check) {
    errors.push(`${path.relative(projectDir, file)} is missing or out of date`)
    return
  }
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, bytes)
}

for (const vendor of manifest.vendors) {
  if (!/^[a-zA-Z0-9.-]+\.js$/.test(vendor.file)) throw new Error(`Invalid vendor filename: ${vendor.file}`)
  const destination = path.join(outputDir, 'vendor', vendor.file)
  let bytes = await readFile(destination).catch(() => null)
  if (!bytes || hash(bytes) !== vendor.sha256) {
    if (check) {
      errors.push(`Vendor checksum mismatch or missing file: ${vendor.file}`)
      continue
    }
    bytes = vendor.source ? await readFile(path.resolve(projectDir, vendor.source)).catch(() => null) : null
    if (!bytes || hash(bytes) !== vendor.sha256) {
      const response = await fetch(vendor.url, { signal: AbortSignal.timeout(30000) })
      if (!response.ok) throw new Error(`Cannot download ${vendor.url}: HTTP ${response.status}`)
      bytes = Buffer.from(await response.arrayBuffer())
    }
    if (hash(bytes) !== vendor.sha256) throw new Error(`Downloaded vendor checksum mismatch: ${vendor.file}`)
    await saveOrCheck(destination, bytes)
  }
}

for (const page of manifest.pages) {
  const destination = path.join(outputDir, page.slug, 'index.html')
  const sourcePath = path.resolve(projectDir, page.source)
  let source
  if (await exists(sourcePath)) {
    source = stripNavigation(await readFile(sourcePath, 'utf8'))
  } else {
    source = restoreOriginal(await readFile(destination, 'utf8').catch(() => {
      throw new Error(`Both source and published snapshot are missing for ${page.slug}: ${sourcePath}`)
    }))
    if (page.chapterTemplateCount !== undefined) {
      source = await restoreReaderAssets(source, page.chapterTemplateCount, path.dirname(destination))
    }
    if (!page.sourceSha256 || hash(source) !== page.sourceSha256) {
      throw new Error(`Published snapshot does not restore the recorded source for ${page.slug}`)
    }
    restored += 1
  }
  const sourceSha256 = hash(source)
  if (check && page.sourceSha256 !== sourceSha256) {
    errors.push(`Source checksum changed for ${page.slug}; run the sync command`)
  }
  page.sourceSha256 = sourceSha256
  if (page.chapterTemplateCount !== undefined) {
    const reader = splitReaderAssets(source, page.chapterTemplateCount)
    for (const [file, content] of reader.files) {
      await saveOrCheck(path.join(path.dirname(destination), file), content)
    }
    source = reader.html
  }
  if (page.slug === 'ai-pain-points') {
    await saveOrCheck(path.join(path.dirname(destination), 'feed.xml'), painFeed(source, page))
  }
  if (page.slug === 'ai-equity-atlas') {
    await saveOrCheck(path.join(path.dirname(destination), 'listings.json'), await equitySnapshot())
  }
  if (page.slug === 'fed-rate-cycles') {
    await saveOrCheck(path.join(path.dirname(destination), 'data', 'atlas.json'), await fedAtlasSnapshot())
  }
  await saveOrCheck(destination, decoratePanorama(localize(source), page, manifest.pages))
}

const categories = [...new Set(manifest.pages.map((page) => page.category))]
const colors = ['#81d5b8', '#e9c384', '#a7bafa', '#d5aeec', '#ebaabd']
const colorsByCategory = new Map(categories.map((category, index) => [category, colors[index % colors.length]]))
const cards = manifest.pages.map((page, index) => {
  const search = [page.title, page.subtitle, page.description, page.category, ...page.tags, page.slug, page.updateSummary].join(' ')
  return `<a class="card" href="${manifest.basePath}${page.slug}/" data-updated="${page.updatedAt}" data-category="${escapeHtml(page.category)}" data-search="${escapeHtml(search)}" style="--card-accent:${colorsByCategory.get(page.category)}">
      <div class="card-top"><span class="card-category">${escapeHtml(page.category)}</span><span class="card-number">${String(index + 1).padStart(2, '0')}</span></div>
      <h2>${escapeHtml(page.title)}</h2>
      <p class="card-subtitle">${escapeHtml(page.subtitle)}</p>
      <p class="card-description">${escapeHtml(page.description)}</p>${page.updateSummary ? `
      <p class="card-description card-change" hidden>${escapeHtml(page.updateSummary)}</p>` : ''}
      <div class="tags">${page.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
      <div class="card-bottom"><time datetime="${page.updatedAt}">${page.updatedAt.replaceAll('-', '.')}</time><span class="card-link">打开全景 <span aria-hidden="true">→</span></span></div>
    </a>`
}).join('\n')

const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark">
  <title>全景图 · ZhangMin.name</title>
${directoryHeadTags(manifest)}
  <style>${css}</style>
  <link rel="stylesheet" href="/panoramas/directory.css">
</head>
<body>
  <div class="wrap">
    <header class="masthead row">
      <a class="logo" href="/" aria-label="张敏的主页"><b>&gt;_</b>zhangmin<span>.name</span></a>
      ${navigation({slug:"panoramas"})}
    </header>
    <main>
      <section class="hero row" aria-labelledby="page-title">
        <div class="intro"><h1 id="page-title">全景图<span>。</span></h1><p>${manifest.pages.length} 张交互图谱 · ${categories.length} 个主题</p></div>
        <div class="hero-actions">
          <button id="saved-filter" type="button" aria-pressed="false" aria-label="我的收藏" title="只看保存在当前浏览器的收藏" hidden>收藏 <span>0</span></button>
          <a class="private-space" href="https://personal-atlas-room.zhangmin510.chatgpt.site/" target="_blank" rel="noopener noreferrer nofollow" title="仅限本人登录后查看"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>私人空间</a>
          <a href="/panoramas/feed.xml">订阅 RSS ↗</a>
        </div>
      </section>
      <section aria-label="全景图目录">
        <div class="tools">
          <label class="searchbox"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.5"></circle><path d="m16 16 6 6"></path></svg><input id="search" aria-label="搜索全景图" type="search" placeholder="搜问题、标题或关键词" autocomplete="off"></label>
          <select id="category" aria-label="选择主题">
            <option value="">全部主题</option>
            ${categories.map(category => `<option value="${escapeHtml(category)}">${escapeHtml(category)} · ${manifest.pages.filter(page => page.category === category).length}</option>`).join('')}
          </select>
          <div class="view-toggle" role="group" aria-label="卡片内容" hidden>
            <button type="button" data-view="intro" aria-pressed="true">看介绍</button>
            <button type="button" data-view="updates" aria-pressed="false">看更新</button>
          </div>
        </div>
        <div class="filters" role="group" aria-label="按主题筛选"><button class="filter" type="button" data-category="" aria-pressed="true">全部<small>${manifest.pages.length}</small></button>${categories.map((category) => `<button class="filter" type="button" data-category="${escapeHtml(category)}" aria-pressed="false">${escapeHtml(category)}<small>${manifest.pages.filter((page) => page.category === category).length}</small></button>`).join('')}</div>
        <div class="result-line row">
          <span id="result-count" role="status" aria-live="polite">展示 ${manifest.pages.length} / ${manifest.pages.length} 张全景图</span>
          <span class="result-date">最近更新 ${manifest.updatedAt.replaceAll('-', '.')}</span>
          <button type="button" id="clear-filter" hidden>清空筛选 ×</button>
        </div>
        <p class="release-note" hidden>按更新日从新到旧排列，数据截止时间见各专题。</p>
        <div class="grid" id="gallery">
          ${cards}
        </div>
        <div class="empty" id="empty" hidden><h2>没有找到匹配的全景图</h2><p>试试其他关键词，或浏览全部主题。</p><button type="button" class="reset" id="reset">查看全部全景图</button></div>
        <noscript><p>所有全景图已列于上方。开启 JavaScript 后可使用搜索和主题筛选。</p></noscript>
      </section>
    </main>
    <footer class="footer row"><span>© 张敏 · zhangmin.name</span><a href="/">← 个人主页</a></footer>
  </div>
  <script src="/panoramas/directory.js" defer></script>
</body>
</html>
`

await saveOrCheck(path.join(outputDir, 'index.html'), html)
await saveOrCheck(path.join(outputDir, 'feed.xml'), panoramaFeed(manifest))

// The latest commit that touched a page's sources dates it; uncommitted edits date it today.
// Shallow clones, such as CI checkouts and hosted builds, lack that history: there every commit
// would date every page, so they keep the date public/sitemap.xml already gives the page.
const today = () => {
  const now = new Date()
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, '0')).join('-')
}
for (const [file,body] of notePages()) {
  await saveOrCheck(path.join(projectDir,'public/notes',file),body)
}
const sitemapPath = path.join(projectDir, 'public/sitemap.xml')
const git = (args) => execFileSync('git', args, { cwd: projectDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
const hasHistory = (() => {
  try {
    return git(['rev-parse', '--is-shallow-repository']) === 'false'
  } catch {
    return false
  }
})()
const publishedDates = new Map(
  [...(await readFile(sitemapPath, 'utf8').catch(() => '')).matchAll(/<loc>([^<]*)<\/loc><lastmod>([^<]*)<\/lastmod>/g)]
    .map(([, loc, lastmod]) => [loc, lastmod]),
)
function lastChanged(loc, paths) {
  if (!hasHistory) return publishedDates.get(escapeMarkup(loc)) ?? null
  try {
    if (git(['status', '--porcelain', '--', ...paths])) return today()
    const date = git(['log', '-1', '--format=%cs', '--', ...paths])
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null
  } catch {
    return null
  }
}
const latest = (...dates) => dates.filter(Boolean).sort().at(-1) ?? null
// Standalone pages outside the panorama manifest, with the sources each is built from.
const standalonePages = [
  ['benchmark-explorer/', ['public/benchmark-explorer']],
  ['benchmark-explorer/help', ['public/benchmark-explorer/help.html']],
  ['china-civ/', ['sites/china-civ']],
  ['china-civ/cities/', ['sites/china-civ/cities']],
  ['cube-guide/', ['public/cube-guide']],
  ['keyword-film/', ['public/keyword-film']],
]
await saveOrCheck(sitemapPath, sitemapXml([
  { loc: `${SITE_URL}/`, lastmod: latest(manifest.updatedAt, lastChanged(`${SITE_URL}/`, ['index.html', 'src'])) },
  { loc: COLLECTION_URL, lastmod: manifest.updatedAt },
  ...noteURLs(),
  ...manifest.pages.filter(isIndexable).map((page) => ({ loc: panoramaUrl(page.slug), lastmod: page.updatedAt })),
  ...standalonePages.map(([pathname, sources]) => ({ loc: `${SITE_URL}/${pathname}`, lastmod: lastChanged(`${SITE_URL}/${pathname}`, sources) })),
]))
const llmsPath = path.join(projectDir, 'public/llms.txt')
await saveOrCheck(llmsPath, llmsText(await readFile(llmsPath, 'utf8'), manifest))
if (!check) await saveOrCheck(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
if (errors.length) {
  console.error(errors.join('\n'))
  process.exitCode = 1
} else {
  console.log(`${check ? 'Verified' : 'Synced'} ${manifest.pages.length} panoramas, ${manifest.vendors.length} pinned vendors, directory index, feed, sitemap and llms.txt${restored ? ` (${restored} sources restored from published snapshots)` : ''}.`)
}
