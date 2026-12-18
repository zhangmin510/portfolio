import { describe, expect, it } from 'vitest'
import { LATEST_PANORAMAS, PANORAMA_FILES } from './commands/filesystem'
import { render } from './entry-server'

describe('prerendered homepage', () => {
  it('links the newest indexable panoramas and the full directory in static HTML', () => {
    const html = render()
    expect(LATEST_PANORAMAS).toHaveLength(6)
    expect(LATEST_PANORAMAS[0].slug).toBe(PANORAMA_FILES.find((page) => page.indexable)?.slug)
    for (const page of LATEST_PANORAMAS) {
      expect(page.indexable).toBe(true)
      expect(html).toContain(`href="${page.href}"`)
    }
    expect(html).toContain('href="/panoramas/"')
    expect(html).toContain('href="https://zhangmin.name/benchmark-explorer/"')
  })
})
