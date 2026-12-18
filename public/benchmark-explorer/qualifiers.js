// Derive names from the same locale tables as the filter panel. A country
// requires a publisher or market cue. A language is never inferred from it.
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const publisher = /团队|机构|高校|研究组|发布|出品|实验室|大学|厂商/
const market = /本土|场景|当地|本地|境内|市场|法律|法系|合同|判例|法庭|法院|法条|语境|公司|司法|历史/
const label = (words) => words.map(escape).join('|')
const adjectives = {
  JP: 'Japanese',
  DE: 'German',
  FR: 'French',
  SG: 'Singaporean',
  GB: 'British',
  KR: 'Korean',
  CA: 'Canadian',
  BR: 'Brazilian',
  CH: 'Swiss',
  IN: 'Indian',
  ID: 'Indonesian',
  AU: 'Australian',
  MX: 'Mexican',
  ES: 'Spanish',
  IT: 'Italian',
  VN: 'Vietnamese',
  NL: 'Dutch',
  MY: 'Malaysian',
}
const publishers = 'teams?|researchers?|universit\\w*|institut\\w*|labs?|publishers?|authors?'
const markets = 'markets?|laws?|legal|history|local|courts?|companies|schools?|contexts?|web(?![ -]?pages?)'
const localTerms = {
  fr: ['法文'],
  ko: ['韩文'],
  de: ['德文'],
  ja: ['日文'],
  es: ['西语', '西班牙文'],
  pt: ['葡萄牙文'],
  ar: ['阿语'],
  ru: ['俄文'],
  id: ['印尼语'],
}
// Expand only a law abbreviation that follows a named jurisdiction.
// Do not turn the words for French, France, corporations or courts into law.
export function localLawNames(regions) {
  const names = Object.values(regions).map(([zh]) => zh)
  return new RegExp(
    '(?:' +
      label([...names, '中国大陆', '香港']) +
      ')的?法(?!律|国|语|文|人|院|学|条|规|庭|制|务|系|治|定|官|案|令)',
    'g',
  )
}
export function localeRules(langs, regions) {
  const rules = []
  for (const [code, [zh, en]] of Object.entries(langs)) {
    if (['zh', 'en', 'both'].includes(code)) continue
    const translations = [zh, ...(localTerms[code] || [])].filter((v) => /[\p{Script=Han}]/u.test(v))
    const term = escape(en)
    if (term.length <= 2 || (term === code && !translations.length)) continue
    rules.push([
      'langs',
      code,
      new RegExp(
        [
          ...(translations.length ? [label(translations)] : []),
          '(?<![a-z])' + term + '(?![a-z]|[ -](?:' + publishers + '|' + markets + '))',
        ].join('|'),
        'i',
      ),
    ])
  }
  for (const [code, [zh, en]] of Object.entries(regions)) {
    if (['CN', 'US', 'global', 'SEA', 'EU', 'Africa', 'Europe'].includes(code)) continue
    const name = escape(en)
    const title = adjectives[code] ? '(?:' + escape(adjectives[code]) + '|' + name + ')' : name
    rules.push([
      'country',
      code,
      new RegExp(
        escape(zh) +
          '(?:的)?(?:' +
          publisher.source +
          ')|\\b(?:' +
          title +
          ' (?:' +
          publishers +
          ')|' +
          name +
          '[ -]based|(?:from|based in) (?:the )?' +
          name +
          ')\\b',
        'i',
      ),
    ])
    rules.push([
      'region',
      code,
      new RegExp(
        escape(zh) +
          '(?:的)?(?:' +
          market.source +
          ')|\\b(?:' +
          title +
          ' (?:' +
          markets +
          ')|(?:for|local to|used in) (?:the )?' +
          name +
          ')\\b',
        'i',
      ),
    ])
  }
  return rules
}

