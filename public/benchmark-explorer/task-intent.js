// Use independent cues so a request can name the project, defect and action
// in any order. Return a match with its original offset for preference parsing.
const repository =
  /仓库|代码库|开源项目|软件(?:工程)?项目|(?:整个|真实|已有|现有)(?:项目|工程)|\b(?:repos?|repositories|repository|code[ -]?bases?|git(?:hub|lab)|(?:existing|real|open[ -]source|software) projects?)\b/i
const defect =
  /缺陷|故障|报的?错|工单|问题|错误|\b(?:bugs?|issues?|defects?|faults?|regressions?|tickets?)\b/i
const change =
  /修复|修好|修了|修正|修补|修掉|改好|改掉|解决|打补丁|提交补丁|\b(?:fix(?:es|ing|ed)?|resolv(?:e[ds]?|ing)|resolution|repair(?:s|ing|ed)?|patch(?:es|ing|ed)?|debug(?:s|ging|ged)?)\b/i
const shortRepair =
  /(?:修|改|解决|处理)\s*(?:个|一个)?\s*(?:GitHub\s*)?(?:bugs?|issues?)\b|\b(?:bug[ -]?fix(?:es|ing)?|issue resolution)\b/i
const regression =
  /(?:修复|通过|修好).{0,12}(?:失败的测试|回归测试)|\b(?:get|make)\b.{0,24}\bfailing tests? (?:to )?pass\b/i
const negated =
  /(?:无需|不要求|不用|不需要|不要|不看|不涉及|不做|而非|不是|\b(?:without|not|no|exclude|excluding|instead of)(?:\s+any)?)\s*(?:仓库|代码库|repo(?:sitory)?(?:-level)?)?\s*(?:bugs?|issues?)?\s*$/i
const describesHistory =
  /(?:总结|概括|摘要|查询|查看).{0,45}(?:报告|历史|记录|日志)|\b(?:summari[sz]e|summary of)\b.{0,40}(?:repo|issues?|bugs?|logs?)\b/i

export function repositoryRepair(q) {
  const project = repository.test(q)
  const action =
    q.match(change) ||
    q.match(shortRepair) ||
    (project && (q.match(regression) || q.match(/处理|修(?=.{0,8}(?:故障|缺陷|错误|问题))/)))
  if (!action || negated.test(q.slice(0, action.index)) || describesHistory.test(q)) return
  if (
    project &&
    (defect.test(q) || regression.test(q) || /修复|修补|补丁|\b(?:repair|patch|fix|debug)/i.test(action[0]))
  )
    return action
  // "Fix a reported bug" is specific enough. "Fix spelling issues" is not.
  if (shortRepair.test(q) || /\bbugs?\b/i.test(q)) return action
  if (
    /(?:issue|缺陷|故障)\s*(?:的)?(?:解决|修复)|\b(?:fix(?:ing)?|resolv(?:e|ing)) (?:an? )?issues?\b/i.test(q)
  )
    return action
}

const links = /网址|链接|网页地址|候选站点|\b(?:urls?|links?|web ?addresses?)\b/i
const query = /查询|搜索词|检索词|关键词|\b(?:query|queries|search terms?|keywords?)\b/i
const resultList =
  /(?:搜索|检索|召回|网页)(?:的)?(?:结果|排名|排序)|结果列表|候选(?:网页|段落|文档)|\b(?:(?:search|retrieval|web) results?|serps?|candidate (?:passages|documents))\b/i
const top =
  /前\s*(?:\d+|[一二三四五六七八九十百]+)\s*[个位条名]?|\b(?:top|first)[ -]?(?:\d+|ten|five|twenty|k|n)\b/i
const ordering =
  /排序|排名|重排|排在|排得|先后顺序|\b(?:(?:re[ -]?)?rank(?:s|ed|ers?|ing|ings)?|ordering|order|ndcg|mrr|precision@|recall@)/i
const scoring =
  /打分|评分|判分|比对|对比|比较|直接评|好坏|\b(?:scor(?:e|es|ing)|compar(?:e|ing|ison)|evaluat(?:e|ing|ion)|better|quality)\b/i
const personal =
  /自有|自备|自己的|我(?:们)?(?:手上|手里)?(?:现有|已有|只有|有|的)|手头的|\b(?:my|our|your|their)(?: own)?\b/i
const requestCorpus =
  /(?:想找|找个|寻找|换用|改用|改看|只看).{0,20}(?:固定语料|自带标注|带标注的(?:公开)?(?:语料|数据集))|\b(?:find|need|looking for|switch to|want|use)\b.{0,25}\b(?:fixed[ -]corpus|labeled (?:corpus|dataset))\b/i
const differentOutput =
  /引用|引文|研究报告|问答|答案|摘要|网页解析|抓取|正文|读网页|网页读取|网页加载|网页提取|web[ _-]?fetch|read[ _-]?page|\b(?:fetch\w*|extract\w*|parsing|scrap(?:e|ing)|markdown|page access|load time)\b|\b(?:citations?|research reports?|answers?|answering|summari[sz]\w*|summaries|summary)\b/i

const noLabels = [
  /(?:没(?:有)?|未|无|缺(?:乏|少)?|不带|不含|尚未)\s*(?:任何|人(?:工)?|做过?|打过?|标过?|给过?|评过?|标注过?){0,3}\s*(?:相关性|相关度|标注|标签|金标|qrels?)/i,
  /(?:没人|没有人|无人|未|没(?:有)?)(?:打过?分|评过?分|标过|标注过|判断?过?.{0,12}(?:相关|匹配))/,
  /(?:没|未|还没)(?:做|打|标|给|评)(?:过|了)?(?:相关性|分数)/,
  /(?:标注|标签|相关性分数?|qrels?)\s*(?:缺失|未提供|不可用|都?没有)/i,
  /\b(?:unlabelled|unlabeled|unannotated|unjudged)\b/i,
  /\b(?:no|without|missing|lack(?:s|ing)?|do(?:n['’]t| not) have)\s+(?:(?:internet|network)(?: access)? (?:or|and) )?(?:any |human |manual |gold )?(?:relevance |relevancy )?(?:labels?|annotations?|scores?|ratings?|judg[e]?ments?|ground[ -]?truth|qrels?)\b/i,
  /\b(?:(?:nobody|no one) (?:has )?|have(?:n['’]t| not) )(?:judged|labeled|labelled|rated|annotated|scored)\b/i,
  /\b(?:qrels?|labels?|annotations?|relevance judg[e]?ments?) (?:are |were )?(?:missing|unavailable|absent|not provided)\b/i,
]

// A custom list and a benchmark's labeled corpus are different inputs. Never
// infer a ranking request from a URL mentioned only as a citation or an answer.
export function rankingBlock(q) {
  const url = links.test(q)
  const topList = top.test(q) && (url || /网页|搜索结果|检索结果|search results?/i.test(q))
  if (!url && !topList && !resultList.test(q)) return
  const rank = ordering.test(q)
  if (requestCorpus.test(q) || (!rank && differentOutput.test(q))) return
  const implied = topList && (query.test(q) || /\b(?:urls?|links?)\b/i.test(q))
  const score = scoring.test(q)
  if (noLabels.some((re) => re.test(q)) && (rank || implied || score)) return 'labels'
  if (implied || (url && personal.test(q) && (rank || score))) return 'custom'
}
