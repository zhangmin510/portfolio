import { describe, expect, it } from 'vitest'
import { byId, records, intent, matches, results } from '../public/benchmark-explorer/catalog.js'
import {
  budgetEntry,
  costLabel,
  eligiblePaths,
  fitsBudget,
  relatedConditions,
} from '../public/benchmark-explorer/conditions.js'
import { checkRecord, decide, review } from './benchmark-editor.mjs'
import { changed, snapshot } from '../public/benchmark-explorer/selection.js'
import paths from '../public/benchmark-explorer/paths.js'

const ids = (q, opts = {}) => results({ q, tab: 'bench', ...opts }).map((r) => r.id)
const hard = (q) => intent(q).hard
const zh = '只看可商用的中文离线重排，每次成本低于 20 美元'
const en = 'English web search with a total budget under $50, commercial use allowed'
const drb = byId.get('deepresearch-bench-ii')

describe('有来源的使用条件', () => {
  it('专题资料按独立主档去重，分别核对许可、执行和费用', () => {
    for (const code of ['CN', 'US', 'SG'])
      for (const doc of ['license', 'runtime', 'price']) {
        const filters = { country: [code], targetType: ['bench'], documented: [doc] }
        const candidates = ids('', { filters: { country: [code], targetType: ['bench'] } })
        const documented = candidates.filter((k) =>
          byId.get(k).paths.some((p) => p[doc] && (doc !== 'license' || p.license.policy !== 'unverified')),
        )
        expect(ids('', { filters })).toEqual(documented)
      }
    expect(hard('中国团队有运行或判分说明')).toEqual({ country: ['CN'], documented: ['runtime'] })
    expect(hard('US team with published data licenses')).toEqual({ country: ['US'], documented: ['license'] })
    expect(ids('有费用依据')).toEqual(ids('documented costs'))
    expect(ids('有费用依据，整次评测低于 20 美元')).toEqual([])
    expect(ids('商用英文网页搜索')).toContain('deepsearchqa')
  })
  it('保留全部硬条件，只在主动移除后显示候选', () => {
    expect(hard(zh)).toEqual({
      langs: ['zh'],
      tasks: ['rerank'],
      access: ['offline'],
      license: ['commercial'],
      budget: ['run:USD:lt:20'],
    })
    expect(hard(en)).toEqual({
      langs: ['en'],
      tasks: ['web'],
      license: ['commercial'],
      budget: ['run:USD:lt:50'],
    })
    expect(ids(zh)).toEqual([])
    expect(ids(en)).toEqual([])
    expect(ids(zh, { skip: ['budget'] })).toEqual([])
    expect(ids(zh, { skip: ['license', 'budget'] })).toEqual(ids('中文离线重排'))
    expect(ids(en, { skip: ['budget'] })).toContain('deepsearchqa')
    expect(ids(en, { filters: { access: ['offline'] }, skip: ['budget'] })).toEqual([])
    expect(ids('中文离线重排，最好可商用，优先低于20美元')).toEqual(ids('中文离线重排'))
    expect(hard('英文搜索，最好有开发方采用，但必须可商用').license).toEqual(['commercial'])
  })
  it('把未知条件与任务相近的选项分开，保留地区和语言', () => {
    const state = { q: zh, tab: 'bench', skip: [], filters: { country: ['CN'] } }
    const related = relatedConditions(state, hard(zh), results)
    expect(related.map((x) => x.r.id)).toContain('t2reranking')
    expect(related.every((x) => x.missing.includes('budget') && x.missing.includes('license'))).toBe(true)
    expect(relatedConditions({ ...state, filters: { country: ['US'] } }, hard(zh), results)).toEqual([])
    expect(state.filters).toEqual({ country: ['CN'] })
    expect(state.skip).toEqual([])
    expect(ids('中文网页查证，必须能在Mac上跑')).toEqual([])
    expect(hard('中文检索，要求无需调用外部API和大模型裁判').pending).toBeTruthy()
    expect(ids('中文检索，必须支持 FooKit')).toEqual([])
    expect(ids('中文离线自有 URL 排序，可商用')).toEqual([])
  })
  it('保留指定条目，区分代码、本地化版本和数据授权', () => {
    expect(ids('English MMLU commercial use')).toEqual([])
    expect(ids('C-Eval 商用')).toEqual([])
    expect(ids('C-Eval 非商业用途')).toEqual(['ceval'])
    expect(ids('What is the license for WideSearch?')).toEqual(['widesearch'])
    expect(ids('中文重排，Apache 2.0')).toEqual([])
    expect(ids('允许商用的中文语音识别')).toContain('aishell-1')
    expect(ids('英文 commercial use', { filters: { license: ['declared'] } })).toEqual([])
    for (const id of ['mvbench', 'vl-rewardbench', 'chartbench']) {
      expect(byId.get(id).license).toEqual(['research'])
      expect(matches(byId.get(id), { licenseName: ['MIT'] })).toBe(false)
    }
    expect(ids('CC BY 4.0 English')).toContain('quartz')
    expect(ids('English search must allow commercial use only')).toContain('deepsearchqa')
  })
  it('判断可用的同语种、同版本子集，不能把不同部分拼为可用的整集', () => {
    const filter = { license: ['research'], langs: ['zh'] }
    expect(matches(drb, filter)).toBe(false)
    expect(matches(drb, { ...filter, langs: ['en'] })).toBe(true)
    expect(matches(drb, { ...filter, langs: ['both'] })).toBe(false)
    expect(matches(drb, { license: ['commercial'], langs: ['both'] })).toBe(true)
    expect(eligiblePaths(drb, { license: ['commercial'] }, { langs: ['en'] })).toHaveLength(1)
    expect(ids('DeepResearch Bench II 中文', { filters: { license: ['research'] } })).toEqual([])
    expect(ids('DeepResearch Bench II 限研究用途', { filters: { langs: ['zh'] } })).toEqual([])
    expect(ids('DeepResearch Bench II 商用', { filters: { licenseName: ['CC BY-NC 4.0'] } })).toEqual([])
    expect(ids('HalluQA 模型裁判', { filters: { access: ['offline'] } })).toEqual([])
    expect(ids('HalluQA 离线', { filters: { runtime: ['judge'] } })).toEqual([])
    expect(ids('HalluQA 无需大模型判分', { filters: { access: ['offline'] } })).toEqual(['halluqa'])
    expect(ids('AA-Omniscience commercial use', { filters: { access: ['private'] } })).toEqual([])
    const example = {
      ...drb,
      paths: [
        { ...drb.paths[0], langs: ['zh'], task: 'one' },
        { ...drb.paths[0], langs: ['en'], task: 'two' },
      ],
    }
    expect(matches(example, { license: ['commercial'], langs: ['both'] })).toBe(false)
    example.paths[1].task = 'one'
    expect(matches(example, { license: ['commercial'], langs: ['both'] })).toBe(true)
  })
  it('区分无模型裁判、评分 CPU 支持、推理硬件和容器要求', () => {
    expect(ids('No model judge for English instruction following')).toContain('ifeval')
    expect(ids('English instruction following with a model judge')).not.toContain('ifeval')
    expect(ids('CPU-only scoring, Chinese, no LLM judge')).toContain('safetybench')
    expect(ids('SafetyBench, CPU only')).toEqual([])
    expect(ids('SafetyBench, no GPU')).toEqual([])
    expect(ids('评真实代码仓库的 Issue 修复，Docker')).toContain('swe-bench-verified')
    expect(ids('repository issue repair without Docker')).toEqual([])
    expect(ids('中文网页查证，无模型裁判')).not.toContain('browsecomp-zh')
    expect(hard('无需联网的中文评测').access).toEqual(['offline'])
    expect(hard('中文必须有开放题目和答案').available).toEqual(['questions', 'answers'])
  })
  it('预算匹配要求币种、计费单位和边界一致，示例和历史观测不满足硬条件', () => {
    for (const [query, expected] of [
      ['数据费不超过 30 元', 'dataset:CNY:lte:30'],
      ['判分费用少于人民币10.5元', 'judge:CNY:lt:10.5'],
      ['budget under USD 1,200.50', 'run:USD:lt:1200.50'],
      ['Total cost below $5.00 per question', 'item:USD:lt:5.00'],
      ['each task ≤ €1', 'item:EUR:lte:1'],
      ['预算不超过 500 日元', 'run:JPY:lte:500'],
      ['免费获取中文语音识别数据', 'dataset:any:lte:0'],
      ['no cost', 'run:any:lte:0'],
    ])
      expect(hard(query).budget, query).toEqual([expected])
    expect(hard('English budget ¥20').pending).toBeTruthy()
    expect(hard('English budget 20').pending).toBeTruthy()
    expect(hard('HLE USD 10 per hour').pending).toBeTruthy()
    expect(ids('中文语音识别，数据免费')).toContain('magicdata-ramc')
    expect(ids('免费获取中文语音识别数据')).not.toContain('aishell-1')
    expect(ids('中文语音识别，整次免费')).toEqual([])
    expect(ids('英语，判分费用低于20美元')).toEqual([])
    expect(ids('xbench-DeepSearch 每题费用 $5')).toEqual([])
    const price = { unit: 'judge', currency: 'USD', amount: 5, op: 'eq' }
    expect(fitsBudget(price, 'judge:USD:lte:5')).toBe(true)
    for (const cap of [
      'judge:USD:lt:5',
      'judge:CNY:lte:5',
      'run:USD:lte:5',
      'item:USD:lte:500',
      'judge:USD:lte:5:0',
    ])
      expect(fitsBudget(price, cap), cap).toBe(false)
    for (const alt of [{ op: 'estimate' }, { historical: true }])
      expect(fitsBudget({ ...price, ...alt }, 'judge:USD:lte:10')).toBe(false)
    expect(fitsBudget({ ...price, op: 'lt' }, 'judge:USD:lt:5')).toBe(true)
    expect(costLabel(budgetEntry('judge:USD:lte:5'), true)).toBe('Batch scoring ≤ USD 5')
    expect(budgetEntry('__proto__:CAD:lt:0')).toBeUndefined()
    for (const k of [
      'item:USD:lt:-2',
      'dataset:ABC:lte:5',
      'run:any:lt:1',
      'run:any:lte:5',
      'dataset:USD:lte:0:9',
      null,
    ])
      expect(budgetEntry(k)).toBeUndefined()
    expect(budgetEntry('dataset:any:lte:0').amount).toBe(0)
  })
  it('来源、分区、费用和许可材料可复核，使用范围的更改进入本机提醒', () => {
    for (const id of Object.keys(paths)) expect(byId.has(id)).toBe(true)
    for (const r of records.filter((v) => v.paths.length)) {
      expect(() => checkRecord(r)).not.toThrow()
      for (const p of r.paths) {
        if (p.license?.policy === 'commercial') expect(p.license.terms).toMatch(/^https:/)
        for (const c of [p.runtime, p.price, p.license].filter(Boolean)) expect(c.url).toMatch(/^https:/)
      }
    }
    const revised = structuredClone(drb)
    revised.paths[0].checked = '2026-12-20'
    expect(changed(snapshot(drb), snapshot(revised))).toEqual([])
    revised.paths[0].license.note[0] = '修订说明'
    expect(changed(snapshot(drb), snapshot(revised))).toEqual(['access'])
    delete revised.paths[0].license.terms
    expect(() => checkRecord(revised)).toThrow()
    const bad = structuredClone(byId.get('factscore'))
    bad.paths[0].price.amount = -1
    expect(() => checkRecord(bad)).toThrow()
    const draft = review({
      kind: 'correct',
      schema: 1,
      id: drb.id,
      name: drb.name,
      note: '复核任务范围',
      source: drb.licenseUrl || drb.paths[0].license.url,
    })
    draft.patch = { partition: 'new scope' }
    expect(() => decide(draft, 'approved', 'Editor', '试验')).toThrow(/同时复核/)
  })
})
