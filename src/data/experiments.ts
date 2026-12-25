export type PassCount = 50 | 95

// Equal marginals and ten disagreements imply five unilateral approvals per side.
export function agreementExample(pass: PassCount) {
  const p = pass / 100
  const expected = p * p + (1 - p) * (1 - p)
  return {
    accepted: pass - 5,
    rejected: 95 - pass,
    kappa: ((0.9 - expected) / (1 - expected)).toFixed(3).replace('-', '−'),
  }
}
export function upgradeExample(regressions: 0 | 20) {
  const both = 70 - regressions
  const fixed = 76 - both
  return { both, fixed, regressions, neither: 100 - both - fixed - regressions }
}
export function retrievalExample(wide: boolean) {
  const retrieved = wide ? 25 : 10,
    relevant = 20,
    hits = wide ? 20 : 10
  return {
    hits,
    missed: relevant - hits,
    noise: retrieved - hits,
    retrieved,
    recall: (100 * hits) / relevant,
    precision: (100 * hits) / retrieved,
  }
}
export const labNames = ['agreement', 'upgrade', 'search'] as const
export type LabName = (typeof labNames)[number]

// The ten disagreements draw the question mark in the headline. Each cell
// keeps its position when switching the two cases. Order carries no meaning.
const cells = Array.from({ length: 100 }, (_, i) => i)
const question = [13, 14, 15, 22, 26, 36, 45, 54, 64, 84]
const ordered = cells
  .filter((i) => !question.includes(i))
  .sort((a, b) => ((a * 37) % 100) - ((b * 37) % 100))
  .concat(question)
const agreementRanks = cells.map((i) => ordered.indexOf(i))
export function cellRank(name: LabName, i: number) {
  return name === 'agreement' ? agreementRanks[i] : (i * 37) % 100
}
export function experiment(name: LabName, second: boolean) {
  if (name === 'upgrade') {
    const { fixed, regressions, neither, both } = upgradeExample(
      second ? 20 : 0,
    )
    return {
      title: '模型高了 6 分，就值得换吗？',
      hint: '同一套 100 道题，正确率都从 70% 升到 76%。',
      choices: ['升级方案 A', '升级方案 B'],
      optionLabel: '比较两个升级方案',
      // The 70 initially correct cases share a stable position in the grid.
      group: (rank: number) =>
        rank < both || rank >= 100 - neither
          ? 'match'
          : rank < 70
            ? 'mismatch'
            : 'block',
      counts: [
        ['没变化', both + neither],
        ['新答对', fixed],
        ['新答错', regressions],
      ],
      metric: '净增',
      value: '＋6 题',
      before: '原来答对的 70 道里，新模型',
      emphasis: second ? '错了 20 道' : '全答对了',
      after: '。',
      question: '多答对 6 道，代价一样吗？',
      notes: [
        '同一套 100 道题里，两个方案都把得分从 70 提到 76。绿色格子是前后结果一样的题，斜纹格是修复，圆圈是退步。',
        'A 修复 6 道，原本会的题都保住了。B 修复 26 道，却又答错了 20 道。两种方案的净增都是 6 道。',
        '如果退步的是关键场景，平均分就无法替你做决定。打开配对实验，调节退步数量和最小收益门槛，再看评估区间如何变化。',
      ],
      url: `/panoramas/eval-quest/?sample=${second ? 'b' : 'a'}#lab-paired`,
      cta: '去做配对比较',
    }
  }
  if (name === 'search') {
    const { hits, missed, noise, precision, recall } = retrievalExample(second)
    return {
      title: '搜出来的全对，就够了吗？',
      hint: '100 篇文章里有 20 篇相关，换个检索方案。',
      choices: ['只取前 10 篇', '扩大到 25 篇'],
      optionLabel: '比较两个检索范围',
      group: (rank: number) =>
        rank < hits
          ? 'match'
          : rank < 20
            ? 'block'
            : rank < 20 + noise
              ? 'mismatch'
              : 'rest',
      counts: [
        ['找对了', hits],
        ['漏掉了', missed],
        ['不相关', noise],
      ],
      metric: '查全率',
      value: recall + '%',
      before: `查准率 ${precision}%，${second ? '这次' : '却'}`,
      emphasis: second ? '找全了 20 篇' : '漏掉了 10 篇',
      after: '。',
      question: '查准和查全，分别除以多少？',
      notes: [
        '绿色格子代表找对的文章，斜纹格是漏掉的相关文章，橙色圆圈是找来的无关文章。灰格是未返回的无关文章。',
        '查准率的分母是返回的篇数，查全率的分母是全部相关文章数。前 10 篇全部相关，查准率达到 100%，却只找到了 20 篇中的一半。',
        '如果目标是整理一份完整书目，花时间检查 5 篇无关文章，可能比漏掉 10 篇更划算。这里假设已经知道所有相关结果，实际检索评测也要检查标注是否完整。',
      ],
      url: `/panoramas/ai-search-benchmark-paper/?sample=${second ? 'wide' : 'narrow'}#retrieval`,
      cta: '去调检索范围',
    }
  }
  const pass = second ? 95 : 50
  const { accepted, rejected, kappa } = agreementExample(pass)
  return {
    title: '人和 AI 的判断有 90% 一致，够吗？',
    hint: '每组看 100 条回答，换一组试试。',
    choices: ['各自通过 50 条', '各自通过 95 条'],
    optionLabel: '切换人工和 AI 各自的通过率',
    group: (rank: number) =>
      rank < accepted ? 'match' : rank < 90 ? 'block' : 'mismatch',
    counts: [
      ['都通过', accepted],
      ['都拦下', rejected],
      ['有分歧', 10],
    ],
    metric: 'Cohen’s κ',
    value: kappa,
    before: `人工拦下的 ${100 - pass} 条里，AI ${second ? '却' : '也拦下了 '}`,
    emphasis: second ? '一条也没拦下' : '45 条',
    after: '。',
    question: '为什么 90% 一致还不够？',
    notes: [
      '每个小格代表一条回答。橙色问号是双方意见不同的 10 条，格子的位置只为方便对照。两组都是 90 条判断相同，另外 10 条里，人工单独放过 5 条，AI 单独放过 5 条。',
      '第一组，人工拦下 50 条，AI 和人一起拦下了 45 条。第二组，双方各自拦下 5 条，却连一条都没有重合。这里用人工判断作对照，是否判对还需要独立依据。',
      '假设双方按各自的通过率 p 独立判断，预期一致率为 p² + (1 − p)²。两组分别是 50% 和 90.5%。用 κ = (实际一致率 − 预期一致率) / (1 − 预期一致率) 扣除偶然一致的影响，分别得到 0.800 和 −0.053。',
    ],
    url: `/panoramas/human-ai-agreement/?pass=${pass}#paradox`,
    cta: '去完整实验调参数',
  }
}
