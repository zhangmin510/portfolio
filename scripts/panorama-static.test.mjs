import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { emptyElements, loadStaticText, withStaticText } from './panorama-static.mjs'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const manifest = JSON.parse(read('./panoramas.json'))

describe('static panorama text', () => {
  const html = `<html><head><title></title><script></script></head><body class="a>b"><!-- portfolio-nav:start --><div hidden></div><!-- portfolio-nav:end -->
<div id="list" data-note="a > b"></div><script>const t = '<div></div>'</script><!-- <p></p> --><table><tbody>
</tbody></table><p>已有正文</p><template><ul></ul></template><section></section></body></html>`

  it('finds empty containers and ignores navigation, comments and raw text', () => {
    expect(emptyElements(html).map(({ tag }) => tag)).toEqual(['div', 'tbody', 'section'])
  })

  it('fills containers in place and leaves the rest of the page alone', () => {
    const filled = withStaticText(html, [
      { index: 0, tag: 'div', html: '<p>第一项</p>' },
      { index: 1, tag: 'tbody', html: '<tr><td>$& 1</td></tr>', clear: true },
    ])
    expect(filled).toContain('<div id="list" data-note="a > b"><p>第一项</p></div>')
    expect(filled).toMatch(/<tr><td>\$& 1<\/td><\/tr>\n<\/tbody><script>document\.currentScript\.previousElementSibling\.replaceChildren\(\).*?<\/script><\/table>/)
    expect(withStaticText(html, [])).toBe(html)
    expect(() => withStaticText(html, [{ index: 0, tag: 'ul', html: '' }])).toThrow('Expected an empty <ul>')
    expect(() => withStaticText(html, [{ index: 9, tag: 'div', html: '' }])).toThrow('No empty element')
  })

  it('matches every recording to its published page', async () => {
    for (const page of manifest.pages) {
      const recording = await loadStaticText(page.slug)
      // Pages edited after the recording are published without it until it is renewed.
      if (!recording || recording.source !== page.sourceSha256) continue
      const published = read(`../public/panoramas/${page.slug}/index.html`)
      const filled = withStaticText(published, recording.fragments)
      for (const { html: fragment } of recording.fragments) {
        expect(fragment, page.slug).not.toMatch(/<script|data-static-slot/i)
        expect(filled.includes(fragment), page.slug).toBe(true)
      }
    }
  })
})
