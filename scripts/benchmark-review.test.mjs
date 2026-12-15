import { describe, it, expect } from 'vitest'
import {
  projects,
  records,
  byId,
  editions,
  organizations,
  matches,
  results,
  countUses,
  method,
  status,
} from '../public/benchmark-explorer/catalog.js'
import {
  changed,
  snapshot,
  coverage,
  partsDiff,
  membership,
  collections,
  candidatesMissingOne,
} from '../public/benchmark-explorer/selection.js'
import { accessLevels, resourceTypes } from '../public/benchmark-explorer/facets.js'
import review from '../public/benchmark-explorer/review.js'
const pair = (x) => expect(x).toEqual([expect.any(String), expect.any(String)])
const link = (x) => expect(new URL(x).protocol).toBe('https:')
describe('Reviewed public evidence', () => {
  it('retains scope, dates and bilingual rationale for every reviewed master record', () => {
    expect(Object.keys(review)).toHaveLength(355)
    for (const [id, d] of Object.entries(review)) {
      const r = byId.get(id)
      expect(projects).toContain(r)
      pair(d.maintenance)
      link(d.maintenanceUrl)
      expect(status[r.status]).toBeDefined()
      if (d.accessNote) {
        pair(d.accessNote)
        link(d.accessUrl)
      }
      if (d.updated) {
        expect(d.updated <= '2026-12-15').toBe(true)
        pair(d.change)
        link(d.links.update)
      }
      if (r.previousUpdate) expect(r.previousUpdate.date < r.updated).toBe(true)
      for (const u of d.uses || []) {
        pair(u.note)
        link(u.url)
        expect(u.date <= '2026-12-15').toBe(true)
      }
    }
  })
  it('distinguishes a clear outcome from missing access and evidence', () => {
    const chlogic = byId.get('chlogic')
    expect(chlogic.access).toContain('self')
    expect(chlogic.access).not.toContain('offline')
    pair(chlogic.accessNote)
    link(chlogic.accessUrl)
    expect(chlogic.availability.some((a) => a.questions === 'open' && a.answers === 'open')).toBe(true)
    for (const id of ['mustc', 'fquad', 'tedlium']) {
      const r = byId.get(id)
      pair(r.accessNote)
      expect(r.access).toEqual(['reference'])
    }
    expect(byId.get('humaneval').status).toBe('archived')
    expect(byId.get('humaneval').updated).not.toEqual('2026-10-16')
    expect(byId.get('mmmu').previousUpdate.date).toBe('2026-02-12')
    expect(byId.get('ceval').updated).toBe('2025-07-27')
    expect(byId.get('ceval').access).not.toContain('submit')
    expect(byId.get('lcsts').access).toContain('apply')
    expect(byId.get('proofwriter').access).toContain('offline')
  })
  it('keeps report role, date, product and provider bound to a single report', () => {
    const r = byId.get('browsecomp')
    expect(matches(r, { user: ['ChatGPT agent'], role: ['vendor'], objectType: ['product'] })).toBe(true)
    expect(matches(r, { user: ['ChatGPT agent'], role: ['vendor'], objectType: ['model'] })).toBe(false)
    expect(matches(r, { user: ['ChatGPT agent'], recency: ['year'] })).toBe(false)
    expect(countUses(r, { user: ['ChatGPT agent'] })).toBe(1)
    expect(countUses(byId.get('ccbench'), { by: ['Baidu'] })).toBeGreaterThan(0)
  })
  it('makes precise links and material levels searchable without joining across splits', () => {
    for (const r of records) {
      for (const level of r.access) expect(method[level]).toBeDefined()
      for (const p of r.availability) {
        pair(p.scope)
        link(p.source)
        for (const k in resourceTypes) if (p[k]) expect(accessLevels[p[k]], r.id).toBeDefined()
      }
    }
    const r = { ...byId.get('mmbench'), availability: [{ questions: 'open' }, { answers: 'open' }] }
    expect(matches(r, { available: ['questions', 'answers'] })).toBe(false)
    expect(matches(byId.get('t2reranking'), { available: ['questions'] })).toBe(true)
  })
  it('uses dated components per edition and leaves missing weights unassigned', () => {
    const versions = editions['aa-intelligence']
    expect(versions.length).toBeGreaterThan(5)
    expect(membership(editions, 'gpqa').map((x) => x.v.version)).toContain('v4.1')
    expect(membership(editions, 'gpqa').map((x) => x.v.version)).not.toContain('v5.0.2')
    for (const [id, vs] of Object.entries(editions)) {
      expect(byId.get(id).type).toBe('index')
      for (const v of vs) {
        link(v.url)
        pair(v.summary)
        for (const p of v.parts || []) if (p.id) expect(byId.has(p.id), p.id).toBe(true)
      }
    }
    const d = partsDiff([{ id: 'a' }, { id: 'b' }], [{ id: 'b', weight: '30%' }, { id: 'c' }])
    expect(d.added[0].id).toBe('c')
    expect(d.removed[0].id).toBe('a')
    expect(d.changed).toHaveLength(0)
  })
  it('retains documented organization roles and topic targets', () => {
    for (const org of organizations) {
      link(org.url)
      for (const ids of Object.values(org.roles)) for (const id of ids) expect(byId.has(id), id).toBe(true)
    }
    for (const c of collections) for (const id of c.ids) expect(byId.has(id), id).toBe(true)
  })
  it('detects changes without conflating subscriptions, scoring and reports', () => {
    const r = byId.get('widesearch')
    expect(changed(snapshot(r), snapshot({ ...r, uses: [] }))).toEqual(['reports'])
    expect(changed(snapshot(r), snapshot({ ...r, reviewedOn: '2026-12-16' }))).toEqual([])
    expect(coverage(projects, [r.id], 'langs').find((x) => x.key === 'zh').selected).toBe(1)
    const filters = { country: ['SG'], region: ['US'], targetType: ['bench'] }
    const before = JSON.stringify(filters)
    expect(candidatesMissingOne({ filters, skip: [] }, {}, results).length).toBeGreaterThan(0)
    expect(JSON.stringify(filters)).toEqual(before)
  })
})
