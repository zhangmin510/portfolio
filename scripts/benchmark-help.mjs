// Keep the downloadable guide and the repository version aligned with the site.
import { readFile, writeFile } from 'node:fs/promises'
import { helpMarkdown } from '../public/benchmark-explorer/handbook.js'

const url = new URL('../docs/benchmark-help.md', import.meta.url)
const base = 'https://zhangmin.name/benchmark-explorer/'
const body = [false, true].map((en) => helpMarkdown(en, base)).join('\n---\n\n')
if (process.argv.includes('--check')) {
  if ((await readFile(url, 'utf8')) !== body)
    throw new Error('Regenerate with node scripts/benchmark-help.mjs')
} else {
  await writeFile(url, body)
}
