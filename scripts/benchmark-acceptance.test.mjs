import { test, expect } from 'vitest'
import { byId, domains } from '../public/benchmark-explorer/catalog.js'
import { cases } from './benchmark-acceptance-cases.mjs'
import { automated, completeness, manual } from './benchmark-acceptance.mjs'

test('scenario answers are identified, bilingual, distinct and cover every domain', () => {
  expect(new Set(cases.map((c) => c.caseId)).size).toBe(cases.length)
  expect(new Set(cases.map((c) => c.domain))).toEqual(new Set(Object.keys(domains)))
  for (const c of cases) {
    for (const id of c.acceptable) expect(['bench', 'suite']).toContain(byId.get(id)?.type)
    const alt = c.caseId.slice(0, -2) + (c.queryLanguage === 'zh' ? 'en' : 'zh')
    expect(cases.find((t) => t.caseId === alt)?.acceptable).toEqual(c.acceptable)
  }
})
test('catalog search results are scored separately from no-match tasks', () => {
  const r = automated()
  expect(r.topFive.denominator + r.noMatch.denominator).toBe(cases.length)
  // The aggregate goal can stay green while a previously working
  // bilingual case regresses. Surface the failing prompts in CI.
  expect(r.runs.filter((row) => !row.pass)).toEqual([])
  expect(r.topFive.metTarget).toBe(true)
  expect(r.noMatch.metTarget).toBe(true)
  expect(r.topFive.groups.uiLanguage['n/a'].denominator).toBe(r.topFive.denominator)
})
test('missing fields and multi-country groups', () => {
  const r = completeness([{ id: 'test', country: ['US', 'US', 'CN'], org: 'Test' }])
  expect(r.denominator).toBe(1)
  expect(r.unknown.version.rate).toBe(1)
  expect(r.unknown.publisherRegion.rate).toBe(0)
  expect(r.groups.publisherRegion.US.denominator).toBe(1)
  expect(r.groups.publisherRegion.CN.denominator).toBe(1)
})
const trial = {
  caseId: 'repo-en',
  userRegion: 'SG',
  uiLanguage: 'zh',
  seconds: 120,
  selectedId: 'swe-bench',
  reasonAccepted: true,
  foundNext: true,
}
test('no real trials has no rate and no success verdict', () => {
  expect(manual([]).within120s).toMatchObject({ denominator: 0, rate: null, metTarget: null })
})
test('time cutoff, rationale, accepted candidate, next step, human no-match', () => {
  const trials = [
    trial,
    { ...trial, seconds: 120.01 },
    { ...trial, reasonAccepted: false },
    { ...trial, selectedId: null },
    { ...trial, foundNext: false },
    { caseId: 'urls-en', userRegion: 'US', uiLanguage: 'en', reportedNoMatch: true },
  ]
  const r = manual(trials)
  expect(r.within120s).toMatchObject({ numerator: 1, denominator: 5, rate: 0.2 })
  expect(r.noMatch.numerator).toBe(1)
  expect(r.within120s.groups.uiLanguage.zh.denominator).toBe(5)
  expect(r.within120s.groups.queryLanguage.en.denominator).toBe(5)
  expect(r.failures).toHaveLength(4)
})
test('invalid records fail loudly instead of disappearing from the denominator', () => {
  for (const change of [
    { caseId: 'bad' },
    { userRegion: '' },
    { seconds: -1 },
    { selectedId: 'bad' },
    { foundNext: 'no' },
    { uiLanguage: 'de' },
  ]) {
    expect(() => manual([{ ...trial, ...change }])).toThrow(/Invalid trial/)
  }
})
