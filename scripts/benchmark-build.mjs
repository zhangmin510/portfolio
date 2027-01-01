// Pack only the public Benchmark Explorer pages. Keep the source directory directly
// servable, including original module URLs used by local tools and older links.
import { build } from 'vite'
import { createHash } from 'node:crypto'
import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve, join } from 'node:path'
import { buildPages } from './benchmark-pages.mjs'

const source = fileURLToPath(new URL('../public/benchmark-explorer/', import.meta.url))
const assetPath = 'assets/benchmark-explorer'
const src = (name) => join(source, name)
const relative = (name) => '../' + assetPath + '/' + name

async function pack(entry) {
  // Keep the large, mostly fixed source tables cacheable across UI changes.
  const result = await build({
    root: source,
    base: './',
    configFile: false,
    publicDir: false,
    envFile: false,
    logLevel: 'error',
    build: {
      write: false,
      target: 'es2022',
      minify: true,
      modulePreload: false,
      rolldownOptions: {
        input: src(entry + '.js'),
        output: {
          format: 'es',
          entryFileNames: '[name]-[hash:16].js',
          chunkFileNames: '[name]-[hash:16].js',
          codeSplitting: { groups: [{ name: 'evidence', test: /\/(?:paths|review|supplement)\.js$/ }] },
        },
      },
    },
  })
  const chunks = result.output
  const main = chunks.find((c) => c.isEntry)
  if (!main || chunks.some((c) => c.type !== 'chunk' || !/^[\w-]+-[\w-]{16}\.js$/.test(c.fileName)))
    throw new Error('Unexpected bundle output for ' + entry)
  for (const c of chunks) {
    if ([...c.imports, ...c.dynamicImports].some((id) => !chunks.some((x) => x.fileName === id)))
      throw new Error('Unresolved dependency in ' + c.fileName)
  }
  // Keep start.js independent so it still offers a retry if the data fails.
  if (entry === 'start' && (main.imports.length || main.dynamicImports.length !== 1))
    throw new Error('The retry handler must load independently of the catalog')
  return { main, chunks }
}

export async function buildCatalog(destination) {
  const root = resolve(destination)
  const output = join(root, 'benchmark-explorer')
  const assets = join(root, assetPath)
  if (resolve(output) === resolve(source)) throw new Error('Refusing to overwrite sources')
  await mkdir(output, { recursive: true })
  await mkdir(assets, { recursive: true })
  // Copy unbundled resources, including dated exports, without changing their paths.
  for (const item of await readdir(source, { withFileTypes: true })) {
    if (!item.isFile() || !/\.(?:html|js|css|csv|svg|xml|json|txt)$/.test(item.name))
      throw new Error('Unexpected public catalog entry ' + item.name)
    if (!item.name.endsWith('.html')) await copyFile(src(item.name), join(output, item.name))
  }
  const emitted = []
  const store = async (name, bytes) => {
    await writeFile(join(assets, name), bytes)
    emitted.push(name)
    return relative(name)
  }
  const staticAsset = async (name) => {
    const bytes = await readFile(src(name))
    const key = createHash('sha256').update(bytes).digest('hex').slice(0, 20)
    return store(name.replace('.', '-' + key + '.'), bytes)
  }
  const logo = 'data:image/svg+xml;base64,' + (await readFile(src('logo.svg'))).toString('base64')
  const globe = await staticAsset('earth.svg')
  for (const [page, entry, style] of [
    ['index', 'start', 'style'],
    ['help', 'help', 'help'],
  ]) {
    const { main, chunks } = await pack(entry)
    const css = await staticAsset(style + '.css')
    for (const chunk of chunks) await store(chunk.fileName, chunk.code)
    const preload = chunks
      .filter((c) => c !== main)
      .map((c) => '    <link rel="modulepreload" href="' + relative(c.fileName) + '" />')
    const original = await readFile(src(page + '.html'), 'utf8')
    const html = original
      .replace(/^ *<link rel="modulepreload".*\n/gm, '')
      .replace(
        /^ *<script type="module"( fetchpriority="high")? src="[^"]+"><\/script>$/m,
        [...preload, '    <script type="module"$1 src="' + relative(main.fileName) + '"></script>'].join(
          '\n',
        ),
      )
      .replace(/href="\.\/(?:style|help)\.css[^"]*"/, 'href="' + css + '"')
      .replaceAll('./logo.svg', logo)
      .replaceAll('./earth.svg', globe)
    for (const path of [
      css,
      ...chunks.map((c) => relative(c.fileName)),
      ...(page === 'index' ? [globe] : []),
    ]) {
      if (!html.includes('"' + path + '"'))
        throw new Error('Missing asset reference in ' + page + ': ' + path)
    }
    await writeFile(join(output, page + '.html'), html)
  }
  return emitted
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = process.argv.includes('--portfolio') ? 'dist/client' : 'dist'
  const destination = fileURLToPath(new URL('../' + out + '/', import.meta.url))
  const files = await buildCatalog(destination)
  console.log('Benchmark Explorer · ' + (await buildPages(destination)) + ' static pages')
  console.log('Benchmark Explorer · ' + files.length + ' versioned assets in ' + out + '/' + assetPath)
}
