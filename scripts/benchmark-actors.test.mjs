import { describe, expect, it } from 'vitest'
import { byId, countUses, evidence, intent, results, records } from '../public/benchmark-explorer/catalog.js'
import { eligiblePaths } from '../public/benchmark-explorer/conditions.js'

const ids = (q, filters = {}, options = {}) =>
  results({ q, filters, tab: 'bench', ...options }).map((x) => x.id)
const hard = (q) => intent(q).hard
describe('模型、发布者与使用范围', () => {
  it('保留产品和任务各自的限制，反查时区分开发方与第三方', () => {
    const zh = '通义 DeepResearch 用过哪些中文评测'
    expect(hard(zh)).toEqual({ user: ['Tongyi DeepResearch'], langs: ['zh'], role: ['vendor'] })
    expect(ids(zh)).toEqual(['browsecomp-zh', 'xbench-deepsearch', 'webwalkerqa'])
    expect(ids('Chinese benchmarks used by Tongyi DeepResearch')).toEqual(ids(zh))
    expect(ids('通义深度研究 第三方测过')).toEqual([])
    expect(ids('Tongyi DeepResearch 商用')).toEqual([])
    expect(ids('OpenAI Deep Research 公开采用')).toEqual(['browsecomp'])
    expect(ids('OpenAI Deep Research third-party reports')).toContain('browsecomp-zh')
    expect(ids('OpenAI Deep Research third-party reports')).not.toContain('browsecomp')
  })
  it('名称和任务冲突时报空，套件可以解析到具体任务或有证据的译本', () => {
    for (const r of records) {
      const q = r.name + ' ' + (r.langs?.includes('en') ? '英文' : '中文')
      expect(hard(q).named, q).toContain(r.id)
    }
    for (const q of [
      'HumanEval 评真实代码仓库的 Issue 修复',
      'BrowseComp-ZH 中文网页重排',
      'WideSearch 排序列表',
      'BrowseComp 中文',
      'MMLU 美国史 中文',
      'HumanEval repository issue repair',
    ]) {
      expect(ids(q), q).toEqual([])
    }
    expect(ids('MMLU 美国史英文')).toEqual(['us-history'])
    expect(ids('OpenAI MMLU 中文')).toEqual(['mmlu-zh'])
    expect(ids('LongBench 美国政府报告摘要')).toEqual(['govreport'])
    expect(ids('LongBench summarizing U.S. government reports')).toEqual(['govreport'])
    expect(ids('C-MTEB 中文重排')[0]).toBe('t2reranking')
    expect(ids('BrowseComp 和 BrowseComp-ZH').sort()).toEqual(['browsecomp', 'browsecomp-zh'])
    expect(ids('GSM8K 英文')).toEqual(['gsm8k'])
    expect(ids('GSM8K 8GB')).toEqual([])
    expect(ids('有免费数据的 Human3.6M')).toEqual(['human36m'])
    expect(ids('AI2 Reasoning Challenge 英文')).toEqual(['arc-ai2'])
    expect(ids('τ²-bench 英文')).toEqual(['tau2-bench'])
    expect(ids('English math inference').length).toBeGreaterThan(1)
  })
  it('筛选、排序和计数不能组合两个报告的不同字段', () => {
    const f = { role: ['vendor'] },
      spec = hard('OpenAI Responses API')
    expect(ids('OpenAI Responses API', f)).toEqual([])
    expect(evidence(byId.get('browsecomp'), f, spec)).toHaveLength(0)
    expect(countUses(byId.get('browsecomp'), {}, 'vendor', spec)).toBe(0)
    expect(countUses(byId.get('browsecomp'), {}, 'third', spec)).toBe(1)
    expect(ids('OpenAI Responses API 仅看第三方评测', { user: ['Tongyi DeepResearch'] })).toHaveLength(0)
    const q = 'Tongyi DeepResearch'
    const rows = results({ q, sort: 'reportDate' })
    const dates = rows.map((r) => evidence(r, {}, hard(q))[0].date || '')
    expect(dates).toEqual([...dates].sort().reverse())
    expect(ids(q, { by: ['OpenAI'] })).toEqual([])
  })
  it('明确发布机构、评测方和已知型号，保留同名家族及未知型号的边界', () => {
    expect(ids('OpenAI 发布的中文评测')).toEqual(['mmlu-zh'])
    expect(hard('OpenAI 使用过哪些搜索评测').by).toContain('OpenAI')
    expect(ids('AI Singapore 印尼语')).toContain('sea-helm')
    expect(ids('清华大学发布的英文长文评测')).toContain('govreport')
    expect(ids('English long context from Tsinghua University')).toContain('govreport')
    expect(ids('字节发布的中文搜索评测')).toContain('widesearch')
    expect(hard('MMLU GPT-4.1').user).toEqual(['GPT-4.1'])
    expect(ids('GPT-4.11 中文')).toEqual([])
    expect(hard('Qwen 中文').user.length).toBeGreaterThan(1)
    expect(ids('第三方测过 Claude 3 Opus')).toContain('arena-hard')
  })
  it('识别否定和容量限制，不把系统环境和不同设备的说明混用', () => {
    for (const q of [
      '中文不联网',
      '无需联网',
      '断网能用',
      '不能用外网',
      '不连网',
      '用不了外网',
      'English no external network',
      'English without an internet connection',
    ]) {
      expect(hard(q).access, q).toEqual(['offline'])
    }
    expect(hard('必须联网').access).toEqual(['online'])
    expect(hard('8G 内存的 Mac').pending).toBeTruthy()
    expect(ids('用 Apple Silicon 的 Mac 上跑 Docker 修复仓库的 Issue')).toContain('swe-bench-verified')
    expect(ids('Mac 评测桌面操作')).toContain('osworld')
    expect(ids('OSWorld Apple Silicon Docker')).toEqual([])
    expect(ids('SWE-bench Apple silicon Linux')).toEqual([])
    expect(ids('SWE-bench on Windows')).toEqual([])
    expect(ids('SWE-bench x86_64 with Docker')).toEqual(['swe-bench'])
    expect(ids('OpenBookQA CPU')).toEqual(['openbookqa'])
    expect(ids('中英文均有，只能用 CPU')).toContain('emobench')
    expect(ids('GenEval CPU only')).toEqual([])
    expect(ids('GenEval GPU')).toEqual(['geneval'])
    expect(ids('中英文均有，只能用CPU', { runtime: ['gpu'] })).toEqual([])
    expect(ids('英文美国政府报告摘要无需模型裁判')).toContain('govreport')
  })
  it('正式测试题许可与开发集自测条件分列，免费申请仅对应可申请的材料', () => {
    const ce = byId.get('ceval')
    expect(eligiblePaths(ce, { license: ['research'] })).toHaveLength(2)
    expect(eligiblePaths(ce, { license: ['research'], access: ['self'] }).map((p) => p.rows)).toEqual([
      [0, 1],
    ])
    expect(byId.get('human36m').paths[0].rows).toEqual([0])
  })
})
