import notes from './notes.json'
import { PANORAMA_FILES } from '../commands/filesystem'
import { WEBSITES, PROJECTS, YEARLY_KEYWORDS, localLink } from './portfolio'
import { paths } from './paths'
export interface Hit {
  title: string
  detail: string
  kind: string
  href: string
  words?: string
}

const shortcuts: Hit[] = [
  {
    title: '中文检索重排',
    detail: '直接查看 Benchmark Explorer 的候选任务',
    kind: '工具',
    href: '/benchmark-explorer/#q=' + encodeURIComponent('中文检索重排'),
    words: '重排序 rerank retrieval 搜索基准',
  },
  {
    title: '人和 AI 的判断有 90% 一致，够吗？',
    detail: '保持一致率不变，对比两种通过率',
    kind: '实验',
    href: '/panoramas/human-ai-agreement/?pass=95#paradox',
    words: '人工判断 漏判 kappa 裁判 评委 打分',
  },
  {
    title: '模型升级 · 配对比较',
    detail: '多答对了 6 道，原来的题还能答对吗？',
    kind: '实验',
    href: '/panoramas/eval-quest/?sample=b#lab-paired',
    words: '换模型 退步 检验 差异',
  },
  {
    title: '查准率和查全率',
    detail: '改动检索范围，查看找对与漏掉的文章',
    kind: '实验',
    href: '/panoramas/ai-search-benchmark-paper/?k=10#retrieval',
    words: '精确率 准确率 召回率 F1 precision recall',
  },
  {
    title: '显存估算器',
    detail: '估算长上下文的 KV 缓存',
    kind: '工具',
    href: '/panoramas/llm-train-infer-pipeline/#c-kv',
    words: '内存 kv cache',
  },
  {
    title: '我的收藏',
    detail: '查看保存在当前浏览器里的专题',
    kind: '专题',
    href: '/panoramas/?saved=1',
    words: '书签 收藏夹',
  },
  {
    title: '年岁有词 · 年度关键词',
    detail: '50 秒短片 · 从「家」到「认知」',
    kind: '关于我',
    href: '/keyword-film/',
    words: '电影 个人视频 时间轴 年份 关键词',
  },
  {
    title: '杭州西湖',
    detail: '在中华舆图中找到首页插画里的湖光山色',
    kind: '地图',
    href: '/china-civ/#place=whc-1334',
    words: '湖上 月亮 夜景 西湖 地理 中华舆图',
  },
  {
    title: '关于张敏',
    detail: '我的经历、年度关键词、GitHub 和公开留言',
    kind: '关于我',
    href: '/#about',
    words: '个人介绍 个人主页 联系方式 反馈 订阅 RSS',
  },
  {
    title: '全景图更新',
    detail: '按更新时间浏览所有专题的变化',
    kind: '专题',
    href: '/panoramas/?view=updates',
    words: '最近更新 新增',
  },
]
const normal = (text: string) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s·—‐‑_-]+/g, '')
let cache:
  | Array<{ hit: Hit; title: string; detail: string; text: string }>
  | undefined
function records() {
  if (cache) return cache
  const entries: Hit[] = [
    ...shortcuts,
    {
      title: '实验手记',
      detail: '阅读三组有数字、有推导的教学案例',
      kind: '手记',
      href: '/notes/',
      words: '文集 笔记 文章 RSS 订阅',
    },
    ...notes.map((n) => ({
      title: n.title,
      detail: n.lead,
      kind: '手记',
      href: '/notes/' + n.slug + '/',
      words: [n.label, n.keywords, '文章 实验手记'].join(' '),
    })),
    ...paths.map((p) => ({
      title: p.name,
      detail: p.title,
      kind: '路线',
      href: '/#path-' + p.id,
      words: p.take,
    })),
    ...WEBSITES.map((s) => ({
      title: s.name,
      detail: s.label,
      kind: '工具',
      href: localLink(s.href),
      words: [
        s.slug,
        s.summary,
        s.slug === 'china-civ' ? '家乡 地图 中国地图 地理' : '',
      ].join(' '),
    })),
    ...PANORAMA_FILES.filter((p) => p.slug !== 'eval-quest').map((p) => ({
      title: p.title,
      detail: p.subtitle,
      kind: '专题',
      href: p.href,
      words: [
        p.slug,
        p.category,
        p.description,
        p.updateSummary,
        ...p.tags,
      ].join(' '),
    })),
    ...PROJECTS.map((p) => ({
      title: p.name,
      detail: p.relatedLabel ?? p.tagline,
      kind: p.relatedLabel ? '项目' : '开源',
      href: p.href,
      words: [...p.stack, p.summary, p.outcome].join(' '),
    })),
    ...YEARLY_KEYWORDS.map(({ year, keywords }) => ({
      title: year + ' · ' + keywords.split(' ').join(' · '),
      detail: '从这一年的短片章节开始',
      kind: '关于我',
      href: '/keyword-film/?year=' + year,
    })),
  ]
  cache = entries.map((hit) => ({
    hit,
    title: normal(hit.title),
    detail: normal(hit.detail),
    text: normal([hit.title, hit.detail, hit.kind, hit.words].join(' ')),
  }))
  return cache
}

export function search(query: string): Hit[] {
  const parts = query.trim().split(/\s+/u).map(normal).filter(Boolean)
  if (!parts.length) return shortcuts.slice(0, 5)
  const whole = parts.join('')
  return records()
    .map((r) => {
      if (!parts.every((q) => r.text.includes(q)))
        return { hit: r.hit, score: 0 }
      let score =
        r.title === whole
          ? 1000
          : r.title.startsWith(whole)
            ? 500
            : r.title.includes(whole)
              ? 250
              : 1
      for (const q of parts)
        score += r.title.includes(q) ? 30 : r.detail.includes(q) ? 12 : 1
      return { hit: r.hit, score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.hit)
}
