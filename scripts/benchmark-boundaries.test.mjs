import { describe, expect, it } from 'vitest'
import { domains, topics, intent, results, records } from '../public/benchmark-explorer/catalog.js'

const ids = (q, filters = {}) =>
  results({ q, tab: 'bench', filters })
    .map((r) => r.id)
    .sort()
const sorted = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, [...v].sort()]))
// Phrases combined below are for parser regressions. They do not represent
// 840 independent users or measured search success.

import { requests, requirements, preferences, optional } from './benchmark-search-fixtures.mjs'
describe('跨领域口语查询与条件组合', () => {
  it('每个一级领域有一个独立任务和两种问法', () => {
    expect(requests.map(([x]) => x).sort()).toEqual(Object.keys(domains).sort())
    for (const [domain, task, zh, en] of requests) {
      for (const q of [zh, en]) {
        expect(intent(q).hard, q).toEqual({ tasks: [task] })
        expect(
          results({ q, tab: 'bench' }).some((r) => r.domains.includes(domain)),
          q,
        ).toBe(true)
        expect(ids(q), q).toEqual(ids('', { tasks: [task] }))
      }
    }
  })
  it('两种语言的领域与场景标签都能从搜索框回到筛选器中的同一批记录', () => {
    for (const [key, options] of Object.entries({ tasks: topics, domains })) {
      for (const [id, labels] of Object.entries(options)) {
        const filters = { [key]: [id] }
        const expected = records
          .filter((r) => r[key].includes(id))
          .map((r) => r.id)
          .sort()
        expect(expected, id).not.toHaveLength(0)
        for (const q of labels) {
          expect(intent(q).hard, q).toEqual(filters)
          expect(
            results({ q })
              .map((r) => r.id)
              .sort(),
            q,
          ).toEqual(expected)
          const prompt =
            q === labels[0]
              ? '有测' + q + '的基准吗，必须可离线'
              : 'I need ' + q + ' benchmarks, must work offline'
          const limited = { ...filters, access: ['offline'] }
          expect(intent(prompt).hard, prompt).toMatchObject(limited)
          expect(ids(prompt), prompt).toEqual(ids('', limited))
        }
      }
    }
    expect(intent('WideSearch').term).toBe('widesearch')
    expect(intent('Wide search').hard).toEqual({ tasks: ['wide'] })
  })
  for (const [domain, task, ...base] of requests) {
    for (const [locale, root] of base.entries()) {
      const join = (pair) => root + (locale ? ' ' : '，') + pair[locale]
      it(
        domain + ' ' + (locale ? 'EN' : 'ZH') + ' · 硬条件等同手选，偏好和明确不要求的条件不缩小集合',
        () => {
          const pure = { tasks: [task] }
          const expected = ids('', pure)
          for (const [key, value, ...pair] of requirements) {
            const q = join(pair)
            const filters = { ...pure, [key]: value.split(' ') }
            const { hard, pref } = intent(q)
            expect(sorted(hard), q).toEqual(sorted(filters))
            expect(pref, q).toEqual({})
            expect(ids(q), q).toEqual(ids('', filters))
          }
          for (const [key, value, ...pair] of preferences) {
            const q = join(pair)
            const { hard, pref } = intent(q)
            expect(hard, q).toEqual(pure)
            expect(pref, q).toEqual({ [key]: [value] })
            expect(ids(q), q).toEqual(expected)
          }
          for (const pair of optional) {
            const q = join(pair)
            expect(intent(q).hard, q).toEqual(pure)
            expect(intent(q).pref, q).toEqual({})
            expect(ids(q), q).toEqual(expected)
          }
        },
      )
    }
  }
})
