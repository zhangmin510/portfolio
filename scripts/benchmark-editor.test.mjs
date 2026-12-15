import { describe, it, expect } from 'vitest'
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import { records, byId } from '../public/benchmark-explorer/catalog.js'
import { audit, checkURL, decide, publication, review, validate } from './benchmark-editor.mjs'
import { allowAddress, probe } from './benchmark-editor-links.mjs'

const source = 'https://example.org/source'
const suggestion = {
  schema: 1,
  kind: 'suggest',
  name: 'Reviewer fixture',
  note: '提报内容不得进入公开目录',
  source,
}
const correction = {
  schema: 1,
  kind: 'correct',
  name: byId.get('squad').name,
  id: 'squad',
  note: '核对测试分区',
  source,
}
function draft() {
  const proposal = review(suggestion)
  const pair = ['仅供自动化测试', 'Only for automated tests']
  Object.assign(proposal.patch, {
    id: 'review-fixture',
    country: ['US'],
    langs: ['en'],
    org: 'Example',
    domains: ['knowledge'],
    tasks: ['qa'],
    desc: pair,
    io: pair,
    limit: pair,
    requirements: pair,
    metric: pair,
  })
  return proposal
}
const approve = (obj) => decide(obj, 'approved', 'reviewer-private-name', '审核说明也不进入目录')

