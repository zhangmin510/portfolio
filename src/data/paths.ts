export const paths = [
  {
    id: 'release',
    name: '模型该不该换',
    title: '先翻退步的题，再决定要不要升级。',
    time: '约 8 分钟',
    take: '如果多答对的都是简单题，答错的却是关键任务，我会先把那些退步的例子单独列出来。',
    outcome: '新模型在哪些任务上更好？哪些错误会阻止这次升级？',
    steps: [
      {
        label: '把总分拆开',
        note: '改一改退步题数，观察净增分和区间。',
        href: '/panoramas/eval-quest/?sample=b#lab-paired',
      },
      {
        label: '检查打分的人和模型',
        note: '保持 90% 一致，看看双方各自拦下了什么。',
        href: '/panoramas/human-ai-agreement/?pass=95#paradox',
      },
      {
        label: '定一条上线门槛',
        note: '同时考虑效果、延迟和成本，做一次取舍。',
        href: '/panoramas/eval-quest/#lab-release',
      },
    ],
  },
  {
    id: 'retrieval',
    name: '中文检索怎么测',
    title: '先弄清要找一篇，还是要找全。',
    time: '约 10 分钟',
    take: '查一个出处，找到那一篇就能收工。写综述时，我更担心没读到的那几篇会改变结论。',
    outcome: '任务更怕漏掉什么，又能接受多少无关结果？哪个现成基准最接近？',
    steps: [
      {
        label: '试着只读前十篇',
        note: '从 10 篇调到 25 篇，比较查准率和查全率。',
        href: '/panoramas/ai-search-benchmark-paper/?k=10#retrieval',
      },
      {
        label: '选一项中文重排任务',
        note: '比较候选基准的题源、标注和使用条件。',
        href: '/benchmark-explorer/#q=' + encodeURIComponent('中文检索重排'),
      },
      {
        label: '找出还没测到的地方',
        note: '选两个必须同时满足的条件，检查覆盖情况。',
        href: '/panoramas/ai-search-benchmark-paper/#gaps',
      },
    ],
  },
  {
    id: 'cost',
    name: '长上下文怎么算',
    title: '能放下整本书，读起来要花多少钱？',
    time: '约 12 分钟',
    take: '长上下文有两笔账。我会先算本地推理要留多少显存，再算同一批任务调用 API 的花费。两种单位分开记。',
    outcome: '在相同用量下，本地需要多少显存？改用 API 每月预计要付多少？',
    steps: [
      {
        label: '看一遍推理过程',
        note: '分清读取输入和逐词生成分别受什么限制。',
        href: '/panoramas/llm-train-infer-pipeline/#matrix',
      },
      {
        label: '估算 KV 缓存',
        note: '保持模型不变，只调上下文长度和并发数。',
        href: '/panoramas/llm-train-infer-pipeline/#c-kv',
      },
      {
        label: '换算成一个月的账单',
        note: '输入每天的用量，比较缓存和重试的影响。',
        href: '/panoramas/ai-subscription-token-atlas/#lab',
      },
    ],
  },
] as const

export function pathNotes(
  guide: (typeof paths)[number],
  done: string[],
  origin: string,
) {
  const text = [
    '# ' + guide.name,
    '',
    guide.title,
    guide.take,
    '',
    '## 动手做一次',
    '',
  ]
  for (const step of guide.steps)
    text.push(
      '- [' +
        (done.includes(step.href) ? 'x' : ' ') +
        '] [' +
        step.label +
        '](' +
        new URL(step.href, origin).href +
        ')',
      '  ' + step.note,
      '  - 观察记录',
      '',
    )
  text.push(
    '## 我的结论',
    '',
    guide.outcome,
    '',
    '### 依据',
    '',
    '### 仍需确认',
    '',
    '[回到张敏的学习路线](' + origin + '/#path-' + guide.id + ')',
    '',
  )
  return text.join('\n')
}
