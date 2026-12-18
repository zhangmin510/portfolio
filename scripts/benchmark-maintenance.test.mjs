import { describe, expect, it } from 'vitest'
import {
  byId,
  countUses,
  evidence,
  maintenanceLabel,
  matches,
  projects,
} from '../public/benchmark-explorer/catalog.js'
import { maintenanceScopes } from '../public/benchmark-explorer/facets.js'
import { changed, snapshot } from '../public/benchmark-explorer/selection.js'
import { coverage } from './benchmark-coverage.mjs'
import { checkRecord } from './benchmark-editor.mjs'
import { events } from './benchmark-feed.mjs'

const get = (id) => byId.get(id)
const source = /^https:\/\/[^/]+\//
const scopes = projects.filter((r) => r.maintenanceScope)

describe('维护证据及适用范围', () => {
  it('锁定跟进名单，交叉署名的项目在主目录只计一次', () => {
    const r = coverage()
    expect(r.followUpAccess.projects).toBe(2)
    expect(r.followUpMaintenance.projects).toBe(189)
    expect(r.followUpCN.projects).toBe(85)
    expect(r.followUpUS.projects).toBe(86)
    expect(scopes.length).toBeGreaterThanOrEqual(r.followUpMaintenance.projects)
    // Future reviews can close a gap without changing the original denominators.
    expect(r.followUpMaintenance.statuses.unknown ?? 0).toBe(0)
    expect(r.followUpMaintenance.withStatus).toBeGreaterThanOrEqual(155)
    expect(r.followUpCN.withStatus).toBeGreaterThanOrEqual(74)
    expect(r.followUpUS.withStatus).toBeGreaterThanOrEqual(68)
  })
  it('固定判断须标明适用范围，维护和工具事件分别带双语依据', () => {
    for (const r of scopes) {
      expect(r.proof.includes('scoped'), r.id).toBe(r.maintenanceScope !== 'project')
      expect(maintenanceScopes[r.maintenanceScope], r.id).toHaveLength(2)
      expect(
        r.maintenance.every((s) => s.trim().length > 0),
        r.id,
      ).toBe(true)
      expect(r.maintenanceUrl, r.id).toMatch(source)
      expect(r.reviewedOn, r.id).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(maintenanceLabel(r), r.id).toHaveLength(2)
      expect(r.proof.includes('tools'), r.id).toBe(Boolean(r.toolHistory?.length))
      if (r.status === 'fixed') expect(maintenanceLabel(r)[1], r.id).toMatch(/^Fixed /)
      if (r.status === 'review') expect(r.proof, r.id).not.toContain('verified')
      for (const item of r.toolHistory || []) {
        expect(item.url, r.id).toMatch(source)
        expect(item.change, r.id).toHaveLength(2)
        expect(item.date, r.id).toMatch(/^\d{4}(-\d\d){0,2}$/)
      }
    }
  })
  it('区分任务、评分器、分发渠道和退休的在线服务', () => {
    for (const [id, label] of [
      ['widesearch', '固定分区'],
      ['drop', '工具已归档'],
      ['voxceleb', '原分发已撤下'],
      ['dexart', '获取渠道有维护'],
      ['vizwiz', '服务已关闭'],
      ['we-math', '原版已有后继'],
    ])
      expect(maintenanceLabel(get(id))[0], id).toBe(label)
    expect(get('vizwiz').updated).toBe('2026-04')
    expect(get('vizwiz').access).toEqual(expect.arrayContaining(['offline', 'self', 'closed']))
    expect(get('drop').access).toContain('offline')
    expect(get('widesearch').proof).toContain('scoped')
    expect(matches(get('widesearch'), { status: ['active'] })).toBe(false)
    expect(get('we-math').updated).toBe('2025-01-09')
  })
  it('工具变更触发本机提醒，不能代替题集或协议修订', () => {
    const piaf = get('piaf')
    expect(piaf.updated).toBeUndefined()
    expect(piaf.links.update).toBeUndefined()
    expect(piaf.proof).not.toContain('revision')
    expect(events([piaf]).filter((e) => e.kind === 'revision')).toEqual([])
    expect(changed(snapshot({ ...piaf, toolHistory: [] }), snapshot(piaf))).toEqual(['revision'])
    const mme = get('mme-realworld')
    expect(mme.toolHistory[0].date > mme.updated).toBe(true)
    expect(events([mme]).some((e) => e.kind === 'revision' && e.date === mme.toolHistory[0].date)).toBe(false)
    expect(events([get('mathqa')]).some((e) => e.kind === 'revision' && e.date === '2019-06-02')).toBe(true)
  })
  it('不同渠道或文件存在问题时保留风险和可用分区', () => {
    const ill = get('illusionbench')
    expect(ill.maintenance[0]).toMatch(/44.*220/)
    expect(ill.access).toContain('partial')
    expect(ill.availability.some((a) => a.scope[0].includes('5,357'))).toBe(true)
    for (const id of ['illusionbench', 'followbench', 'locomo', 'casehold', 'kmmlu']) {
      expect(get(id).status, id).toBe('review')
      expect(get(id).proof, id).toContain('unresolved')
    }
    const nor = get('norquad')
    expect(nor.status).toBe('fixed')
    expect(nor.maintenanceScope).toBe('split')
    expect(nor.maintenance[0]).toMatch(/472.*326、737、2847/)
    expect(nor.inspection.note[0]).toMatch(/737/)
    expect(nor.paths.some((p) => p.volume.count === 472 && p.volume.note[0].includes('469'))).toBe(true)
    expect(nor.paths.some((p) => p.volume.count === 472 && p.volume.note[0].includes('唯一'))).toBe(true)
    expect(nor.links.data).toMatch(/ltg\/norquad\/blob\/[a-f0-9]{40}\/data\/test-/)
    expect(get('followbench').history.some((h) => h.date === '2024-08-06')).toBe(true)
  })
})