export const evidenceRules = [
  [
    'proof',
    'revision',
    /(?<!近期)(?<!最近)(?<!年)(?<!内)有(?:实质性?)?更新(?:记录|日期|的)|(?:with|has|and|including|requires?|must have) (?:a )?(?:documented |known |verified )?(?:revision (?:date|history)|last (?:update|revision) date)/i,
  ],
  [
    'recency',
    'year',
    /(?:近一年|最近一年|过去一年|近12个月|过去12个月)(?:内)?(?:有|公开|的|已核实|发布|实际)*(?:厂商|模型|产品|第三方)?(?:采用|使用过|送评|评测报告|覆盖)|(?:采用|评测报告|采用证据|采用记录).{0,6}(?:近一年|过去一年|最近一年)|\b(?:adopted|evaluated|used|tested|reported|usage evidence|evaluation reports?|adoption(?: reports?| evidence)?) (?:in |from |within |during )?(?:the )?(?:past|last) (?:year|(?:12|twelve) months)\b|\b(?:past|last) (?:year|(?:12|twelve) months) (?:of )?(?:evaluation reports?|adoption (?:evidence|reports?))\b/i,
  ],
  ...[
    ['month', '(?:一|1)个?月', '(?:one |1 |a )?month'],
    ['quarter', '(?:三|3)个?月|一个季度', '(?:three|3) months'],
    ['half', '半年|(?:六|6)个?月', '(?:six|6) months|half[ -](?:a )?year'],
  ].map(([key, zh, en]) => [
    'revisionWindow',
    key,
    new RegExp(
      '(?:近|最近|过去)(?:' +
        zh +
        ')(?:内)?(?:有过|有|发生过|做过|还在)?(?:实质性?)?(?:更新|修订)|\\b(?:updated|revised|changed) (?:in |within |during )?(?:the )?(?:past|last) (?:' +
        en +
        ')\\b',
      'i',
    ),
  ]),
  [
    'revisionWindow',
    'year',
    /(?:近一年|最近一年|过去一年|近12个月|过去12个月|最近|近期)(?:内)?(?:有过|有|发生过|做过|还在)?(?:实质性?)?(?:更新|修订)|\b(?:recently (?:updated|revised)|(?:updated|revised|changed) (?:in |within |during )?(?:the )?(?:past|last) (?:year|(?:12|twelve) months))\b/i,
  ],
  [
    'revisionWindow',
    'older',
    /(?:上次|最近一次)(?:实质)?更新(?:是|在)?一年(?:之)?前|\blast (?:updated|revised) (?:over|more than) (?:a|one) year ago\b/i,
  ],
  [
    'status',
    'active',
    /持续维护|还在维护|仍在维护|活跃维护|一直在维护|还在更新|仍有更新|持续更新|有团队维护|\b(?:actively |currently |still (?:being )?)maintained\b|active maintenance|still (?:gets?|getting) updates/i,
  ],
  [
    'status',
    'fixed',
    /固定版本|冻结版本|稳定版本|稳定的版本|版本固定|\b(?:fixed|frozen|stable) (?:releases?|versions?|test sets?)\b/i,
  ],
  ['status', 'archived', /已归档|停止维护|不再维护|停更|封存|\b(?:archived|retired|no longer maintained)\b/i],
  ['mode', 'corpus', /只(?:用|看|要|能用)(?:固定|静态)(?:数据|语料|网页)|\b(?:fixed|static) corpus only\b/i],
  ['status', 'review', /(?:维护|状态)?待复核|needs? (?:a )?review\b/i],
  ['status', 'replaced', /已被替代|已有后继|superseded/i],
  ['status', 'unknown', /维护(?:情况|状态)?(?:未核实|未知)|(?:unknown|unconfirmed) maintenance/i],
  [
    'proof',
    'results',
    /有(?:公开|真实|可查|已核实)?(?:评测记录|采用证据|采用记录)|with (?:published |verified )?(?:evaluation reports?|usage evidence|adoption evidence)/i,
  ],
  [
    'role',
    'vendor',
    /厂商(?:有|自己|公开)?(?:采用|报告过)|(?:模型|产品)开发方(?:有|公开)?采用|开发方自己测过|(?:first[ -]party|vendor) (?:adoption|reports?|evaluations?)\b/i,
  ],
  [
    'role',
    'third',
    /只(?:想)?看第三方|有第三方(?:覆盖|测过|评测)|第三方测过|\bthird[ -]party (?:coverage|evaluation|testing|reports?)\b/i,
  ],
  [
    'targetType',
    'board',
    /只(?:找|要|看).{0,9}榜单|(?:停更|归档)的?榜单|leaderboards? only|(?:retired|archived) leaderboards?/i,
  ],
  ['targetType', 'index', /只(?:找|要|看).{0,6}指数|(?:indices|indexes) only/i],
  ['targetType', 'suite', /只(?:找|要|看).{0,6}套件|suites? only/i],
]

// Remove conversational framing only for lookup in the controlled label map.
// Never remove it from the text used for access, geography or evidence.
const leadIn =
  /^(?:请问|麻烦|能不能|可以|帮我|我想|想|看看|搜一下|有没有|有(?=测|评测|测试|推荐)|哪些|什么|推荐|给我|找(?:一个|个)?|几个|专门|能否|能|评测|测试|评估|测|(?:can|could|would) you (?:show|find|recommend|suggest|give) (?:me )?|(?:i|we)(?:['’]m|['’]d| am| are)? (?:would like|want|need|looking for)(?: to (?:evaluate|measure|test))? |are there |show me |find me |give me |recommend |which |any |some |good |an? |the |benchmarks? (?:for|on|about) )/i
const tail =
  /(?:[，。；,;!！?？]|的|方面|相关|有哪些|有没有|吗|呢|可以|能|可|做|任务|基准|数据集|测试集|评测|评估|测试|推荐|必须|要能|只能|支持|需要|离线|自测|自评|商用|\b(?:datasets?|benchmarks?|tests?|evals?|evaluations?|tasks?|please|must|needs?|should|be|work|run|offline|only|available|locally))$/i
export function taskPhrase(input, lookup) {
  let s = input.trim()
  while (s) {
    const found = lookup(s)
    if (found) return found
    const shorter = s.replace(leadIn, '').trim()
    if (shorter === s) break
    s = shorter
  }
  while (s) {
    const shorter = s.replace(tail, '').trim()
    if (shorter === s) break
    const found = lookup(shorter)
    if (found) return found
    s = shorter
  }
}

