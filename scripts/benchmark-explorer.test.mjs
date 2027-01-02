import { describe, it, expect } from 'vitest'
import {
  records,
  normal,
  projects,
  recordKind,
  byId,
  results,
  matches,
  countUses,
  domains,
  topics,
  role,
  status,
  method,
  target,
  intent,
} from '../public/benchmark-explorer/catalog.js'

const ids = (q, filters = {}, tab = 'bench') => results({ q, filters, tab }).map((r) => r.id)
describe('Benchmark Explorer · public catalog', () => {
  it('validates stable IDs, bilingual fields, explicit sources and references', () => {
    expect(byId.size).toBe(records.length)
    expect(records.length).toBeGreaterThanOrEqual(44)
    for (const r of records) {
      expect(r.id).toMatch(/^[a-z0-9-]+$/)
      expect(r.org).toBeTruthy()
      expect(Array.isArray(r.country)).toBe(true)
      if (!r.country.length) {
        if (r.id !== 'benchmarklist') {
          expect(r.countryNote, r.id).toHaveLength(2)
          expect(r.countryUrl, r.id).toMatch(/^https:/)
        }
        expect(matches(r, { country: ['CN', 'US'] })).toBe(false)
      }
      for (const key of ['desc', 'io', 'metric', 'limit', 'requirements']) {
        expect(r[key]).toHaveLength(2)
        expect(r[key].every((s) => s.length > 0)).toBe(true)
      }
      for (const key of r.domains) expect(domains[key]).toBeDefined()
      for (const key of r.tasks) expect(topics[key]).toBeDefined()
      for (const key of r.access) expect(method[key]).toBeDefined()
      expect(target[r.target]).toBeDefined()
      expect(status[r.status]).toBeDefined()
      expect(Object.keys(r.links).length).toBeGreaterThan(0)
      for (const url of Object.values(r.links)) expect(new URL(url).protocol).toBe('https:')
      if (r.updated) {
        expect(r.links.update).toBeTruthy()
        expect(r.change).toHaveLength(2)
      }
      for (const id of [r.parent, ...(r.related || []), ...(r.parts || []).map((p) => p.id)].filter(Boolean))
        expect(byId.has(id), id).toBe(true)
      for (const u of r.uses) {
        expect(role[u.kind]).toBeDefined()
        expect(new URL(u.url).protocol).toBe('https:')
        if (u.date) expect(u.date).toMatch(/^\d{4}(-\d\d){0,2}$/)
        else {
          expect(u.kind).toBe('third')
          expect(u.observedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/)
          expect(u.date).toBeUndefined()
        }
        expect(u.note).toHaveLength(2)
      }
    }
  })
  it('A01 A02 · matches task families and never substitutes function completions for issues', () => {
    expect(ids('搜索的评测有哪些')).toEqual(
      expect.arrayContaining([
        'browsecomp-zh',
        'widesearch',
        'deepresearch-bench',
        't2reranking',
        't2retrieval',
      ]),
    )
    expect(ids('信息检索')).toEqual(ids('information retrieval'))
    expect(ids('评真实代码仓库的 Issue 修复')).toEqual([
      'swe-bench-verified',
      'swe-bench',
      'swe-bench-multilingual',
      'swe-lancer',
      'swe-bench-pro',
      'deepswe',
    ])
    expect(ids('我有一批候选段落，想测谁排得更好')[0]).toBe('t2reranking')
    expect(ids('中文检索重排，必须可离线')[0]).toBe('t2reranking')
  })
  it('A03 A04 · enforces independent facets and same-language self grading', () => {
    const examples = ['CN', 'US'].flatMap((country) =>
      ['zh', 'en'].map((lang) => ({ country: [country], langs: [lang] })),
    )
    expect(examples.filter((r) => matches(r, { country: ['US'] }))).toHaveLength(2)
    expect(examples.filter((r) => matches(r, { country: ['CN'], langs: ['en'] }))).toHaveLength(1)
    expect(examples.filter((r) => matches(r, { langs: ['en'] }))).toHaveLength(2)
    const r = {
      langs: ['en', 'zh'],
      access: ['self', 'submit'],
      partitions: [
        { lang: 'en', access: ['self'] },
        { lang: 'zh', access: ['submit'] },
      ],
    }
    expect(matches(r, { langs: ['both'], access: ['self'] })).toBe(false)
    expect(matches(r, { langs: ['zh', 'en'], access: ['self'] })).toBe(true)
    expect(ids('', { langs: ['both'], access: ['self'] })).toContain('widesearch')
  })
  it('A05 A06 · distinguishes historical boards from local subsets', () => {
    const r = byId.get('mmbench')
    expect(r.links.submit).toBeUndefined()
    expect(r.access).toEqual(expect.arrayContaining(['self', 'closed']))
    expect(byId.get('mmbench-history').status).toBe('archived')
    expect(byId.get('widesearch').updated).not.toEqual(byId.get('widesearch-openrouter').updated)
  })
  it('A07 A08 · counts families by evidence role and filters on a single matching report', () => {
    const r = byId.get('browsecomp-zh')
    expect(countUses({ ...r, uses: r.uses.concat(r.uses) })).toBe(countUses(r))
    expect(countUses(r, { user: ['Doubao'] }, 'third')).toBe(1)
    expect(countUses(r, { user: ['Doubao'] }, 'vendor')).toBe(0)
    expect(countUses(r, { objectType: ['product'] }, 'third')).toBeGreaterThanOrEqual(6)
    expect(countUses(r, {}, 'third')).toBeGreaterThanOrEqual(7)
    expect(ids('', { user: ['Tongyi DeepResearch'], role: ['third'] })).toEqual([])
    expect(ids('通义 DeepResearch')).toEqual(ids('', { user: ['Tongyi DeepResearch'], role: ['vendor'] }))
  })
  it('A09 A10 A11 · reverse links are explicit, board protocols stay separate, private samples remain labeled', () => {
    const index = byId.get('aa-search')
    expect(index.parts.map((p) => p.id)).toEqual(['deepsearchqa', 'browsecomp', 'aa-omniscience'])
    expect(index.parts.map((p) => p.weight)).toEqual(['1/3', '1/3', '1/3'])
    expect(index.access).toContain('private')
    expect(index.access).not.toContain('self')
    expect(byId.get('superclue-index').parts.some((p) => p.weight === undefined)).toBe(true)
    const boards = records.filter((r) => r.type === 'board' && r.related?.includes('widesearch'))
    expect(boards).toHaveLength(2)
    expect(boards[0].metric).not.toEqual(boards[1].metric)
    expect(ids('AA Search Index', {}, 'index')).toEqual(['aa-search'])
  })
  it('A12 · refuses unsupported custom rankings without relaxing constraints', () => {
    expect(ids('中文、离线、直接评自有 URL 排序')).toEqual([])
    expect(ids('中文联网搜索', { access: ['offline'] })).toEqual([])
  })
  it('A13 A14 A15 · distinguishes region, language, source and localized task', () => {
    for (const q of ['美国政府报告摘要', 'summarizing U.S. government reports', '中国团队发布的英文长文套件'])
      expect(ids(q)[0]).toBe('govreport')
    for (const q of ['美国', 'United States', 'U.S.']) expect(intent(q).ambiguous).toBe('US')
    expect(ids('Which benchmarks test U.S. history in English?')).toEqual(['us-history'])
    expect(ids('Which benchmarks assess search on the Chinese web?')).toContain('browsecomp-zh')
    expect(ids('美国本土场景')).not.toContain('mmlu')
    expect(ids('中国本土场景')).not.toContain('mmlu-zh')
    expect(ids('', { country: ['SG'], langs: ['id'], region: ['SEA'] })).toEqual(['sea-helm'])
    expect(ids('', { country: ['CN', 'AE'] }).filter((id) => id === 'browsecomp-zh')).toHaveLength(1)
    expect(
      ids('I need an English web-search benchmark for hard-to-find facts, preferably from a U.S. team.')[0],
    ).toBe('browsecomp')
  })
})

