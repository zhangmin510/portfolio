// Match file requirements before broad phrases like "code" and "fixed version".
// A shared suffix in "data, labels and grading script checksums" constrains
// every named file type. An unrelated script cannot satisfy the last one.
const graderZH = /(?:评分器|判分器|打分器|(?:评分|计分|打分|判分|算分|指标计算)(?:程序|代码|脚本|逻辑))/
  .source
const graderEN =
  /(?:scorers?|graders?|(?:scoring|grading|metric) (?:programs?|code|scripts?|implementations?))/.source
const zhFile =
  '(?:' +
  graderZH +
  '|' +
  /题目|试题|题库|语料|题集|输入|数据集?|问题集|(?:正确|参考)?答案|标签|标注|真值|代码|脚本|程序/.source +
  ')(?:文件)?'
const zhList = zhFile + '(?:(?:和|与|及|、|跟|还有|以及|，|,|加上)' + zhFile + '){1,2}'
const enFile =
  '(?:the )?(?:' +
  graderEN +
  '|' +
  /input data|data(?:sets?)?|test data|question(?: sets?)?s?|inputs?|corpus|(?:gold |reference )?(?:answers?|labels?|annotations?)|ground truth|code|scripts?|programs?/
    .source +
  ')(?: files?)?'
const enList = '(?:both )?' + enFile + '(?:(?:, (?:and )?| (?:and|&) )' + enFile + '){1,2}'
const digest = /(?:checksums?|hash(?:es)?|digests?|sha[- ]?256)/.source
const digestZH = /(?:SHA[- ]?256(?:\s*校验(?:码|和|值))?|(?:文件)?(?:指纹|哈希值?)|校验(?:值|码|和))/.source
const filesRule = (zh, en) =>
  new RegExp(
    '(?:(?:同一条记录|同一个基准|同一项目)的)?' +
      zh +
      /(?:都要有|都有|都需要|要有|的|都带|必须有|有)?\s*/.source +
      digestZH +
      '|\\b(?:(?:check|compare|verify) (?:the )?)?(?:' +
      digest +
      ' (?:of|for) ' +
      en +
      '|' +
      en +
      ' (?:(?:should |must |both )?have (?:a )?)?' +
      digest +
      ')\\b',
    'gi',
  )
