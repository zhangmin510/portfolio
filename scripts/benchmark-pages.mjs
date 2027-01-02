// One static page per benchmark, suite and index, in Chinese and English, written
// from the public catalog. Every statement comes from a catalog record and keeps
// its source link. Pages need no script, so crawlers and readers get the same text.
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import {
  byId, domains, editions, kind, langs, maintenanceLabel, method, recordKind, records, regions, role, target, topics,
} from '../public/benchmark-explorer/catalog.js'
import { conditionOptions, costLabel, evidenceFields, inspectionKinds, volumeLabel } from '../public/benchmark-explorer/conditions.js'
import { accessLevels, catalogDate, resourceTypes, reviewKinds } from '../public/benchmark-explorer/facets.js'
import { fileKinds, filePath } from '../public/benchmark-explorer/file-check.js'
import { directoryPath, hasPage, pagePath } from '../public/benchmark-explorer/pages.js'
import comparisons, { comparedOn, smallestGap } from './benchmark-comparisons.mjs'
import { SITE_NAME, SITE_URL, escapeMarkup as h } from './panorama-seo.mjs'

// The first benchmarks to offer to search engines: widely reported ones with
// version traps, known defects or Chinese-language coverage.
const FIRST = new Set(`browsecomp-zh browsecomp swe-bench-verified terminal-bench tau2-bench bfcl gaia omnidocbench
ceval superclue-index chinese-simpleqa writingbench cmmlu ocrbench widesearch deepsearchqa xbench-deepsearch hle
osworld-verified simpleqa-verified mteb c-mteb mmbench cfinbench safetybench wenetspeech alignbench cmb fineval
mathbench cmath gaokao-bench swe-bench swe-bench-multilingual mle-bench paperbench webarena androidworld
livecodebench humaneval webwalkerqa deepresearch-bench deepresearch-bench-ii freshqa simpleqa financebench
crud-rag swe-bench-pro osworld-2-1 mcp-atlas livemcpbench toolathlon deepswe automationbench agents-last-exam
livebrowsecomp browsecomp-plus sealqa futurex rteb terminal-bench-4 bfcl-v4`.split(/\s+/))

const unique = (values) => [...new Set(values)]
function notes(r) {
  return unique([
    r.desc, r.io, r.metric, r.limit, r.requirements, r.change, r.maintenance, r.versionNote, r.partitionNote, r.accessNote,
    r.inspection?.note,
    ...[...(r.toolHistory || []), ...(r.history || [])].map((item) => item.change),
    ...r.paths.flatMap((path) => evidenceFields.map((key) => path[key]?.note)),
    ...r.availability.map((row) => row.note),
    ...(r.releaseReview?.checks || []).map((check) => check.note),
    ...r.uses.map((use) => use.note),
  ].filter(Boolean).map((note) => note[0]))
}
const textLength = (r) => notes(r).join('').length
const reports = (r) => unique(r.uses.map((use) => use.url)).length
const reviewed = (r) => Boolean(
  r.inspection || r.releaseReview || r.history?.length || r.toolHistory?.length || r.versionNote || r.previousUpdate,
)
// Search engines treat many near-empty generated pages as spam. Only entries with
// enough reviewed material are offered for indexing. The rest stay reachable and
// shareable with noindex. Lower these limits to widen the set.
export const LIMITS = { first: 300, text: 600, reports: 3 }
export const isIndexed = (r) => hasPage(r) && (
  FIRST.has(r.id)
    ? textLength(r) >= LIMITS.first
    : textLength(r) >= LIMITS.text && reports(r) >= LIMITS.reports && reviewed(r) && r.paths.length > 0
)
export const pageRecords = records.filter(hasPage)
export const indexedRecords = pageRecords.filter(isIndexed)

// The day somebody last compared the entry with its sources.
export const checkedOn = (r) => [
  r.reviewedOn, r.inspection?.checked, r.releaseReview?.date, r.fileReview?.date, ...r.paths.map((path) => path.checked),
].filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(date) && date <= catalogDate).sort().at(-1) ?? catalogDate