describe('Benchmark Explorer · global expansion', () => {
  const boards = records.filter((r) => r.type === 'board')
  const canonical = (url) => url.split('#')[0].replace('arxiv.org/pdf/', 'arxiv.org/abs/')
  it('counts independent projects separately from suites, subsets, translations and versions', () => {
    expect(projects.length).toBeGreaterThanOrEqual(300)
    expect(new Set(projects.map((r) => normal(r.name))).size).toBe(projects.length)
    const sources = projects.map(({ links: l }) =>
      canonical(l.paper || l.source || l.data || l.code || l.docs || l.board),
    )
    expect(new Set(sources).size).toBe(projects.length)
    expect(boards.length).toBeGreaterThanOrEqual(50)
    expect(new Set(boards.map((r) => r.links.board)).size).toBe(boards.length)
    expect(new Set(projects.flatMap((r) => r.domains))).toEqual(new Set(Object.keys(domains)))
    expect(ids('', { targetType: ['bench'] })).toEqual(projects.map((r) => r.id))
    for (const id of [
      'us-history',
      'govreport',
      'swe-bench-verified',
      'mmlu-zh',
      'deepresearch-bench-ii',
      'masakhaner-sw',
    ])
      expect(recordKind(byId.get(id))).toBe('edition')
    for (const r of records) {
      expect(
        results({ q: r.name, tab: r.type === 'suite' ? 'bench' : r.type }).find((x) => x.id === r.id)?.id,
        r.name,
      ).toBe(r.id)
      if (r.paperDate) {
        expect(r.links.paper).toMatch(/^https:\/\/arxiv.org\/abs\//)
        expect(r.paperDate).toMatch(/^\d{4}-\d\d-\d\d$/)
      }
    }
  })
  it('keeps two regional collections independently filterable without duplicating joint projects', () => {
    for (const c of ['CN', 'US']) {
      const rows = ids('', { country: [c], targetType: ['bench'] })
      expect(rows.length).toBeGreaterThanOrEqual(100)
      expect(rows).toEqual(projects.filter((r) => r.country.includes(c)).map((r) => r.id))
      expect(ids('', { country: [c] }, 'board').length).toBeGreaterThanOrEqual(20)
    }
    const both = ids('', { country: ['CN', 'US'] })
    expect(both.filter((x) => x === 'bigcodebench')).toHaveLength(1)
    expect(ids('', { country: ['CN'] })).toContain('masakhanews')
    expect(ids('', { country: ['US'] })).toContain('masakhanews')
    expect(ids('', { region: ['CN', 'US'] })).not.toContain('masakhanews')
    expect(ids('', { country: ['KR'], langs: ['ja'] })).toContain('jaquad')
    expect(ids('', { region: ['US'], langs: ['zh'] })).not.toContain('medqa')
    expect(ids('美国本土场景', { langs: ['zh'] })).not.toContain('medqa')
    expect(ids('', { region: ['US'], langs: ['en'] })).toContain('medqa')
    expect(ids('中文金融')).toContain('fineval')
    expect(ids('中文高考题')[0]).toBe('gaokao-bench')
    expect(ids('美国政府法案摘要')[0]).toBe('billsum')
    expect(ids('U.S. bill summarization')[0]).toBe('billsum')
    expect(ids('美国团队发布的英文数学竞赛题')[0]).toBe('math')
    expect(ids('北京大学')).toContain('cfbench')
    expect(ids('清华大学')).toContain('longbench')
    expect(ids('SQL')).toEqual(expect.arrayContaining(['spider', 'sesql']))
  })
  it('retains archived results, access gaps and direct evidence without inventing updates', () => {
    expect(byId.get('rank-motchallenge').status).toBe('archived')
    expect(byId.get('spider').access).toContain('closed')
    expect(byId.get('rank-seed-bench').status).toBe('review')
    expect(byId.get('gaia').updated).toBe('2025-10')
    expect(byId.get('gaia').paperDate).toBe('2023-11-21')
    expect(ids('', { access: ['self'] })).not.toContain('vggsound')
    expect(ids('', { user: ['GPT-5'], role: ['vendor'] })).toContain('video-mme')
    expect(byId.get('gaokao-bench').uses.some((u) => u.kind === 'third')).toBe(true)
    expect(records.filter((r) => !r.access.length).every((r) => !matches(r, { access: ['offline'] }))).toBe(
      true,
    )
  })
})