const bundle = filesRule(zhList, enList)
const optionalFileRule = new RegExp(
  /(?:不需要|不要求|无需|不用|不在乎)(?:核对|校验|核验|有|看)?/.source +
    '(?:' +
    zhList +
    '|' +
    zhFile +
    ')的?\\s*' +
    digestZH +
    '|' +
    /\b(?:(?:I|we) )?(?:do not|don['’]t) (?:care about|require|need) (?:an? )?/.source +
    '(?:(?:' +
    enList +
    '|' +
    enFile +
    ') ' +
    digest +
    '|' +
    digest +
    ' (?:of|for) (?:' +
    enList +
    '|' +
    enFile +
    '))\\b',
  'gi',
)
const graderRule = filesRule(graderZH + '(?:文件)?', '(?:the )?' + graderEN + '(?: files?)?')
const graderTerm = new RegExp(graderZH + '|\\b' + graderEN + '\\b', 'i')
const kindsForBundle = (s) =>
  [
    /题目|试题|题库|语料|题集|输入|数据|问题集|\b(?:inputs?|data(?:sets?)?|questions?|corpus)\b/i.test(s) &&
      'inputs',
    /答案|真值|标签|标注|\b(?:answers?|labels?|annotations?|ground truth)\b/i.test(s) && 'answers',
    /代码|脚本|程序|\b(?:code|scripts?|programs?)\b/i.test(s.replace(graderTerm, '')) && 'code',
    graderTerm.test(s) && 'scoring',
  ].filter(Boolean)
// A single version field cannot attest to two independent releases.
// An explicit alternative ("or") still uses the ordinary facet union.
const namedVersion =
  /(?:工具包?|软件|项目|评测程序|代码|数据集?|语料|题集|评分器|评测协议|评分协议|运行环境)(?:的)?版本号?/
    .source
const versionEN =
  /(?:the |a |an )?(?:tool|tooling|software|project|code|data(?:set)?|corpus|(?:scoring |evaluation )?protocol|environment) (?:version(?: number)?|release)s?/
    .source
const bothReleases = new RegExp(
  '(?:显示|提供|列出)?(?:同时)?(?:有|包含)?' +
    namedVersion +
    '(?:和|与|以及|及|跟|、|还有|也要有)' +
    namedVersion +
    '(?!号|二选一|任选|任一|其中之一|有一个就|都可以|都行)' +
    '|\\b(?:both )?' +
    versionEN +
    ' (?:and|&) ' +
    versionEN +
    '\\b',
  'gi',
)

export function consumeReleaseRules(consume) {
  consume(optionalFileRule)
  // Longer requests include two kinds of evidence, or make a particular
  // kind optional. Consume them together before a single noun can match.
  consume(
    /(?:不需要|不要求|无需|不用|不在乎)(?:核对|校验|核验|有|看)?(?:数据集?|输入|题库|语料|题集|试题|答案|代码)?(?:文件)?的?(?:SHA[- ]?256|哈希值?|校验(?:值|码|和))|(?:题集|数据|试题|代码)?(?:文件)?(?:哈希值?|SHA[- ]?256|校验(?:码|值|和))(?:有没有都行|不用有|无所谓|不限|可有可无)|\b(?:do not|don['’]t) (?:care about|require|need) (?:an? )?(?:input |file |data(?:set)? |question |code )?(?:hash(?:es)?|digests?|checksums?|sha[- ]?256)\b/gi,
  )
  consume(
    /(?:不要|不需要|不考虑|排除|别给我|不能)(?:只给|只有|仅有|只是|光有)(?:评测|评分)?(?:代码|脚本|程序|工具)(?!包?的?版本)(?:的|文件)?(?:哈希值?|校验(?:值|码|和)|SHA[- ]?256)?|\bnot (?:just|only) (?:the )?(?:scorer|code|script|software)(?: (?:hash(?:es)?|checksums?|digests?))?(?! versions?| releases?)\b/gi,
    'reproducibility',
    'inputs',
  )
  consume(
    /(?:没有|不带|缺少)(?:明确)?版本号?的?(?:全部|一律|都)?(?:不看|排除|不要|不考虑)|\bexclude (?:ones |benchmarks? )?without (?:an? )?(?:known )?version(?: number)?\b/gi,
    'reproducibility',
    'identified',
  )
  consume(
    /(?:只要|需要|要找|只看)?(?:版本号?|快照)(?:没有也行|可有可无|不限|不重要)|\b(?:do not|don['’]t) care about (?:an? |the )?(?:data(?:set)? |tool )?versions?\b/gi,
  )
  consume(bundle, 'reproducibility', kindsForBundle)
  consume(graderRule, 'reproducibility', 'scoring')
  consume(
    /(?:查看|要看|核对|检查|能定位|有|要|能查)?(?:指标计算|评分|判分|打分)(?:源?代码|逻辑|规则)(?:所在|的)?(?:行号|具体位置|代码行|出处)|\b(?:(?:check|find|see) (?:the )?|links? to (?:the )?)?(?:scoring|grading|metric) (?:source |code )?(?:line numbers?|code references?|logic in (?:the )?source|source lines?)\b/gi,
    'reproducibility',
    'scoring',
  )
  consume(
    /(?:汇总分数|分数汇总|聚合分数|分数聚合)(?:代码|脚本)(?:的)?(?:校验值|校验码|哈希|行号|SHA[- ]?256)|\b(?:score )?aggregation (?:script|code) (?:hash(?:es)?|checksums?|digests?|lines?)\b/gi,
    'reproducibility',
    'scoreSummary',
  )
  consume(
    /裁判(?:结果|输出)处理(?:代码|脚本)(?:的)?(?:校验值|校验码|哈希|行号|SHA[- ]?256)|\bjudge output (?:script|code) (?:hash(?:es)?|checksums?|digests?|lines?)\b/gi,
    'reproducibility',
    'scoreJudge',
  )
  consume(
    new RegExp(
      namedVersion +
        '(?:和|与|或|以及|及|跟|、)' +
        namedVersion +
        '(?:二选一|任选|任一|其中之一|有一个就行|都可以|都行)',
      'gi',
    ),
    'identifier',
    (s) =>
      [
        /工具|软件|项目|程序|代码|评分器/.test(s) && 'tool',
        /题集|数据|语料/.test(s) && 'corpus',
        /协议/.test(s) && 'protocol',
        /运行环境/.test(s) && 'environment',
      ].filter(Boolean),
  )
  consume(bothReleases, 'pending', (s) => s)
  consume(
    /(?:工具|程序|代码|数据|题库|题集|语料)(?:和|与|跟|及|、)(?:工具|程序|代码|数据|题库|题集|语料)(?:都要有|都需要|都有|必须有|的)版本号?|\bboth (?:the )?(?:tool|code|software|data(?:set)?) and (?:the )?(?:tool|code|software|data(?:set)?) (?:versions?|releases?)\b/gi,
    'pending',
    (s) => (/数据|题库|题集|语料|data/i.test(s) && /代码|工具|程序|code|tool|software/i.test(s) ? s : null),
  )
  consume(
    /(?:不同来源|多个来源|两个来源|两处|跨站|跨平台).{0,7}(?:字节一致|内容一致|同一(?:个|份)?文件|校验值相同|同一份数据)|(?:相同|一样|重复)的?(?:文件摘要|文件哈希|SHA[- ]?256)|\b(?:byte[- ]identical (?:mirrors?|files?|copies)|(?:same|duplicate|matching|identical) (?:hashes|checksums|file digests|sha[- ]?256))\b/gi,
    'reproducibility',
    'identical',
  )
  consume(
    /(?:核对|比较|对照)(?:过)?(?:不同|两个|多份)(?:分发|来源|快照|版本)(?:的)?(?:文件|数据|题集|差异)|(?:不同|多个|两个)(?:来源|快照|版本)的?(?:文件|数据|题集)(?:是否|是不是)?(?:一致|一样|相同|有差异)|\b(?:file|data(?:set)?|release|snapshot) comparisons?\b/gi,
    'reproducibility',
    'compared',
  )
  consume(
    /(?:复核|核验|校验|核对|比对|检查)(?:原始|下载的)?(?:题目|题集|数据集?|输入|语料|试题|问题集)(?:文件)?(?:是否一致|有没有改过|的一致性|字节|内容)?(?!过|了|的?(?:校验|摘要|哈希|SHA))|(?:题目|题集|语料|试题|输入|数据集?)(?:文件)?(?:可|能|可以)(?:复核|校验|核对|核验)(?!哈希|校验|SHA)|\b(?:verify|check|compare|validate) (?:the )?(?:exact bytes of (?:the )?)?(?:original |downloaded |raw )?(?:inputs?|question(?:s| set)?|test data|data(?:set)?|corpus)(?: files?)?(?!\w| (?:checksums?|hash|digest|sha))\b/gi,
    'reproducibility',
    'inputs',
  )
  consume(
    /(?:只有|有|带|提供|注明|写明)?(?:题目|原始试题|试题|题集|题库|数据集?|输入|语料|问题集)(?:文件)?(?:的)?(?:摘要值|指纹|哈希值?|散列值)|\b(?:verifiable|checksum[- ]verified|checksummed) (?:input|question|test data|data(?:set)?)(?: files?|s)?\b/gi,
    'reproducibility',
    'inputs',
  )
  consume(
    /(?:答案|真值|标签|标注|参考答案)(?:文件)?(?:的)?\s*(?:SHA[- ]?256|哈希值?|校验(?:值|码|和))|\b(?:checksums?|hash(?:es)?|digests?|sha[- ]?256) (?:of|for) (?:the )?(?:reference |gold )?(?:answers?|labels?|annotations?|ground truth)(?: files?)?\b/gi,
    'reproducibility',
    'answers',
  )
  consume(
    /(?:重算|重新计算)(?:过)?(?:文件)?(?:哈希值?|校验(?:码|值|和)|SHA[- ]?256)/gi,
    'reproducibility',
    'computed',
  )
  consume(
    /\b(?:pinned|pinnable|immutable|reproducible) (?:test )?(?:datasets?|data|corpus|corpora|input|question sets?)(?: files?)?(?![ -](?:versions?|releases?))\b/gi,
    'reproducibility',
    'data',
  )
  consume(
    /(?:不(?:需要|要求|用|必|强求|强制)|无需|不限)(?:有|提供|标明|写明|锁定|固定)?(?:明确的?)?(?:数据集?|语料|题集|题库|工具|项目)?(?:版本号?|快照|文件校验值|校验(?:码|值|和)|SHA[- ]?256)|(?:数据集?|语料|题集|工具)?版本号?(?:不限|无所谓|不强求|随意)|\b(?:no need (?:to (?:pin|fix)|for)|(?:do not|don't) (?:need|require)) (?:a |an )?(?:fixed |identified |pinned |specific )?(?:data(?:set)? |corpus |tool )?(?:versions?|snapshots?|checksums?)\b|\b(?:(?:data(?:set)?|corpus|tool) )?(?:versions?|checksums?|snapshots?) (?:are |is )?(?:optional|not required|not needed)\b/gi,
  )
  consume(
    /(?:排除|不考虑|不看|不要)(?:只有|是|仅有)?(?:数据集?|语料|题库|题集)版本号?|\b(?:skip|except|exclude|excluding|without|not) (?:data(?:set)?|corpus) (?:releases?|versions?)\b/gi,
    'exclude',
    'identifier:corpus',
  )
  consume(
    /(?:排除|不考虑|不要|不看|不能只(?:有|是)|不接受|别给(?:我)?)(?:只有|是|仅有|纯)?(?:项目|工具|评分器|软件|代码)(?:的)?版本号?|\b(?:no|skip|except|exclude|excluding|without|not) (?:just |only )?(?:a |the )?(?:tool|tooling|package|software|code|project) (?:versions?|releases?)\b/gi,
    'exclude',
    'identifier:tool',
  )
  consume(
    /(?:排除|不考虑|不看|不要)(?:只有|是|仅有)?(?:具名|命名)?(?:子集|分区)(?:标识|名)?|\b(?:no|skip|except|exclude|excluding|without|not) (?:just |only )?(?:named |split )?(?:subsets?|splits?|split names?)\b/gi,
    'exclude',
    'identifier:split',
  )
  consume(
    /(?<!下载)(?:有|带|附带|提供)\s*(?:文件)?(?:校验(?:码|和|值)|哈希值?|SHA[- ]?256)的(?:数据集?|题集|题目|题库|输入文件|语料)(?!版本)|\b(?<!downloadable )(?:data(?:sets?)?|input files?|corpora|question sets?|test sets?) (?:with|having|that have) (?:a )?(?:file )?(?:checksums?|hash(?:es)?|digests?|sha[- ]?256)\b/gi,
    'reproducibility',
    'inputs',
  )
  consume(
    /(?:能|可以|要求|可)?下载(?:有|带)(?:文件)?(?:SHA[- ]?256|哈希值?|校验(?:值|码|和))的(?:题集|语料|数据集)|\bdownloadable (?:data(?:sets?)?|questions?) with (?:a )?(?:file )?(?:checksum|sha[- ]?256)\b/gi,
    'reproducibility',
    ['inputs', ['available', 'questions']],
  )
  consume(
    /(?:本站|站内|已经?|实际|亲自|已由本站)?(?:重算|计算|核验|校验|核算)(?:过|了)?的?(?:题目|题集|题库|数据|输入)(?:文件)?(?:的)?\s*(?:校验(?:值|码|和)|哈希值?|SHA[- ]?256)?|\b(?:verified|recomputed|independently computed|locally verified) (?:data(?:set)?|input) (?:file )?(?:hashes|hash|digests?|checksums?|sha[- ]?256)\b/gi,
    'reproducibility',
    'recomputedInputs',
  )
  consume(
    /(?:题目|题集|题库|语料|输入|数据集?)(?:文件)?(?:的)?(?:有|带有?|附|提供|要有|能核对|能校验)?\s*(?:SHA[- ]?256|文件指纹|哈希值?|校验(?:值|码|和))|(?:SHA[- ]?256|校验值|哈希值?)\s*(?:对应|针对)(?:题集|数据|输入)|\b(?:(?:data(?:set)?|corpus|input|question) (?:file )?(?:(?:with|has) (?:a )?)?(?:hash(?:es)?|digests?|checksums?|sha[- ]?256)|(?:sha[- ]?256|checksums?|hash(?:es)?) (?:of|for) (?:the )?(?:input|test data|data(?:set)?|corpus)(?: files?)?)\b/gi,
    'reproducibility',
    'inputs',
  )
  consume(
    /(?:参考答案|答案|标注)(?:文件)?(?:的)?(?:有|带|提供)?\s*(?:SHA[- ]?256|哈希值?|校验(?:值|码|和))|\b(?:answer|label|annotation) (?:file )?(?:hash(?:es)?|digests?|checksums?|sha[- ]?256)\b/gi,
    'reproducibility',
    'answers',
  )
  consume(
    /(?:脚本|代码|程序)(?:文件)?(?:的)?(?:有|带|提供)?\s*(?:SHA[- ]?256|哈希值?|校验(?:值|码|和))|\b(?:script|code|program) (?:file )?(?:hash(?:es)?|digests?|checksums?|sha[- ]?256)\b/gi,
    'reproducibility',
    'code',
  )
  consume(
    /(?:本站|站内|已经?|实际|亲自)(?:计算|重算|核算|校验)(?:了|过)?的?(?:文件)?(?:校验(?:值|码|和)|哈希值?|SHA[- ]?256)|\b(?:recomputed|locally verified|independently computed) (?:file )?(?:hash(?:es)?|digests?|checksums?|sha[- ]?256)\b/gi,
    'reproducibility',
    'computed',
  )
  consume(
    /(?:文件)?(?:SHA[- ]?256|文件指纹|哈希值|校验(?:和|码|值)|散列值)(?!算法|碰撞|攻击)|\b(?:file )?(?:checksums?|file hash(?:es)?|file digests?)\b/gi,
    'reproducibility',
    'file',
  )
  consume(
    /(?:具有|有|附带|提供|带)?(?:明确的?|确切的?|正式的?|发布的?|能锁定的?|锁定|固定|钉住|可追溯的?)?(?:数据集?|语料|题集|题库|样本)(?:的)?(?:发布)?版本号?(?!不限)|(?:版本号?明确的?|(?:有|附|带)版本号?的)(?:数据集|语料|题集|题库|试题)|\b(?:versioned (?:test |evaluation )?(?:data(?:sets?)?|corpus|corpora|question banks?|test sets?)|(?:(?:documented|explicit|known|identifiable) )?(?:data(?:set)?|corpus|test set|question bank) (?:release|version)s?(?: identifiers?| numbers?)?|(?:data(?:sets?)?|corpus|corpora) with (?:an? )?(?:explicit |known |documented |identifiable )?(?:versions?|release numbers?))\b/gi,
    'identifier',
    'corpus',
  )
  consume(
    /(?:明确)?(?:评测|评分|测试)?协议(?:的)?版本号?|(?:明确)?竞赛届次|\b(?:evaluation |scoring )?protocol (?:versions?|editions?)\b|\bversioned (?:evaluation )?protocols?\b/gi,
    'identifier',
    'protocol',
  )
  consume(
    /(?:项目|工具包?|软件|代码|评测程序|评分器)(?:的)?版本号?|\b(?:tool|tooling|package|software|code|project) (?:versions?|releases?)\b/gi,
    'identifier',
    'tool',
  )
  consume(
    /(?:运行|模拟|仿真)?环境版本号?|\b(?:simulation |runtime )?environment (?:versions?|releases?)\b/gi,
    'identifier',
    'environment',
  )
  consume(
    /(?:命名|具名)(?:分区|子集)|(?:分区|子集)(?:标识|名称)|\bnamed (?:splits?|subsets?)\b/gi,
    'identifier',
    'split',
  )
  consume(
    /(?:有|提供|标注|附带|带有|注明|显示|写明|可查)?(?:复测|复跑|重跑)说明|\brerun (?:guides?|notes?|instructions?)\b/gi,
    'reproducibility',
    'reviewed',
  )
  consume(
    /(?:锁定|固定|可追溯的?|明确的?)?(?:数据集?|语料|题库|题集|输入)(?:文件)?(?:有|的)?快照|(?:锁定|固定|追溯|钉住)(?:具体)?(?:题目|题集|数据|语料|输入)文件|(?:数据|题库|语料|题目|输入)文件(?:可|能)(?:固定|锁定|追溯)|\b(?:data(?:set)?|input) files? (?:that )?(?:i |we )?can (?:be pinned|pin)\b|\b(?:pinned|pinnable|immutable|version[- ]pinned) (?:input|question|data(?:set)?) files?\b|\b(?:data(?:set)?|corpus|input|test data) snapshots?\b/gi,
    'reproducibility',
    'data',
  )
  consume(
    /(?:仓库|代码)(?:的)?快照|(?:锁定|固定|追溯|有)(?:源码|代码|仓库|文件)?快照|(?:锁定|钉住|可固定|能固定|可以固定)(?:同一|同个|某个|特定|具体)?版本(?!号)|版本(?:能|可|可以)(?:追溯|锁定|固定)|可追溯(?:的)?版本|(?:可追溯|可锁定)(?:的)?快照|\b(?:pin(?:ning)? (?:down |to )?(?:a |the )?(?:specific |exact |same )?version|pinned versions?|(?:reproducible|pinned|pinnable|fixed|traceable|code|repository) snapshots?|(?:pinned|traceable) (?:git )?(?:commits?|revisions?))\b/gi,
    'reproducibility',
    'pinned',
  )
  consume(
    /(?:正式|具体)?版本号|(?:版本明确|明确版本|有明确(?:的)?版本|有版本(?:信息|标识)|带版本标识|有版本的)|\b(?:version identifiers?|version numbers?|versioned benchmarks?|(?:explicit|known|documented) versions?)\b/gi,
    'reproducibility',
    'identified',
  )
}
