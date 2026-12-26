import { describe, expect, it } from 'vitest'
import { serveRoom } from './private-store.js'
import { privatePage } from './private-page.js'

const root = 'https://zhangmin.name/private/'
const request = (path = '', opts = {}) => serveRoom(new Request(root + path, opts), {}, privatePage)
describe('first-party private room', () => {
  it('shows a non-cacheable local sign-in page with no embedded document', async () => {
    const r = await request()
    expect(r.headers.get('Cache-Control')).toContain('no-store')
    expect(r.headers.get('X-Robots-Tag')).toContain('noindex')
    expect(r.headers.get('Content-Security-Policy')).toContain("frame-ancestors 'none'")
    const body = await r.text()
    for (const id of ['keyForm','passLogin','mailForm','security']) expect(body).toContain('id="'+id+'"')
    expect(body).not.toMatch(/<script\s+src|ZM1-[A-Za-z0-9_-]{43}|data:image\/.+;base64,/)
  })
  it.each([
    'open','check','add','remove','list','security','pass-options','pass-bind',
    'pass-remove','mail-bind','mail-confirm','mail-disable'
  ])('rejects anonymous and cross-origin %s', async path => {
    const req = (origin) => request(path, {method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:'{}'})
    expect((await request(path)).status).toBe(405)
    expect((await req('https://example.org')).status).toBe(403)
    expect((await req('https://zhangmin.name')).status).toBe(401)
  })
})