describe('Benchmark editor', () => {
  it('validates only public submission fields and resolves the exact correction target', () => {
    expect(validate(suggestion)).toEqual(suggestion)
    expect(review(correction).base).toMatch(/^[a-f0-9]{64}$/)
    for (const bad of [
      { ...suggestion, id: 'existing' },
      { ...suggestion, schema: 2 },
      { ...suggestion, note: '' },
      { ...suggestion, internal: true },
      { ...correction, id: 'missing-999' },
      { ...correction, name: 'Not SQuAD' },
      { ...suggestion, version: {} },
      { ...correction, version: 'not-the-record-version' },
    ])
      expect(() => validate(bad)).toThrow()
  })

  it('blocks unsafe destinations including credential-bearing links', () => {
    for (const bad of [
      'http://example.org',
      'javascript:alert(0)',
      'https://user:secret@example.org',
      'https://127.0.0.1',
      'https://[::1]',
      'https://sub.localhost/',
      'https://a.local',
      'https://example.org?token=private',
      'https://example.org:8443/',
    ])
      expect(() => checkURL(bad)).toThrow()
    for (const ip of ['10.0.0.1', '127.0.0.1', '172.16.0.1', '192.168.0.1', '169.254.169.254']) {
      expect(allowAddress(ip, 4)).toBe(false)
    }
    expect(allowAddress('::1', 6)).toBe(false)
    expect(allowAddress('fe80::1', 6)).toBe(false)
    expect(allowAddress('2606:4700::1111', 6)).toBe(true)
  })

  it('requires traceable bilingual data and rejects conflicting or hidden metadata', () => {
    for (const patch of [
      { desc: ['only'] },
      { country: ['unknown'] },
      { langs: ['both'] },
      { id: 'squad' },
      { id: 'constructor' },
      { name: 'SQuAD' },
      { related: ['review-fixture'] },
      { parent: 'unknown-resource' },
      { status: 'active' },
      { tasks: ['unknown'] },
      { links: {} },
      { links: { data: 'http://example.org' } },
      { released: '2025-02-29' },
      { updated: '2025' },
      { access: ['self'] },
      { access: ['online', 'offline'] },
      { uses: [{ name: 'Untested' }] },
      {
        uses: [
          {
            kind: 'vendor',
            name: 'test',
            by: 'R',
            date: '2026',
            note: ['a', 'b'],
            url: source,
            token: 'forbidden',
          },
        ],
      },
      { internalUrl: 'https://example.org/private' },
    ]) {
      const d = draft()
      Object.assign(d.patch, patch)
      expect(() => approve(d), Object.keys(patch)[0]).toThrow()
    }
  })

  it('keeps release, revision, report and review dates independent', () => {
    const d = draft()
    Object.assign(d.patch, {
      released: '2019',
      updated: '2021-02',
      change: ['评分规则修订', 'Scorer revision'],
      links: { source, update: source + '/revision' },
      uses: [
        {
          name: 'Example',
          by: 'Lab',
          kind: 'third',
          date: '2025-04-01',
          url: source + '/result',
          note: ['表一', 'Table 1'],
        },
      ],
    })
    const { content } = publication(approve(d))
    for (const key of ['2019', '2021-02', '2025-04-01', 'reviewedOn', 'reviewSource'])
      expect(content).toContain(key)
    for (const item of [suggestion.note, 'reviewer-private-name', '审核说明也不进入目录'])
      expect(content).not.toContain(item)
  })

  it('requires explicit review and detects modified approvals and outdated corrections', () => {
    expect(() => publication(draft())).toThrow()
    expect(() => publication(decide(draft(), 'rejected', 'editor', '重复记录'))).toThrow()
    const edited = approve(draft())
    edited.patch.name = 'unreviewed'
    expect(() => publication(edited)).toThrow()
    const d = review(correction)
    expect(() => approve(d)).toThrow()
    d.patch = { id: 'other' }
    expect(() => approve(d)).toThrow()
    d.patch = { desc: ['修订', 'Revised'] }
    d.base = 'obsolete'
    expect(() => approve(d)).toThrow()
  })

  it('audits public fields without any network traffic unless enabled', async () => {
    const report = await audit()
    expect(report.records).toBe(records.length)
    expect(report.fields).toEqual([])
    expect(report.uniqueSources).toBeGreaterThan(100)
    expect(report.checkedSources).toBe(0)
    expect(report.followUp.length).toBeGreaterThan(0)
    await expect(audit({ id: 'nonexistent-999' })).rejects.toThrow()
  })

  it('reports changes, missing links and rate limits without following unsafe redirects', async () => {
    const run = (fetch) => probe(source, 1000, { etag: 'v1' }, checkURL, fetch)
    expect(await run(async () => ({ status: 206, etag: 'v1' }))).not.toHaveProperty('review')
    expect((await run(async () => ({ status: 200, etag: 'v2' }))).review).toBe('headers-changed')
    expect((await run(async () => ({ status: 404 }))).review).toBe('missing')
    expect((await run(async () => ({ status: 429 }))).review).toBe('restricted-or-rate-limited')
    expect((await run(async () => ({ status: 302, location: '/there' }))).review).toBe('redirect-limit')
    let calls = 0
    const response = await run(async () => {
      calls++
      return { status: 302, location: 'https://127.0.0.1' }
    })
    expect(calls).toBe(1)
    expect(response.review).toBe('invalid-destination')
  })

  it('publishes an addition and a correction in an isolated checkout, leaving rejected and stale drafts unapplied', () => {
    const root = mkdtempSync(join(tmpdir(), 'benchmark-editor-'))
    try {
      const here = fileURLToPath(new URL('.', import.meta.url))
      const site = join(root, 'public', 'benchmark-explorer')
      mkdirSync(site, { recursive: true })
      mkdirSync(join(root, 'scripts'))
      for (const name of ['benchmark-editor.mjs', 'benchmark-editor-links.mjs']) {
        copyFileSync(join(here, name), join(root, 'scripts', name))
      }
      const from = join(here, '..', 'public', 'benchmark-explorer')
      for (const name of readdirSync(from).filter((s) => s.endsWith('.js'))) {
        copyFileSync(join(from, name), join(site, name))
      }
      writeFileSync(join(root, 'package.json'), '{"type":"module"}')
      function run(command, input, expected = 0) {
        writeFileSync(join(root, 'input.json'), JSON.stringify(input))
        const args = ['scripts/benchmark-editor.mjs', command, 'input.json']
        if (['approve', 'reject'].includes(command)) args.push('--by', 'editor', '--reason', 'checked')
        const result = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8' })
        expect(result.status, result.stderr).toBe(expected)
        return expected ? result.stderr : JSON.parse(result.stdout)
      }
      const file = join(site, 'community.js')
      const original = readFileSync(file, 'utf8')
      const request = run('review', suggestion)
      run('publish', run('reject', request), 1)
      expect(readFileSync(file, 'utf8')).toBe(original)
      const decision = run('approve', draft())
      run('publish', decision)
      run('publish', decision, 1)
      const fix = run('review', { ...correction, id: 'review-fixture', name: suggestion.name })
      fix.patch = { links: { data: source + '/data' }, desc: ['编辑已修订', 'Updated'] }
      const approvedFix = run('approve', fix)
      run('publish', approvedFix)
      run('publish', approvedFix, 1)
      const read = spawnSync(
        process.execPath,
        [
          '--input-type=module',
          '-e',
          "import {byId} from './public/benchmark-explorer/catalog.js'; console.log(JSON.stringify(byId.get('review-fixture')))",
        ],
        { cwd: root, encoding: 'utf8' },
      )
      expect(read.status, read.stderr).toBe(0)
      const record = JSON.parse(read.stdout)
      expect(record.desc).toEqual(fix.patch.desc)
      expect(record.links).toEqual({ source, data: source + '/data' })
      expect(readFileSync(file, 'utf8')).not.toContain(suggestion.note)
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  }, 20000)
})

describe('Public update feed', () => {
  it('retains source precision, separates reports and boards, and uses stable GUIDs', async () => {
    const { events, render } = await import('./benchmark-feed.mjs')
    const item = {
      name: 'Report & source',
      id: 'fixture',
      type: 'bench',
      released: '2023-01-01',
      links: { update: source },
      updated: '2025-02',
      change: ['修订', 'Revised'],
      previousUpdate: { date: '2024', url: source, change: ['旧版', 'Earlier release'] },
      uses: [
        {
          kind: 'third',
          by: 'Review team',
          name: 'Reader',
          url: source + '?a=b&c=1',
          date: '2026-02-28',
          note: ['内容', '<test>'],
        },
      ],
    }
    const board = { ...item, type: 'board', id: 'board-test', previousUpdate: undefined, uses: [] }
    const list = events([item, board])
    expect(list.map((e) => e.kind).sort()).toEqual(['board', 'report', 'revision', 'revision'])
    expect(events([board, item, item])).toEqual(list)
    expect(events([{ ...item, name: 'Editorial rename' }]).map((e) => e.key)).toEqual(
      events([item]).map((e) => e.key),
    )
    const rss = render(list)
    expect(rss).toContain('Report &amp; source')
    expect(rss).toContain('&amp;lt;test&amp;gt;')
    expect(rss.match(/<pubDate>/g)).toHaveLength(1)
    expect(rss).toContain('<dc:date>2025-02</dc:date>')
    expect(rss).toContain('<dc:date>2024</dc:date>')
    expect(rss).not.toContain('2023-01-01')
    expect(() => events([{ ...item, updated: '2025-02-29' }])).toThrow()
    expect(() => events([{ ...item, links: {} }])).toThrow()
  })
})
