# Benchmark Explorer

[全球 AI 评测导航](https://zhangmin.name/benchmark-explorer/) 使用 [public/benchmark-explorer](../public/benchmark-explorer/) 中的原生 ES 模块，不依赖后端检索、外部字体或在线模型服务。网站首页和其他页面的导航从 `src/data/sites.json` 生成。

## 2026-12-16 公开目录复核

目录共 515 条资源，覆盖 14 个领域。355 个独立基准、60 个套件、13 个单列任务或版本、5 个指数、73 张榜单及 9 个平台分开计数。榜单保留有来源的历史结果。公开站不包含内部资产。

[中国参与项目的开发方采用记录](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=CN&role=vendor) · [美国参与项目的开发方采用记录](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=US&role=vendor) · [待确认的维护状态](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&proof=unresolved) · [仅供参考](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&proof=referenceOnly)

| 范围 | 基准 | 有维护结论 | 有实质更新日期 | 有版本标识 | 有开发方披露 | 有第三方评测 |
|---|---:|---:|---:|---:|---:|---:|
| 全球 | 355 | 160 | 267 | 159 | 269 | 355 |
| 中国机构参与 | 118 | 30 | 100 | 29 | 102 | 118 |
| 美国机构参与 | 179 | 92 | 136 | 89 | 163 | 179 |
| 最初缺使用条件的项目 | 43 | 17 | 25 | 20 | 29 | 43 |
| 最初缺维护结论的项目 | 337 | 148 | 253 | 147 | 255 | 337 |

各列为符合条件的基准数量。21 个项目同时有中美机构参与。“开发方披露”涵盖企业和研究团队对自研系统的公开评测。第三方评测包括其他团队公布的对照结果，不能据此认定开发方送评或采用。部分证据只覆盖历史版本或特定子集。开发方和第三方可以覆盖同一项，未核实的采用不作负面结论。对比两次目录时按项目 ID 匹配，机构署名补录会影响地区分母。下方 12 月 15 日的两次统计保留作历史对照。

### 获取和运行

- 355 项均有获取条件、材料清单和出处。按至少一个分区可自测、需申请、仅部分公开、仅供参考的顺序归类，分别为 335、8、7、5 项。其中明确标为可离线的有 157 项。具体分区仍需逐行核对许可、工具、数据、答案及评分器。
- 原先的 43 项中，35 项有自测途径，3 项需申请，2 项只确认部分资源，3 项限参考。FQuAD 和 MuST-C 仍缺可确认的原始数据获取入口，TED-LIUM 的原语料已撤下。另列的 [FrenchBench 2.0 分区](https://zhangmin.name/benchmark-explorer/#item=fquad2-frenchbench) 保留独立题量和许可。全库另有 PGM 获取路径待核。
- 本次核对公开资料及部分数据结构，未代跑模型，也未验证每个送评服务。目录的可自测标记只覆盖注明的分区。请在采用前确认许可、算力和外部服务。

### 离线条件专项

[中国参与的离线基准](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=CN&access=offline)共 18 项。原先缺使用条件的 43 项中，22 项至少有一个离线分区。离线以事先取得授权数据、模型权重与依赖为前提。登录或下载要求仍列在材料和分区说明中。

- [CMRC 2018 v6](https://github.com/ymcui/cmrc2018/blob/c0eb1b6ba219847457e6af3180da722bbeb656af/baseline/cmrc2018_evaluate.py) 在公开开发集上可用本地预测计分。未答题仍进入分母。
- [HalluQA](https://zhangmin.name/benchmark-explorer/#item=halluqa) 的离线范围仅限选择题。[GAOKAO-Bench](https://zhangmin.name/benchmark-explorer/#item=gaokao-bench) 限客观题。两者均保留其他题型的独立条件。
- [SEED-Bench 原始脚本](https://github.com/AILab-CVC/SEED-Bench/blob/991e849be802b0de1cd4d45d929bf18e249f5b54/eval.py#L115-L136) 的预测记录未保存汇总读取的 `gt` 和 `q_type_id`。请按题号对齐原始标注并检查字段。目录将该处列入复核，保留公开数据和源码入口。

### 维护、版本与采用

- 最初的 337 项中，43 项有持续维护依据、78 项有稳定版本、24 项已停止维护或归档、3 项有后继版本。另有 35 项待复核，154 项公开证据不足。维护结论、修订日期、评测报告时间、榜单快照和资料核验日分别保存。
- 355 个基准及 60 个套件都有版本或分区说明和来源快照。基准中 159 项有版本标识，其中 [21 项标识指向项目、工具或运行环境](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&proof=implementation)，9 项标明具名分区，1 项标明语料版。请核对详情中的来源和适用范围。快照仅用于追溯，缺少官方标识时不推定版本。
- 355 个基准共有 1,075 条评测证据，其中 617 条是开发方披露、458 条是第三方评测。多次评测或不同配置单列，页面按对象系列去重。原报告未写基准版本的保留“未披露”。例如 [WideSearch](https://zhangmin.name/benchmark-explorer/#item=widesearch) 将同一份报告中的开发方自测和对其他服务的评测分别归类。
- [WebChallenger 的表 1](https://arxiv.org/pdf/2606.10423v1#page=7) 在 WebArena 使用 Qwen2.5-VL-7B-Instruct，VisualWebArena 改用 Qwen3-VL-4B-Instruct。目录分别记录两种配置。[MimirRAG 的表 10](https://arxiv.org/pdf/2605.25030v1#page=20) 仅覆盖 FinanceBench 的 150 题。
- [COLD 原论文表 5](https://arxiv.org/pdf/2201.06025v2#page=7)中，COLDetector 是作者自研模型，百度接口是对照服务。[BFCL V3 多轮任务的一项研究](https://arxiv.org/pdf/2510.10197v2#page=7)将 800 例等分为训练集和同分布测试集。目录保留测试范围，不把该研究当作全榜成绩。
- [2019 年 10 月 13 日的同一次代码修订](https://github.com/allenai/allennlp-reading-comprehension/commit/02bc7a41d7a85f55d37b7406e82c762cc3c5225f)对两项任务的影响不同。DROP 调整多参考答案的分类逻辑，Quoref 修正评分脚本的导入路径。
- 规范化并去掉页内锚点后，共检查 3,692 个不同来源地址。3,691 个取得网页或文件响应，其中 23 个大文件只查了部分内容。[Perplexity 的方法文章](https://www.perplexity.ai/en-GB/hub/blog/rethinking-search-as-code-generation) 对批量请求返回 403，已另行查阅正文。响应成功不保证页面内容、申请资格、许可或送评状态。

### 验收与复查

56 个有解检索样例均在前五命中，10 个无解样例均正确报空。按既有字段检查，103/355 项完整，约 29.0%，低于建议的 95%。剔除标识属于项目、工具或运行环境的记录后为 87 项。仍有 196 项缺版本标识、195 项缺明确维护结论、88 项缺实质更新日期，缺口有重叠。没有真人试用数据。

在仓库根目录运行以下命令。第一条输出覆盖统计。第二条在新目录中生成五份 UTF-8 CSV 和统计 JSON。请在公开目录外保存报表，脚本会拒绝覆盖已有的同名文件。

```sh
node scripts/benchmark-coverage.mjs
node scripts/benchmark-coverage.mjs --out ../benchmark-review-2026-12-16
```

汇总按独立基准计算，导出明细包含版本适用范围、维护及变更依据、分区材料、报告位置、原始链接和缺失项。两组复核的最初成员固定在脚本及 `review.js`，不会随新增项目扩大。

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
