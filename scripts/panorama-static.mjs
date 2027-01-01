// Many panoramas build their lists and tables in the browser, so the HTML a
// crawler downloads is almost empty. scripts/capture-panoramas.mjs records what
// each empty container shows after the page has run; the build puts that markup
// back into the published HTML. The page's own script then overwrites it with the
// same content, so readers see no difference.
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const STORE = new URL('./panorama-static/', import.meta.url)

// Generated navigation, comments and raw text may contain markup that is not part of the page body.
const SKIP = /<!-- portfolio-nav:start -->[\s\S]*?<!-- portfolio-nav:end -->|<!--[\s\S]*?-->|<(script|style|textarea|template|noscript|title)\b[^>]*>[\s\S]*?<\/\1\s*>/gi
const EMPTY = /<([a-z][a-z0-9-]*)\b(?:"[^"]*"|'[^']*'|[^"'>])*>(?=(\s*<\/\1\s*>))/gi

// Empty elements in document order, each with the offsets just after its opening and closing tags.
export function emptyElements(html) {
  const masked = html.replace(SKIP, (block) => ' '.repeat(block.length))
  const body = masked.search(/<body\b/i)
  return [...masked.matchAll(EMPTY)]
    .filter((match) => match.index > body)
    .map((match) => {
      const open = match.index + match[0].length
      return { tag: match[1].toLowerCase(), open, close: open + match[2].length }
    })
}

// Runs while the page is still being parsed, before its own scripts, and leaves no trace.
const CLEAR = '<script>document.currentScript.previousElementSibling.replaceChildren();document.currentScript.remove()</script>'

// Fragments are keyed by the position of their container among the empty elements. Most are
// simply overwritten by the page's script. One marked `clear` is emptied first, because the
// script adds to the container or because it holds more than readers see at once.
export function withStaticText(html, fragments, label = () => '') {
  const byIndex = new Map(fragments.map((fragment) => [fragment.index, fragment]))
  const elements = emptyElements(html)
  let result = ''
  let last = 0
  elements.forEach(({ tag, open, close }, index) => {
    const fragment = byIndex.get(index)
    byIndex.delete(index)
    if (fragment && fragment.tag !== tag) throw new Error(`Expected an empty <${fragment.tag}> at position ${index}, found <${tag}>`)
    result += `${html.slice(last, open - 1)}${label(index)}>${fragment?.html ?? ''}${html.slice(open, close)}${fragment?.clear ? CLEAR : ''}`
    last = close
  })
  if (byIndex.size) throw new Error(`No empty element at position ${[...byIndex.keys()].join(', ')}`)
  return result + html.slice(last)
}

export async function loadStaticText(slug) {
  const text = await readFile(new URL(`${slug}.json`, STORE), 'utf8').catch((error) => {
    if (error.code === 'ENOENT') return null
    throw error
  })
  return text && JSON.parse(text)
}

// A recording is only used with the exact source it was taken from. A page edited
// since then is published as before, without the extra text, until it is recorded again.
export async function applyStaticText(directory, manifest) {
  const applied = []
  const stale = []
  for (const page of manifest.pages) {
    const recording = await loadStaticText(page.slug)
    if (!recording) continue
    if (recording.source !== page.sourceSha256) {
      stale.push(page.slug)
      continue
    }
    const file = resolve(directory, page.slug, 'index.html')
    await writeFile(file, withStaticText(await readFile(file, 'utf8'), recording.fragments))
    applied.push(page.slug)
  }
  const known = new Set(manifest.pages.map((page) => `${page.slug}.json`))
  const orphans = (await readdir(STORE)).filter((name) => !known.has(name))
  if (orphans.length) throw new Error(`Static text without a panorama: ${orphans.join(', ')}`)
  return { applied, stale }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const manifest = JSON.parse(await readFile(new URL('./panoramas.json', import.meta.url), 'utf8'))
  const { applied, stale } = await applyStaticText(
    fileURLToPath(new URL('../dist/client/panoramas/', import.meta.url)), manifest,
  )
  console.log(`Static text added to ${applied.length} panoramas.`)
  if (stale.length) {
    const message = `Static text is out of date for ${stale.join(', ')}. Run npm run capture:panoramas.`
    console.warn(process.env.GITHUB_ACTIONS ? `::warning::${message}` : message)
  }
}
