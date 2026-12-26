// Derive the no-JavaScript edition and visible check date from the same data
// as the interactive reader. Never substitute today's date for source dates.
import { readFile, writeFile } from 'node:fs/promises'
import { escapeMarkup as esc, rfc822Date } from '../panorama-seo.mjs'

const file = new URL('../../src/panoramas/ai-pain-points.html', import.meta.url)
const html = await readFile(file, 'utf8')
const { problems, checked, sources } = JSON.parse(html.match(
  /<script id="pain-data" type="application\/json">([\s\S]*?)<\/script>/,
)[1])
rfc822Date(checked)
const externalLink = key => {
  const { url, label } = sources[key]
  if (new URL(url).protocol !== 'https:') throw new Error('Expected an HTTPS citation for ' + key)
  return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`
}
const compact = [
  '<noscript id="static-guide">',
  '<p>交互筛选、练习和本机记录需要 JavaScript。以下为所有问题的简版解决方案。</p>',
  ...problems.map(p => [
    `<details><summary>${esc(p.title)}</summary>`,
    '<ol>' + p.steps.map(step => `<li>${esc(step)}</li>`).join('') + '</ol>',
    `<p>${esc(p.check)}</p>`,
    [...new Set([...p.refs,...p.docs])].map(externalLink).join(' '),
    '</details>',
  ].join('\n')),
  '</noscript>',
].join('\n')
const fallback = /<noscript id="static-guide">[\s\S]*?<\/noscript>/
const date = /<time id="checked"[^>]*>[^<]*<\/time>/
if (!fallback.test(html) || !date.test(html)) throw new Error('Missing the static guide or edition date')
const next = html
  .replace(fallback, () => compact)
  .replace(date, () => `<time id="checked" datetime="${checked}">${checked.replaceAll('-', '.')}</time>`)
if (next !== html) await writeFile(file, next)
console.log(`Checked ${problems.length} static entries and the displayed review date.`)
