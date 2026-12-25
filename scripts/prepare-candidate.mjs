// Build-time overlay for the detached workers.dev review site only.
// Normal builds keep the public metadata, navigation and service bindings intact.
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import assert from 'node:assert/strict'

const root = fileURLToPath(new URL('../', import.meta.url))
const config = JSON.parse(
  await readFile(path.join(root, 'wrangler.candidate.jsonc'), 'utf8'),
)
assert.equal(config.name, 'personal-lab-rc1-1225')
assert.equal(config.workers_dev, true)
assert.equal(config.main, './worker/candidate.js')
assert.equal(config.assets.directory, './dist/candidate')
for (const key of [
  'routes',
  'route',
  'services',
  'env',
  'vars',
  'kv_namespaces',
  'd1_databases',
  'r2_buckets',
  'triggers',
]) {
  assert.equal(
    config[key],
    undefined,
    'Unexpected candidate binding or route: ' + key,
  )
}
const origin = 'https://' + config.name + '.zhangmin.workers.dev'
const target = path.join(root, config.assets.directory)
const source = path.join(root, 'dist/client')
assert.match(
  await readFile(path.join(source, 'index.html'), 'utf8'),
  /class="lab-home"/,
)
await rm(target, { recursive: true, force: true })
await cp(source, target, { recursive: true })
const previewPath = path.join(target, 'share-preview')
await mkdir(previewPath, { recursive: true })
const shots = [
  ['home', '首页', '/'],
  [
    'human-ai-agreement',
    '人机一致性',
    '/panoramas/human-ai-agreement/?pass=95#paradox',
  ],
  [
    'ai-search-benchmark-paper',
    'AI 搜索评测论文',
    '/panoramas/ai-search-benchmark-paper/#gaps',
  ],
  [
    'llm-train-infer-pipeline',
    '大模型训练与推理全流程',
    '/panoramas/llm-train-infer-pipeline/#calc',
  ],
]
await writeFile(
  path.join(previewPath, 'index.html'),
  `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>分享封面 · 张敏的个人站 RC1</title><link rel="stylesheet" href="/share-preview/preview.css"></head>
<body><header><a href="/">← 候选版首页</a><span>zhangmin.name / RC1</span></header>
<main><h1>分享封面</h1><p>四张 1200 × 630 原图。点开图片查看原尺寸，实际分享时的裁剪和缓存由各平台决定。</p>
<div>${shots
    .map(
      ([slug, name, url]) => `<article>
<a href="/lab/${slug}.png"><img width="1200" height="630" alt="${name}分享封面原图" src="/lab/${slug}.png"></a>
<h2><a href="${url}">${name} ↗</a></h2>
</article>`,
    )
    .join('\n')}</div></main></body></html>`,
)
await writeFile(
  path.join(previewPath, 'preview.css'),
  `
:root{color-scheme:dark;background:#0d1117;color:#ecf2fb;font:16px/1.6 system-ui,sans-serif}
body{width:min(1180px,90%);margin:0 auto 72px}header{display:flex;justify-content:space-between;align-items:center;min-height:72px;border-bottom:1px solid #324052}
header span{font:14px ui-monospace,monospace;color:#bbcad9}a{color:#83e7c0;text-decoration:none}
a:hover{text-decoration:underline}a:focus-visible{outline:2px solid #ffbc74;outline-offset:6px}
h1{font-size:clamp(32px,4vw,52px);margin:28px 0 0}p{margin:6px 0 28px;color:#b2c3d2}
main>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:30px 26px}
h2{margin:9px 0 0;font-size:17px;font-weight:500}img{display:block;box-sizing:border-box;width:100%;height:auto;border:1px solid #385166;border-radius:10px}
@media(max-width:760px){main>div{grid-template-columns:1fr}header span{font-size:12px}}
`,
)

const noindex = '<meta name="robots" content="noindex, nofollow">'
function previewTags(html) {
  // Preserve embedded application code, styles and CSP hashes. Only change
  // markup, with the original production canonical kept for search engines.
  return html.replace(
    /<script\b[^>]*>[\s\S]*?<\/script\s*>|<style\b[^>]*>[\s\S]*?<\/style\s*>|<!--[\s\S]*?-->|<(?:html|head|a|link|meta)\b[^>]*>/gi,
    (tag) => {
      if (/^<html\b/i.test(tag))
        return tag.replace(/^<html/i, '<html data-candidate="rc1"')
      if (/^<head\b/i.test(tag)) return tag + '\n' + noindex
      if (/^<meta\b/i.test(tag)) {
        if (/\bname=["']robots["']/i.test(tag)) return ''
        if (
          /(?:property|name)=["'](?:og:(?:image|url)|twitter:image)["']/i.test(
            tag,
          )
        )
          return tag.replaceAll('https://zhangmin.name/', origin + '/')
      }
      if (/^<a\b/i.test(tag) && !tag.includes('data-live-link'))
        return tag.replace(
          /href=(["'])https:\/\/zhangmin\.name\//gi,
          'href=$1/',
        )
      if (/^<link\b/i.test(tag) && /rel=["']alternate["']/i.test(tag))
        return tag.replaceAll('https://zhangmin.name/', origin + '/')
      return tag
    },
  )
}
let htmlCount = 0
for (const relative of await readdir(target, { recursive: true })) {
  if (!relative.endsWith('.html')) continue
  const file = path.join(target, relative)
  const html = await readFile(file, 'utf8')
  if (!/<head\b/i.test(html)) continue
  const preview = previewTags(html)
  assert.ok(preview.includes(noindex), relative)
  await writeFile(file, preview)
  htmlCount++
}
for (const name of ['panoramas/feed.xml', 'sitemap.xml', 'llms.txt']) {
  const file = path.join(target, name)
  await writeFile(
    file,
    (await readFile(file, 'utf8')).replaceAll(
      'https://zhangmin.name/',
      origin + '/',
    ),
  )
}
const headersPath = path.join(target, '_headers')
const headers = await readFile(headersPath, 'utf8')
assert.ok(headers.includes('\n/*\n'))
await writeFile(
  headersPath,
  headers.replace('\n/*\n', '\n/*\n  X-Robots-Tag: noindex, nofollow\n'),
)
await writeFile(path.join(target, 'robots.txt'), 'User-agent: *\nDisallow: /\n')
console.log('Prepared ' + htmlCount + ' preview documents for ' + origin)
