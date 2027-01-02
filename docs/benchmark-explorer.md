# Benchmark Explorer

[全球 AI 评测导航](https://zhangmin.name/benchmark-explorer/) 使用 [public/benchmark-explorer](../public/benchmark-explorer/) 中的原生 ES 模块，不依赖后端检索、外部字体或在线模型服务。网站首页和其他页面的导航从 `src/data/sites.json` 生成。

## 从使用指引开始

[打开帮助页](https://zhangmin.name/benchmark-explorer/help.html) · [中英文使用手册](benchmark-help.md) · [中国费用样例](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=CN&documented=price) · [美国运行说明](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=US&documented=runtime)

首页点“使用指引”或按 `?`，可试用中文离线重排、美国政府报告摘要和按采用方反查。完整帮助支持搜索、切换语言、复制章节链接、下载 Markdown 和打印为 PDF。从详情进入许可或费用章节后，可以返回原来的筛选和候选。费用估算器仅在当前页面计算，不保存单价。

## 发布版的加载与更新

[目录打包脚本](../scripts/benchmark-build.mjs)在网站构建末尾生成带内容指纹的静态文件，目录首次打开使用启动程序、应用、证据表、样式和地球插图共五份资源。帮助页另外加载自己的样式与脚本。入口 HTML 保持重新验证，原始资料、模块与下载地址保持可用。启动程序独立于证据表，搜索框可提前输入。输入法确认选词后才更新查询，下载失败时可保留地址中的查询、筛选和对比清单并重试。未编辑的版本详情链接保持原样。自动化检查使用 `#q[data-ready]` 等待首批结果，避免把输入框可用的时间当成目录就绪的时间。

## 每个基准的独立页面

[页面生成脚本](../scripts/benchmark-pages.mjs)在网站构建末尾为每个基准、套件、分项和指数各写中英文两个静态页，地址是 `/benchmark-explorer/<id>/` 和 `/benchmark-explorer/en/<id>/`。内容全部取自目录数据并保留原始链接，页面不需要脚本。榜单和平台的说明很短，只在 Explorer 里显示。原有的 `#item=<id>` 链接照常打开详情弹窗，弹窗里有“独立页面”入口。

- [条目目录](https://zhangmin.name/benchmark-explorer/all/)和[英文目录](https://zhangmin.name/benchmark-explorer/en/)只列提交给搜索引擎的条目。
- 搜索引擎会把大量内容单薄的生成页当成垃圾页面，所以只有资料充分的条目进入 sitemap，其余页面可以访问和分享，但带 `noindex`。门槛是 `LIMITS`：首批名单 `FIRST` 里的条目至少有 300 字整理说明，其他条目至少有 600 字说明、3 份可核对的评测报告，并做过版本、勘误或复测核对。
- 看到收录和点击数据后，调低 `LIMITS` 就能扩大范围。再运行 `npm run sync:panoramas` 更新 sitemap，和改动一起提交。
- 条目的 `id` 就是网址，上线后不要改名。
- 基准对比页写在 [benchmark-comparisons.mjs](../scripts/benchmark-comparisons.mjs)，和条目页共用模板，地址是 `/benchmark-explorer/<slug>/` 和 `/benchmark-explorer/en/<slug>/`。发布机构、语言、判分和许可取自条目，其余每格自带来源，找不到资料时直接写明。相关条目页和条目目录会自动链接过去。重新核对后更新 `comparedOn`。

## 2027-01-02 补充智能体、编程和检索基准

共 597 条公开记录，含 407 个独立基准、64 个套件、30 个单列任务或版本、5 个指数、82 个榜单与结果入口、9 个平台。中国机构参与的独立基准 139 个，美国机构参与的 202 个。

- 新增 13 项：SWE-bench Pro、OSWorld 2.1、MCP-Atlas、LiveMCPBench、Toolathlon、DeepSWE、AutomationBench、Agents' Last Exam、LiveBrowseComp、BrowseComp-Plus、SealQA、FutureX 和 RTEB。数据在 [agentic.js](../public/benchmark-explorer/agentic.js)。
- Terminal-Bench 4.1 和 BFCL V4 单列为新版本，原条目继续记录 2.1 和 V3。τ²-bench 标出现名，C-Eval 标出官方 README 的矛盾说法。对旧条目的改动在同一文件的 `revisions` 里。
- 审查结论写明由谁做、抽了多少题、是人工还是模型判断。抽样结果不能当成全集比例。
- 新增 10 个基准对比页。“能分辨的最小差距”是估算，假设写在表格下方。
- 2026-12-18 的两份清单是当时的存档，不含本次新增和改动的条目。

## 2026-12-18 核对具体文件、评分方法与实车动作

[核对本地文件](https://zhangmin.name/benchmark-explorer/help#files) · [从实车测试追到具体动作](https://zhangmin.name/benchmark-explorer/help#controls) · [动态网页成对复测](benchmark-fixtures.md) · [复核清单](../public/benchmark-explorer/followup-20261218.csv)

共 582 条公开记录，含 395 个独立基准、63 个套件、28 个单列任务或版本、5 个指数、82 个榜单与结果入口、9 个平台。结果入口中有 6 份静态实测报告和一份车主记录，页面分开标注。下表以独立基准为单位，联合发布的项目在两国分别计入，全球去重。

| 发布团队 | 基准 | 数据条款或上游说明 | 用途条件明确 | 许可未核实 | 维护待复核 | 实质变更日期 | 文件校验值 | 指标或判分规则代码 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 全球 | 395 | 371 | 129 | 24 | 36 | 299 | 345 | 136 |
| 中国参与 | 136 | 127 | 40 | 9 | 14 | 113 | 128 | 50 |
| 美国参与 | 194 | 186 | 67 | 8 | 18 | 152 | 179 | 73 |

本轮重查上次未定的 37 项维护和 23 项许可，涉及 58 个独立基准。[NorQuAD](https://zhangmin.name/benchmark-explorer/#item=norquad) 的发布方测试分区可锁定，已逐题比对 472 组上下文、问题与答案位置。原 JSON 中的重复标识仍须留意。其余 36 项维护、原 23 项许可继续保留待核实原因。新增 Mercedes-Benz 工具测试也缺少独立题集授权依据。明确用途的 129 项中包括仅供研究、商用需另获许可和允许有条件商业评测的不同分区。许可与各项运行条件须在同一条使用路径上核对。

### 怎样核对复测材料

1. 从[版本与复测说明](../public/benchmark-explorer/releases-20261218.csv)确认手中的版本对应题集、方法、工具还是分区。191 个基准有具名标识，其中 106 个标识对应题集版本。文件提交号另存。
2. 在使用指引中选取本地文件或粘贴完整 SHA-256。浏览器本地反查只对比已收录记录，不保存文件名或输入。普通搜索框会写入链接，适用于公开摘要和至少 12 位的公开前缀。
3. 在详情下载 JSON，或检查[全部 882 条文件记录](../public/benchmark-explorer/checksums-20261218.csv)，含 345 个独立基准和一个单列分项。874 条系读取文件后重算，另 8 条标明发布方 Git LFS 依据。相同字节可能有多个不同路径。
4. [查看同时有输入、标注与判分代码摘要的基准](https://zhangmin.name/benchmark-explorer/#tab=bench&reproducibility=inputs&reproducibility=answers&reproducibility=scoring)。158 个基准有评分相关的代码位置。指标计算和规则判定纳入筛选。只负责汇总或解析模型裁判输出的片段另列。文件一致后仍要检查覆盖范围、环境、裁判配置与运行开销。

### 两个选型例子

- 要检查车机听懂指令后是否真的调节了车窗与空调，可读 [ICT-300](https://zhangmin.name/benchmark-explorer/#item=ict300-voice) 的分项表与原始车型报告。对照 [Euro NCAP](https://zhangmin.name/benchmark-explorer/#item=euro-ncap-controls) 时请区分语音试验与手动操作。模拟工具调用和车主反馈各有独立入口。本站没有自行开展实车试验。
- 要检查 Web Fetch 对动态字段的支持，先比较[页面挂载和水合](https://zhangmin.name/benchmark-explorer/#item=scraping-hydration)前后的字段，再看 [Thunderbit 本地目录](https://zhangmin.name/benchmark-explorer/#item=thunderbit-dynamic)的可见商品卡与接口字段。保留[本次运行记录](../public/benchmark-explorer/render-20261218.json)，仅代表所列测试页面与条件。

当前 395 项有运行方式与工作量资料，246 项有仓库条款，38 项有费用依据。采用来源按开发方披露 704 条、第三方评测 509 条及送评 6 条分别记录。下方各日期的规模与缺口保留当时口径。

## 2026-12-17 实车执行、动态网页和本轮复核

[分项方法、来源与复跑步骤](benchmark-protocols.md) · [实车车控执行](https://zhangmin.name/benchmark-explorer/#tab=bench&q=实车车控执行) · [动态网页解析](https://zhangmin.name/benchmark-explorer/#tab=bench&q=复杂动态网页解析) · [下载双语复核清单](https://zhangmin.name/benchmark-explorer/help.html#recheck)

共 564 条公开记录，含 390 个独立基准、62 个套件、25 个单列任务或版本、5 个指数、73 张榜单、9 个平台。此次新增 IVISTA、C-ICAP 两个套件及 11 个分项，原唤醒试验保留编号并移入 IVISTA。新增 3 个网页基准。LexBench 的 100 个动态任务按相同主档收录，可按站点、行号、任务编号或 v5 变更范围查看。

| 发布团队 | 独立基准 | 数据条款或上游说明 | 数据许可未核实 | 维护待复核 | 仓库条款 | 费用依据 | 有离线路径 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 全球去重 | 390 | 367 | 23 | 37 | 243 | 38 | 173 |
| 中国参与 | 134 | 125 | 9 | 14 | 89 | 13 | 24 |
| 美国参与 | 193 | 185 | 8 | 18 | 131 | 24 | 108 |

全部 390 个主档有运行条件与工作量依据。维护结论中 251 项为固定范围、55 项有实质维护、35 项已归档、12 项已被替代。其余 37 项列明未决原因。1,209 条评测关系中，开发方披露 703 条、第三方评测 500 条、送评 6 条。严格字段完整性为 125/390，未知字段按缺失计。下一节及更早章节的数据仅代表对应批次的历史记录。

## 2026-12-17 前一轮全领域口语检索与专项补录

[检索示例、分领域回归与 33 项原始资料](benchmark-discovery.md) · [使用帮助](https://zhangmin.name/benchmark-explorer/help.html#scenarios)

当时共 548 条公开记录。独立基准 388 个、套件 60 个、单列任务或版本 13 个、指数 5 个、榜单 73 张、平台 9 个。新增的 33 个独立基准覆盖汽车座舱、网页读取、法律、金融、文本翻译、引用核验与过度拒答。在“基准与套件”下分别试搜[汽车座舱](https://zhangmin.name/benchmark-explorer/#tab=bench&q=汽车座舱)、[网页解析](https://zhangmin.name/benchmark-explorer/#tab=bench&q=网页解析)、[法律](https://zhangmin.name/benchmark-explorer/#tab=bench&q=法律)、[金融](https://zhangmin.name/benchmark-explorer/#tab=bench&q=金融)。

| 发布团队 | 独立基准 | 运行及工作量 | 数据条款或上游说明 | 许可待核实 | 仓库条款 | 费用依据 | 有离线路径 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 全球 | 388 | 388 | 283 | 105 | 240 | 38 | 172 |
| 中国 | 134 | 134 | 94 | 40 | 88 | 13 | 24 |
| 美国 | 192 | 192 | 149 | 43 | 130 | 24 | 108 |

联合项目按任一参与发布地可查，全球按主档去重。状态为固定版本 248 项、持续维护 53 项、待复核 40 项、已归档 35 项、已被替代 12 项。1,208 条评测记录中，703 条为开发方披露，499 条为第三方评测，6 条为正式送评。独立基准严格字段检查为 124/388，日期、版本及法域等缺口详见复核记录。以下各轮保留当时的统计。

## 2026-12-17 仓库修复与结果排序

- 试搜“我想看 AI 能不能修复已有仓库里的 bug”或“Could an assistant resolve a reported issue in an existing codebase?”。仓库、故障和修复动作可以按不同顺序出现，条目名称、许可和环境约束继续生效。
- “只有中文查询和前十个网址，没打过相关性分，想断网比较搜索排序。”会提示缺少逐条相关性标注。已标注但要直接给自有网址打分时，另行说明目录的适用范围。点击“改看固定语料重排”后，候选使用各自的固定数据，原查询和其他条件仍保留。点击“返回原需求”可恢复原视图。
- [固定验收样例](benchmark-acceptance.md)增加两组中英问题，现有 58 个有解样例和 12 个无解样例。检索使用本地规则，不向外部服务传递查询。本次只更新检索和选择流程，目录快照日期不变。

## 2026-12-16 使用资料与维护复核

| 按发布机构统计 | 独立基准 | 数据条款或来源方声明 | 数据许可待核实 | 仓库许可 | 运行与工作量均有依据 | 费用依据 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 全球 | 355 | 263 | 92 | 218 | 355 | 37 |
| 中国参与 | 118 | 85 | 33 | 77 | 118 | 13 |
| 美国参与 | 179 | 140 | 39 | 121 | 179 | 23 |
| 此次补录名单 | 175 | 116 | 59 | 96 | 175 | 9 |

- 上一轮有 180 个独立基准附使用资料。此次补充其余 175 项，并回查旧记录。含套件和单列任务后共有 392 条资源、462 条分区或配置说明。21 个中美联合项目在两行中都会出现，全球仅计一次。
- 263 项包括数据卡标注、分项限制和需核对的上游权利。[92 项待核实记录](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&license=unverified)列出查阅位置和要进一步确认的内容。可按[仓库许可](https://zhangmin.name/benchmark-explorer/#documented=repository)另查软件的使用条件。数据与仓库任一类有资料的主档共 327 项。例如 [AppWorld 受保护部分](https://github.com/StonyBrookNLP/appworld/blob/42b5bcf3cd334fee33f0c37c02070a9f5807add5/README.md#L1604-L1618)对公开再分发有加密要求。
- [37 项费用依据](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&documented=price)中，29 项含历史记录，2 项为项目估算，6 项仅明确数据可免费取得。其余 318 项缺少可归属到计价单位与币种的公开金额。这些条目可以用题量、任务数或 GPU 小时自填单价。判分、重复次数、环境和一次性费用须按所用配置计算。
- [40 项维护复核](../public/benchmark-explorer/inspections.js)均有双语说明、日期与证据。可锁定的范围包括 [WebWalkerQA 的 main 文件](https://huggingface.co/datasets/callanwu/WebWalkerQA/blob/c7ab3329a2a4a35ca569fdca369b61a3d1787e5b/data/main-00000-of-00001.jsonl)、[MATH 的指定镜像分区](https://huggingface.co/datasets/EleutherAI/hendrycks_math/tree/21a5633873b6a120296cce3e2df9d5550074f4a3)和 [FinanceBench 的 150 题公开快照](https://github.com/patronus-ai/financebench/blob/cc39aeb4afdf33909ee1412188bf89035950c2eb/data/financebench_open_source.jsonl)。[MMBench](https://mmbench.opencompass.org.cn/leaderboard)仅在线评测与对应榜单关闭，[VGGSound](https://www.robots.ox.ac.uk/~vgg/data/vggsound/)仅原下载渠道撤下。另 [35 项仍待复核](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&status=review)，其中中国参与 12 项、美国参与 17 项。
- 复核日期仅描述此次检查。网页内容变动、文件差异、引用和榜单更新各自记录。原来源未明确实质更新时保留未披露。

### 如何核对候选

- 输入“LongBench 美国政府报告摘要”可直接定位 GovReport。输入“HumanEval 仓库修复”显示 0 项。输入明确型号时，目录保留产品、厂商角色和任务要求。可通过“通义 DeepResearch 用过哪些中文评测”检查开发方报告，切换界面、分享和导出会保留证据范围。
- 从国家专题进入使用资料，或打开“更多筛选”设定许可、运行环境和预算。运行要求须同时满足。只知道评分器可用 CPU 时，保留 CPU 推理为未核实。估算和实测历史仅供参考。8 条费用中 4 条只确认特定数据的零费用获取或申请条件，另 4 条是局部费用估算或历史观测，尚无可用于保证整次评测费用的报价。
- 预算要求相同的币种、计费单位和边界。零费用需要单独依据。缺少证据时显示完全匹配 0 项，并列出仍需核对的候选。无效的共享筛选值保留为待核对条件。手动移除条件后才能扩大范围。
- [DeepResearch Bench II 原始任务文件](https://github.com/imlrz/DeepResearch-Bench-II/blob/ca2d511449646318535fd88c00790f4e85f18a7f/tasks_and_rubrics.jsonl)中 129 题标为 CC BY，另有 1 题 CC0、2 题 CC BY-NC。按[项目的排除说明](https://github.com/imlrz/DeepResearch-Bench-II/blob/ca2d511449646318535fd88c00790f4e85f18a7f/README.md)再剔除 112 和 114 后，CC BY 与 CC0 子集共 128 题，中文 66 题、英文 62 题。请单独报告这个子集的成绩。

### 指数与期次

[Artificial Analysis 的历史方法](https://artificialanalysis.ai/methodology/intelligence-benchmarking#version-history)整理成 15 个记录，包括合并披露的 v1.0–1.3。[SuperCLUE](https://www.superclueai.com/generalpage)记录 20 个期次的可见栏目。各自可以任意选两期、交换方向、分享及导出。与权重同时显示适用范围和裁判条件。相同标题不保证题目或协议一致，资料不全时保留待核实状态。只有一份方法记录的指数仅展示已有版本。

本机订阅会比较历史成分、权重和方法记录。只改使用资料的核验日不会引发使用条件提醒。浏览器保存和公开 RSS 分开，站点不收集订阅人身份。

## 2026-12-16 公开目录累计复核

目录共 515 条资源，覆盖 14 个领域。355 个独立基准、60 个套件、13 个单列任务或版本、5 个指数、73 张榜单及 9 个平台分开计数。榜单保留有来源的历史结果。公开站不包含内部资产。

[中国参与项目的开发方采用记录](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=CN&role=vendor) · [美国参与项目的开发方采用记录](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=US&role=vendor) · [待确认的维护状态](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&proof=unresolved) · [仅供参考](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&proof=referenceOnly)

| 范围 | 基准 | 有维护结论 | 有实质更新日期 | 有版本标识 | 有开发方披露 | 有第三方评测 |
|---|---:|---:|---:|---:|---:|---:|
| 全球 | 355 | 320 | 269 | 163 | 310 | 355 |
| 中国机构参与 | 118 | 106 | 100 | 29 | 112 | 118 |
| 美国机构参与 | 179 | 162 | 139 | 92 | 171 | 179 |
| 最初缺使用条件的项目 | 43 | 39 | 25 | 20 | 34 | 43 |
| 最初缺维护结论的项目 | 337 | 304 | 255 | 151 | 296 | 337 |
| 前轮维护名单 | 189 | 156 | 138 | 31 | 185 | 189 |
| 前轮中国机构参与 | 85 | 74 | 69 | 11 | 83 | 85 |
| 前轮美国机构参与 | 86 | 69 | 62 | 11 | 84 | 86 |

**“有维护结论”包含有范围限定的判断。** 例如，“固定分区”表示可以核对指定的评测对象和范围，项目后续是否持续维护仍需另查。只关心使用风险时可查看[待复核条目](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&proof=unresolved)。前轮 189 项中有 18 项同时涉及中美机构，按任一国家可找到，全球只计一次。

各列为符合条件的基准数量。21 个项目同时有中美机构参与。“开发方披露”涵盖企业和研究团队对自研系统的公开评测。第三方评测包括其他团队公布的对照结果，不能据此认定开发方送评或采用。部分证据只覆盖历史版本或特定子集。开发方和第三方可以覆盖同一项，未核实的采用不作负面结论。对比两次目录时按项目 ID 匹配，机构署名补录会影响地区分母。下方 12 月 15 日的两次统计保留作历史对照。

### 获取和运行

- 355 项均有获取条件、材料清单和出处。按至少一个分区可自测、需申请、仅部分公开、仅供参考的顺序归类，分别为 335、7、7、6 项。其中明确标为可离线的有 158 项。具体分区仍需逐行核对许可、工具、数据、答案及评分器。
- 原先的 43 项中，35 项有自测途径，3 项需申请，1 项只确认部分资源，4 项限参考。限制原因在各自详情列出。原 43 项里还有 FQuAD 的原始分发待核实，TED-LIUM 和 VoxCeleb 的原语料已经撤下。另列的 [FrenchBench 2.0 分区](https://zhangmin.name/benchmark-explorer/#item=fquad2-frenchbench) 保留独立题量和许可。全库另有 [PGM](https://zhangmin.name/benchmark-explorer/#item=pgm) 获取路径待核，未计入上述 43 项。
- [FQuAD 论文第 9 页](https://aclanthology.org/2020.findings-emnlp.107.pdf#page=9)记录了 1.0 训练集、1.1 开发集曾公开。[CATIE 发布说明](https://huggingface.co/datasets/CATIE-AQ/frenchQA)明确限制了原题再分发。未确认当下有效的原版公开下载或申请方式。不能以其他评测使用了这些题推断今天仍可下载。
- [2025 年研究的脚注](https://aclanthology.org/2025.acl-long.157.pdf#page=1)和 [2026 年研究第 5 页](https://aclanthology.org/2026.acl-long.80.pdf#page=5)指出 MuST-C 原语音停止分发，后者说明涉及许可。这个结论只指原分发。独立追加译文是否单独可得、项目是否仍在维护均待核实。
- 本次核对公开资料及部分数据结构，未代跑模型，也未验证每个送评服务。目录的可自测标记只覆盖注明的分区。请在采用前确认许可、算力和外部服务。

### 离线条件专项

[中国参与的离线基准](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=CN&access=offline)共 18 项。原先缺使用条件的 43 项中，23 项至少有一个离线分区。离线以事先取得授权数据、模型权重与依赖为前提。登录或下载要求仍列在材料和分区说明中。

- [CMRC 2018 v6](https://github.com/ymcui/cmrc2018/blob/c0eb1b6ba219847457e6af3180da722bbeb656af/baseline/cmrc2018_evaluate.py) 在公开开发集上可用本地预测计分。未答题仍进入分母。
- [HalluQA](https://zhangmin.name/benchmark-explorer/#item=halluqa) 的离线范围仅限选择题。[GAOKAO-Bench](https://zhangmin.name/benchmark-explorer/#item=gaokao-bench) 限客观题。两者均保留其他题型的独立条件。
- [SEED-Bench 原始脚本](https://github.com/AILab-CVC/SEED-Bench/blob/991e849be802b0de1cd4d45d929bf18e249f5b54/eval.py#L115-L136) 的预测记录未保存汇总读取的 `gt` 和 `q_type_id`。请按题号对齐原始标注并检查字段。目录将该处列入复核，保留公开数据和源码入口。

### 维护、版本与采用

- 最初的 337 项中，44 项有维护依据、221 项有稳定版本或可锁定的范围、31 项在所述范围内停止维护或归档、8 项有后继版本，另有 33 项待复核。全库共 35 项待复核。维护结论、修订日期、评测报告时间、榜单快照和资料核验日分别保存。
- 355 个基准及 60 个套件都有版本或分区说明和来源快照。基准中 163 项有版本标识，其中 [21 项标识指向项目、工具或运行环境](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&proof=implementation)，9 项标明具名分区，1 项标明语料版。请核对详情中的来源和适用范围。快照仅用于追溯，缺少官方标识时不推定版本。
- 355 个基准共有 1,167 条评测证据，含开发方披露 698 条、第三方评测 463 条和官方送评 6 条。多次评测或不同配置单列，页面按对象系列去重。原报告未写基准版本的保留“未披露”。例如 [WideSearch](https://zhangmin.name/benchmark-explorer/#item=widesearch) 将同一份报告中的开发方自测和对其他服务的评测分别归类。
- [WebChallenger 的表 1](https://arxiv.org/pdf/2606.10423v1#page=7) 在 WebArena 使用 Qwen2.5-VL-7B-Instruct，VisualWebArena 改用 Qwen3-VL-4B-Instruct。目录分别记录两种配置。[MimirRAG 的表 10](https://arxiv.org/pdf/2605.25030v1#page=20) 仅覆盖 FinanceBench 的 150 题。
- [COLD 原论文表 5](https://arxiv.org/pdf/2201.06025v2#page=7)中，COLDetector 是作者自研模型，百度接口是对照服务。[BFCL V3 多轮任务的一项研究](https://arxiv.org/pdf/2510.10197v2#page=7)将 800 例等分为训练集和同分布测试集。目录保留测试范围，不把该研究当作全榜成绩。
- [2019 年 10 月 13 日的同一次代码修订](https://github.com/allenai/allennlp-reading-comprehension/commit/02bc7a41d7a85f55d37b7406e82c762cc3c5225f)对两项任务的影响不同。DROP 调整多参考答案的分类逻辑，Quoref 修正评分脚本的导入路径。
- 规范化并去掉页内锚点后，共检查 3,978 个不同来源地址。3,977 个取得网页或文件响应，其中 23 个大文件只查了部分内容。[Perplexity 的方法文章](https://www.perplexity.ai/en-GB/hub/blog/rethinking-search-as-code-generation) 对批量请求返回 403，已另行查阅正文。响应成功不保证页面内容、申请资格、许可或送评状态。

### 前轮 189 项的最新判断

| 当前结果 | 项数 | 适用范围 |
|---|---:|---|
| 可锁定特定范围 | 143 | 100 个分区、17 个任务、12 个版本、5 套协议、5 份数据、3 组赛题、1 个工具版本。使用时请保存文件、快照与运行配置。 |
| 归档、入口撤下或服务停止 | 7 | DROP 评分器，VizWiz 在线评测，Oxford5k、Paris6k、VoxCeleb 原分发，DAVIS 独立赛和 TED-LIUM 的 Open ASR 测项。 |
| 已有后继 | 5 | CC-OCR、Video-MME、VideoVista、We-Math 和 LogiQA 原版。后继项目的成绩不能直接回填。 |
| 获取渠道有维护 | 1 | [DexArt](https://github.com/Kami-code/dexart-release/commit/d6ab75e1a0b81384d1ac918cbfd4d97b1f230149) 更换失效的模拟资产地址。 |
| 待复核 | 33 | 证据冲突、数据异常、服务或分发状态仍待核实。详情给出具体限制和出处。 |

- [We-Math 题号修订](https://github.com/We-Math/We-Math/commit/89a15bd19e47a75221eda6b389be2eed77530854)涉及 660 条记录，独立于后续 VLMEvalKit 支持。[MathQA 文件修订](https://github.com/math-QA/math-qa.github.io/commit/11edac12c0f27cf176400732a0b6cfed2f9e2d69)涉及测试题和公式。25 个项目另记[工具与服务时间线](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&proof=tools)。
- [VizWiz-VQA 公告](https://vizwiz.org/tasks-and-datasets/vqa/)说明评测服务已弃用，并公开了本地评分材料。[MLE-bench 公告](https://github.com/openai/mle-bench/blob/3f3a50b15ed3a7362562dd3153bae373dde8f4d5/README.md#L5-L6)说明暂停榜单收件。已公布的评测仍可查阅。
- [GeoQA 表 3](https://arxiv.org/pdf/2105.14517v3#page=7)、[UniGeo 表 2](https://arxiv.org/pdf/2212.02746v1#page=7)和 [FinQA 初版表 2](https://arxiv.org/pdf/2109.00122v1#page=7)分别区分开发团队的自研方法与对照模型。[ETH3D 记录 779](https://www.eth3d.net/result_details?id=779)单独列出提交人、创建日期与编辑日期。

### 验收与复查

56 个有解检索样例均在前五命中，10 个无解样例均正确报空。按既有字段检查，124/355 项完整，约 34.9%，低于建议的 95%。剔除标识属于项目、工具或运行环境的记录后为 104 项。仍有 192 项缺版本标识、35 项缺明确维护结论、86 项缺实质更新日期，缺口有重叠。没有真人试用数据。

在仓库根目录运行以下命令。第一条输出覆盖统计。第二条在新目录中生成 UTF-8 CSV 和统计 JSON。该轮共 14 份 CSV，含此次 175 项补录、40 项维护复核、35 项未决、92 项许可待核实、37 项费用依据与前两轮固定名单。请在公开目录外保存报表，脚本会拒绝覆盖已有的同名文件。

```sh
node scripts/benchmark-coverage.mjs
node scripts/benchmark-coverage.mjs --out ../benchmark-review-2026-12-16
```

汇总按独立基准计算，导出明细包含版本适用范围、维护及变更依据、分区材料、报告位置、原始链接和缺失项。初始及本轮名单固定在脚本及 `review.js`，不会随新增项目扩大。

### 复查原始文件

[文件核验脚本](../scripts/benchmark-sources.py) 使用 Python 3.9 以上版本和 curl，默认只在临时目录读取公开文件。输出是记录数、差异和每个来源的 SHA-256。IllusionBench 只读取图像压缩包的末尾 400,000 字节以核对中央目录，哈希也只覆盖这个字节范围。仅比较文件名，没有检查图像像素。脚本不上传数据，不运行模型。

```sh
python3 scripts/benchmark-sources.py followbench we-math mathqa
python3 scripts/benchmark-sources.py > ../benchmark-files.json
python3 scripts/benchmark-sources.py --usage > ../benchmark-usage.json
```

默认检查 21 组文件事实，涉及 63 个文件或字节范围，包括 HaluEval 重号、SEED-Bench 复合键、FinanceBench 跨来源答案、PIAF 版本分布及 SWE-bench 逐实例费用。数据、文件结构或传输方式改变时，先查看失败位置，复查来源后再更新断言。

`--usage` 单独执行，需要 Node.js。1,695 条去重引用中有一部分指向同一文件的不同段落。脚本检查 910 份固定版本文件和 521 个行号范围，并输出对应哈希。未采用固定文件格式的链接另列。LFS 指针只校验文件标识，另下载原件完成内容检查。链接通畅和语义核实分开记录。此次复核中 5 个 Zenodo 原页面返回 403，相关记录另附 DataCite DOI 元数据。元数据能确认条目和权利声明，不能证明文件此刻可下载。

### 独立复算工作量与费用

以下为可选的较大文件核对。使用独立 Python 环境安装 `pyarrow`。按各原站条款获取所需文件并存放在网站仓库以外。不需要运行模型。

- `--parquet` 仅读取 RepoBench Python 和 Java 共 10 个分片的末尾元数据，分别为 23,561 行与 26,123 行。
- `--mmt-dir` 使用 [MMT-Bench 验证文件](https://huggingface.co/datasets/OpenGVLab/MMT-Bench/tree/2255d3a7b250ae6d87383dbb9ab0d6416432ece7)中的 `MMT-Bench_VAL.tsv` 和 `MMT-Bench_VAL_MI.tsv`。按 TSV 引号规则读取多行字段。两者的 3,127 个题号及答案相同，460 个问题文本有差异。
- `--chinese-costs` 使用 [RobustRouteBench 的中文测试文件](https://huggingface.co/datasets/SinapisAI/RobustRouteBench/blob/dfcbd4a7959d8b6d2b244cd991af958f2d5c7d9a/data/chinese/test-00000-of-00001.parquet)。从 5,900 条中限定 3,900 条原始标准请求，按模型 ID 对齐 [cost_cny](https://huggingface.co/datasets/SinapisAI/RobustRouteBench/blob/dfcbd4a7959d8b6d2b244cd991af958f2d5c7d9a/README.md#L85-L106)。核对 16 个与本站资源对应的来源组，只保留 DeepSeek V4 Flash 的汇总金额和分母。未纳入改写请求、缺少任务对应关系的英文大类，以及使用固定代理价的多模态部分。
- `--routerbench` 对 [RouterBench 历史文件](https://huggingface.co/datasets/withmartian/routerbench/blob/784021482c3f320c6619ed4b3bb3b41a21424fcb/routerbench_0shot.pkl)先校验固定大小和 SHA-256，再用 `pickletools.genops` 静态读取任务标识与价格列。绝不反序列化第三方对象。按 `gpt-3.5-turbo-1106|total_cost` 复算 6 组记录。金额是[论文附录的估算口径](https://arxiv.org/pdf/2403.12031v2#page=13)，配置和样本仅指该文件。

```sh
python3 scripts/benchmark-sources.py --parquet
python3 scripts/benchmark-sources.py --mmt-dir ../evidence/mmt
python3 scripts/benchmark-sources.py --chinese-costs ../evidence/chinese/test-00000-of-00001.parquet
python3 scripts/benchmark-sources.py --routerbench ../evidence/routerbench_0shot.pkl
```

更新帮助时编辑 `guide.js`，运行 `node scripts/benchmark-help.mjs` 生成中英手册，再用 `node scripts/benchmark-help.mjs --check` 检查一致性。

## 内容维护

- 在 `search.js`、`global.js`、`fields.js` 或 `ecosystem.js` 中添加条目。只录入可以公开分发的元数据、说明与来源。源模块会原样公开。
- 以 `id` 标识条目。独立子任务可用 `parent` 指向套件。不同协议及指数版本单独记录，`parts` 只引用已确认的成分。未公开权重留空。未核实的地区保留空数组。
- 中文和英文共用原名、数据与证据。摘要、输入输出、指标、局限与运行条件使用双语文本对。发布地按机构，场景按具体语料，分区使用 `partitions` 表示语言间的开放差异。检查题目、答案、判分依赖与送评状态后再标记可自测范围。
- 只为实质变化填写 `updated`、`change` 和 `links.update`。日期精度跟随来源。成绩提交与更新不回填成基准更新。维护状态没有依据时保留 `unknown`。
- `adoption.js` 收录了 [模型基准图谱](https://zhangmin.name/panoramas/model-benchmark-atlas/records.json) 中选用的历史厂商报告。其余采用证据挂在对应条目。核实模型名称、版本、评测者、公开日期和来源，使用 `vendor` 或 `third` 分开计数。历史证据只能说明当时的公开评测。
- `catalog.js` 管理受控词表、匹配、偏好与筛选。`app.js` 管理展示和 URL 片段。收藏、个人界面语言、保存的筛选只留在当前浏览器。用户可主动复制公开候选清单。纠错和推荐经 GitHub Issues 提交，人工复核来源后再更新条目。
- 页头地球使用 [Natural Earth 1:110m 陆地数据](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/) 生成，作为装饰，不表示覆盖密度。

## 验证

从仓库根目录运行 `npm run check`。目录用例在 [scripts/benchmark-explorer.test.mjs](../scripts/benchmark-explorer.test.mjs)。新增或改动全站导航后，先运行 `npm run build` 更新关联页面，再运行 `npm run check` 并核对变更。使用浏览器检查中文与英文查询、空结果、跨语言分享、榜单口径、历史状态和手机排版。

## 历史记录 · 2026-12-15 公开目录扩充

[中国专题](https://zhangmin.name/benchmark-explorer/#topic=CN) 与 [美国专题](https://zhangmin.name/benchmark-explorer/#topic=US) 共用全球目录。页面从同一份数据计算各类型与地域数字。专题里的“本土场景”按任务覆盖统计，其他分类按机构署名统计。联合研究按已核对的机构分属多个地区。

| 范围 | 独立基准 | 套件 | 单列子任务、版本、译本 | 榜单 | 指数 | 平台 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 全球 | 355 | 60 | 9 | 67 | 5 | 9 |
| 中国机构参与 | 118 | 25 | 4 | 26 | 2 | 4 |
| 美国机构参与 | 176 | 20 | 4 | 36 | 3 | 3 |

- 独立基准覆盖 14 个领域，包含有明确任务与评价协议的评测数据集。355 个基准中有 21 个含中美双方署名。详情和对比提供原始入口。目录只维护元数据，榜单包括原站保留的静态成绩表和历史快照。
- `china.js`、`america.js`、`world.js` 是三批来源不同的项目，发布地区取决于每条的 `country`。`boards.js` 增补 55 张榜，`more-adoption.js` 增补 38 条报告。`recordKind` 将子任务、译本与同项目的其他版本单列。即使参与多国，仍须全站只建一份主档。
- 论文首发日期 `paperDate` 来自预印本首次公开提交，`released` 表示有发布依据的项目日期，`updated` 只标记会影响使用或结果的修订。单独的榜单快照只改变榜单记录。以 [GAIA](https://huggingface.co/datasets/gaia-benchmark/GAIA) 的格式变更和 [MOT17](https://motchallenge.net/results/MOT17/) 的归档为例。
- 本次对 505 条资源的入口和采用证据按地址去除页内锚点，核对 934 个不同地址。HTTP 成功只能说明能获取网页或文件响应，动态页面、数据许可、送评与完整运行需另行核查。依据 [SEED-Bench 论文](https://arxiv.org/pdf/2307.16125#page=9) 保留历史结果，在线榜待复核。
- 355 个独立基准中，43 个的获取条件尚待确认，337 个没有足够依据判断维护状态，52 个收录了厂商或第三方的评测记录。缺少记录不代表停更或没有采用者。可自测限定在资料说明允许的分区，未代跑验证。
- 回归用例检查去重、原名召回、每条来源与双语字段、分区限制、地区交集、归档入口和采用出处。扩容后按组首屏展示 24 项，继续展开和跨语切换保留查询条件。

## 历史记录 · 2026-12-15 公开目录再复核

上节的初次扩容数字保留为对照。复核结果在 `review.js` 中按独立项目 ID 关联。纠错通过 `community.js` 在最后合并。日期、范围和角色需回查相应来源。

| 复核范围 | 基准 | 有实质更新日期 | 有评测证据 | 有厂商公开记录 | 有第三方记录 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 全球 | 355 | 174 | 318 | 122 | 294 |
| 中国参与 | 118 | 80 | 118 | 42 | 115 |
| 美国参与 | 176 | 64 | 175 | 74 | 160 |

- 43 个使用条件缺失项均有取得说明和原始出处。39 个补入明确方式，ChLogic、FQuAD、MuST-C 和 TED-LIUM 3 暂未核实完整的当前官方获取路径。分区细节覆盖 109 条资源，见 `availability.js` 和 `split-access.js`。只有同一行明确开放的材料才计入组合筛选。下载条件、依赖、送评和测试结果需分别确认。
- 337 个维护空白项中，37 个有持续维护依据，18 个为稳定版本，22 个停止维护或归档，2 个有后继版本，27 个存在需要进一步复核的风险，231 个仍缺少可靠信号。保留依据及不确定性。全体 355 个项目累计有 299 条厂商披露、302 条第三方评测记录。报告数与界面按系列去重的计数分别计算。
- [C-Eval 官方数据卡](https://huggingface.co/datasets/ceval/ceval-exam) 已在 2025 年 7 月 27 日明确公开完整测试集。核对全部 52 个测试分区的答案值统计，共 12,342 题。正式提交服务状态单列待复核。
- `organizations.js` 按署名、项目说明和评测来源建立可核对的发布、维护、托管与评测关系。维护角色本身不能证明当前仍在更新。`editions.js` 记录 36 个公开指数版本、区间或快照。版本链接按实际组成反查。组成披露不完整时仅显示原始摘要，空缺权重不参与推断。
- 订阅按本地存储的快照比较版本、获取方式、评测记录和指数组成。全站公开 [RSS](https://zhangmin.name/benchmark-explorer/updates.xml) 在发布时生成。覆盖分析可选收藏、对比或当前结果，按任务、领域、语言和地区等维度比较。均不读取内部数据。

[提报、审核、巡检和生成 RSS](benchmark-editor.md) · [自动检索与人工试用统计](benchmark-acceptance.md)

固定检索样例有解 56 项均在前五命中，无解 10 项均报空。严格要求版本、维护、实质更新、场景地等字段全部有确证时，仅 3/355 满足，低于建议的 95%。完整性检查按此结果报告，未知项不计入达标。未组织真人试用。