describe('分区可用性与采用证据', () => {
  it('区分尚未核实的原题、已关闭的语音分发、独立衍生集', () => {
    const fr = get('fquad')
    const st = get('mustc')
    expect(fr.proof).toContain('unconfirmed')
    expect(st.proof).not.toContain('unconfirmed')
    expect(fr.availability.some((a) => a.questions === 'unknown')).toBe(true)
    expect(st.availability.some((a) => a.questions === 'closed' && a.answers === 'unknown')).toBe(true)
    for (const r of [fr, st]) {
      expect(r.access).toEqual(['reference'])
      expect(matches(r, { access: ['self', 'apply', 'submit'] })).toBe(false)
      expect(r.availability.every((a) => source.test(a.source))).toBe(true)
    }
    expect(get('fquad2-frenchbench').access).toContain('self')
    expect(evidence(fr, { user: ['FrALBERT'] })[0].benchmarkVersion).toBe('FQuAD v1.0 · dev')
  })
  it('暂停送评后仍能自测和查看已有提交，按独立系列计数', () => {
    const r = get('mle-bench')
    expect(r.access).toContain('paused')
    expect(matches(r, { access: ['submit'] })).toBe(false)
    expect(matches(r, { available: ['submit'] })).toBe(false)
    expect(matches(r, { access: ['self'] })).toBe(true)
    expect(r.links.submit).toBeUndefined()
    expect(evidence(r, { role: ['submission'] })).toHaveLength(5)
    expect(countUses(r, {}, 'submission')).toBe(4)
    expect(() => checkRecord(r)).not.toThrow()
    const row = r.availability.find((a) => a.submit === 'paused')
    expect(() => checkRecord({ ...r, availability: [{ ...row, submit: 'open' }] })).toThrow(/暂停/)
    expect(() => checkRecord({ ...r, availability: [{ ...row, questions: 'paused' }] })).toThrow(/暂停/)
    expect(() => checkRecord({ ...r, links: { ...r.links, submit: row.source } })).toThrow(/送评/)
    expect(() => checkRecord({ ...r, access: ['self', 'submit', 'paused'] })).toThrow(/access/)
    expect(() => checkRecord({ ...r, maintenanceScope: 'other' })).toThrow(/维护范围/)
  })
  it('作者方法、独立复测和正式送评有不同的报告主体与出处', () => {
    for (const [id, own, other] of [
      ['geoqa', 'NGS-Auxiliary', 'MCAN'],
      ['unigeo', 'Geoformer', 'BERT'],
      ['finqa', 'FinQANet (BERT-large)', 'Longformer (base)'],
      ['kvasir-seg', 'PraNet', 'SFA'],
    ]) {
      const r = get(id)
      expect(matches(r, { user: [own], role: ['vendor'] }), id).toBe(true)
      expect(matches(r, { user: [own], role: ['third'] }), id).toBe(false)
      expect(matches(r, { user: [other], role: ['third'] }), id).toBe(true)
    }
    for (const [id, name] of [
      ['sceneflow', 'PSMNet'],
      ['sintel', 'RAFT'],
    ]) {
      const r = get(id)
      const [author] = evidence(r, { user: [name], role: ['vendor'] })
      const [independent] = evidence(r, { user: [name], role: ['third'] })
      expect(author.by).not.toBe(independent.by)
      expect(author.url).not.toBe(independent.url)
      expect(matches(r, { by: [author.by], role: ['third'], user: [name] })).toBe(false)
      expect(countUses({ ...r, uses: [author, { ...author, url: author.url + '-mirror' }] })).toBe(1)
    }
    const submission = evidence(get('eth3d'), { role: ['submission'] })[0]
    expect(submission.url).toBe('https://www.eth3d.net/result_details?id=779')
    expect(submission.date).toBe('2023-02-24')
  })
})
