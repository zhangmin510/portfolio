import { describe, expect, it } from 'vitest'
import { byId, intent, results } from '../public/benchmark-explorer/catalog.js'

const ids = (q, opts = {}) => results({ q, tab: 'bench', ...opts }).map((r) => r.id)
const repo = '我想看 AI 能不能修复已有仓库里的 bug'
const zh = '只有中文查询和前十个网址，没打过相关性分，想断网比较搜索排序。'
const en = 'I have Chinese queries and top ten links with no labels. Can I compare rankings offline?'

describe('A02 · repair an existing project', () => {
  it.each([
    repo,
    'AI 会不会修好现有代码库里的缺陷？',
    '开源项目里有人提了个 bug，模型能改好吗？',
    '请修正这个 repo 的问题并通过回归测试',
    '仓库里有个 ＢＵＧ，想看编程助手能不能修掉',
    '能否接手一个已有的开源项目，修好用户提交的故障？',
    '代码仓库的 bug 修复能力',
    '测智能体修 GitHub issue 的能力',
    '修 Bug 的基准有哪些',
    'Can an agent fix a reported bug in an existing repository?',
    'Resolve GitHub issues in a real codebase',
    'Given an issue in a repo, can the agent submit a patch?',
    'Bug fixes across existing open-source projects',
    'How well can AI patch an existing codebase?',
    'Repository-level issue resolution',
    'Can a coding assistant get failing tests to pass in a repo?',
    'Can we evaluate repository repair?',
    'Which benchmark tests the quality of repository bug fixes?',
    'Can a model debug an existing repo?',
    '想测 AI 在真实项目里能不能找到问题并把它修掉',
    '模型能处理已有仓库里提交的 issue 吗？',
    '修正真实软件工程项目里的错误',
    '怎么评估修复 GitHub 工单的能力？',
    '可以把代码库里面报的错改掉吗？',
  ])('%s', (q) => {
    expect(intent(q).hard.tasks).toEqual(['repo'])
    const hits = ids(q)
    expect(hits.slice(0, 2)).toEqual(['swe-bench-verified', 'swe-bench'])
    expect(hits.every((id) => byId.get(id).tasks.includes('repo'))).toBe(true)
    expect(hits).not.toContain('humaneval')
  })
  it('keeps explicit names, requirements and preferences after interpreting repairs', () => {
    expect(ids('HumanEval ' + repo)).toEqual([])
    expect(ids('QuALITY English')).toContain('quality')
    expect(ids('QuALITY ' + repo)).toEqual([])
    expect(ids('SWE-bench Verified 修复代码库的 bug')).toEqual(['swe-bench-verified'])
    expect(intent(repo + '，必须使用 Docker，优先美国团队')).toMatchObject({
      hard: { tasks: ['repo'], runtime: ['container'] },
      pref: { country: ['US'] },
    })
    expect(ids(repo + '，不允许用 Docker')).toEqual([])
    expect(ids('Fix a bug in a repository without Docker')).toEqual([])
    expect(ids(repo + '，必须中文题')).toEqual([])
    expect(ids(repo, { filters: { tasks: ['function'] } })).toEqual([])
    expect(intent('Fix issues in real repositories, preferably in English').pref.langs).toEqual(['en'])
  })
  it.each([
    '仓库的代码许可是什么',
    'GitHub issues 的文本摘要',
    '代码仓库中的函数补全',
    '写一个函数检测 bug',
    '使用仓库的公开数据做代码理解',
    'Summarize open issues in a repository',
    'repository license',
    'Image repair and object detection',
    'fix spelling issues in a document',
    'Bug detection in an existing repository',
    'function completion without fixing bugs',
    'I only want function completion, not repo-level bug fixing',
    '只想测函数补全，不看仓库修复',
    '查看某仓库处理 issue 的历史榜单更新日期和许可',
    '能否总结仓库里修复过的 bug 报告',
    'Summarize the change log of fixes in a repo',
    'I need a software project description, no bug fixes',
    'A code assistant to help with grammar fixes in a document',
  ])('does not infer repair from %s', (q) => {
    expect(intent(q).hard.tasks || []).not.toContain('repo')
  })
})

