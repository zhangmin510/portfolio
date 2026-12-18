import { describe, it, expect } from 'vitest'
import {
  projects,
  records,
  byId,
  langs,
  evidence,
  intent,
  role,
  countUses,
  matches,
  recordKind,
} from '../public/benchmark-explorer/catalog.js'
import { reportTime, catalogDate } from '../public/benchmark-explorer/facets.js'
import { snapshot, changed } from '../public/benchmark-explorer/selection.js'

describe('公开目录的证据、版本和分区', () => {
  it('基准与套件均可追溯到使用条件、来源、版本或分区，不将快照当作版本', () => {
    for (const r of records.filter((r) => ['suite', 'bench'].includes(recordKind(r)))) {
      expect(r.availability.length, r.id).toBeGreaterThan(0)
      expect(
        r.availability.every((v) => v.source?.startsWith('https://') && v.scope.length === 2),
        r.id,
      ).toBe(true)
      expect(r.proof, r.id).toContain('access')
      expect(r.proof, r.id).toContain('snapshot')
      expect(r.proof, r.id).toContain('edition')
      expect(r.proof.includes('versioned'), r.id).toBe(Boolean(r.version))
      expect(r.proof.includes('split'), r.id).toBe(Boolean(r.partition))
      expect(r.proof.includes('unresolved'), r.id).toBe(['unknown', 'review'].includes(r.status))
      expect(r.maintenanceUrl, r.id).toMatch(/^https:\/\//)
      if (!r.uses.length) {
        // An operator's dated review of an incompatible release is not usage.
        expect(r.adoptionReview?.checked, r.id).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        expect(r.adoptionReview?.url, r.id).toMatch(/^https:\/\//)
        expect(r.adoptionReview?.note, r.id).toHaveLength(2)
        for (const role of ['vendor', 'third', 'submission']) {
          expect(countUses(r, {}, role), r.id).toBe(0)
          expect(matches(r, { role: [role] }), r.id).toBe(false)
        }
      }
      for (const code of r.langs) expect(langs[code], r.id).not.toContain(code)
    }
  })
  it('区分题集、分区、工具和运行环境的版本标识', () => {
    const selected = projects.filter((r) => matches(r, { proof: ['implementation'] }))
    expect(selected.map((r) => r.id)).toEqual(
      projects.filter((r) => ['environment', 'tool'].includes(r.versionScope)).map((r) => r.id),
    )
    expect(selected.map((r) => r.id)).toEqual(
      expect.arrayContaining(['babyai', 'webmainbench', 'backtestbench']),
    )
    expect(selected.length).toBeGreaterThanOrEqual(24)
    expect(
      selected.every((r) => r.version && r.versionUrl && ['environment', 'tool'].includes(r.versionScope)),
    ).toBe(true)
    expect(byId.get('androidworld').versionScope).toBe('environment')
    expect(byId.get('humaneval').versionScope).toBe('tool')
    expect(byId.get('gpqa').versionScope).toBe('split')
    expect(byId.get('code-search-net').versionScope).toBe('corpus')
    expect(byId.get('gpqa').proof).not.toContain('implementation')
    expect(byId.get('mmbench').proof).not.toContain('implementation')
  })
  it('旧版的获取限制不会被衍生分区覆盖，关闭与未知区分', () => {
    const original = byId.get('fquad'),
      subset = byId.get('fquad2-frenchbench')
    expect(original.proof).toEqual(expect.arrayContaining(['referenceOnly', 'unconfirmed']))
    expect(matches(original, { access: ['self'] })).toBe(false)
    expect(subset.parent).toBe(original.id)
    expect(subset.access).toContain('self')
    expect(recordKind(subset)).toBe('edition')
    expect(projects).not.toContain(subset)
    const t = byId.get('tedlium')
    expect(t.proof).toContain('referenceOnly')
    expect(t.proof).not.toContain('unconfirmed')
    expect(t.availability.some((x) => x.questions === 'closed')).toBe(true)
  })
  it('同一来源按实际评测方分开归属。一个 API 的多个配置不会重复计数', () => {
    const r = byId.get('widesearch')
    const first = { by: ['Perplexity'], role: ['vendor'], objectType: ['api'] }
    expect(evidence(r, first).map((u) => u.name)).toEqual(['Perplexity Agent API'])
    const third = { by: ['Perplexity'], user: ['OpenAI Responses API'] }
    expect(matches(r, { ...third, role: ['vendor'] })).toBe(false)
    expect(matches(r, { ...third, role: ['third'] })).toBe(true)
    const config = { by: ['Parallel'], user: ['Parallel Search'] }
    expect(evidence(r, config)).toHaveLength(2)
    expect(countUses(r, config)).toBe(1)
    expect(evidence(r, first)[0].benchmarkVersion).toBeUndefined()
    expect(evidence(byId.get('terminal-bench'), { by: ['Cursor'] })[0].benchmarkVersion).toBe('2.0')
    expect(byId.get('terminal-bench').version).toBe('2.1')
  })
  it('OSWorld 修订版、跨编程语言修复和闭卷问答保留各自证据与榜单', () => {
    for (const [id, parent, board] of [
      ['osworld-verified', 'osworld', 'rank-osworld'],
      ['swe-bench-multilingual', 'swe-bench', 'swe-bench-board'],
      ['simpleqa-verified', 'simpleqa'],
    ]) {
      const r = byId.get(id)
      expect(r.parent).toBe(parent)
      expect(recordKind(r)).toBe('edition')
      expect(r.snapshotRef.url).toContain(r.snapshotRef.ref)
      expect(r.updated).not.toBe(byId.get(parent).updated)
      if (board) expect(byId.get(board).related).toContain(id)
    }
    const r = byId.get('swe-bench-multilingual')
    expect(r.langs).toEqual(['en'])
    expect(r.limit[0]).toMatch(/42.*41/)
    expect(byId.get('simpleqa-verified').requirements[1]).toMatch(/Disable external tools/)
    expect(byId.get('osworld-verified').uses.some((x) => x.name === 'GPT-5.3-Codex')).toBe(true)
    expect(byId.get('osworld').uses.some((x) => x.name === 'GPT-5.3-Codex')).toBe(false)
  })
  it('同一月份日期粒度不足时不强行归入近一年，核验日不充当报告日', () => {
    expect(reportTime(catalogDate)).toBe('year')
    const start = String(+catalogDate.slice(0, 4) - 1) + catalogDate.slice(4)
    expect(reportTime(start)).toBe('year')
    expect(reportTime(start.slice(0, 7))).toBeUndefined()
    expect(reportTime()).toBeUndefined()
    const u = byId.get('swe-bench-multilingual').uses.find((u) => u.kind === 'third')
    expect(u.observedOn).toBeTruthy()
    expect(u.date).toBeUndefined()
  })
  it('订阅识别同 ID 下的条件变化，兼容旧的本地记录', () => {
    const r = byId.get('mmbench'),
      before = snapshot(r)
    const legacy = { ...before }
    delete legacy.details
    expect(changed(legacy, before)).toEqual([])
    expect(changed(before, snapshot({ ...r, availability: [] }))).toEqual(['access'])
    expect(changed(before, snapshot({ ...r, partition: 'test-next' }))).toEqual(['revision'])
    expect(
      changed(before, snapshot({ ...r, uses: r.uses.map((u) => ({ ...u, benchmarkVersion: 'test-only' })) })),
    ).toEqual(['reports'])
  })
})
describe('本地判分适用范围', () => {
  it('核对离线评测的公开子任务与计分依赖', () => {
    for (const id of 'cmrc2018 native-chinese-reader sesql mme-realworld pope safetybench clongeval lv-eval cmath gaokao-bench halluqa mmstar m2met cfinbench'.split(
      ' ',
    )) {
      const r = byId.get(id)
      expect(matches(r, { country: ['CN'], access: ['self', 'offline'] }), id).toBe(true)
      expect(
        r.references.some(
          (k) =>
            k.label[1] === 'Local evaluation scope and scoring' &&
            /^https:\/\/github\.com\/.+\/blob\/[a-f0-9]{40}\/.+\.py/.test(k.url),
        ),
        id,
      ).toBe(true)
    }
    expect(byId.get('cmrc2018').requirements[1]).toContain('NLTK')
    expect(byId.get('gaokao-bench').requirements[0]).toContain('仅对应客观题')
    expect(byId.get('halluqa').requirements[0]).toContain('仅 HalluQA-MC')
    expect(byId.get('mmstar').metric[1]).toContain('1,500')
    expect(byId.get('cmath').metric[0]).toContain('ERROR')
    expect(matches(byId.get('safetybench'), { langs: ['both'], access: ['offline'] })).toBe(true)
  })
  it('代码已公开仍可存在计分字段不一致的问题', () => {
    const r = byId.get('seed-bench')
    expect(r.status).toBe('review')
    expect(r.maintenance[1]).toContain('q_type_id')
    expect(r.maintenanceUrl).toMatch(/eval\.py#L115-L136$/)
    expect(r.availability.some((x) => x.code === 'open' && x.scorer === 'partial')).toBe(true)
    expect(matches(r, { access: ['offline'] })).toBe(false)
  })
})

describe('开发方的评测报告', () => {
  const direct = (id, name) => evidence(byId.get(id), { role: ['vendor'], user: [name] })
  it('同篇报告的 WebArena 和 VisualWebArena 保留各自的视觉模型，在线分数不算作离线 Mind2Web 的结果', () => {
    const web = direct('webarena', 'WebChallenger')[0]
    const visual = direct('visualwebarena', 'WebChallenger')[0]
    expect(web.url).toBe(visual.url)
    expect(web.note[0]).toContain('Qwen2.5-VL-7B-Instruct')
    expect(visual.note[0]).toContain('Qwen3-VL-4B-Instruct')
    expect(direct('mind2web', 'WebChallenger')).toHaveLength(0)
    expect(direct('mind2web', 'MindAct')[0].version).toBe('Flan-T5-XL')
  })
  it('样本范围、子集和历史使用协议分别取自原报告', () => {
    expect(direct('financebench', 'MimirRAG')[0].note[0]).toContain('150 题')
    expect(direct('wildguard', 'BingoGuard')[0].benchmarkVersion).toBe('WildGuardTest')
    expect(direct('q-bench', 'Q-Instruct')[0].benchmarkVersion).toBe('LLVisionQA-test')
    const historical = direct('carla', 'InterFuser')[0]
    expect(historical.benchmarkVersion).toBeUndefined()
    expect(historical.note[0]).toContain('2022')
  })
})

describe('公开采用与第三方对照的边界', () => {
  it('开发方涵盖企业和研究团队，旧检索词和双语筛选仍指向同一类记录', () => {
    expect(role.vendor).toEqual(['开发方采用', 'First party'])
    for (const q of ['只看厂商采用', '仅看开发方采用', 'Only first-party reports'])
      expect(intent(q).hard.role, q).toEqual(['vendor'])
    for (const q of ['只看第三方评测', 'Only third-party evaluations'])
      expect(intent(q).hard.role, q).toEqual(['third'])
  })
  it('同一篇报告中的自研对象和对照对象分别计数', () => {
    for (const [id, own, other] of [
      ['cold', 'COLDetector', 'Baidu Text Censor'],
      ['crafter', 'DreamerV2', 'Rainbow'],
      ['dureader-retrieval', 'DE w/ BM25 Neg', 'BM25'],
    ]) {
      const r = byId.get(id)
      expect(evidence(r, { user: [own], role: ['vendor'] }), id).toHaveLength(1)
      expect(evidence(r, { user: [other], role: ['third'] }), id).toHaveLength(1)
      expect(countUses(r, { user: [other] }), id).toBe(0)
      expect(countUses(r, { user: [own] }, 'third'), id).toBe(0)
    }
  })
  it('子集和历史报告不继承当前版本或全榜的协议', () => {
    const third = (id, name) => evidence(byId.get(id), { role: ['third'], user: [name] })[0]
    const multi = third('bfcl', 'Qwen2.5-7B-Instruct')
    expect(multi.benchmarkVersion).toBe('V3 · Multi Turn')
    expect(multi.note[0]).toContain('400 例同分布测试')
    expect(byId.get('korquad').version).toBe('2.1')
    expect(third('korquad', 'KoELECTRA').benchmarkVersion).toBe('2.0 · Dev')
  })
  it('同一次修订可有不同的影响，未给出日的变更仅记到月', () => {
    const drop = byId.get('drop'),
      quoref = byId.get('quoref')
    expect(drop.updated).toBe('2019-10-13')
    expect(quoref.updated).toBe(drop.updated)
    expect(quoref.links.update).toBe(drop.links.update)
    expect(drop.change[0]).toContain('分组')
    expect(quoref.change[0]).toContain('依赖路径')
    expect(byId.get('ambigqa').updated).toBe('2021-11')
  })
})