export const sitemapEntries = () => [false, true].flatMap((en) => [
  { loc: SITE_URL + directoryPath(en), lastmod: catalogDate },
  ...comparisons.map(({ slug }) => ({ loc: SITE_URL + pagePath(slug, en), lastmod: comparedOn })),
  ...indexedRecords.map((r) => ({ loc: SITE_URL + pagePath(r.id, en), lastmod: checkedOn(r) })),
])

const clip = (text, length) => {
  const characters = [...text]
  return characters.length <= length ? text : `${characters.slice(0, length - 1).join('').replace(/[\s,，;；、·]+$/, '')}…`
}
const linkNames = {
  paper: ['论文', 'Paper'], code: ['代码', 'Code'], data: ['数据', 'Data'], board: ['榜单', 'Leaderboard'],
  docs: ['方法说明', 'Method'], source: ['原始出处', 'Source'], update: ['更新依据', 'Update'], license: ['许可', 'License'],
  report: ['报告', 'Report'], results: ['结果', 'Results'], submit: ['提交说明', 'Submission guide'], apply: ['申请', 'Request access'], demo: ['示例', 'Example'],
}
const image = `${SITE_URL}/lab/benchmark-explorer.png`

function language(en) {
  const locale = en ? 'en' : 'zh-CN'
  const t = (zh, english) => (en ? english : zh)
  const tr = (pair) => (Array.isArray(pair) ? pair[+en] || pair[0] : pair ?? '')
  const join = (values) => values.join(en ? ', ' : '、')
  const place = new Intl.DisplayNames([locale], { type: 'region' })
  const tongue = new Intl.DisplayNames([locale], { type: 'language' })
  const named = (code, labels, names) => {
    if (labels[code]) return tr(labels[code])
    try { return names.of(code) } catch { return code }
  }
  const countries = (codes) => join((codes || []).map((code) => named(code, regions, place)))
  const languages = (codes) => join((codes || []).map((code) => named(code, langs, tongue)))
  const out = (url, text) => `<a href="${h(url)}" rel="noopener">${h(text)}</a>`
  const sources = (item) => [
    item.url && out(item.url, t('来源', 'Source')),
    item.extra && out(item.extra, t('补充来源', 'Also see')),
    item.terms && out(item.terms, t('许可原文', 'License text')),
  ].filter(Boolean).join(' · ')
  const row = (name, value) => (value ? `<div><dt>${h(name)}</dt><dd>${value}</dd></div>` : '')
  const noted = (note, url) => (note ? `${h(tr(note))}${url ? ` ${out(url, t('来源', 'Source'))}` : ''}` : '')
  const section = (title, body) => (body ? `<section><h2>${h(title)}</h2>\n${body}</section>` : '')
  return { en, locale, t, tr, join, countries, languages, out, sources, row, noted, section }
}