describe('A12 · evaluate an existing list of links', () => {
  it.each([
    zh,
    en,
    '我只有中文搜索词和每条搜索前十位的网址，没人判过哪些网页相关。公司要求断网，想用手上这些结果直接比较两版排序质量。',
    '中文查询和前 10 条链接，没标过相关性，离线对比排序',
    '只有中文搜索结果，无人工标注，能在不联网时给结果列表打分吗？',
    '中文 query + Top-10 URLs，无 qrels，断网评估排名',
    '中文搜索，没打标签的候选网址，必须离线评估哪一版排得更好',
    '中文检索排名，没有相关性标签，不能联网',
    '中文候选站点没有人工相关度分数，希望比较排名，不能上网',
    '我只有中文搜索关键词 + Top10 网页，缺少相关性分，想断网比排序',
    '前十条网址，没人标过，比较中文搜索排序，离线',
    '中文搜索，直接评未打分的网址排序，离线',
    '我有中文搜索结果，没有打过分，想断网比较排名',
    '我的中文检索候选文档没标注，想离线直接比较两个重排器',
    '手里有中文查询和网址，但没有相关性评分，怎样离线测 NDCG？',
    'I have only a Chinese query and ten URLs and haven’t judged them. Can we tell which search engine ranks better offline?',
    'Chinese searches and ten links, no labels. Can we tell which one is better offline?',
    'I have a list of Chinese links with no ratings. Test result quality offline.',
    'I have top ten links and no labels. Can I test Chinese ranking in an air-gapped environment?',
    'My Chinese URLs lack qrels. Compare search rankings offline.',
    'I want an offline comparison of Chinese retrieval quality using the top-10 search results with no ground truth.',
    'I have Chinese search queries and the first ten links returned for each query. Nobody has judged relevance. I need to compare two rankings offline using exactly these results.',
    'For Chinese search results, compare two rankings without internet access or relevance judgments',
    'Offline Chinese retrieval: URLs have no relevance scores. Can I evaluate the rankings?',
    'Rank the top 10 links for each Chinese query offline, no qrels available',
    'Chinese search results, no annotations. Compare the order offline.',
    'I need to score Chinese ranked links offline without relevance judgements',
  ])('%s', (q) => {
    expect(intent(q)).toMatchObject({
      unscorable: true,
      rankingBlock: 'labels',
      hard: { langs: ['zh'], access: ['offline'] },
    })
    expect(results({ q })).toEqual([])
    expect(ids(q, { skip: ['access', 'langs', 'domains'] })).toEqual([])
    expect(ids(q, { filters: { tasks: ['rerank'] } })).toEqual([])
  })
  it('separates the Chinese web from the language of the task', () => {
    const q = 'For Chinese web results, compare two rankings without internet access or relevance judgments'
    expect(intent(q)).toMatchObject({
      unscorable: true,
      rankingBlock: 'labels',
      hard: { region: ['CN'], access: ['offline'] },
    })
    expect(intent(q).hard.langs).toBeUndefined()
  })
  it.each([
    '中文、离线、直接评自有 URL 排序',
    '我有自备查询和 Top 10 URL',
    'Can I evaluate my own ranked links offline?',
    'English search: score our own URLs against our own relevance labels',
    '用已有的相关性标注，直接给我自己的网址排序打分',
    'How do I measure nDCG on our URLs?',
    '直接评中文自有网站链接的排名，没有缺失的标签',
    'Offline scoring of my own top URLs with all relevance judgments provided',
  ])('custom input is unsupported even when labels may exist · %s', (q) => {
    expect(intent(q)).toMatchObject({ unscorable: true, rankingBlock: 'custom' })
    expect(ids(q)).toEqual([])
  })
  it.each([
    ['我有一批中文候选段落，想断网测谁排得更好', 't2reranking'],
    ['已有相关性标注，评测中文离线段落重排', 't2reranking'],
    ['有一堆中文段落，想断网比较两个排序器，怎么评？', 't2reranking'],
    ['Rank labeled candidate passages in Chinese without internet access', 't2reranking'],
    ['Offline Chinese reranking on a fixed corpus with relevance labels', 't2reranking'],
    ['寻找有公开标注的固定语料中文重排基准', 't2reranking'],
    ['用自己的网址做联网问答', 'browsecomp-zh'],
    ['web search with links and citations', 'browsecomp'],
    ['要输出有引用链接的研究报告，没有标签', 'deepresearch-bench'],
    ['Chinese web search without an LLM judge', null],
    ['我想测一个联网问答模型能否引用前 10 个网址', 'browsecomp-zh'],
    ['Can an agent find the top 10 links for a research report with citations?', 'deepresearch-bench'],
    ['Top 10 URLs for citation checking', null],
    ['我有网址但没有标签，想找一个有标注的固定语料中文重排任务', 't2reranking'],
    ['I have no labels for my links. I need a fixed-corpus benchmark for Chinese reranking.', 't2reranking'],
    ['我的中文搜索结果有标注，想找固定语料重排', 't2reranking'],
    ['比较中文检索的重排器，提供有标注的文档', 't2reranking'],
    ['中文离线重排。我没有任何网址或链接限制，候选已标相关性。', 't2reranking'],
    ['What web search benchmarks include links to sources?', 'browsecomp'],
    ['Can I compare my web search agents on question answering with links?', 'browsecomp'],
  ])('does not block legitimate retrieval or other tasks · %s', (q, id) => {
    expect(intent(q).unscorable).toBeFalsy()
    if (id) expect(ids(q).slice(0, 5)).toContain(id)
  })
  it('never uses an apparent match to erase hard conditions or optional preferences', () => {
    const option = { alternative: 'rerank' }
    const q = zh + '必须可商用，整次低于 10 美元，优先美国团队'
    expect(intent(q)).toMatchObject({
      hard: { access: ['offline'], langs: ['zh'], license: ['commercial'], budget: ['run:USD:lt:10'] },
      pref: { country: ['US'] },
      unscorable: true,
    })
    expect(ids(q, option)).toEqual([])
    expect(ids(zh, { alternative: 'web' })).toEqual([])
    expect(ids('中文离线段落重排', option)).toEqual(ids('中文离线段落重排'))
    for (const q of [zh, en]) {
      expect(ids(q, option)).toEqual(ids('中文离线重排'))
      expect(ids(q, { ...option, filters: { country: ['US'] } })).toEqual([])
      expect(ids(q, { ...option, filters: { langs: ['en'] } })).toEqual([])
      expect(ids(q, { ...option, filters: { tasks: ['web'] } })).toEqual([])
      expect(ids(q, { ...option, filters: { access: ['online'] } })).toEqual([])
      expect(ids(q, { ...option, skip: ['tasks'] })).toEqual(ids('中文离线重排'))
    }
  })
})
