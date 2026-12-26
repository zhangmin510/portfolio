import { escapeMarkup, panoramaUrl, rfc822Date } from '../panorama-seo.mjs'

// A revision, not each individual citation, is one notification. The dated
// copy comes from the release log. The deep links load the current guidance.
export function painFeed(source, page) {
  const json = source.match(/<script id="pain-data" type="application\/json">([\s\S]*?)<\/script>/)
  if (!json) throw new Error('Missing pain-data in the AI pain points atlas')
  const { problems, releases } = JSON.parse(json[1])
  const titles = new Map(problems.map(({ id, title }) => [id, title]))
  const url = panoramaUrl(page.slug)
  if (!releases.length || releases[0].date !== page.updatedAt) {
    throw new Error('Update the AI pain points release log and directory date together')
  }
  const items = releases.map(({ title, date, summary, items }, i) => {
    if (!title || !summary || (i && date >= releases[i - 1].date)) {
      throw new Error('Provide one dated AI pain points revision per day, newest first')
    }
    const links = items.map((id) => {
      if (!titles.has(id)) throw new Error(`Unknown issue ${id} in the ${date} revision`)
      return `<li><a href="${url}#issue/${id}">${escapeMarkup(titles.get(id))}</a></li>`
    })
    const body = `<p>${escapeMarkup(summary)}</p>` + (links.length ? `<ul>${links.join('')}</ul>` : '')
    return [
      '    <item>',
      `      <title>${escapeMarkup(title)}</title>`,
      `      <link>${url}#changes</link>`,
      `      <guid isPermaLink="false">${url}#release-${date}</guid>`,
      `      <pubDate>${rfc822Date(date)}</pubDate>`,
      `      <description>${escapeMarkup(body)}</description>`,
      '    </item>',
    ].join('\n')
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeMarkup(page.title)} · 张敏</title>`,
    `    <link>${url}</link>`,
    `    <atom:link href="${url}feed.xml" rel="self" type="application/rss+xml"/>`,
    '    <description>追踪 AI 实际使用中的问题、可操作的解决方案、验证方法与产品限制。</description>',
    '    <language>zh-CN</language>',
    `    <lastBuildDate>${rfc822Date(releases[0].date)}</lastBuildDate>`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n')
}
