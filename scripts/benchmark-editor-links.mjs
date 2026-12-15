// Inspect reviewed public catalog links only. Never execute page scripts or store response bodies.
import { lookup } from 'node:dns'
import { get } from 'node:https'
import { BlockList } from 'node:net'

const restricted = new BlockList()
for (const [address, prefix] of [
  ['0.0.0.0', 8],
  ['10.0.0.0', 8],
  ['100.64.0.0', 10],
  ['127.0.0.0', 8],
  ['169.254.0.0', 16],
  ['172.16.0.0', 12],
  ['192.168.0.0', 16],
  ['224.0.0.0', 3],
])
  restricted.addSubnet(address, prefix)

export const allowAddress = (address, family) =>
  family === 4 ? !restricted.check(address, 'ipv4') : family === 6 && /^[23][\da-f]{3}:/i.test(address)

function publicLookup(hostname, options, callback) {
  lookup(hostname, { all: true }, (err, list) => {
    if (err) return callback(err)
    const match = list.filter(({ address, family }) => allowAddress(address, family))
    if (!match.length) return callback(Object.assign(Error('Nonpublic destination'), { code: 'BLOCKED' }))
    if (options.all) callback(null, match)
    else callback(null, match[0].address, match[0].family)
  })
}

function request(url, deadline) {
  return new Promise((done, reject) => {
    const req = get(
      url,
      {
        lookup: publicLookup,
        agent: false,
        signal: AbortSignal.timeout(deadline),
        headers: { 'User-Agent': 'BenchmarkExplorer-CatalogReview/1.0', Range: 'bytes=0-1023' },
      },
      (res) => {
        const { statusCode, headers } = res
        // Some hosts ignore Range, including large PDF and dataset servers.
        res.destroy()
        done({
          status: statusCode,
          location: headers.location,
          etag: headers.etag,
          modified: headers['last-modified'],
        })
      },
    )
    req.on('error', reject)
  })
}

export async function probe(url, timeout, previous, checkURL, fetch = request) {
  const end = Date.now() + timeout
  let current = url
  try {
    for (let hop = 0; hop <= 3; hop++) {
      checkURL(current)
      const remaining = end - Date.now()
      if (remaining <= 0) return { review: 'timeout' }
      const { status, location, etag, modified } = await fetch(current, remaining)
      if ([301, 302, 303, 307, 308].includes(status) && location) {
        current = new URL(location, current).href
        continue
      }
      const result = { status, etag, modified }
      // Do not copy redirect URLs or temporary signed download URLs into reports.
      if (hop) result.redirects = hop
      if ([401, 403, 429].includes(status)) result.review = 'restricted-or-rate-limited'
      else if ([404, 410].includes(status)) result.review = 'missing'
      else if (status < 200 || status >= 300) result.review = 'check-http'
      else if (
        previous &&
        ((etag && previous.etag && previous.etag !== etag) ||
          (modified && previous.modified && previous.modified !== modified))
      )
        result.review = 'headers-changed'
      else if (hop) result.review = 'redirect'
      return result
    }
    return { review: 'redirect-limit' }
  } catch (error) {
    return { review: error.code === 'ABORT_ERR' ? 'timeout' : error.code || 'invalid-destination' }
  }
}

export async function inspectLinks(sources, { timeout, limit, baseline, checkURL }) {
  const ms = Number(timeout)
  const cap = limit === undefined ? sources.size : Number(limit)
  if (!Number.isInteger(ms) || ms < 100 || ms > 60000) throw Error('--timeout 需在 100 到 60000 毫秒之间')
  if (!Number.isSafeInteger(cap) || (cap < 1 && sources.size)) throw Error('--limit 需为正整数')
  if (baseline && !Array.isArray(baseline.links)) throw Error('基准报告缺少 links')
  const history = new Map((baseline?.links || []).map((item) => [item.url, item]))
  const list = [...sources.entries()].slice(0, cap)
  const result = new Array(list.length)
  let position = 0
  async function worker() {
    while (position < list.length) {
      const n = position++
      const [url, refs] = list[n]
      result[n] = { url, refs, ...(await probe(url, ms, history.get(url), checkURL)) }
    }
  }
  await Promise.all(Array.from({ length: Math.min(4, list.length) }, worker))
  return result
}
