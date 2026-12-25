import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import candidate from './candidate.js'

describe('detached candidate', () => {
  it('is a separate Worker with no custom routes, data, or service bindings', () => {
    const config = JSON.parse(readFileSync(new URL('../wrangler.candidate.jsonc', import.meta.url)))
    expect(config.name).toBe('personal-lab-rc1-1225')
    expect(config.workers_dev).toBe(true)
    expect(config.assets.directory).toBe('./dist/candidate')
    expect(config.main).toBe('./worker/candidate.js')
    for (const key of ['route', 'routes', 'services', 'kv_namespaces', 'd1_databases', 'r2_buckets', 'triggers', 'env']) {
      expect(config[key]).toBeUndefined()
    }
  })

  it('never forwards feedback, even if a binding is accidentally provided', async () => {
    const fetch = vi.fn()
    const url = 'https://preview.invalid/api/feedback'
    const env = { FEEDBACK: { fetch } }
    const get = await candidate.fetch(new Request(url), env)
    expect(await get.json()).toEqual({ available: false })
    const post = await candidate.fetch(new Request(url, { method: 'POST' }), env)
    expect(post.status).toBe(503)
    expect(post.headers.get('X-Robots-Tag')).toBe('noindex, nofollow')
    expect(fetch).not.toHaveBeenCalled()
  })
})
