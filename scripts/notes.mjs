import { readFileSync } from 'node:fs'
import {
  SITE_URL,
  escapeMarkup as escape,
  rfc822Date,
} from './panorama-seo.mjs'
import { lessons } from './notes-content.mjs'

export const notes = JSON.parse(
  readFileSync(new URL('../src/data/notes.json', import.meta.url), 'utf8'),
)
const link = (note) => (note ? '/notes/' + note.slug + '/' : '/notes/')
const ordinal = (i) => String(i + 1).padStart(2, '0')
const intro =
  '从一组具体的数字出发。先猜，再动手试，最后想想什么情况下结论会改变。'
const issue = notes
  .map((x) => x.date)
  .sort()
  .at(-1)
const feed = SITE_URL + '/notes/feed.xml'

export function noteURLs() {
  return [
    { loc: SITE_URL + link(), lastmod: issue },
    ...notes.map((n) => ({ loc: SITE_URL + link(n), lastmod: n.date })),
  ]
}
function page(note, content) {
  const canonical = SITE_URL + link(note)
  const image =
    SITE_URL + '/lab/' + (note ? 'note-' + note.slug : 'notes') + '.png'
  const title = escape((note ? note.title : '实验手记') + ' · 张敏')
  const desc = escape(note?.lead || intro)
  return `<!doctype html>
<html lang="zh-CN">
<head>
 <meta charset="utf-8">
 <meta name="viewport" content="width=device-width, initial-scale=1">
 <meta name="color-scheme" content="light dark">
 <title>${title}</title>
 <meta name="description" content="${desc}">
 <meta name="author" content="张敏">
 <meta name="robots" content="index,follow,max-image-preview:large">
 <link rel="canonical" href="${canonical}">
 <link rel="icon" href="/favicon-32.png" type="image/png">
 <link rel="alternate" type="application/rss+xml" title="张敏的实验手记" href="${feed}">
 <meta property="og:type" content="${note ? 'article' : 'website'}">
 <meta property="og:url" content="${canonical}">
 <meta property="og:title" content="${title}">
 <meta property="og:description" content="${desc}">
 <meta property="og:image" content="${image}">
 <meta property="og:image:width" content="1200">
 <meta property="og:image:height" content="630">
 <meta property="og:image:alt" content="${title}">
 <meta name="twitter:card" content="summary_large_image">
 <meta name="twitter:title" content="${title}">
 <meta name="twitter:description" content="${desc}">
 <meta name="twitter:image" content="${image}">
 <meta name="twitter:image:alt" content="${title}">
 <link rel="stylesheet" href="/notes/reader.css">
 <script defer src="/notes/reader.js"></script>
</head>
<body>
 <a class="skip" href="#content">跳到正文</a>
 <header><nav aria-label="顶部导航">
  <a class="brand" href="/" aria-label="张敏的主页"><span>&gt;_</span> zhangmin<span>.name</span></a>
  ${note ? '<a href="/notes/">全部手记</a>' : '<a href="/#paths">学习路线</a>'}
  <button id="theme" type="button" hidden>夜读</button>
  <button id="copy" type="button" hidden>分享</button>
 </nav><progress max="1" value="0" aria-label="阅读进度" hidden></progress></header>
 <div id="notice" role="status" hidden></div>
 <main tabindex="-1" id="content">${content}</main>
 <footer><a href="/#about">张敏 · 关于我</a><a href="/panoramas/">全景图目录</a><a href="/notes/feed.xml">订阅手记 RSS ↗</a></footer>
</body></html>
`
}
function article(n, i) {
  const { intro, sections, quiz, table, caption, action, prompt, source } =
    lessons[n.slug]
  const [title, explain, name, min, max, step, value, result] = quiz
  const next = notes[(i + 1) % notes.length]
  const prev = notes[(i + notes.length - 1) % notes.length]
  const example = `<figure><table><caption>${escape(caption)}</caption>
 <thead><tr>${table[0].map((text) => '<th scope="col">' + escape(text) + '</th>').join('')}</tr></thead>
 <tbody>${table
   .slice(1)
   .map(
     (row) =>
       '<tr><th scope="row">' +
       escape(row[0]) +
       '</th>' +
       row
         .slice(1)
         .map((v) => '<td>' + escape(v) + '</td>')
         .join('') +
       '</tr>',
   )
   .join('')}</tbody></table></figure>`
  const interaction = `<aside id="experiment" aria-labelledby="try">
 <div class="overline">动手试　/　教学示例</div><h2 id="try">${escape(title)}</h2><p>${escape(explain)}</p>
 <div class="controls" hidden>
  <label for="value"><span>${escape(name)}</span><output for="value" id="reading">${value}</output></label>
  <input type="range" id="value" min="${min}" max="${max}" step="${step}" value="${value}" data-mode="${n.slug}">
 </div>
 <p id="answer" role="status">${escape(result)}</p>
 <div class="actions"><button id="reset" type="button" hidden>还原</button><a href="${escape(n.lab)}">${escape(action)} ↗</a></div>
 </aside>`
  return `<article itemscope itemtype="https://schema.org/Article">
 <div class="overline">实验手记　/　${ordinal(i)}　${escape(n.label)}</div>
 <h1 itemprop="headline">${escape(n.title)}</h1>
 <div class="by"><a href="/#about" itemprop="author">张敏</a><time itemprop="datePublished" datetime="${n.date}">${n.date.replaceAll('-', '.')}</time><span>约 ${n.minutes} 分钟　·　教学案例</span></div>
 <div itemprop="articleBody">
 <p class="lead">${escape(intro)}</p>
 ${sections
   .map(
     (
       [heading, paragraphs],
       j,
     ) => `<section><h2 id="part-${j + 1}">${escape(heading)}</h2>${paragraphs.map((p) => '<p>' + escape(p) + '</p>').join('')}</section>
${j === 0 ? example : j === 1 ? interaction : ''}`,
   )
   .join('\n')}
 </div>
 <aside class="question"><strong>留一道题</strong><p>${escape(prompt)}</p></aside>
 <div class="source"><span>公式核对</span><a href="${escape(source[1])}">${escape(source[0])} ↗</a></div>
 <div class="save"><a href="article.md" download="张敏的实验手记-${escape(n.label)}.md">保存 Markdown ↓</a><a href="/#path-${n.slug === 'search' ? 'retrieval' : 'release'}">继续学习路线 →</a></div>
 </article>
 <nav class="more" aria-label="继续阅读">
 <a rel="prev" href="${link(prev)}"><small>← 上一篇</small>${escape(prev.title)}</a>
 <a rel="next" href="${link(next)}"><small>下一篇 →</small>${escape(next.title)}</a>
 </nav>`
}
function markdown(n) {
  const item = lessons[n.slug]
  const text = ['# ' + n.title, '张敏 · ' + n.date + ' · 教学案例', item.intro]
  item.sections.forEach(([h, body], i) => {
    text.push('## ' + h, ...body)
    if (i === 0)
      text.push(
        [item.table[0], item.table[0].map(() => '---'), ...item.table.slice(1)]
          .map((a) => '| ' + a.join(' | ') + ' |')
          .join('\n'),
        item.caption,
      )
    if (i === 1)
      text.push(
        '### ' + item.quiz[0],
        item.quiz[1],
        item.quiz.at(-1),
        '[动手试一试](' + SITE_URL + link(n) + '#experiment)',
      )
  })
  text.push(
    '## 留一道题',
    item.prompt,
    '[完整实验](' + SITE_URL + n.lab + ')',
    '[' + item.source[0] + '](' + item.source[1] + ')',
    '[阅读原文](' + SITE_URL + link(n) + ')',
    '',
  )
  return text.join('\n\n').trimEnd() + '\n'
}
export function notePages() {
  const files = new Map([
    [
      'index.html',
      page(
        null,
        `<section class="collection"><div class="overline">张敏　/　AI 评测</div><h1>实验手记<span>。</span></h1><p class="lead">${intro}</p></section>
 <div class="issues">${notes.map((n, i) => `<a href="${link(n)}"><div class="overline">${ordinal(i)}　${n.label}　/　${n.minutes} 分钟</div><h2>${escape(n.title)} <span>↗</span></h2><p>${escape(n.lead)}</p></a>`).join('\n')}</div>`,
      ),
    ],
  ])
  for (const [i, n] of notes.entries()) {
    files.set(n.slug + '/index.html', page(n, article(n, i)))
    files.set(n.slug + '/article.md', markdown(n))
  }
  files.set(
    'feed.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>张敏的实验手记</title><link>${SITE_URL}/notes/</link>
<description>${intro}</description><language>zh-CN</language>
<atom:link href="${feed}" rel="self" type="application/rss+xml"/>
<lastBuildDate>${rfc822Date(issue)}</lastBuildDate>
${notes.map((n) => `<item><title>${escape(n.title)}</title><link>${SITE_URL}${link(n)}</link><guid>${SITE_URL}${link(n)}</guid><pubDate>${rfc822Date(n.date)}</pubDate><description>${escape(n.lead)}</description></item>`).join('\n')}
</channel></rss>
`,
  )
  return files
}
