import { describe, expect, it } from 'vitest'
import { LATEST_PANORAMAS, PANORAMA_FILES } from './commands/filesystem'
import { render } from './entry-server'

describe('prerendered homepage', () => {
  it('links the newest indexable panoramas and the full directory in static HTML', () => {
    const html = render()
    expect(LATEST_PANORAMAS).toHaveLength(6)
    expect(LATEST_PANORAMAS[0].slug).toBe(
      PANORAMA_FILES.find((page) => page.indexable)?.slug,
    )
    for (const page of LATEST_PANORAMAS) {
      expect(page.indexable).toBe(true)
      expect(html).toContain(`href="${page.href}"`)
    }
    expect(html).toContain('href="/panoramas/"')
    expect(html).toContain('href="/benchmark-explorer/"')
  })
})

describe('public landing page', () => {
  it('prerenders the lesson, three real works, reader actions and both recency sections', () => {
    const html = render()
    expect(html).toContain('人和 AI 的判断有 90% 一致')
    expect(html.match(/class="work"/g) ?? []).toHaveLength(3)
    expect(html).toContain('href="/panoramas/eval-quest/#lab-paired"')
    expect(html).toContain(
      '/benchmark-explorer/#q=' + encodeURIComponent('中文检索重排'),
    )
    expect(html).toContain('href="/china-civ/"')
    expect(html).toContain('href="/panoramas/feed.xml"')
    expect(html).toContain('href="/keyword-film/"')
    expect(html).toContain('href="/panoramas/?view=updates"')
    expect(html).toContain('最近上架')
  })
})
