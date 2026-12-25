// Search and sharing metadata for the panorama collection. Pages, the directory,
// sitemap, feed and llms.txt all derive from scripts/panoramas.json, so they agree.
import { Buffer } from 'node:buffer'
import { existsSync } from 'node:fs'

export const SITE_URL = 'https://zhangmin.name'
export const SITE_NAME = 'ZhangMin.name'
export const COLLECTION_URL = `${SITE_URL}/panoramas/`
export const FEED_URL = `${COLLECTION_URL}feed.xml`
export const FEED_TITLE = '全景图更新 · ZhangMin.name'
export const DEFAULT_IMAGE = { url: `${SITE_URL}/og.jpg`, width: 1200, height: 630 }

export const panoramaUrl = (slug) => `${COLLECTION_URL}${slug}/`
// Pages marked noindex stay in the directory for readers but are kept out of search.
export const isIndexable = (page) => page.noindex !== true
export const shareTitle = (page) => (page.subtitle ? `${page.title}：${page.subtitle}` : page.title)

export const escapeMarkup = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character])

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' }
const decodeText = (value) => String(value).replace(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z]+));/gi, (match, decimal, hex, name) => {
  if (decimal) return String.fromCodePoint(Number(decimal))
  if (hex) return String.fromCodePoint(Number.parseInt(hex, 16))
  return ENTITIES[name.toLowerCase()] ?? match
})
export const titleText = (raw) => decodeText(raw).replace(/\s+/g, ' ').trim()
// JSON-LD must not be able to close its own script element.
const jsonForScript = (value) => JSON.stringify(value).replaceAll('<', '\\u003c')

// Search results show about 30 full-width characters; Latin letters take about half the room.
export const displayWidth = (text) => [...text].reduce(
  (width, character) => width + (character.codePointAt(0) >= 0x2e80 ? 1 : 0.5), 0,
)
const SHORT_TITLE_WIDTH = 10
const TITLE_WIDTH = 34

// Keep each page's own title unless it is too short to say what the page covers,
// then add the site name when it still fits.
export function documentTitle(sourceTitle, page) {
  let title = titleText(sourceTitle)
  if (displayWidth(title) <= SHORT_TITLE_WIDTH) title = shareTitle(page)
  const branded = `${title} · ${SITE_NAME}`
  return !/ZhangMin|张敏/i.test(title) && displayWidth(branded) <= TITLE_WIDTH ? branded : title
}

// Reversible edits: the original markup travels with the page, so a published
// snapshot can always be restored to its recorded source checksum.
const REPLACEMENT = /<!-- portfolio-replace:([A-Za-z0-9+/]*={0,2}) -->[\s\S]*?<!-- portfolio-replace:end -->/g
export const replaced = (original, value) => (
  `<!-- portfolio-replace:${Buffer.from(original, 'utf8').toString('base64')} -->${value}<!-- portfolio-replace:end -->`
)
export const restoreReplacements = (html) => html.replace(
  REPLACEMENT, (_match, original) => Buffer.from(original, 'base64').toString('utf8'),
)

