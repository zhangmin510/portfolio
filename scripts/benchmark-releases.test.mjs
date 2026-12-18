import { describe, it, expect, vi } from 'vitest'
import { webcrypto, createHash } from 'node:crypto'
import { Blob } from 'node:buffer'
import {
  records,
  byId,
  projects,
  matches,
  results,
  intent,
  atDecember17Review,
} from '../public/benchmark-explorer/catalog.js'
import {
  fileManifest,
  gradingFor,
  hasScoringLogic,
  localLimit,
  checkBytes,
  findFiles,
  filePath,
} from '../public/benchmark-explorer/file-check.js'
import gradingLines from '../public/benchmark-explorer/grading-lines.js'
import { checkRecord } from './benchmark-editor.mjs'

const get = (id) => byId.get(id)
const checks = (r, k) => r.releaseReview?.checks.find((c) => c.kind === k)
const subset = (k) => projects.filter((r) => checks(r, k))
const date = '2026-12-18'
const sample = get('thunderbit-dynamic')
const sampleFile = sample.fileReview.files[0]

describe('December 18 release evidence', () => {
  it('retains substantive dates, confidence and dataset scope independently', () => {
    expect(records.filter((r) => r.releaseReview?.date === date)).toHaveLength(250)
    for (const r of records) {
      if (r.version && ['suite', 'bench'].includes(r.type)) {
        expect(r.versionScope, r.id).toBeTruthy()
        expect(r.versionUrl, r.id).toMatch(/^https?:\/\//)
      }
      if (r.releaseReview || r.fileReview) checkRecord(r)
      if (r.reviewedOn === date) checkRecord(r, byId, true)
      if (checks(r, 'identifier')) expect(r.versionUrl).toBe(checks(r, 'identifier').url)
    }
    expect(subset('comparison')).toHaveLength(21)
    expect(get('car-bench').versionScope).toBe('split')
    expect(get('car-bench').reproducibility).not.toContain('identified')
    expect(get('finance-agent').versionScope).toBe('protocol')
    expect(get('trace-fetch').updated).toBe('2026-11-07')
    expect(checks(get('mac-slu'), 'limit').note[0]).toBeTruthy()
  })
  it('tracks original subjects including dual affiliations and the unresolved cases', () => {
    for (const [k, n, cn, us] of [
      ['maintenance', 37, 14, 18],
      ['terms', 23, 9, 8],
    ]) {
      const rows = subset(k)
      expect(rows).toHaveLength(n)
      expect(rows.filter((r) => r.country.includes('CN'))).toHaveLength(cn)
      expect(rows.filter((r) => r.country.includes('US'))).toHaveLength(us)
      for (const r of rows) {
        expect(checks(r, k).url).toMatch(/^https?:\/\//)
        expect(r.releaseReview.date).toBe(date)
        if (k === 'terms') expect(r.license).toEqual(['unverified'])
      }
    }
    expect(subset('maintenance').filter((r) => r.status === 'review')).toHaveLength(36)
    expect(atDecember17Review('norquad').status).toBe('review')
    expect(get('norquad')).toMatchObject({
      partition: 'ltg/norquad · test',
      updated: '2024-02-04',
      status: 'fixed',
    })
    expect(checks(get('norquad'), 'comparison').note[1]).toContain('472')
    expect(get('norquad').fileReview.files.find((f) => f.url.endsWith('.parquet')).origin).toBe('read')
    expect(get('norquad').identifier).toEqual([])
  })
  it('validates byte counts, immutable file revisions and the source of each checksum', () => {
    const reviewed = records.filter((r) => r.fileReview)
    expect(reviewed).toHaveLength(346)
    const all = reviewed.flatMap((r) => r.fileReview.files)
    expect(all).toHaveLength(882)
    expect(all.filter((f) => f.origin === 'lfs')).toHaveLength(8)
    expect(all.filter((f) => f.origin === 'read')).toHaveLength(874)
    const sizes = new Map()
    for (const r of reviewed) {
      const manifest = fileManifest(r)
      expect(manifest.algorithm).toBe('SHA-256')
      expect(manifest.files).toHaveLength(r.fileReview.files.length)
      for (const f of manifest.files) {
        expect(f.path).not.toMatch(/^https?:\/\//)
        expect(f.path.length).toBeGreaterThan(0)
        if (sizes.has(f.sha256)) expect(f.bytes).toBe(sizes.get(f.sha256))
        sizes.set(f.sha256, f.bytes)
      }
    }
    expect(get('omnibench').reproducibility).toContain('inputs')
    expect(get('omnibench').reproducibility).not.toContain('recomputedInputs')
    expect(get('fatigueview').reproducibility).toContain('identical')
  })
  it('rejects moving branches, repeated URLs, inconsistent sizes and invented sources', () => {
    const run = (files) => () => checkRecord({ ...sample, fileReview: { date, files } })
    for (const patch of [
      { sha256: 'abc' },
      { url: sampleFile.url.replace(/[0-9a-f]{40}/, 'main') },
      { bytes: 3.5 },
      { origin: 'assumed' },
      { url: sampleFile.url + '?temp=1' },
    ])
      expect(run([{ ...sampleFile, ...patch }])).toThrow()
    expect(run([sampleFile, sampleFile])).toThrow()
    expect(
      run([sampleFile, { ...sampleFile, url: sampleFile.url + '.copy', bytes: sampleFile.bytes + 1 }]),
    ).toThrow()
    const r = get('finance-agent'),
      c = checks(r, 'identifier')
    for (const checks of [[c, c], [{ ...c, url: sampleFile.url }], [{ ...c, note: ['', ''] }], []])
      expect(() => checkRecord({ ...r, releaseReview: { date, checks } })).toThrow()
  })
  it('allows exact revision lookups, including a SHA prefix, without bypassing filters', () => {
    expect(filePath(sampleFile.url)).toBe('tools/playwright/fixture-server.mjs')
    for (const q of [
      sampleFile.sha256,
      'sha256:' + sampleFile.sha256,
      sampleFile.sha256.slice(0, 12).toUpperCase(),
    ]) {
      expect(results({ q }).map((r) => r.id)).toEqual([sample.id])
      expect(results({ q, filters: { country: ['CN'] } })).toEqual([])
    }
    expect(intent(sampleFile.sha256.slice(0, 11)).digest).toBeFalsy()
  })
})

describe('offline checksum comparison and reverse lookup', () => {
  const crypto = webcrypto.subtle
  const bytes = new Blob(['abc']),
    sha256 = createHash('sha256').update('abc').digest('hex')
  const ref = { ...sampleFile, bytes: 3, sha256 }
  const candidates = ['one', 'two'].map((id) => ({ id, fileReview: { date, files: [ref] } }))
  it('requires the full SHA-256 in the private finder and returns all matching sources', async () => {
    for (const input of [bytes, sha256, ' SHA-256: ' + sha256.toUpperCase() + ' ']) {
      const result = await findFiles(input, candidates, crypto)
      expect(result.state).toBe('match')
      expect(result.matches.map((m) => m.id)).toEqual(['one', 'two'])
    }
    expect((await findFiles(sha256.slice(0, 12), candidates)).state).toBe('invalid')
    expect((await findFiles('f'.repeat(64), candidates)).state).toBe('missing')
    expect(await checkBytes(bytes, ref, crypto)).toBe('match')
    expect(await checkBytes(new Blob(['abd']), ref, crypto)).toBe('mismatch')
    expect((await findFiles(new Blob(['abd']), candidates, crypto)).state).toBe('missing')
  })
  it('avoids reading oversized or differently sized files and handles failures', async () => {
    const arrayBuffer = vi.fn(() => {
      throw new Error('read failure')
    })
    const giant = { size: localLimit + 1, arrayBuffer }
    expect(await checkBytes(giant, ref, crypto)).toBe('size')
    expect(await checkBytes(giant, { ...ref, bytes: giant.size }, crypto)).toBe('large')
    expect((await findFiles(giant, candidates, crypto)).state).toBe('large')
    expect((await findFiles({ size: 2, arrayBuffer }, candidates, crypto)).state).toBe('missing')
    expect(await checkBytes({ size: 3, arrayBuffer }, ref, null)).toBe('unavailable')
    expect(arrayBuffer).not.toHaveBeenCalled()
    expect(await checkBytes({ size: 3, arrayBuffer }, ref, crypto)).toBe('failed')
    expect((await findFiles({ size: 3, arrayBuffer }, candidates, crypto)).state).toBe('failed')
  })
})

describe('release language and conjunctions', () => {
  it.each([
    [
      '给我有数据版本号的中文评测，要求是中国团队的',
      { identifier: ['corpus'], langs: ['zh'], country: ['CN'] },
    ],
    ['I need English tasks I can pin to a dataset version.', { identifier: ['corpus'], langs: ['en'] }],
    ['要数据快照和核验过的题集 SHA-256', { reproducibility: ['recomputedInputs', 'data'] }],
    ['Benchmarks with a named split and SHA-256', { identifier: ['split'], reproducibility: ['file'] }],
    ['我想要中文题，有题集和代码的 SHA256', { reproducibility: ['inputs', 'code'], langs: ['zh'] }],
    ['must include a checksum for the dataset, not just the code', { reproducibility: ['inputs'] }],
    ['Only benchmarks with verified input checksums', { reproducibility: ['recomputedInputs'] }],
    ['有数据版本也要有实质更新记录', { identifier: ['corpus'], proof: ['revision'] }],
  ])('%s', (q, hard) => {
    expect(intent(q).hard).toMatchObject(hard)
    const rows = results({ q, tab: 'bench' })
    expect(rows.length).toBeGreaterThan(0)
    for (const r of rows) {
      expect(matches(r, hard)).toBe(true)
      for (const tag of hard.reproducibility || []) expect(r.reproducibility).toContain(tag)
    }
  })
  it('keeps optional and negative constraints separate', () => {
    expect(intent('中文语料，版本号无所谓').hard).toEqual({ langs: ['zh'] })
    expect(intent('Do not require a data version, only a corpus snapshot').hard).toEqual({
      reproducibility: ['data'],
    })
    expect(intent('I want a pinned version, preferably a documented dataset version')).toMatchObject({
      hard: { reproducibility: ['pinned'] },
      pref: { identifier: ['corpus'] },
    })
    expect(
      results({ q: '不要数据版本，只看命名分区', tab: 'bench' }).every((r) => r.versionScope === 'split'),
    ).toBe(true)
  })
})

import { readFileSync } from 'node:fs'
import { releaseExtracts } from './benchmark-release-report.mjs'
it('preserves dated public files with separate check sources, IDs and direct evidence', () => {
  const extracts = releaseExtracts()
  expect(extracts.map((e) => e.rows)).toEqual([60, 222, 882])
  for (const { path, content } of extracts) {
    expect(readFileSync(path, 'utf8')).toBe(content)
    expect(content).toContain('https://zhangmin.name/benchmark-explorer/#item=')
    expect(content).not.toMatch(/\[object Object\]|"undefined"/)
  }
  expect(new Set([...subset('terms'), ...subset('maintenance')].map((r) => r.id)).size).toBe(58)
})

describe('Pinned source lines and file combinations', () => {
  it('limits each role to the exact file content inspected', () => {
    const all = records.flatMap((r) => r.fileReview?.files || [])
    const anchored = all.filter(gradingFor)
    expect(anchored).toHaveLength(193)
    const hashes = new Set(anchored.map((f) => f.sha256))
    expect(hashes.size).toBe(189)
    expect(hashes).toEqual(new Set(Object.keys(gradingLines)))
    const counts = {}
    for (const f of anchored) {
      const { role, first, last, url } = gradingFor(f)
      counts[role] = (counts[role] || 0) + 1
      expect(f.kind).toBe('code')
      expect(f.origin).toBe('read')
      expect(Number.isSafeInteger(first) && first > 0 && Number.isSafeInteger(last) && last >= first).toBe(
        true,
      )
      if (new URL(f.url).hostname === 'github.com') expect(url).toBe(f.url + '#L' + first + '-L' + last)
      else expect(url).toBe(f.url)
      expect(hasScoringLogic(f)).toBe(['measure', 'rule'].includes(role))
    }
    expect(counts).toEqual({ measure: 125, rule: 36, rollup: 25, verdict: 7 })
    expect(projects.filter((r) => r.fileReview?.files.some(gradingFor))).toHaveLength(158)
    expect(projects.filter((r) => r.reproducibility.includes('scoring'))).toHaveLength(136)
    const m = fileManifest(sample)
    expect(m.files[0].grading).toBeUndefined()
    expect(m.files[1].grading).toMatchObject({ role: 'measure', first: 31, last: 33 })
    expect(m.files[1].grading.url).toMatch(/run_tests\.mjs#L31-L33$/)
    for (const patch of [{ kind: 'items' }, { origin: 'lfs' }, { sha256: '0'.repeat(64) }])
      expect(gradingFor({ ...m.files[1], ...patch })).toBeUndefined()
    expect(get('browsecomp').reproducibility).toContain('scoreJudge')
    expect(get('browsecomp').reproducibility).not.toContain('scoring')
  })
  it.each([
    [
      '我想看题集和答案还有评分器的校验码',
      'Only give me checksums for questions, labels and graders',
      ['inputs', 'answers', 'scoring'],
      8,
    ],
    [
      '要题集和评分脚本的校验码',
      'Check hashes for input data and the scoring script',
      ['inputs', 'scoring'],
      56,
    ],
    ['要评分逻辑具体位置', 'Check the scoring code line numbers', ['scoring'], 136],
    [
      '输入文件和代码的校验码都要',
      'I need a checksum for both the dataset and the code',
      ['inputs', 'code'],
      98,
    ],
    [
      '显示题目与答案文件的校验码',
      'Both the question and answer files should have SHA256',
      ['inputs', 'answers'],
      15,
    ],
    [
      '想看同一条记录的脚本、标签和题目文件的校验值',
      'I need checksums for labels, code and inputs',
      ['inputs', 'answers', 'code'],
      11,
    ],
  ])('%s / %s', (zh, en, tags, n) => {
    for (const q of [zh, en]) {
      expect(intent(q).hard).toEqual({ reproducibility: tags })
      const entries = results({ q, tab: 'bench' })
      expect(entries).toHaveLength(n)
      for (const r of entries) expect(r.reproducibility).toEqual(expect.arrayContaining(tags))
    }
  })
  it('distinguishes multiple required versions from alternatives', () => {
    for (const q of [
      '显示同时有数据版本号和代码版本号的基准',
      'I need a dataset version and a code version',
    ]) {
      expect(intent(q).hard.pending).toBeTruthy()
      expect(results({ q })).toHaveLength(0)
    }
    for (const q of ['我找数据版本或者工具版本都行', 'I need a dataset version or a code version']) {
      expect(new Set(intent(q).hard.identifier)).toEqual(new Set(['corpus', 'tool']))
      const rows = results({ q, tab: 'bench' })
      expect(rows.some((r) => r.versionScope === 'tool')).toBe(true)
      expect(rows.some((r) => r.versionScope === 'corpus')).toBe(true)
    }
    for (const q of [
      '无需代码哈希值，只要输入校验值',
      "Need data checksums but don't need a checksum for the code",
    ]) {
      expect(intent(q).hard).toEqual({ reproducibility: ['inputs'] })
    }
  })
  it('keeps optional materials together after a digest requirement', () => {
    for (const q of [
      '有校验码的数据集，最好有题目、有标签、有评分脚本',
      'Datasets with checksums, preferably with questions, labels and a grading script',
    ]) {
      expect(intent(q)).toMatchObject({
        hard: { reproducibility: ['inputs'] },
        pref: { available: ['questions', 'answers', 'scorer'] },
      })
      expect(results({ q, tab: 'bench' })).toHaveLength(180)
    }
  })
})
describe('Rights of use apply to a specific path', () => {
  it.each([
    ['给我同时有数据许可和版本号的中文评测', 'zh'],
    ['数据许可和版本号都有的中文评测', 'zh'],
    ['English benchmarks with an explicit dataset license and a version number', 'en'],
    ['English benchmarks with a dataset license and a version number', 'en'],
  ])('%s', (q, lang) => {
    const hard = { langs: [lang], documented: ['usageScope'], reproducibility: ['identified'] }
    expect(intent(q).hard).toEqual(hard)
    const rows = results({ q, tab: 'bench' })
    expect(rows.length).toBeGreaterThan(0)
    for (const r of rows) {
      expect(matches(r, hard)).toBe(true)
      expect(
        r.paths.some(
          (path) =>
            path.langs.includes(lang) &&
            !!path.license?.url &&
            ['research', 'approval', 'commercial'].includes(path.license.policy),
        ),
      ).toBe(true)
    }
  })
  it('makes a separate grant distinct from a positive grant and a noncommercial restriction', () => {
    for (const [q, kind] of [
      ['商用须另获许可的基准', 'approval'],
      ['Show me datasets where commercial use requires separate permission', 'approval'],
      ['商用还得自己申请授权的先排除', 'commercial'],
      ['Do not give me datasets where commercial use requires separate permission', 'commercial'],
      ['Commercial use must be allowed without separate permission', 'commercial'],
      ['明确要求仅研究用途的评测', 'research'],
      ['Research use only', 'research'],
    ]) {
      expect(intent(q).hard, q).toEqual({ license: [kind] })
      const rows = results({ q, tab: 'bench' })
      expect(rows.length).toBeGreaterThan(0)
      for (const r of rows) expect(r.paths.some((p) => p.license?.policy === kind)).toBe(true)
    }
    expect(intent('数据许可不限，只要能看评分代码行号').hard).toEqual({ reproducibility: ['scoring'] })
  })
})
