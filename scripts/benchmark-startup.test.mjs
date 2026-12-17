import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { readFileSync } from 'node:fs'

const read = (name) => readFileSync(new URL('../public/benchmark-explorer/' + name, import.meta.url), 'utf8')
const path = read('start.js').match(/await import\('(.+?)'\)/)[1]
const entry = '../public/benchmark-explorer/' + path.slice(2)
const createElement = () => ({
  addEventListener: vi.fn(),
  removeAttribute: vi.fn(),
  replaceChildren: vi.fn(),
})
const open = () => import('../public/benchmark-explorer/start.js')
let nodes, reload
beforeEach(() => {
  vi.resetModules()
  vi.useFakeTimers()
  nodes = Object.fromEntries(
    ['#q', '#submit', '#coverage', '#loading', '#title', '#catalog'].map((k) => [k, createElement()]),
  )
  nodes['#q'].disabled = nodes['#submit'].disabled = true
  reload = vi.fn()
  vi.stubGlobal('document', { querySelector: (k) => nodes[k], documentElement: {}, createElement })
  vi.stubGlobal('location', { reload })
  vi.stubGlobal('navigator', { language: 'en-US' })
  vi.stubGlobal('localStorage', { getItem: () => null })
})
afterEach(() => {
  vi.doUnmock(entry)
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})
describe('目录启动与恢复', () => {
  it('预加载链接与实际模块路径及版本一致', () => {
    const html = read('index.html')
    for (const url of [
      path,
      read('app.js').match(/from '(.+catalog\.js[^']*)'/)[1],
      './supplement.js',
      './review.js',
      './paths.js',
      './task-intent.js',
    ]) {
      expect(html).toContain('rel="modulepreload" href="' + url + '"')
    }
  })
  it('加载失败时允许按原 URL 重试，停用未初始化的搜索框', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.doMock(entry, () => {
      throw new Error('Failed module')
    })
    await open()
    expect(nodes['#loading'].textContent).toContain('could not load')
    expect(nodes['#q'].disabled).toBe(true)
    expect(nodes['#submit'].disabled).toBe(true)
    const button = nodes['#coverage'].replaceChildren.mock.calls[0][1]
    expect(button.textContent).toBe('Reload')
    expect(reload).not.toHaveBeenCalled()
    button.addEventListener.mock.calls[0][1]()
    expect(reload).toHaveBeenCalledOnce()
    expect(vi.getTimerCount()).toBe(0)
  })
  it('慢加载尊重已选语言，恢复后启用搜索', async () => {
    vi.stubGlobal('localStorage', { getItem: () => 'false' })
    vi.doMock(entry, () => {
      vi.advanceTimersByTime(8001)
      return {}
    })
    await open()
    expect(nodes['#loading'].textContent).toContain('加载较慢')
    expect(nodes['#q'].disabled).toBe(false)
    expect(nodes['#submit'].disabled).toBe(false)
    expect(nodes['#catalog'].removeAttribute).toHaveBeenCalledWith('aria-busy')
    expect(reload).not.toHaveBeenCalled()
  })
})
