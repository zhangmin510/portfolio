// Report filters always refer to the same cited observation, including when a
// free-text requirement is combined with a manually selected filter.
const reportKeys = ['user', 'role', 'objectType', 'recency', 'by']
export const requiresReport = (f) => reportKeys.some((key) => f[key]?.length)
export const reportMatch = (u, f, type, age) =>
  (!f.role?.length || f.role.includes(u.kind)) &&
  (!f.user?.length || f.user.includes(u.name)) &&
  (!f.by?.length || f.by.includes(u.by)) &&
  (!f.objectType?.length || f.objectType.includes(type(u))) &&
  (!f.recency?.length || f.recency.includes(age(u.date)))

const escapePattern = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const spaces = (s) => ' '.repeat(s.length)
const matchTerm = (s) => {
  const term = escapePattern(s).replace(/[\s-]+/g, '[\\s-]*')
  return new RegExp(
    (/^[a-z0-9]/i.test(s) ? '(?<![a-z0-9])' : '') +
      term +
      (/[a-z0-9]$/i.test(s) ? '(?![a-z0-9]|[.]\\d)' : ''),
    'iu',
  )
}
// Keep generic phrases such as "deep research", "search" and "agent" as tasks.
const product =
  /^(?:Tongyi DeepResearch|Doubao(?:\b|-)|Tencent Yuanbao|ChatGPT|DeepSeek|Kimi|Gemini|Claude|OpenAI (?:Deep Research|Web Search|Responses API|Embeddings|o[134])|Perplexity|Grok|Qwen|GPT[- ]|GLM[- ]|Exa Search|Tavily Search|Brave Search|Seed[0-9]|Devin\b|Jina Reader|Firecrawl|Trafilatura|MarkItDown|ChatPDF|智法AI|理想 i6|Keenable|Scrapiq\b)/i
const productAliases = {
  'Jina AI Reader': 'Jina Reader',
  'Li Auto i6': '理想 i6',
  腾讯元宝: 'Tencent Yuanbao',
  豆包: 'Doubao',
  通义深度研究: 'Tongyi DeepResearch',
  谷歌深度研究: 'Gemini Deep Research',
  'OpenAI 深度研究': 'OpenAI Deep Research',
}
const quotedRole =
  /第三方(?:评测|测过|测了|覆盖|实测)?|\bthird[- ]party\b|\bindependent(?:ly)? (?:test|evaluat)/i
const firstParty =
  /公开采用|厂商公开|开发方公开|仅看(?:厂商|开发方)|开发方(?:采用|自报|报告)|厂商(?:公开)?(?:采用|自报|报告)|发布(?:材料|时|报告).*(?:使用|实测|用过)|(?:用过|采用过|实测过)(?:的|哪些|什么)|\b(?:first[- ]party|vendor[- ]reported|self[- ]reported|used by|reported by)\b/i
const publisherCue =
  /发布|发起|推出|出品|数据集作者|团队做的|\b(?:published|released|developed|authored|created|from)\b/i
const evaluatorCue =
  /送评方|评测方|评测过|评估过|测试过|自报|测过|用过|采用|用了|报告了|报告里|报告中|评测使用|\b(?:tested by|evaluated by|used by|reported by|reports? from|uses|adopted|evaluated|reported)\b/i
const add = (obj, key, values) => {
  obj[key] = [...new Set([...(obj[key] || []), ...values])]
}
const tokens = (s) => s.split(/[^a-z0-9\p{Script=Han}]/iu).filter(Boolean)
const mentionsOrg = (s, group) =>
  group.some((term) =>
    term.length <= 5
      ? tokens(s).some((t) => t.toLowerCase() === term.toLowerCase())
      : s.toLowerCase().includes(term.toLowerCase()),
  )