// Only inspect the remaining subject of a task request. This is deliberately
// narrower than free-text search. A filter-only request has no subject left.
const requestVerb =
  /评估|评测|测评|想测|测试|测(?:一下|个)?|基准|检测|识别|\b(?:assess(?:ing)?|evaluat(?:e|ing|ion)|test(?:ing)?|measur(?:e|ing)|benchmarks?|datasets?)\b/i
const chineseLead =
  /^(?:请问|请帮忙?|麻烦|推荐|寻找|哪些|能跑的|发布的|看看|看|找(?:几个|一个|个|下|些|点)?|帮我|我们|我|你|有没有|有哪些|有啥|什么|哪个|一些|几个|一个|想要?|最好|优先|希望|打算|那种|做个?|可不可以|是否|可以|要用|用来|只要|只用|只看|只考虑|必须|需要|要求|支持|能够|提供|具备|评估|评测|测评|测试集|测试|基准|模型|大模型|大语言模型|相关|进行|一下|能跑|可用|运行|本地|得能|能不能|都要|能否|一定要|怎么|该用|适合|方便|给我|选择|还要|测|评|从|的|在|来|能|要|有|给|可|跑|用)/
const chineseTail =
  /(?:出题|发布|团队|机构|发布方|怎么测|就能测|就能跑|必须|硬条件|测评|测试集|测试|数据集|题集|题库|场景|任务|评测|评估|基准|有关|相关|也行|有哪些|有没有|行吗|就好|最好|就更好了|可以|支持|运行|用途|不限制|不限|什么|只有|都行|即可|的|吗|么|呢|啊|和|或|也|在|来|能|要|有|可|跑|及|用|是)$/
const englishFiller =
  /\b(?:i|we|you|you'd|i'd|my|our|its?|a|an|the|want|need|like|would|should|can|could|does|there|are|is|be|run|use|work|usable|please|show|give|find|me|recommend|any|some|good|available|look(?:ing)?|how|what|which|supports?|for|with|to|on|this|that|about|myself|ourselves|only|must|required|have|has|also|should|as|and|or|but|if|possible|prefer(?:red|ably)?|ideally|nice|assess(?:ing)?|evaluat(?:e|ing|ions?)|tests?|testing|measur(?:e|ing)|benchmarks?|datasets?|tasks?|models?|llms?|ai|evals?|of|in|by|from|do|allow|using|help|at|just|suites?|sets?|teams?|published|made|languages?|ones?|local|entirely|completely|fully|strictly|servers?|machines?|computers?)\b/gi
function subjectOf(clause) {
  let cue = clause
    .replace(englishFiller, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
  // Trim only at the edges so words such as 检测 and 预测 survive intact.
  while (cue) {
    const rest = cue.replace(chineseLead, '').trim().replace(chineseTail, '').trim()
    if (cue === rest) break
    cue = rest
  }
  if (
    cue.replace(/ /g, '').length < 2 ||
    /^(?:all|others?|new|旧版|新版|必须|主要|那种|完全|同时|最好|尽量|允许|可以|免费|还得|优选|线上|公司内网|内网|团队|语言|商业|带代码|公开|全部|不限|当地文化)$/i.test(
      cue,
    )
  )
    return
  return cue.slice(0, 120)
}
export function unknownSubject(q, hard, pref, ranges) {
  if (hard.pending || (!Object.keys(hard).length && !Object.keys(pref).length)) return
  if (
    [
      'tasks',
      'domains',
      'named',
      'role',
      'user',
      'org',
      'by',
      'objectType',
      'targetType',
      'proof',
      'recency',
      'revisionWindow',
      'status',
    ].some((k) => hard[k] || pref[k])
  )
    return
  let subject = q
  for (const m of ranges) {
    const end = m.index + m[0].length
    subject = subject.slice(0, m.index) + ' '.repeat(m[0].length) + subject.slice(end)
  }
  if (hard.identifier || pref.identifier || hard.reproducibility || pref.reproducibility) {
    subject = subject
      .replace(
        /(?:为了|要|想)?(?:复现|复跑|复测)(?:上次|之前|同样|此前|去年的?)?(?:的)?(?:结果|实验|分数)|(?:来|用于)(?:回归测试|季度回归)|(?:必须|要求)?提供|锁定|明示|标注清楚|明确的?|具备|写明|有据可查|可查|(?:和|与|及|以及|还有)\s*(?:全都|都|均)(?:得|需|需要|必须|要)?有?(?:的)?|同时有|只想找/g,
        ' ',
      )
      .replace(
        /\b(?:get (?:the )?|documented|with|include[sd]?|provides?|offering|pin to|supports?|reproduce (?:our|the|my) results|only|not just (?:the )?code)\b/gi,
        ' ',
      )
  }
  for (const clause of subject.split(/[,，。!?！？；;]/)) {
    const cue = subjectOf(clause)
    if (
      cue &&
      (requestVerb.test(clause) || cue.replace(/ /g, '').length >= (/\p{Script=Han}/u.test(cue) ? 3 : 5))
    )
      return cue
  }
}
