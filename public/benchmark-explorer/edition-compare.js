// Only pair revisions explicitly documented as the same component. Never strip
// version numbers by pattern: HLE-Diamond, HLE and Terminal-Bench Hard stay distinct.
const family = new Map([
  ['AA-Briefcase v1.1', 'AA-Briefcase'],
  ['Terminal-Bench 4.0', 'Terminal-Bench'],
  ['Terminal-Bench 4.1', 'Terminal-Bench'],
  ['Terminal-Bench 2.1', 'Terminal-Bench'],
  ['AA-LCR v1.1', 'AA-LCR'],
  ['AA-Omniscience v1.1', 'AA-Omniscience'],
  ['CritPt v2', 'CritPt'],
  ['GDPval-AA v2', 'GDPval-AA'],
  ['GDPval-AA v2.1', 'GDPval-AA'],
])
export const partKey = (p) => family.get(p.name) ?? p.name ?? p.id
const asNumber = (s) => (/^\d+(?:\.\d+)?%$/.test(s) ? parseFloat(s) : undefined)
const present = (v) => Boolean(v?.parts?.length && !v.partial)
export function editionPair(versions, from, to) {
  if (!versions || !from || !to || from === to) return
  const a = versions.find((v) => v.version === from)
  const b = versions.find((v) => v.version === to)
  if (!a || !b) return
  const partial = !present(a) || !present(b)
  const first = new Map((a.parts || []).map((p) => [partKey(p), p]))
  const second = new Map((b.parts || []).map((p) => [partKey(p), p]))
  const rows = [...new Set([...second.keys(), ...first.keys()])].map((key) => {
    const left = first.get(key),
      right = second.get(key)
    const leftPct = asNumber(left?.weight),
      rightPct = asNumber(right?.weight)
    const delta =
      leftPct === undefined || rightPct === undefined ? undefined : Number((rightPct - leftPct).toFixed(6))
    const revised = left && right && (left.name !== right.name || left.id !== right.id)
    let kind = 'shared'
    if (!left || !right) kind = partial ? 'unconfirmed' : left ? 'left' : 'right'
    else if (revised) kind = 'revision'
    else if (delta) kind = 'weight'
    return { key, left, right, delta, kind }
  })
  const count = (fn) => rows.filter(fn).length
  const counts = {
    left: count((r) => r.kind === 'left'),
    right: count((r) => r.kind === 'right'),
    shared: count((r) => r.left && r.right),
    revisions: count((r) => r.kind === 'revision'),
    weight: count((r) => r.delta),
    unconfirmed: count((r) => r.kind === 'unconfirmed'),
  }
  // Surface revisions and confirmed differences first, preserving source order within each group.
  rows.sort((l, r) => Number(l.kind === 'shared') - Number(r.kind === 'shared'))
  return { a, b, partial, rows, counts }
}
export function startPair(versions, preferred) {
  if (!versions || versions.length < 2) return
  const pos = preferred ? versions.findIndex((v) => v.version === preferred) : 0
  if (pos < 0) return
  const previous = versions[pos + 1] || versions[pos - 1]
  return { from: previous.version, to: versions[pos].version }
}
export const comparisonFields = {
  size: ['任务与分母', 'Tasks & denominator'],
  scale: ['汇总与归一化', 'Aggregation & scaling'],
  judge: ['裁判与执行', 'Judging & execution'],
  gap: ['复现限制', 'Reproduction limits'],
}
const four = [
  '智能体 30%，编程 20%，通用 30%，科学推理 20%。',
  'Agents 30%, coding 20%, general 30%, scientific reasoning 20%.',
]
const five = [
  '知识工作、编程、科学和通用能力各占 25%。',
  'Knowledge work, coding, science and general each weigh 25%.',
]
const summaries = {
  'v5.0.2': {
    size: [
      'GDP.pdf 有 100 项任务，每题重复 5 次。HLE-Diamond 含推理与知识各 500 题，各答 1 次。',
      'GDP.pdf repeats 100 tasks five times each. HLE-Diamond takes one answer for each of 500 reasoning and 500 knowledge items.',
    ],
    scale: [
      '四类各 25%。AA-Briefcase v1.1 的 Elo 在收录时固定，按 (Elo − 500) / 2,000 换算，限制在 0 到 1。',
      'Each category contributes 25%. AA-Briefcase v1.1 freezes Elo at inclusion. It scales (Elo − 500) / 2,000 to the 0–1 interval.',
    ],
    judge: [
      '终端任务用修订后的验证器。FrontierCode-AA 重新检查已有轨迹，保留原尝试。',
      'Terminal tasks use revised verifiers. FrontierCode-AA rechecks existing trajectories using the original attempts.',
    ],
    gap: [
      '多个测项保留私有任务或答案。公开部分只能做分项检查。',
      'Several components withhold tasks or answers. Only individual public portions can be checked independently.',
    ],
  },
  'v5.0.1': {
    scale: five,
    judge: [
      'CritPt v2 采用作者修订的评分规则，对已测模型重新计分。',
      'CritPt v2 regrades existing models under revised criteria from its authors.',
    ],
  },
  'v5.0': {
    size: [
      'FrontierCode-AA 2.0 含 132 个任务。CritPt v2 使用 40 道困难题。',
      'FrontierCode-AA 2.0 covers 132 tasks. CritPt v2 uses 40 hard problems.',
    ],
    scale: five,
    judge: [
      'FrontierCode-AA 结合仓库测试与量表判断。',
      'FrontierCode-AA combines repository tests with rubric grading.',
    ],
    gap: [
      '含私有测试集或留出答案的评测占总权重 60%。',
      'Evaluations with private tests or withheld answers account for 60% of total weight.',
    ],
  },
  'v4.3.2': {
    scale: [
      'GDPval-AA v2.1 以 DeepSeek V4.1 Flash (max) 的 1,600 分为锚点。两项成对评测使用 Crowd-BT 拟合。',
      'GDPval-AA v2.1 anchors DeepSeek V4.1 Flash (max) at 1,600. Both pairwise evaluations use Crowd-BT.',
    ],
  },
  'v4.3.1': {
    judge: [
      '成对裁判改用 Claude Opus 5、GPT-5.6 Sol 与 Gemini 3.8 Flash。量表裁判保持原配置。',
      'Pairwise judges changed to Claude Opus 5, GPT-5.6 Sol and Gemini 3.8 Flash. Rubric judges retain the earlier configuration.',
    ],
  },
  'v4.3': {
    scale: four,
    judge: [
      'Terminal-Bench 4.0 用 mini-swe-agent，按终端任务判定。',
      'Terminal-Bench 4.0 uses mini-swe-agent on terminal tasks.',
    ],
    gap: ['有私有题目或答案的评测占总权重 45%。', 'Private questions or answers affect 45% of total weight.'],
  },
  'v4.2': {
    // The following announcement explicitly identifies the preceding category weights.
    additionalSource: 'https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v4-3',
    size: [
      'GDP.pdf 含 100 个长文档任务，按全部要求均通过计分。',
      'GDP.pdf has 100 long-document tasks. Each task earns credit only if all criteria pass.',
    ],
    scale: four,
    judge: [
      'SciCode 独立运行脚本，超时上限由 60 秒调整到 300 秒。',
      'SciCode isolates script execution and increases the timeout from 60 to 300 seconds.',
    ],
    gap: ['私有留出评测占总权重 40%。', 'Private holdouts account for 40% of total weight.'],
  },
  'v4.1.1': {
    judge: [
      'HLE、AA-LCR、AA-Omniscience 由 GPT-5.6 Luna (medium) 判分。',
      'GPT-5.6 Luna (medium) grades HLE, AA-LCR and AA-Omniscience.',
    ],
  },
  'v4.1': {
    scale: [
      '智能体 34%，编程 24%，科学推理 24%，通用 18%。GDPval-AA v2 的人工参照为 Elo 1,000。',
      'Agents 34%, coding 24%, scientific reasoning 24%, general 18%. GDPval-AA v2 anchors human work at Elo 1,000.',
    ],
    judge: [
      'GDPval-AA v2 使用轮换裁判，最多执行 250 轮。',
      'GDPval-AA v2 uses a rotating panel of judges and allows up to 250 turns.',
    ],
  },
  'v4.0': {
    size: ['Terminal-Bench Hard 保留 44 项。', 'Terminal-Bench Hard includes 44 tasks.'],
    scale: [
      '智能体、编程、通用、科学推理各占 25%。测项权重未核实。',
      'Agents, coding, general and scientific reasoning each weigh 25%. Individual weights remain unverified.',
    ],
  },
}
export function protocol(index, v) {
  if (index === 'superclue-index')
    return {
      size: v.partial
        ? ['只列总分，题量待核实。', 'Only an overall score is listed. Item count unverified.']
        : [
            '按当期总榜的可见分项记录，题量和分母待核实。',
            'The period scorecard lists dimensions. Item counts and denominators remain unverified.',
          ],
      gap: [
        '原站中文界面可切换期次。仅凭同名栏目无法确认题目和裁判是否相同。',
        'Select the reporting period in the Chinese view. Matching column names cannot establish identical questions or judges.',
      ],
    }
  if (index === 'aa-intelligence') return summaries[v.version] || {}
  return {}
}
