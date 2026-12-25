// Optional authoring tool. These 1200x630 PNGs are committed, so normal
// builds do not need a browser. Run with Playwright and a CJK-capable Chrome.
import { createRequire } from 'node:module'
import { mkdir, readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import { atlasArt } from './panorama-art.mjs'
import { siteArt } from './site-art.mjs'
const manifest = JSON.parse(
  await readFile(new URL('./panoramas.json', import.meta.url), 'utf8'),
)
const question = [13, 14, 15, 22, 26, 36, 45, 54, 64, 84]
const order = Array.from({ length: 100 }, (_, i) => i)
  .filter((i) => !question.includes(i))
  .sort((a, b) => ((a * 37) % 100) - ((b * 37) % 100))
  .concat(question)
const { chromium } = createRequire(import.meta.url)(
  process.env.PLAYWRIGHT_MODULE || 'playwright',
)
const output = new URL('../public/lab/', import.meta.url)
const matrix = (pass) =>
  '<div class="grid">' +
  Array.from({ length: 100 }, (_, i) => {
    const index = order.indexOf(i)
    return `<i class="${index >= 90 ? 'diff' : index >= pass - 5 ? 'deny' : ''}"></i>`
  }).join('') +
  '</div>'
const papers = [1, 2, 3, 4, 5, 6]
  .map(
    (n) =>
      `<i class="paper ${n === 1 ? 'found' : ''}"><strong>0${n}</strong><span></span><span></span><span></span></i>`,
  )
  .join('')
const memory = [32, 128, 1024]
  .map((length) => {
    const gib = (length * 1024 * 320) / 1024 ** 2
    return `<div class="bar"><label>${length === 1024 ? '1M' : length + 'K'}<span>${gib} GiB</span></label><div><b style="width:${(100 * gib) / 320}%"></b></div></div>`
  })
  .join('')
const covers = [
  [
    'home',
    '张敏　/　AI 评测与交互式全景图',
    'AI 真的<br>变好了吗<em>？</em>',
    '100 条回答，动手试试人和 AI 有多一致。',
    matrix(50),
    '<b>评测探索局</b>　·　Benchmark Explorer　·　中华舆图',
    '跟我做一次实验',
  ],
  [
    'human-ai-agreement',
    '评测与可靠性　/　人机一致性',
    '人和 AI 判断一致率<br>达到 <em>90%</em>，够吗？',
    '人工拦下的 5 条，AI 一条也没拦下。',
    matrix(95),
    '100 条模拟回答　·　<b>90 条都通过</b>　·　<span>10 条有分歧</span>',
    '切换样本，亲手验证',
  ],
  [
    'ai-search-benchmark-paper',
    'Agent 与搜索　/　AI 搜索评测论文',
    '<em>找到一篇</em>，就算<br>搜全了吗？',
    '试着换一个评测目标，重新看搜索结果。',
    '<div class="papers">' + papers + '</div>',
    '教学示例　·　<b>找到了 1 篇</b>　·　<span>还有 5 篇待找</span>',
    '探索选题空白',
  ],
  [
    'llm-train-infer-pipeline',
    '模型与训练　/　大模型训练与推理全流程',
    '上下文变长，<br><em>显存</em>够用吗？',
    '固定模型、精度和并发，估算 KV 缓存。',
    '<div class="memory">' + memory + '</div>',
    'GQA 70B　·　BF16　·　单序列　·　<b>320 KiB / token</b>',
    '打开显存估算器',
  ],
  ...atlasArt(manifest),
  ...siteArt,
]
const css = `
*{box-sizing:border-box}body{margin:0;background:#0d1117;color:#f0f4fa;padding:49px 66px;font-family:-apple-system,'PingFang SC','Noto Sans CJK SC',sans-serif;-webkit-font-smoothing:antialiased}
header,footer,label{display:flex;align-items:center;justify-content:space-between}header{padding-bottom:31px;border-bottom:1.5px solid #3a4857}header b{font:700 29px Menlo,monospace;letter-spacing:-1px}header strong,header b span,em{color:#83e7c0;font-style:normal}header div{font-size:24px;color:#cfdee7;letter-spacing:1px}
main{display:flex;height:368px;align-items:center;justify-content:space-between}
h1{font-size:68px;letter-spacing:-1.7px;line-height:1.33;margin:0 0 11px}p{font-size:29px;color:#b3c6d5;margin:12px 0 0}
.grid{display:grid;grid-template-columns:repeat(10,1fr);gap:7px;width:290px;height:290px;align-content:stretch;margin-right:8px}i{display:block;background:#83e7c0;border-radius:4px}
.diff{background:#533d25;border:4px solid #ffbc74;border-radius:50%}.deny{background:repeating-linear-gradient(135deg,#a1bcff 0 5px,#425b8f 5px 10px)}
.papers{display:grid;grid-template-columns:repeat(3,1fr);gap:17px;min-width:326px}.paper{padding:14px;height:127px;font:23px Menlo,monospace;background:#222f40;border:2px solid #a1bcff;color:#a1bcff;border-radius:9px}.paper span{display:block;width:100%;height:4px;background:currentColor;opacity:.75;margin-top:14px;border-radius:2px}.paper span:last-child{width:63%}.paper.found{background:#83e7c0;color:#14372b;border-color:#83e7c0}
.memory{width:350px}.bar+.bar{margin-top:28px}label{font:23px Menlo,monospace;color:#d5deea;margin-bottom:12px}label span{color:#83e7c0}.bar>div{height:18px;background:#253447;border-radius:3px;overflow:hidden}.bar b{display:block;height:100%;background:#83e7c0}
footer{border-top:1.5px solid #3a4857;padding-top:26px;color:#aebfce;font-size:23px}footer b{color:#83e7c0;font-weight:500}footer span{color:#ffbc74}
`
await mkdir(output, { recursive: true })
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || 'chrome',
  headless: true,
})
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  })
  const selection = new Set(process.argv.slice(2))
  for (const [slug, label, title, note, diagram, key, action] of covers) {
    if (selection.size && !selection.has(slug)) continue
    await page.setContent(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>${css}</style>
<header><b><strong>&gt;_</strong> zhangmin<span>.name</span></b><div>${label}</div></header>
<main><div><h1>${title}</h1><p>${note}</p></div>${diagram}</main>
<footer><div>${key}</div><b>${action} ↗</b></footer></html>`)
    await page.evaluate(() => document.fonts.ready)
    if (
      await page.evaluate(
        () =>
          document.body.scrollWidth > 1200 ||
          document.body.scrollHeight > 630 ||
          document.querySelector('h1').clientHeight > 185 ||
          document.querySelector('header').clientHeight > 86 ||
          document.querySelector('p').clientHeight >= 60,
      )
    )
      throw new Error('Cover overflow: ' + slug)
    await page.screenshot({
      path: fileURLToPath(new URL(slug + '.png', output)),
    })
    console.log('Rendered ' + slug)
  }
} finally {
  await browser.close()
}