function shell(l, { title, description, path, alternate, indexed, lastmod, data, body }) {
  const { t, en, locale } = l
  const url = SITE_URL + path
  const other = SITE_URL + alternate
  const head = [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    `<title>${h(title)}</title>`,
    `<meta name="description" content="${h(description)}">`,
    `<meta name="robots" content="${indexed ? 'max-image-preview:large' : 'noindex, follow'}">`,
    ...(indexed ? [
      `<link rel="canonical" href="${url}">`,
      `<link rel="alternate" hreflang="zh-CN" href="${en ? other : url}">`,
      `<link rel="alternate" hreflang="en" href="${en ? url : other}">`,
      `<link rel="alternate" hreflang="x-default" href="${en ? url : other}">`,
    ] : []),
    `<link rel="alternate" type="application/rss+xml" title="Benchmark Explorer" href="/benchmark-explorer/updates.xml">`,
    '<link rel="icon" href="/benchmark-explorer/logo.svg">',
    '<link rel="stylesheet" href="%STYLE%">',
    '<meta property="og:type" content="article">',
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    `<meta property="og:locale" content="${en ? 'en_US' : 'zh_CN'}">`,
    `<meta property="og:title" content="${h(title)}">`,
    `<meta property="og:description" content="${h(description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${t('Benchmark Explorer · 全球 AI 评测导航', 'Benchmark Explorer · AI evaluation catalog')}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    ...(indexed ? [`<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`] : []),
  ]
  return `<!doctype html>
<html lang="${locale}">
<head>
${head.join('\n')}
</head>
<body>
<header>
<a class="brand" href="/benchmark-explorer/"><img src="/benchmark-explorer/logo.svg" width="28" height="28" alt="">Benchmark Explorer</a>
<a href="${directoryPath(en)}">${t('条目目录', 'All entries')}</a>
<a href="${alternate}" hreflang="${en ? 'zh-CN' : 'en'}" lang="${en ? 'zh-CN' : 'en'}">${en ? '中文' : 'English'}</a>
<a class="home" href="/">${SITE_NAME}</a>
</header>
<main>
${body}
</main>
<footer>
<p>${t(`核对日期 ${lastmod}。内容由本站根据公开资料整理，许可、费用和送评状态以原站为准。`, `Checked ${lastmod}. Summaries are written from public sources. Confirm licenses, costs and submission status at the source.`)}</p>
<p><a href="/">${t('张敏的个人主页', 'Zhang Min’s site')}</a> · <a href="https://github.com/zhangmin510/portfolio/issues">${t('反馈错误', 'Report a correction')}</a></p>
</footer>
</body>
</html>
`
}

const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
})

const comparisonName = (item, en) => {
  const names = item.names || item.ids.map((id) => byId.get(id).name)
  return en ? names.join(' vs ') : `${names.slice(0, -1).join('、')} 与 ${names.at(-1)}`
}
const comparisonList = (items, en) => `<ul class="list">${items.map((item) => `<li><a href="${pagePath(item.slug, en)}">${h(comparisonName(item, en))}</a><small>${h(item.question[+en])}</small></li>`).join('\n')}</ul>`

// What links between two records, in either direction.
const relatedTo = (r) => pageRecords.filter((x) => x.id !== r.id && (
  x.related?.includes(r.id) || r.related?.includes(x.id) || x.parent === r.id || r.parent === x.id
))

export function entryPage(r, en = false) {
  const l = language(en)
  const { t, tr, join, out, sources, row, noted, section } = l
  const indexed = isIndexed(r)
  const sized = r.paths.filter((path) => path.volume)
  const volume = sized[0]?.volume
  const license = r.paths.find((path) => path.license)?.license
  const kindName = tr(kind[recordKind(r)])
  const kindWord = { suite: t('评测套件', 'suite'), index: t('评测指数', 'index') }[r.type] ?? t('评测基准', 'benchmark')
  const title = [
    `${r.name} ${kindWord}${t('：', ': ')}`,
    join([
      volume ? t('题量', 'size') : t('评分方法', 'scoring'),
      license ? t('数据许可', 'data license') : t('使用条件', 'requirements'),
      r.uses.length ? t('谁在用', 'who reports it') : t('维护状态', 'maintenance'),
    ]),
    ' · Benchmark Explorer',
  ].join('')
  const description = clip([tr(r.desc), tr(r.io), tr(r.metric)].map((text) => (/[。.！!？?]$/.test(text) ? text : text + t('。', '.'))).join(t('', ' ')), en ? 165 : 110)
  const domain = r.domains[0]
  const paths = r.paths.map((path) => `<h3>${h(tr(path.scope))}</h3>
<dl>${[
    path.volume && row(t('工作量', 'Workload'), `${h(volumeLabel(path.volume, en))}<br>${h(tr(path.volume.note))} ${sources(path.volume)}`),
    path.license && row(t('数据许可', 'Data license'), `${h(tr(conditionOptions.license[path.license.policy]))} · ${h(path.license.name)}<br>${h(tr(path.license.note))} ${sources(path.license)}`),
    path.repository && row(t('仓库许可', 'Repository license'), `${h(path.repository.repo)} · ${h(path.repository.name)}<br>${h(tr(path.repository.note))} ${sources(path.repository)}`),
    path.runtime && row(t('运行与判分', 'Runtime and scoring'), `${h(join(path.runtime.flags.map((flag) => tr(conditionOptions.runtime[flag]))))}<br>${h(tr(path.runtime.note))} ${sources(path.runtime)}`),
    path.price && row(t('费用依据', 'Cost evidence'), `${h(costLabel(path.price, en))}${path.price.historical ? t('（历史记录）', ' (historical)') : ''}<br>${h(tr(path.price.note))} ${sources(path.price)}`),
  ].filter(Boolean).join('')}</dl>`)
  const availability = r.availability.map((item) => row(tr(item.scope), [
    h(Object.keys(resourceTypes).filter((key) => item[key])
      .map((key) => `${tr(resourceTypes[key])}${t('：', ': ')}${tr(accessLevels[item[key]])}`).join(t('；', '; '))),
    item.note && h(tr(item.note)),
    item.source && out(item.source, t('来源', 'Source')),
  ].filter(Boolean).join('<br>'))).join('')
  const revisions = [
    r.updated && { date: r.updated, change: r.change, url: r.links.update },
    r.previousUpdate,
    ...(r.history || []),
    ...(r.toolHistory || []),
  ].filter((item) => item?.date && item.change)
    .filter((item, index, list) => list.findIndex((x) => x.date === item.date && x.url === item.url) === index)
    .sort((a, b) => b.date.localeCompare(a.date))
  const warnings = [
    r.inspection && `<div class="warning"><p><strong>${h(tr(inspectionKinds[r.inspection.kind]))}</strong> · ${h(r.inspection.checked)}</p><p>${h(tr(r.inspection.note))} ${sources(r.inspection)}</p></div>`,
    ...(r.releaseReview?.checks || []).map((check) => `<div class="warning"><p><strong>${h(tr(reviewKinds[check.kind]))}</strong></p><p>${h(tr(check.note))} ${sources(check)}</p></div>`),
  ].filter(Boolean).join('\n')
  const useRow = (use) => `<tr><th scope="row">${h([use.name, use.version].filter(Boolean).join(' · '))}</th><td data-label="${t('评测方', 'Evaluator')}">${h(use.by || '')}</td><td data-label="${t('性质', 'Evidence')}">${h(tr(role[use.kind]))}</td><td data-label="${t('日期', 'Date')}">${h(use.date || use.observedOn || t('未披露', 'Undisclosed'))}</td><td>${out(use.url, tr(use.note) || t('原始记录', 'Original record'))}</td></tr>`
  const useTable = (uses) => `<table><thead><tr><th>${t('模型或产品', 'Model or product')}</th><th>${t('评测方', 'Evaluator')}</th><th>${t('性质', 'Evidence')}</th><th>${t('日期', 'Date')}</th><th>${t('位置与结果', 'Where and result')}</th></tr></thead><tbody>${uses.map(useRow).join('\n')}</tbody></table>`
  const visible = 15
  const uses = r.uses.length && useTable(r.uses.slice(0, visible)) + (r.uses.length > visible
    ? `<details><summary>${t(`其余 ${r.uses.length - visible} 条记录`, `${r.uses.length - visible} more reports`)}</summary>${useTable(r.uses.slice(visible))}</details>` : '')
  const files = r.fileReview?.files.length && `<details><summary>${t(`${r.fileReview.files.length} 个文件的 SHA-256，核对于 ${r.fileReview.date}`, `SHA-256 for ${r.fileReview.files.length} files, checked ${r.fileReview.date}`)}</summary><table><thead><tr><th>${t('文件', 'File')}</th><th>${t('类型', 'Type')}</th><th>SHA-256</th></tr></thead><tbody>${r.fileReview.files.map((file) => `<tr><th scope="row">${out(file.url, filePath(file.url))}</th><td>${h(tr(fileKinds[file.kind]))}</td><td><code>${h(file.sha256)}</code></td></tr>`).join('\n')}</tbody></table></details>`
  const edition = editions[r.id]?.[0]
  const parts = edition?.parts?.length && `<p>${h(edition.version)}${edition.summary ? ` · ${h(tr(edition.summary))}` : ''} ${sources(edition)}</p><ul class="list">${edition.parts.map((part) => `<li>${h(tr(part.label) || part.name || byId.get(part.id)?.name || part.id)}${part.weight ? ` · ${h(part.weight)}` : ''}<small>${h(tr(part.note))}</small></li>`).join('')}</ul>`
  const entryList = (list) => `<ul class="list">${list.map((x) => `<li><a href="${pagePath(x.id, en)}">${h(x.name)}</a><small>${h(tr(x.desc))}</small></li>`).join('\n')}</ul>`
  const related = relatedTo(r)
  const compared = comparisons.filter((item) => item.ids.includes(r.id))
  const similar = indexedRecords.filter((x) => x.id !== r.id && !related.includes(x)
    && x.tasks.some((task) => r.tasks.includes(task) && !['qa', 'multilingual'].includes(task))).slice(0, 6)
  const links = Object.entries(r.links)
    .filter(([key]) => key !== 'submit' || !r.access.some((state) => ['closed', 'paused'].includes(state)))
  const path = pagePath(r.id, en)
  const body = `<nav class="crumbs" aria-label="${t('位置', 'Breadcrumb')}"><a href="/benchmark-explorer/">Benchmark Explorer</a> / <a href="${directoryPath(en)}#${domain}">${h(tr(domains[domain]))}</a></nav>
<h1>${h(r.name)}</h1>
<p class="lead">${h(tr(r.desc))}</p>
<ul class="tags">${unique([kindName, ...r.tasks.map((task) => tr(topics[task])), ...r.access.map((state) => tr(method[state]))]).filter(Boolean).map((tag) => `<li>${h(tag)}</li>`).join('')}</ul>
<p class="links">${links.map(([key, url]) => out(url, tr(linkNames[key] || key))).join('')}<a href="/benchmark-explorer/#item=${encodeURIComponent(r.id)}">${t('在 Explorer 中对比和筛选', 'Compare in the Explorer')}</a></p>
${section(t('概要', 'At a glance'), `<dl>${[
    row(t('发布机构', 'Publisher'), h([r.org, l.countries(r.country)].filter(Boolean).join(' · '))),
    row(t('评测语言', 'Languages'), h(l.languages(r.langs))),
    row(t('评测对象', 'Evaluates'), h(tr(target[r.target]))),
    row(t('题量', 'Size'), volume && h(volumeLabel(volume, en) + (sized.length > 1 ? ` · ${tr(sized[0].scope)}` : ''))),
    row(t('版本', 'Version'), r.version && `${r.versionUrl ? out(r.versionUrl, r.version) : h(r.version)}${r.versionNote ? `<br>${h(tr(r.versionNote))}` : ''}`),
    row(t('评测分区', 'Evaluation split'), r.partition && `${r.partitionUrl ? out(r.partitionUrl, r.partition) : h(r.partition)}${r.partitionNote ? `<br>${h(tr(r.partitionNote))}` : ''}`),
    row(t('首次发布', 'Released'), h(r.released || r.paperDate || '')),
    row(t('维护状态', 'Maintenance'), h(tr(maintenanceLabel(r)))),
  ].join('')}</dl>`)}
${section(t('测什么，怎么判分', 'What it measures and how it is scored'), `<dl>${[
    row(t('输入与产出', 'Input and output'), h(tr(r.io))),
    row(t('判分', 'Scoring'), h(tr(r.metric))),
    row(t('不能说明什么', 'What it does not show'), h(tr(r.limit))),
    row(t('使用条件', 'Requirements'), h(tr(r.requirements))),
    row(t('获取范围', 'Availability'), noted(r.accessNote, r.accessUrl)),
  ].join('')}</dl>`)}
${section(r.inspection ? t('已知问题与复测提醒', 'Known issues and rerun notes') : t('复测提醒', 'Rerun notes'), warnings)}
${section(t('许可、工作量与运行环境', 'License, workload and runtime'), paths.length > 4
    ? `${paths.slice(0, 3).join('\n')}<details><summary>${t(`其余 ${paths.length - 3} 个分区与配置`, `${paths.length - 3} more splits and configurations`)}</summary>${paths.slice(3).join('\n')}</details>`
    : paths.join('\n'))}
${section(t('哪些资料公开', 'What is public'), availability && `<dl>${availability}</dl>`)}
${section(t('组成', 'Components'), parts)}
${section(t('谁在用它报分', 'Who reports results on it'), uses && `<p>${t('列出能核对原文的公开记录，不是完整榜单。各行的版本、工具和重复次数可能不同，分数不宜直接比较。', 'Public reports that could be checked at the source. This is not a full leaderboard. Versions, tools and repeat counts may differ between rows, so scores are not directly comparable.')}</p>${uses}`)}
${section(t('维护与更新', 'Maintenance and revisions'), [
    r.maintenance && `<p>${noted(r.maintenance, r.maintenanceUrl)}</p>`,
    revisions.length && `<dl>${revisions.map((item) => row(item.date, `${item.tool ? `${h(item.tool)} · ` : ''}${noted(item.change, item.url)}`)).join('')}</dl>`,
  ].filter(Boolean).join(''))}
${section(t('文件校验', 'File checksums'), files)}
${section(t('常被拿来对比', 'Often compared'), compared.length && comparisonList(compared, en))}
${section(t('相关条目', 'Related entries'), related.length && entryList(related))}
${section(t('同类任务', 'Similar tasks'), similar.length && entryList(similar))}
${section(t('补充来源', 'Additional sources'), r.references?.length && `<ul class="list">${r.references.map((item) => `<li>${out(item.url, tr(item.label))}</li>`).join('')}</ul>`)}`
    .replace(/\n{2,}/g, '\n')
  const lastmod = checkedOn(r)
  return shell(l, {
    title,
    description,
    path,
    alternate: pagePath(r.id, !en),
    indexed,
    lastmod,
    body,
    data: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': SITE_URL + path,
          url: SITE_URL + path,
          name: title,
          description,
          inLanguage: l.locale,
          dateModified: lastmod,
          author: { '@type': 'Person', name: en ? 'Zhang Min' : '张敏', url: `${SITE_URL}/` },
          about: {
            '@type': 'CreativeWork',
            name: r.name,
            description: tr(r.desc),
            ...(r.org ? { creator: { '@type': 'Organization', name: r.org } } : {}),
            ...(r.released || r.paperDate ? { datePublished: r.released || r.paperDate } : {}),
            sameAs: unique(['paper', 'code', 'data'].map((key) => r.links[key]).filter(Boolean)),
          },
        },
        breadcrumb([
          ['Benchmark Explorer', `${SITE_URL}/benchmark-explorer/`],
          [t('条目目录', 'All entries'), SITE_URL + directoryPath(en)],
          [r.name, SITE_URL + path],
        ]),
      ],
    },
  })
}

export function comparisonPage(item, en = false) {
  const l = language(en)
  const { t, tr, out, section } = l
  const entries = item.ids.map((id) => byId.get(id))
  const names = item.names || entries.map((r) => r.name)
  const title = `${comparisonName(item, en)}${t('：区别、缺陷和怎么选', ': differences, defects and how to choose')} · Benchmark Explorer`
  const description = clip(tr(item.answer), en ? 165 : 110)
  const path = pagePath(item.slug, en)
  const license = (r) => r.paths.find((part) => ['declared', 'research'].includes(part.license?.policy))?.license
  const cell = (body, index) => `<td data-label="${h(names[index])}">${body}</td>`
  const line = (label, cells) => `<tr><th scope="row">${h(label)}</th>${cells.map(cell).join('')}</tr>`
  const common = (label, value) => line(label, entries.map((r) => value(r) || t('见条目页', 'See the entry page')))
  const cited = ({ text, urls }) => [
    h(tr(text)),
    ...urls.map((url, index) => out(url, `${t('来源', 'Source')}${urls.length > 1 ? ` ${index + 1}` : ''}`)),
  ].join(' ')
  const gap = item.items && line(t('能分辨的最小差距', 'Smallest gap it can resolve'), item.items.map((count) => t(
    `约 ${smallestGap(count).toFixed(1)} 分（按 ${count.toLocaleString('en')} 题估算）`,
    `About ${smallestGap(count).toFixed(1)} points (estimated for ${count.toLocaleString('en')} items)`,
  )))
  const list = (items) => `<ul>${items.map((text) => `<li>${h(tr(text))}</li>`).join('\n')}</ul>`
  const others = comparisons.filter((x) => x !== item && x.ids.some((id) => item.ids.includes(id)))
  const body = `<nav class="crumbs" aria-label="${t('位置', 'Breadcrumb')}"><a href="/benchmark-explorer/">Benchmark Explorer</a> / <a href="${directoryPath(en)}#compare">${t('基准对比', 'Comparisons')}</a></nav>
<h1>${h(comparisonName(item, en))}</h1>
<p class="lead"><strong>${h(tr(item.question))}</strong></p>
<p>${h(tr(item.answer))}</p>
<p class="links">${entries.map((r, index) => `<a href="${pagePath(r.id, en)}">${h(t(`${names[index]} 条目`, `${names[index]} entry`))}</a>`).join('')}<a href="/benchmark-explorer/#compare=${item.ids.map(encodeURIComponent).join(",")}&amp;panel=compare">${t('在 Explorer 中并排查看', 'Open side by side in the Explorer')}</a></p>
${section(t('并排对比', 'Side by side'), `<table class="compare"><thead><tr><th></th>${names.map((name) => `<th scope="col">${h(name)}</th>`).join('')}</tr></thead><tbody>${[
    common(t('发布机构', 'Publisher'), (r) => h(r.org)),
    common(t('语言', 'Languages'), (r) => h(l.languages(r.langs))),
    item.items && line(t('公开题量', 'Public items'), item.items.map((count) => count.toLocaleString('en'))),
    common(t('判分', 'Scoring'), (r) => h(tr(r.metric))),
    ...item.rows.map((row) => line(tr(row.label), row.cells.map(cited))),
    gap,
    common(t('数据许可', 'Data license'), (r) => license(r) && `${h(license(r).name)} ${out(license(r).url, t('来源', 'Source'))}`),
  ].filter(Boolean).join('\n')}</tbody></table>${gap ? `<p class="note">${t(
    '最小差距是估算：两个模型各做一遍同样的题，正确率约七成，两侧 5% 显著性，80% 把握，逐题结果相关系数取 0.5。实际差距还受裁判、重跑波动和题目缺陷影响，通常更大。',
    'The smallest gap is an estimate. It assumes two models answer the same items once, about 70% accuracy, a two-sided 5% test, 80% power and a 0.5 correlation between paired outcomes. Judges, rerun noise and faulty items usually make the real figure larger.',
  )}</p>` : ''}`)}
${section(t('怎么选', 'How to choose'), list(item.choose))}
${section(t('哪些比较不成立', 'Comparisons that do not hold'), list(item.avoid))}
${section(t('相关对比', 'Related comparisons'), others.length && comparisonList(others, en))}`.replace(/\n{2,}/g, '\n')
  return shell(l, {
    title,
    description,
    path,
    alternate: pagePath(item.slug, !en),
    indexed: true,
    lastmod: comparedOn,
    body,
    data: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': SITE_URL + path,
          url: SITE_URL + path,
          name: title,
          description,
          inLanguage: l.locale,
          dateModified: comparedOn,
          author: { '@type': 'Person', name: en ? 'Zhang Min' : '张敏', url: `${SITE_URL}/` },
          about: entries.map((r, index) => ({ '@type': 'CreativeWork', name: names[index], url: SITE_URL + pagePath(r.id, en) })),
        },
        breadcrumb([
          ['Benchmark Explorer', `${SITE_URL}/benchmark-explorer/`],
          [t('条目目录', 'All entries'), SITE_URL + directoryPath(en)],
          [comparisonName(item, en), SITE_URL + path],
        ]),
      ],
    },
  })
}

export function directoryPage(en = false) {
  const l = language(en)
  const { t, tr, section } = l
  const groups = Object.entries(domains)
    .map(([key, name]) => [key, tr(name), indexedRecords.filter((r) => r.domains[0] === key)])
    .filter(([, , list]) => list.length)
  const title = t('AI 评测基准目录：按领域查许可、版本与采用记录 · Benchmark Explorer', 'AI benchmark directory: licenses, versions and reported use · Benchmark Explorer')
  const description = t(
    `${indexedRecords.length} 个 AI 评测基准的独立页面，按领域排列，列出题量、判分方法、数据许可、已知问题和公开采用记录。`,
    `Pages for ${indexedRecords.length} AI benchmarks by field, with size, scoring, data license, known issues and public reports.`,
  )
  const path = directoryPath(en)
  const body = `<nav class="crumbs" aria-label="${t('位置', 'Breadcrumb')}"><a href="/benchmark-explorer/">Benchmark Explorer</a></nav>
<h1>${t('AI 评测基准目录', 'AI benchmark directory')}</h1>
<p class="lead">${h(description)}</p>
<p>${t(`全部 ${records.length} 条记录（含榜单与平台）可在 <a href="/benchmark-explorer/">Benchmark Explorer</a> 中检索和对比。`, `Search and compare all ${records.length} records, including leaderboards and platforms, in the <a href="/benchmark-explorer/">Benchmark Explorer</a>.`)}</p>
<p class="links"><a href="#compare">${t('基准对比', 'Comparisons')} (${comparisons.length})</a>${groups.map(([key, name, list]) => `<a href="#${key}">${h(name)} (${list.length})</a>`).join('')}</p>
${section(t('基准对比', 'Comparisons'), comparisonList(comparisons, en)).replace('<section>', '<section id="compare">')}
${groups.map(([key, name, list]) => section(name, `<ul class="list">${list.map((r) => `<li><a href="${pagePath(r.id, en)}">${h(r.name)}</a><small>${h(tr(r.desc))}</small></li>`).join('\n')}</ul>`).replace('<section>', `<section id="${key}">`)).join('\n')}`
  return shell(l, {
    title,
    description,
    path,
    alternate: directoryPath(!en),
    indexed: true,
    lastmod: catalogDate,
    body,
    data: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': SITE_URL + path,
          url: SITE_URL + path,
          name: title,
          description,
          inLanguage: l.locale,
          dateModified: catalogDate,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: indexedRecords.length,
            itemListElement: indexedRecords.map((r, index) => ({ '@type': 'ListItem', position: index + 1, url: SITE_URL + pagePath(r.id, en), name: r.name })),
          },
        },
        breadcrumb([['Benchmark Explorer', `${SITE_URL}/benchmark-explorer/`], [t('条目目录', 'All entries'), SITE_URL + path]]),
      ],
    },
  })
}

export async function buildPages(destination) {
  const root = resolve(destination)
  const css = await readFile(new URL('../public/benchmark-explorer/entry.css', import.meta.url))
  const style = `/assets/benchmark-explorer/entry-${createHash('sha256').update(css).digest('hex').slice(0, 20)}.css`
  await mkdir(join(root, 'assets/benchmark-explorer'), { recursive: true })
  await writeFile(join(root, style), css)
  const pages = [false, true].flatMap((en) => [
    [directoryPath(en), () => directoryPage(en)],
    ...comparisons.map((item) => [pagePath(item.slug, en), () => comparisonPage(item, en)]),
    ...pageRecords.map((r) => [pagePath(r.id, en), () => entryPage(r, en)]),
  ])
  if (new Set(pages.map(([path]) => path)).size !== pages.length) throw new Error('Two benchmark pages share an address')
  for (const [path, render] of pages) {
    const directory = join(root, path)
    await mkdir(directory, { recursive: true })
    await writeFile(join(directory, 'index.html'), render().replace('%STYLE%', () => style))
  }
  return pages.length
}