export function actorParser(records, institutions, preference) {
  const names = new Set(records.flatMap((r) => r.uses.map((x) => x.name)))
  const systems = [
    ...[...names].filter((s) => product.test(s)).map((s) => [s, s]),
    ...Object.entries(productAliases),
  ]
    .filter(([, name]) => names.has(name))
    .sort(([a], [b]) => b.length - a.length)
    .map(([term, name]) => [matchTerm(term), name])
  const families = [
    [/\bFire[ -]?crawl\b/iu, /^Firecrawl\b/i],
    [/\bExa\b/iu, /^Exa\b/i],
    [/\bQwen\b|通义千问|千问/iu, /^Qwen/i],
    [/\bDeepSeek\b|深度求索/iu, /^DeepSeek/i],
    [/\bClaude\b/iu, /^Claude/i],
    [/\bGemini\b/iu, /^Gemini/i],
    [/\bGPT\b/iu, /^GPT[- ]/i],
  ].map(([re, prefix]) => [re, [...names].filter((s) => prefix.test(s))])
  const orgs = [
    ...institutions,
    ['OpenAI', 'Open AI'],
    ['Anthropic'],
    ['Google DeepMind', 'DeepMind'],
    ['AI Singapore'],
    ['Meta AI'],
    ['Context.dev'],
    ['OpenCore'],
    ['OpenDataLab'],
  ]
  const reportedBy = [...new Set(records.flatMap((r) => r.uses.map((x) => x.by)).filter(Boolean))]
  const publishers = [...new Set(records.map((r) => r.org))]
  const groups = orgs.map((group) => ({
    publisher: publishers.filter((s) => mentionsOrg(s, group)),
    by: reportedBy.filter((s) => mentionsOrg(s, group)),
  }))
  const terms = orgs
    .flatMap((names, i) => names.filter((t) => t !== 'MIT' && t !== '人大').map((t) => [t, i]))
    .sort(([a], [b]) => b.length - a.length)
    .map(([term, i]) => [matchTerm(term), groups[i]])
  return (raw, q, hard, pref, hints) => {
    const use = evaluatorCue.test(raw)
    const issuer = publisherCue.test(raw)
    let found = false
    function take(m, key, values) {
      const soft = preference(raw.slice(0, m.index), raw.slice(m.index + m[0].length))
      const mode = soft ? pref : hard
      if (values.length) {
        add(mode, key, values)
        const hint = (soft ? 'pref' : 'hard') + key
        add(hints, hint, [m[0]])
      } else add(mode, 'pending', [m[0]])
      q = q.slice(0, m.index) + spaces(m[0]) + q.slice(m.index + m[0].length)
      found = true
    }
    for (const [re, name] of systems) {
      if (['Qwen', 'DeepSeek', 'Claude', 'Gemini', 'Firecrawl'].includes(name)) continue
      const m = q.match(re)
      if (!m) continue
      take(m, 'user', [name])
    }
    // Never fold an absent version into the nearest known family.
    const unknown = q.match(
      /\b(?:GPT|Claude|Qwen|DeepSeek|Gemini|GLM)[ -]?(?:[vVrR])?\d+(?:\.\d+)*(?:[a-z0-9]+)?(?:[-_][a-z0-9]+)*/i,
    )
    if (unknown) take(unknown, 'user', [])
    if (!use && !issuer) {
      const m = q.match(/\bContext\.dev\b/i)
      if (m) take(m, 'user', ['Context.dev'])
    }
    for (const [re, values] of families) {
      const match = q.match(re)
      if (match && !/^(?:[-_]\d|\d)/.test(q.slice(match.index + match[0].length))) take(match, 'user', values)
    }
    // Exact issuer lookups retain the broad catalog search. A condition or
    // explicit role makes the organization a separate removable constraint.
    for (const [re, group] of terms) {
      const m = q.match(re)
      if (!m) continue
      if (!use && !issuer && !q.replace(re, '').trim() && q === raw) continue
      const before = raw.slice(0, m.index),
        after = raw.slice(m.index + m[0].length)
      const localCue = after.split(/[，。；,;!?]/)[0]
      const asEvaluator =
        use &&
        !/^\s*(?:发布的|团队发布|提出|推出|出品)/.test(localCue) &&
        !/(?:published|created|developed|released) by\s*$/i.test(before)
      take(m, asEvaluator ? 'by' : 'org', asEvaluator ? group.by : group.publisher)
    }
    if (found) {
      const rel = raw.match(quotedRole) || raw.match(firstParty)
      if (rel) {
        const mode = preference(raw.slice(0, rel.index), raw.slice(rel.index + rel[0].length)) ? pref : hard
        add(mode, 'role', [quotedRole.test(raw) ? 'third' : 'vendor'])
      }
    }
    return q
  }
}
