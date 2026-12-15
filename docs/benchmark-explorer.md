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
