# Benchmark Explorer · 使用帮助

从一个评测问题开始，找到能实际使用的基准。

[打开目录](https://zhangmin.name/benchmark-explorer/) · [在线帮助](https://zhangmin.name/benchmark-explorer/help.html)

1. **描述要评分的输出**　输入任务、语言和必须满足的条件。检查搜索框下方的标签，点掉识别有误的条件。

2. **打开条目，核对分区和门槛**　先看输入、输出与局限，再核对答案、许可、运行方式和费用。点来源可查看原文。

3. **留下能解释的候选清单**　加入 2–4 项对比，核对维护与采用证据。可分享链接，或导出带出处的 Markdown。

[中文离线重排](https://zhangmin.name/benchmark-explorer/#q=%E4%B8%AD%E6%96%87%E7%A6%BB%E7%BA%BF%E9%87%8D%E6%8E%92) · 核对 T2Reranking 的输入与离线条件

[美国政府报告摘要](https://zhangmin.name/benchmark-explorer/#q=%E7%BE%8E%E5%9B%BD%E6%94%BF%E5%BA%9C%E6%8A%A5%E5%91%8A%E6%91%98%E8%A6%81) · 找到 LongBench 中的 GovReport

[通义 DeepResearch](https://zhangmin.name/benchmark-explorer/#q=%E9%80%9A%E4%B9%89%20DeepResearch) · 从采用方反查评测记录

## 用一次检索完成选型

先写清手上有什么、希望系统交付什么。已有一批候选段落，想比较排序器，试搜“中文离线重排”。打开 T2Reranking，确认能准备候选和相关性标注。

如果只有搜索词和前十个网址，请先标注每个结果与查询的相关程度。点击“改看固定语料重排”会换用基准自己的候选与标注，保留原句和其他条件。点击“返回原需求”可重新查看缺少的条件。

也可以直接说“我想看 AI 能不能修复已有仓库里的 bug”。查看仓库快照、问题描述、补丁和回归测试，确认运行环境。单个函数的补全成绩无法说明能否修好整个项目。

需要多步查证时，试用 BrowseComp-ZH。若要从多个来源汇总名单，打开 WideSearch，确认要比整张表还是单元格。打开条目后可直接前往数据、代码、论文或原榜。

[T2Reranking](https://zhangmin.name/benchmark-explorer/#item=t2reranking) · [BrowseComp-ZH](https://zhangmin.name/benchmark-explorer/#item=browsecomp-zh) · [WideSearch](https://zhangmin.name/benchmark-explorer/#item=widesearch)

## 区分发布地区、语言和场景

发布地区看署名团队。评测语言看任务用什么语言。场景地区看任务依赖哪里的知识、制度或互联网。切换 English 或中文后，当前查询和候选仍保留。

要找美国政府报告摘要，按场景或主题搜索。GovReport 采用美国材料，收录它的 LongBench 套件由中国团队发布。若同时限定美国发布方，就可能排除它。

同组选中多个地区或语言通常满足其一即可。不同筛选组需要同时满足。“中英均有”单独要求两种分区。多项使用方式、运行限制和材料要求需要一并满足，核对具体条件时查看同一条使用路径。

从“专题”浏览中国、美国及其他地区。按“/”可定位搜索框。按“?”打开快速指引，按 Esc 关闭弹窗。手机上可以从右上角菜单进入。

[中国专题](https://zhangmin.name/benchmark-explorer/#topic=CN) · [美国专题](https://zhangmin.name/benchmark-explorer/#topic=US) · [GovReport](https://zhangmin.name/benchmark-explorer/#item=govreport)

## 用口语找具体评测任务

先写清要交付的结果，再加条件。比如“把中文网页清洗成正文，必须离线，最好有代码”。离线是硬条件，代码是偏好。点标签可以移除或恢复，选不到时先检查识别结果。

汽车座舱可以按听写、语音意图、车控或驾驶员监测细分。“车内录音转写”看 AISHELL-5，“一句话下好几个指令”看 MAC-SLU。CAR-bench 检查模拟车控。IVISTA 有实车唤醒试验规程，测唤醒率和唤醒时间。若要确认车窗实际升降，还需实车动作记录。

网页解析先看输入。“Web Fetch 成功率”用实时网址，“ReadPage 去广告保留正文”可用已有 HTML。要测公式、表格或代码块，检查精标分项的语言。WebMainBench 精标中，表格、公式和独立代码块在同一页出现的只有 3 页，均为英文。搜“中文同页表格与公式”可查看对应交集。scraping-bench 核心集有两题检查动态字段。

法律任务先选法域和语言。可以搜“中文合同风险检测”“多轮美国法律咨询”。合同纠错、风险检测和修订建议使用不同判分方法。金融任务还要区分财报证据、同比计算、历史回测和模拟交易。

搜“不要美国团队”可排除相应发布方。用“最好能离线”调整排序，改成“必须离线”只保留确有离线路径的候选。遇到待核对条件时，先看证据和限制，再决定是否移除该条件。

“公开代码”检查代码是否可获取。“开源代码”还要求有可核对的仓库许可，目前识别 MIT、Apache 2.0、BSD 2 或 3 条款、GPL 2.0 或 3.0。使用数据、分发结果或商用前，请单独核实相应条款。

目录在浏览器里用词表和规则识别需求。没有识别出的细节请用筛选器复核，尤其要核对同一分区的许可、运行环境和预算。页面中的示例与回归检查只用来验证检索逻辑。

[座舱语音指令](https://zhangmin.name/benchmark-explorer/#item=mac-slu) · [实车语音唤醒](https://zhangmin.name/benchmark-explorer/#item=ivista-wake) · [网页精标](https://zhangmin.name/benchmark-explorer/#item=webmainbench) · [动态字段](https://zhangmin.name/benchmark-explorer/#item=scraping-bench) · [中文合同审查](https://zhangmin.name/benchmark-explorer/#item=zhifa-bench) · [量化策略回测](https://zhangmin.name/benchmark-explorer/#item=backtestbench)

## 确定能否自测或离线运行

打开“更多筛选”，查找使用资料、运行与判分、许可或预算。在条目内逐行核对题目、参考答案、判分程序、送评和结果。验证集有答案时可以自评，隐藏答案的测试集仍可能需要官方送评。

可自测的流程也可能依赖联网工具、模型裁判、容器或特定硬件。CPU 能运行判分器时，还要单独核对生成模型的算力。数据、代码和权重准备阶段也可能需要联网。

只需正式分数时，优先查看送评状态与对应版本。MMBench 的官方在线评测已关闭，历史榜和本地分区仍可分别查阅。本站提供导航与资料核对，不接收模型或代跑评测。

[C-Eval 分区](https://zhangmin.name/benchmark-explorer/#item=ceval) · [MMBench 在线与本地](https://zhangmin.name/benchmark-explorer/#item=mmbench)

## 逐项核对许可

数据许可适用于所列版本或分区。仓库许可仅描述对应仓库文件。另查原始文章、图片、音频、模型权重和外部服务条款。可下载、免费注册或使用开源代码都不能单独证明数据允许商用。

例如 SciFact 的原仓库分别说明声明标注、摘要库和代码的许可，托管数据卡另有标注。先确定实际使用的文件来源。看到“分项授权”或“数据许可未核实”时，打开所列出处，向权利人确认尚不明确的部分。

“允许商业评测（有条件）”仍需履行署名、保留许可等义务。仅有数据卡标注、版本冲突或缺少证明的记录无法满足这个硬条件。

[SciFact 许可差异](https://zhangmin.name/benchmark-explorer/#item=scifact) · [有仓库许可的条目](https://zhangmin.name/benchmark-explorer/#documented=repository) · [许可待核实的基准](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&license=unverified)

## 读懂费用和估算工作量

“工作量依据”注明题目数、图片数、对话回合或时长等单位。全库、测试分区与抽样规模有不同分母。只有来源明确披露收费、免费条件或费用样例时，才会出现费用记录。

在“数据许可、环境与费用”中展开“估算我的评测开销”。核对计量单位，选择币种，填写数量、重复次数与运行单价。改变单位后请重新填入数量和单价。判分费按同一单位填，一次性开销只加一次。选填项留空按零算。

假设试跑 100 题，每题运行 0.02 美元、判分 0.01 美元，重复 3 次，另加 5 美元环境开销，合计 14 美元。这是计算示例。单价由你提供，关闭详情或切换界面可能清空输入。

例如 GAOKAO-Bench 的人民币样例只包含第三方抽取的 143 条原始请求。费用按该行模型和请求数计算。核对计量单位、样本与模型后，再决定是否适合用来估算自己的任务。

预算上限只匹配币种与单位一致的已披露费用或明确上限。免费获取数据仅适用于“数据获取”。历史实验、估算、计费单位未披露和用户输入均不参与硬预算筛选，也不会自动换汇。

[查看报告判分示例](https://zhangmin.name/benchmark-explorer/#item=deepresearch-bench) · [查看工作量依据](https://zhangmin.name/benchmark-explorer/#documented=volume) · [查看公开费用依据](https://zhangmin.name/benchmark-explorer/#documented=price) · [查看人民币计费样例](https://zhangmin.name/benchmark-explorer/#item=gaokao-bench)

## 判断维护和采用证据

“固定分区”说明可以按给出的资料定位该分区。“待复核”可能涉及冲突、失效入口或过期计划。先看结论范围，再看专项复核日期与来源。原分发撤下或服务关闭只针对说明中的部分。

实质更新指影响题目、标注、评分协议或可运行性的变更。目录核对、模型报告和榜单上新有各自的日期。没有明确日期时显示未披露。试搜“近一年有实质更新”或“近一年采用记录”。“近期更新”按目录核对日往前一年计算，无法确认是否落在边界内的记录不计入。

输入模型、产品或机构名称，或在“更多筛选”中选择采用证据。厂商公开采用、第三方测过和正式送评分列。进入报告查看日期、版本和配置。单次公开报告不能证明长期使用，未核实也不等于没有人用过。

[待复核的基准](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&status=review) · [MATH 镜像核对](https://zhangmin.name/benchmark-explorer/#item=math) · [HaluEval 标注差异](https://zhangmin.name/benchmark-explorer/#item=halueval)

## 保存、对比和分享

点击书签收藏条目，或在有查询条件时点“保存筛选”。在“我的收藏”找回。收藏和筛选保存在当前浏览器，不会自动同步到其他设备。清理网站数据可能删除这些记录。

在详情点“加入对比”。选 2–4 项后打开底部对比栏，逐列看任务、局限、许可、成本、来源与采用证据。用“分享候选”复制链接，或用“导出 Markdown”下载独立文档。

链接可携带公开查询、筛选、版本提示和候选编号。接收者使用自己的界面语言，目录更新后请再次核对版本。一旦分享，收件者就能读到链接中的查询文字。请勿填写私密内容。

“变更订阅”在下次打开目录时比对当前浏览器记录，还可以通过全站 RSS 关注变更。要跨设备保留选型依据，建议另存导出文件。

[对比查证与多源搜集](https://zhangmin.name/benchmark-explorer/#compare=browsecomp-zh,widesearch&panel=compare) · [我的收藏](https://zhangmin.name/benchmark-explorer/#tab=saved)

## 理解指数、榜单与平台

基准定义任务和计分方法，套件收集多项任务。指数按特定方法汇总子项，榜单展示某种配置下的成绩。平台可以维护或托管这些内容。

在指数详情查看组成、权重、版本和复现缺口。支持版本对比的条目可以选两期检查变化。原始榜单请核对分母、裁判、采样次数和工具预算。WideSearch 的整表成功率与单元格 F1 衡量不同结果。

[AA Search Index](https://zhangmin.name/benchmark-explorer/#item=aa-search) · [WideSearch 相关榜单](https://zhangmin.name/benchmark-explorer/#item=widesearch&panel=boards)

## 零结果、链接故障与纠错

完全匹配为零时，先看系统识别的条件。核对拼写和所选类型，尝试一次只移除一个可协商条件。推荐的相近项会说明缺口。若硬条件不能放宽，保留零结果。

外部站点可能要求登录、申请或特定网络条件。遇到失效链接时，先查其他来源。点击条目内的纠错入口，填写版本、问题和一手出处。下载 JSON 只会保存到本机，需自行在 GitHub 核对并提交。请勿上传题库或凭证。

[浏览基准与套件](https://zhangmin.name/benchmark-explorer/#tab=bench)

---

# Benchmark Explorer · User guide

Start from a task and find a benchmark you can use.

[Open catalog](https://zhangmin.name/benchmark-explorer/) · [Online guide](https://zhangmin.name/benchmark-explorer/help.html)

1. **Describe what you will score**　Enter a task, language and requirements. Check the chips under the search bar and remove incorrect conditions.

2. **Check the split and requirements**　Review inputs, outputs and limitations. Check labels, licenses, setup and costs. Follow source links to verify details.

3. **Keep a shortlist you can explain**　Compare 2–4 entries, including maintenance and reported use. Share a link or export Markdown with sources.

[Offline Chinese reranking](https://zhangmin.name/benchmark-explorer/#q=Offline%20Chinese%20reranking) · Check T2Reranking inputs and offline use

[Summarizing U.S. government reports](https://zhangmin.name/benchmark-explorer/#q=Summarizing%20U.S.%20government%20reports) · Find GovReport in LongBench

[Tongyi DeepResearch](https://zhangmin.name/benchmark-explorer/#q=Tongyi%20DeepResearch) · Find reported use by a model team

## Make your first selection

Start with your inputs and desired output. If you already have candidate passages, try “Offline Chinese reranking”. Open T2Reranking and confirm you can supply candidates and relevance labels.

If you only have queries and the top ten links, label each result for relevance first. “Try fixed-corpus reranking” uses the benchmark’s own labeled candidates and keeps your query and other filters. Choose “Back to original request” to review what is missing.

Try “Can AI fix a bug in an existing repo?” Check the repository snapshot, issue, patch, regression tests and environment. Function completion scores alone cannot tell you whether a model can repair a project.

For multi-step fact finding, try BrowseComp-ZH. For lists assembled from many sources, inspect WideSearch and choose whole-table or cell scoring. Follow links from each entry to the data, code, paper or board.

[T2Reranking](https://zhangmin.name/benchmark-explorer/#item=t2reranking) · [BrowseComp-ZH](https://zhangmin.name/benchmark-explorer/#item=browsecomp-zh) · [WideSearch](https://zhangmin.name/benchmark-explorer/#item=widesearch)

## Separate publisher, language and setting

Publisher region follows the credited team. Language describes the task. Task region records the local knowledge, institutions or web in scope. Changing the interface language keeps your query and candidates.

For U.S. government report summarization, search by setting or task. GovReport uses U.S. material. Its LongBench suite was published by a team in China. Requiring a U.S. publisher can exclude this match.

Multiple regions or languages in one group normally match any selected value. Different groups must all match. “Both” requires Chinese and English splits. Selected access, runtime and material requirements must hold together. Inspect the matching usage path.

Use Topics to browse China, the U.S. and other regions. Press / to focus search, ? for the quick guide and Esc to close a dialog. On mobile, use the top-right menu.

[China](https://zhangmin.name/benchmark-explorer/#topic=CN) · [United States](https://zhangmin.name/benchmark-explorer/#topic=US) · [GovReport](https://zhangmin.name/benchmark-explorer/#item=govreport)

## Find a task in your own words

Start with the output, then add constraints. Try “Extract article text from Chinese web pages. Must work offline, preferably with public code.” Offline limits the results. Code changes their order. Remove or restore chips to correct an interpretation.

For a cockpit, choose transcription, voice intent, control or driver monitoring. Try AISHELL-5 for in-car speech, MAC-SLU for multiple commands, and CAR-bench for simulated actions. IVISTA measures wake rate and time in a physical vehicle. To verify actual window movement, look for physical actuation records.

For web pages, start with the input. Try “Web Fetch success rate” for live URLs or “ReadPage remove ads and keep the article” for saved HTML. Check annotation languages for formulas, tables and code blocks. Only three annotated WebMainBench pages contain tables, formulas and separate code blocks together. All three are English. Try “tables and formulas on the same Chinese page”. Two tasks in the scraping-bench core set check dynamic fields.

For law, specify jurisdiction and language. Try “Chinese contract risk detection” or “multi-turn US legal consultations”. Clause correction and risk review use different grading methods. In finance, separate filing evidence, growth calculations, backtesting and simulated trades.

Try “no US teams” to exclude a publisher region. “Offline if possible” affects the order. “Must run offline” requires a documented path. For unverified requirements, read the evidence before relaxing a constraint.

“Public code” checks availability. “Open-source code” also checks the repository license against MIT, Apache 2.0, BSD 2- or 3-Clause and GPL 2.0 or 3.0. Check data terms, redistribution rights and commercial permissions separately.

The browser matches phrases and rules locally. Check the filter chips for missed details, especially terms, runtime and budgets for the same split. Examples and regression checks evaluate catalog search only.

[Cockpit speech](https://zhangmin.name/benchmark-explorer/#item=mac-slu) · [Vehicle wake-word tests](https://zhangmin.name/benchmark-explorer/#item=ivista-wake) · [HTML annotations](https://zhangmin.name/benchmark-explorer/#item=webmainbench) · [Dynamic fields](https://zhangmin.name/benchmark-explorer/#item=scraping-bench) · [Chinese contracts](https://zhangmin.name/benchmark-explorer/#item=zhifa-bench) · [Backtesting](https://zhangmin.name/benchmark-explorer/#item=backtestbench)

## Check self-evaluation and offline access

Open Filters to find documentation, runtime, grading, licensing and budget options. Check questions, references, scoring code, submissions and results by split. A labeled validation set can support self-evaluation while a hidden test still requires official scoring.

Self-evaluation can require web tools, model judges, containers or specific hardware. If a scorer runs on CPU, still check inference hardware. Setup may require downloading data, code or weights.

For official scores, check submission status and the matching version first. MMBench closed online scoring. Historical results and local splits have separate entries. This directory offers guidance and links without accepting models or running evaluations.

[C-Eval splits](https://zhangmin.name/benchmark-explorer/#item=ceval) · [MMBench online and local](https://zhangmin.name/benchmark-explorer/#item=mmbench)

## Check licensing by component

Data terms apply to the stated release or split. Repository terms describe the linked repository files. Check source media, weights and external services separately. Downloads, free registration or open-source code alone do not establish commercial rights to data.

SciFact lists separate terms for claim annotations, abstracts and code, while a hosted card has a different declaration. Identify your files first. For mixed or unknown terms, open the source and confirm permission with the rights holder.

Conditional commercial use can carry attribution and notice obligations. A card tag alone, conflicting versions or missing evidence cannot satisfy this filter.

[SciFact terms](https://zhangmin.name/benchmark-explorer/#item=scifact) · [Repository terms](https://zhangmin.name/benchmark-explorer/#documented=repository) · [Unverified data terms](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&license=unverified)

## Read cost evidence and plan a run

Workload records give counts such as questions, images, episodes or hours. The full corpus, test split and sample can differ. A price appears only when a source documents a charge, a free condition or a cost example.

Expand “Estimate my evaluation cost” under licensing, runtime and costs. Check the unit and currency, then enter quantity, repetitions and rates. Re-enter quantity and rates after changing units. Enter grading in the same unit. The one-time cost is added once, regardless of repetition count. Blank optional amounts count as zero.

For example, 100 questions × 3 repetitions × (USD 0.02 to run + USD 0.01 to grade) + USD 5 setup totals USD 14. These are illustrative rates. Closing details or changing the interface can clear your inputs.

For example, the GAOKAO-Bench cost in CNY covers 143 original requests sampled by a third party. Check the model, units and sample before applying a rate to your workload.

Spending limits require a documented charge or ceiling in the same unit and currency. Free data applies to access alone. Historical runs, estimates, unspecified units and user entries do not qualify. There is no exchange-rate conversion.

[Report grading example](https://zhangmin.name/benchmark-explorer/#item=deepresearch-bench) · [Documented workload](https://zhangmin.name/benchmark-explorer/#documented=volume) · [Cost sources](https://zhangmin.name/benchmark-explorer/#documented=price) · [See a CNY example](https://zhangmin.name/benchmark-explorer/#item=gaokao-bench)

## Interpret maintenance and reported use

A fixed split can be pinned from the linked material. Review flags can indicate conflicts, broken links or overdue plans. Check the scope, inspection date and sources. Distribution withdrawal or service retirement applies only to the stated component.

A revision changes questions, annotations, the protocol or runnability. Try “updated in the past year” or “evaluation reports from the past year”. Recent revisions use a one-year window ending at the catalog date. Imprecise dates that could straddle the boundary are excluded. Catalog checks, model reports and board updates carry separate dates. Missing dates remain undisclosed.

Search for a model, product or organization, or use the Evidence filter. Vendor evaluations, third-party coverage and submissions are distinct. Open the report for its date, version and setup. One report does not establish continued use. Missing evidence leaves use unknown.

[Pending review](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&status=review) · [MATH mirrors](https://zhangmin.name/benchmark-explorer/#item=math) · [HaluEval labels](https://zhangmin.name/benchmark-explorer/#item=halueval)

## Save, compare and share

Bookmark an entry or choose Save view with a query or filters applied. Reopen it in Saved. Bookmarks and views are local to this browser. Clearing site data can remove them.

Choose Compare in details. With 2–4 entries, open the bottom tray to inspect tasks, limits, terms, costs, sources and evidence. Use Share list to copy a link or Export Markdown to download a standalone document.

Links can include public query text, filters, version references and candidate IDs. Recipients use their own interface language. Check versions after catalog updates. Anyone with the link can read the query text, so omit sensitive details.

Following checks local snapshots when you reopen the catalog. The catalog RSS feed covers published changes. Save an export to preserve your selection rationale across devices.

[Compare fact finding and list building](https://zhangmin.name/benchmark-explorer/#compare=browsecomp-zh,widesearch&panel=compare) · [Saved](https://zhangmin.name/benchmark-explorer/#tab=saved)

## Understand indexes, boards and platforms

A benchmark defines a task and scoring method. A suite groups tasks. An index aggregates components using a defined method. A board shows results under a specific setup. A platform may host or maintain any of them.

Inspect components, weights, versions and reproduction gaps on the index page. Where available, compare two editions. Check denominators, judges, trials and tool budgets on source boards. WideSearch whole-table success and cell F1 measure different outcomes.

[AA Search Index](https://zhangmin.name/benchmark-explorer/#item=aa-search) · [WideSearch boards](https://zhangmin.name/benchmark-explorer/#item=widesearch&panel=boards)

## No matches, broken links and corrections

When there are no exact matches, check the interpreted chips, spelling and selected type. Remove one negotiable condition at a time. Nearby entries explain gaps. Keep the empty result when requirements cannot change.

External resources can require sign-in, approval or network access. Check alternative sources if a link fails. Open Corrections, state the version and problem and add a primary source. Downloading JSON only saves it locally. Review and submit it on GitHub yourself. Omit datasets and credentials.

[Explore benchmarks](https://zhangmin.name/benchmark-explorer/#tab=bench)
