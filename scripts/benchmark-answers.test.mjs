import { Readable } from 'node:stream'
import { describe, it, expect } from 'vitest'
import { inspectAnswers } from './benchmark-answers.mjs'
import { byId, countUses, langs } from '../public/benchmark-explorer/catalog.js'

describe('答案字段与分区证据', () => {
  it('识别空值与占位符，保留 0 和 false，复合答案与可能有效的 -1 需另查', async () => {
    const values = ['hidden', 'HIDDEN ', null, '', undefined, 0, false, '0', -1, '-1', [], ['A'], { id: 1 }]
    const data = values.map((answer) => JSON.stringify({ qa: { answer } })).join('\r\n')
    expect(await inspectAnswers(Readable.from([data]), 'qa.answer')).toEqual({
      rows: 13,
      present: 3,
      placeholder: 2,
      ambiguous: 2,
      nested: 2,
      missing: 1,
      empty: 3,
    })
  })
  it('格式错误只报行号，空文件不产出结果', async () => {
    await expect(inspectAnswers(Readable.from(['{}\n{example']), 'answer')).rejects.toThrow(
      /^第 2 行不是有效的 JSON$/,
    )
    await expect(inspectAnswers(Readable.from(['\n']), 'answer')).rejects.toThrow('没有可核对的记录')
  })
  it.each(['blink', 'concode', 'finqa'])('%s 公开验证与隐藏答案的测试分区不能混用', (id) => {
    const r = byId.get(id)
    expect(r.access).toEqual(expect.arrayContaining(['self', 'partial']))
    const dev = r.availability.find((x) => /validation|development/i.test(x.scope[1]))
    const test = r.availability.find((x) => /test/i.test(x.scope[1]) && x.answers === 'private')
    expect(dev).toMatchObject({ questions: 'open', answers: 'open' })
    expect(test).toMatchObject({ questions: 'open', answers: 'private' })
    expect(test.source).toMatch(/^https:\/\//)
  })
  it('Terminal-Bench 的历史报告和社区送评状态分别保留', () => {
    const r = byId.get('terminal-bench')
    const board = byId.get('rank-terminal-bench')
    expect(r.version).toBe('2.1')
    expect(r.history).toEqual(expect.arrayContaining([expect.objectContaining({ date: '2025-11-07' })]))
    expect(r.uses.filter((x) => x.benchmarkVersion === '2.0').length).toBeGreaterThanOrEqual(3)
    expect(r.access).toEqual(expect.arrayContaining(['self', 'closed']))
    expect(board.access).toContain('closed')
    expect(board.links.board).toMatch(/\/2\.1$/)
    expect(board.references.some((x) => x.url.endsWith('/2.0'))).toBe(true)
  })
  it('同一系统在两个榜单配置下各保留一条证据，按系统去重', () => {
    const r = byId.get('carla')
    const evidence = r.uses.filter((u) => u.benchmarkVersion === 'AD Leaderboard 2.0')
    expect(evidence).toHaveLength(4)
    expect(countUses({ ...r, uses: evidence }, {}, 'third')).toBe(2)
    expect(countUses({ ...r, uses: evidence })).toBe(0)
    expect(byId.get('rank-carla').access).toContain('closed')
  })
  it('NusaX 的 12 种语言在两种界面均有名称', () => {
    const { langs: codes } = byId.get('nusax')
    expect(codes).toHaveLength(12)
    expect(langs.nij).toEqual(['恩加朱语', 'Ngaju'])
    for (const code of codes) expect(langs[code]).not.toContain(code)
  })
})
