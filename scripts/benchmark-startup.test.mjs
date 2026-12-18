import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { readFileSync } from 'node:fs'

const read = (name) => readFileSync(new URL('../public/benchmark-explorer/' + name, import.meta.url), 'utf8')
const path = read('start.js').match(/await import\('(.+?)'\)/)[1]
const entry = '../public/benchmark-explorer/' + path.slice(2)
const createElement = () => ({
  dataset: {},
  addEventListener: vi.fn(),
  dispatchEvent(event) {
    for (const [type, listener] of this.addEventListener.mock.calls) if (event.type === type) listener(event)
    this['on' + event.type]?.(event)
  },
  removeAttribute: vi.fn(),
  replaceChildren: vi.fn(),
})
const open = () => import('../public/benchmark-explorer/start.js')
let nodes, reload
beforeEach(() => {
  vi.resetModules()
  vi.useFakeTimers()
  nodes = Object.fromEntries(
    ['#search', '#q', '#submit', '#coverage', '#loading', '#title', '#catalog'].map((k) => [
      k,
      createElement(),
    ]),
  )
  nodes['#q'].disabled = nodes['#submit'].disabled = true
  reload = vi.fn()
  vi.stubGlobal('document', { querySelector: (k) => nodes[k], documentElement: {}, createElement })
  vi.stubGlobal('window', {})
  vi.stubGlobal('location', { reload, pathname: '/benchmark-explorer/', search: '', hash: '' })
  vi.stubGlobal('history', {
    state: {},
    replaceState: vi.fn((state, title, url) => {
      location.hash = new URL(url, 'https://example.com').hash
    }),
  })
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
    expect(nodes['#q'].dataset.ready).toBeUndefined()
    expect(nodes['#q'].disabled).toBe(true)
    expect(nodes['#submit'].disabled).toBe(true)
    const button = nodes['#coverage'].replaceChildren.mock.calls[0][1]
    expect(button.textContent).toBe('Reload')
    expect(reload).not.toHaveBeenCalled()
    button.addEventListener.mock.calls[0][1]()
    expect(reload).toHaveBeenCalledOnce()
    expect(vi.getTimerCount()).toBe(0)
  })
  it('慢加载尊重已选语言，加载中可输入，完成后标记就绪', async () => {
    vi.stubGlobal('localStorage', { getItem: () => 'false' })
    vi.doMock(entry, () => {
      expect(nodes['#q'].disabled).toBe(false)
      expect(nodes['#q'].dataset.ready).toBeUndefined()
      vi.advanceTimersByTime(8001)
      return {}
    })
    await open()
    expect(nodes['#loading'].textContent).toContain('加载较慢')
    expect(nodes['#q'].dataset.ready).toBe('1')
    expect(nodes['#q'].disabled).toBe(false)
    expect(nodes['#submit'].disabled).toBe(false)
    expect(nodes['#catalog'].removeAttribute).toHaveBeenCalledWith('aria-busy')
    expect(reload).not.toHaveBeenCalled()
  })
})

describe('Queries entered while loading', () => {
  it('retains repeated filters, compare and sort when editing an old detail link', async () => {
    location.hash =
      '#q=prior&item=govreport&v=v1&ref=pinned&skip=country&panel=compare&tab=bench&country=US&country=CN&sort=updated&compare=govreport,mmbench'
    location.search = '?open=1'
    const q = nodes['#q']
    const preventDefault = vi.fn()
    vi.doMock(entry, () => {
      expect(q.value).toBe('prior')
      expect(history.replaceState).not.toHaveBeenCalled()
      q.value = '中文 & English + #1'
      q.oninput({})
      nodes['#search'].onsubmit({ preventDefault })
      return {}
    })
    await open()
    expect(preventDefault).toHaveBeenCalledOnce()
    expect(history.replaceState).toHaveBeenCalledOnce()
    expect(history.replaceState.mock.calls[0][2]).toMatch(/^\/benchmark-explorer\/\?open=1#/)
    const p = new URLSearchParams(location.hash.slice(1))
    expect(p.get('q')).toEqual('中文 & English + #1')
    expect(p.getAll('country')).toEqual(['US', 'CN'])
    expect(p.get('compare')).toBe('govreport,mmbench')
    expect(p.get('tab')).toBe('bench')
    expect(p.get('sort')).toBe('updated')
    expect(['item', 'ref', 'v', 'skip', 'panel'].some((k) => p.has(k))).toBe(false)
    expect(nodes['#loading'].textContent).toContain('when ready')
  })
  it('does not use unfinished IME text, handles clearing and browser history', async () => {
    location.hash = '#q=alpha&tab=saved'
    const q = nodes['#q']
    vi.doMock(entry, () => {
      q.dispatchEvent(new Event('compositionstart'))
      q.value = 'che'
      q.oninput({ isComposing: true })
      nodes['#search'].onsubmit({ preventDefault: vi.fn() })
      expect(history.replaceState).not.toHaveBeenCalled()
      q.value = '车'
      q.dispatchEvent(new Event('compositionend'))
      expect(decodeURIComponent(location.hash)).toBe('#q=车')
      q.value = ''
      q.oninput({})
      expect(location.hash).toBe('')
      location.hash = '#q=web+fetch'
      window.onpopstate()
      return {}
    })
    await open()
    expect(q.value).toBe('web fetch')
    expect(q.dataset.ready).toBe('1')
  })
  it('preserves unedited, overlong links for the catalog validator', async () => {
    location.hash = '#q=' + 'a'.repeat(181) + '&item=govreport&v=shared'
    vi.doMock(entry, () => {
      nodes['#search'].onsubmit({ preventDefault: vi.fn() })
      return {}
    })
    await open()
    expect(nodes['#q'].value).toHaveLength(180)
    expect(history.replaceState).not.toHaveBeenCalled()
  })
  it('keeps a throttled edit in the input and retries it before reload', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    history.replaceState.mockImplementationOnce(() => {
      throw new Error('rate limit')
    })
    vi.doMock(entry, () => {
      const q = nodes['#q']
      q.value = 'web fetch'
      q.oninput({})
      throw new Error('failed module')
    })
    await open()
    expect(nodes['#q'].dataset.draft).toBe('1')
    const button = nodes['#coverage'].replaceChildren.mock.calls[0][1]
    button.addEventListener.mock.calls[0][1]()
    expect(location.hash).toBe('#q=web+fetch')
    expect(reload).toHaveBeenCalledOnce()
  })
})
