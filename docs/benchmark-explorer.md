# Benchmark Explorer

[全球 AI 评测导航](https://zhangmin.name/benchmark-explorer/) 使用 [public/benchmark-explorer](../public/benchmark-explorer/) 中的原生 ES 模块，不依赖后端检索、外部字体或在线模型服务。网站首页和其他页面的导航从 `src/data/sites.json` 生成。

## 内容维护

- 在 `search.js`、`global.js`、`fields.js` 或 `ecosystem.js` 中添加条目。只录入可以公开分发的元数据、说明与来源。源模块会原样公开。
- 以 `id` 标识条目。独立子任务可用 `parent` 指向套件。不同协议及指数版本单独记录，`parts` 只引用已确认的成分。未公开权重留空。未核实的地区保留空数组。
- 中文和英文共用原名、数据与证据。摘要、输入输出、指标、局限与运行条件使用双语文本对。发布地按机构，场景按具体语料，分区使用 `partitions` 表示语言间的开放差异。检查题目、答案、判分依赖与送评状态后再标记可自测范围。
- 只为实质变化填写 `updated`、`change` 和 `links.update`。日期精度跟随来源。成绩提交与更新不回填成基准更新。维护状态没有依据时保留 `unknown`。
- `adoption.js` 收录了 [模型基准图谱](../public/panoramas/model-benchmark-atlas/records.json) 中选用的历史厂商报告。其余采用证据挂在对应条目。核实模型名称、版本、评测者、公开日期和来源，使用 `vendor` 或 `third` 分开计数。历史证据只能说明当时的公开评测。
- `catalog.js` 管理受控词表、匹配、偏好与筛选。`app.js` 管理展示和 URL 片段。收藏、个人界面语言、保存的筛选只留在当前浏览器。用户可主动复制公开候选清单。纠错和推荐经 GitHub Issues 提交，人工复核来源后再更新条目。
- 页头地球使用 [Natural Earth 1:110m 陆地数据](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/) 生成，作为装饰，不表示覆盖密度。

## 验证

从仓库根目录运行 `npm run check`。目录用例在 [scripts/benchmark-explorer.test.mjs](../scripts/benchmark-explorer.test.mjs)。新增或改动全站导航后，先运行 `npm run build` 更新关联页面，再运行 `npm run check` 并核对变更。使用浏览器检查中文与英文查询、空结果、跨语言分享、榜单口径、历史状态和手机排版。

## 2026-12-15 公开目录扩充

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
