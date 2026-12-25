import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { describe, expect, it, vi } from 'vitest'

const player = readFileSync(new URL('../public/keyword-film/player.js', import.meta.url), 'utf8')
const emit = (target, type) => target.dispatchEvent(new Event(type))

function setup(year) {
  class Video extends EventTarget {
    readyState = 0
    currentTime = 0
    paused = true
    play = vi.fn(async () => { this.paused = false })
    querySelector() { return null }
  }
  const video = new Video()
  const status = { textContent: '' }
  const location = new URL('https://zhangmin.name/keyword-film/?year=' + year)
  const chapters = ['2024', '2025', '2026'].map((name, index) => {
    const attrs = new Map()
    return Object.assign(new EventTarget(), {
      dataset: { time: String(23 + index * 6), end: String(29 + index * 6) },
      querySelector: () => ({ textContent: name }),
      getAttribute: key => attrs.get(key),
      setAttribute: (key, value) => attrs.set(key, value),
    })
  })
  runInNewContext(player, {
    HTMLVideoElement: Video,
    HTMLMediaElement: { HAVE_METADATA: 1, HAVE_CURRENT_DATA: 2 },
    URL, location, Image: class {},
    history: { replaceState: (_, __, url) => { location.href = url.href } },
    document: {
      getElementById: id => id === 'keyword-film' ? video : status,
      querySelectorAll: () => chapters,
    },
  })
  return { video, status, chapters, location }
}

describe('yearbook playback', () => {
  it('keeps a deep link paused and waits for the actual frame before announcing it', () => {
    const { video, status, chapters } = setup(2024)
    expect(status.textContent).toContain('正在准备 2024')
    video.readyState = 1
    video.seeking = true
    emit(video, 'loadedmetadata')
    expect(video.currentTime).toBe(24.5)
    expect(chapters[0].getAttribute('aria-pressed')).toBe('true')
    video.readyState = 2
    emit(video, 'canplay')
    expect(status.textContent).toContain('正在准备')
    video.seeking = false
    emit(video, 'seeked')
    expect(status.textContent).toContain('已定位到 2024')
    expect(video.play).not.toHaveBeenCalled()
    emit(video, 'playing')
    expect(status.textContent).toBe('')
  })
  it('shows a settled preview but plays the whole transition on an explicit chapter click', () => {
    const { video, status, chapters } = setup(2024)
    video.readyState = 2
    emit(video, 'loadedmetadata')
    expect(video.currentTime).toBe(24.5)
    emit(video, 'seeking')
    expect(status.textContent).toBe('')
    emit(chapters[0], 'click')
    expect(video.currentTime).toBe(23)
    expect(video.play).toHaveBeenCalledOnce()
  })
  it('honors the last click if a visitor changes year before metadata loads', () => {
    const { video, chapters, location } = setup(2024)
    emit(chapters[1], 'click')
    emit(chapters[2], 'click')
    video.readyState = 1
    emit(video, 'loadedmetadata')
    expect(location.search).toBe('?year=2026')
    expect(video.currentTime).toBe(35)
    expect(video.play).toHaveBeenCalledTimes(2)
    expect(chapters[2].getAttribute('aria-pressed')).toBe('true')
  })
  it('leaves an absent year at the start without fabricating a chapter', () => {
    const { video, status } = setup(2023)
    video.readyState = 1
    emit(video, 'loadedmetadata')
    expect(video.currentTime).toBe(0)
    expect(status.textContent).toBe('')
  })
  it('does not replace the download fallback with a late seek notification', () => {
    const { video, status } = setup(2024)
    emit(video, 'error')
    video.readyState = 2
    emit(video, 'seeked')
    expect(status.textContent).toContain('下载短片')
  })
})