// Comments and raw-text elements may quote markup; only real tags are rewritten.
const RAW_TEXT = /<!--[\s\S]*?-->|<(script|style|textarea|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi
function replaceInMarkup(html, pattern, replacer) {
  let result = ''
  let last = 0
  for (const match of html.matchAll(RAW_TEXT)) {
    result += html.slice(last, match.index).replace(pattern, replacer) + match[0]
    last = match.index + match[0].length
  }
  return result + html.slice(last).replace(pattern, replacer)
}

// Google Fonts is unreliable in mainland China and blocks first paint while it
// waits. Every font stack in the collection already ends in system fonts.
const REMOTE_FONT = /<link\b[^>]*\bhref\s*=\s*["']?https?:\/\/fonts\.(?:googleapis|gstatic)\.com[^>]*>/gi
export const withoutRemoteFonts = (html) => replaceInMarkup(html, REMOTE_FONT, (tag) => replaced(tag, ''))

const metaPattern = (key) => new RegExp(
  `<meta\\b[^>]*\\b(?:name|property)\\s*=\\s*["']?${key.replace(/[.:]/g, '\\$&')}(?=["'\\s/>])`, 'i',
)
const CANONICAL = /<link\b[^>]*\brel\s*=\s*["']?canonical(?=["'\s/>])/i
const FEED_LINK = /<link\b[^>]*\btype\s*=\s*["']?application\/rss\+xml/i
const STRUCTURED_DATA = /<script\b[^>]*\btype\s*=\s*["']?application\/ld\+json/i
const attribute = (tag, name) => {
  const match = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(tag)
  return match ? decodeText(match[1] ?? match[2] ?? match[3]) : null
}

const breadcrumb = (id, items) => ({
  '@type': 'BreadcrumbList',
  '@id': id,
  itemListElement: items.map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
})
const COLLECTION = { '@type': 'CollectionPage', '@id': COLLECTION_URL, name: '全景图', url: COLLECTION_URL }

export function panoramaStructuredData(page, image = DEFAULT_IMAGE) {
  const url = panoramaUrl(page.slug)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url,
        url,
        name: shareTitle(page),
        description: page.description,
        inLanguage: 'zh-CN',
        dateModified: page.updatedAt,
        keywords: page.tags.join(', '),
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: image.url,
          ...(image.width ? { width: image.width, height: image.height } : {}),
        },
        isPartOf: COLLECTION,
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      breadcrumb(`${url}#breadcrumb`, [[SITE_NAME, `${SITE_URL}/`], ['全景图', COLLECTION_URL], [page.title, url]]),
    ],
  }
}

// Open Graph associates image descriptions with the preceding image. Keep
// authored covers in place and make the added description reversible.
export function describeAuthoredCover(head, page) {
  if (!metaPattern('og:image').test(head) || metaPattern('og:image:alt').test(head)) return head
  const pattern = new RegExp(metaPattern('og:image').source + '[^>]*>', 'i')
  const alt = `<meta property="og:image:alt" content="${escapeMarkup(shareTitle(page))}">`
  return replaceInMarkup(head, pattern, (tag) => replaced(tag, tag + alt))
}

// Only tags the page does not already declare are added; authored values win.
export function panoramaHeadTags(page, head) {
  const url = panoramaUrl(page.slug)
  const title = shareTitle(page)
  const indexable = isIndexable(page)
  const authoredImage = attribute(head.match(new RegExp(`${metaPattern('og:image').source}[^>]*>`, 'i'))?.[0] ?? '', 'content')
  const cover = `/lab/${page.slug}.png`
  const hasCover = /^[a-z0-9-]+$/.test(page.slug) && existsSync(new URL(`../public${cover}`, import.meta.url))
  const image = authoredImage ? { url: authoredImage }
    : hasCover ? { url: SITE_URL + cover, width: 1200, height: 630 } : DEFAULT_IMAGE
  const tags = []
  const add = (pattern, tag) => { if (!pattern.test(head)) tags.push(tag) }
  const meta = (key, content, kind = 'property') => add(
    metaPattern(key), `<meta ${kind}="${key}" content="${escapeMarkup(content)}">`,
  )

  meta('robots', indexable ? 'max-image-preview:large' : 'noindex, follow', 'name')
  meta('description', page.description, 'name')
  if (indexable) add(CANONICAL, `<link rel="canonical" href="${url}">`)
  add(FEED_LINK, `<link rel="alternate" type="application/rss+xml" title="${escapeMarkup(FEED_TITLE)}" href="${FEED_URL}">`)
  if (!metaPattern('og:type').test(head)) {
    meta('og:type', 'article')
    meta('article:modified_time', page.updatedAt)
  }
  meta('og:site_name', SITE_NAME)
  meta('og:locale', 'zh_CN')
  meta('og:title', title)
  meta('og:description', page.description)
  meta('og:url', url)
  if (!authoredImage) {
    meta('og:image', image.url)
    if (hasCover) {
      meta('og:image:alt', title)
      meta('twitter:image:alt', title, 'name')
    }
    meta('og:image:width', String(image.width))
    meta('og:image:height', String(image.height))
  } else {
    meta('twitter:image:alt', title, 'name')
  }
  meta('twitter:card', 'summary_large_image', 'name')
  meta('twitter:title', title, 'name')
  meta('twitter:description', page.description, 'name')
  meta('twitter:image', image.url, 'name')
  if (indexable) {
    add(STRUCTURED_DATA, `<script type="application/ld+json">${jsonForScript(panoramaStructuredData(page, image))}</script>`)
  }
  return tags.join('\n')
}

export const DIRECTORY_DESCRIPTION = '张敏的交互式全景图合集：大模型、训练、Agent、联网搜索、AI 评测、算力、产业与成长观察。'

export function directoryHeadTags(manifest) {
  const cover = SITE_URL + "/lab/panoramas.png"
  const pages = manifest.pages.filter(isIndexable)
  const summary = `${manifest.pages.length} 张交互式全景图，把知识展开来看。`
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...COLLECTION,
        description: DIRECTORY_DESCRIPTION,
        inLanguage: 'zh-CN',
        dateModified: manifest.updatedAt,
        breadcrumb: { '@id': `${COLLECTION_URL}#breadcrumb` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: pages.length,
          itemListElement: pages.map((page, index) => ({
            '@type': 'ListItem', position: index + 1, url: panoramaUrl(page.slug), name: page.title,
          })),
        },
      },
      breadcrumb(`${COLLECTION_URL}#breadcrumb`, [[SITE_NAME, `${SITE_URL}/`], ['全景图', COLLECTION_URL]]),
    ],
  }
  return [
    `<meta name="description" content="${escapeMarkup(DIRECTORY_DESCRIPTION)}">`,
    '<meta name="robots" content="max-image-preview:large">',
    `<link rel="canonical" href="${COLLECTION_URL}">`,
    `<link rel="alternate" type="application/rss+xml" title="${escapeMarkup(FEED_TITLE)}" href="${FEED_URL}">`,
    '<link rel="icon" href="/favicon-32.png" type="image/png">',
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    '<meta property="og:locale" content="zh_CN">',
    '<meta property="og:title" content="全景图 · ZhangMin.name">',
    `<meta property="og:description" content="${escapeMarkup(summary)}">`,
    `<meta property="og:url" content="${COLLECTION_URL}">`,
    `<meta property="og:image" content="${cover}">`,
    '<meta property="og:image:alt" content="全景图目录 · 按主题寻找交互式知识地图">',
    '<meta name="twitter:image:alt" content="全景图目录 · 按主题寻找交互式知识地图">',
    `<meta property="og:image:width" content="${DEFAULT_IMAGE.width}">`,
    `<meta property="og:image:height" content="${DEFAULT_IMAGE.height}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="全景图 · ZhangMin.name">',
    `<meta name="twitter:description" content="${escapeMarkup(summary)}">`,
    `<meta name="twitter:image" content="${cover}">`,
    `<script type="application/ld+json">${jsonForScript(data)}</script>`,
  ].map((tag) => `  ${tag}`).join('\n')
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
// Manifest dates are Beijing calendar days.
export function rfc822Date(day) {
  const date = new Date(`${day}T00:00:00Z`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || Number.isNaN(date.getTime()) || !date.toISOString().startsWith(day)) {
    throw new Error(`Invalid date: ${day}`)
  }
  return `${DAYS[date.getUTCDay()]}, ${String(date.getUTCDate()).padStart(2, '0')} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()} 00:00:00 +0800`
}

// Newest first; the GUID changes with each update so readers see revisions.
export function panoramaFeed(manifest) {
  const pages = manifest.pages
    .map((page, order) => ({ page, order }))
    .filter(({ page }) => isIndexable(page))
    .sort((a, b) => (a.page.updatedAt < b.page.updatedAt) - (a.page.updatedAt > b.page.updatedAt) || a.order - b.order)
    .map(({ page }) => page)
  const items = pages.map((page) => {
    const url = panoramaUrl(page.slug)
    const summary = `<p>${escapeMarkup(page.description)}</p>${page.updateSummary ? `<p>${escapeMarkup(`本次更新：${page.updateSummary}`)}</p>` : ''}`
    return [
      '<item>',
      `<title>${escapeMarkup(shareTitle(page))}</title>`,
      `<link>${url}</link>`,
      `<guid isPermaLink="false">${url}#${page.updatedAt}</guid>`,
      `<pubDate>${rfc822Date(page.updatedAt)}</pubDate>`,
      `<category>${escapeMarkup(page.category)}</category>`,
      `<description>${escapeMarkup(summary)}</description>`,
      '</item>',
    ].join('\n')
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '<channel>',
    `<title>${escapeMarkup(FEED_TITLE)}</title>`,
    `<link>${COLLECTION_URL}</link>`,
    `<atom:link href="${FEED_URL}" rel="self" type="application/rss+xml"/>`,
    `<description>${escapeMarkup(DIRECTORY_DESCRIPTION)}</description>`,
    '<language>zh-CN</language>',
    `<lastBuildDate>${rfc822Date(manifest.updatedAt)}</lastBuildDate>`,
    ...items,
    '</channel>',
    '</rss>',
    '',
  ].join('\n')
}

export function sitemapXml(entries) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(({ loc, lastmod }) => `  <url><loc>${escapeMarkup(loc)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`),
    '</urlset>',
    '',
  ].join('\n')
}

// The generator owns the final section of llms.txt; text above it is written by hand.
export const LLMS_SECTION = '## Panoramas'
const markdownText = (value) => String(value).replace(/\s+/g, ' ').replace(/[[\]]/g, '\\$&').trim()

export function llmsText(current, manifest) {
  const intro = current.split(`\n${LLMS_SECTION}\n`)[0].trimEnd()
  const lines = manifest.pages.filter(isIndexable).map((page) => {
    const subtitle = markdownText(page.subtitle)
    const lead = /[？。！?.!]$/.test(subtitle) ? subtitle : `${subtitle}。`
    return `- [${markdownText(page.title)}](${panoramaUrl(page.slug)})：${lead}${markdownText(page.description)}（更新于 ${page.updatedAt}）`
  })
  return [
    intro,
    '',
    LLMS_SECTION,
    '',
    `All ${lines.length} indexable Chinese interactive panoramas, in the order of the [directory](${COLLECTION_URL}). Updates are published as [RSS](${FEED_URL}).`,
    '',
    ...lines,
    '',
  ].join('\n')
}
