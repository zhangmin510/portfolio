# Benchmark Explorer 试用验收

在网站仓库根目录运行。脚本仅读取本地公开目录和指定试用文件，结果写到标准输出。请把试用文件和报告保存在网站目录之外。

```sh
node scripts/benchmark-acceptance.mjs --summary
node scripts/benchmark-acceptance.mjs > /tmp/benchmark-report.json
node scripts/benchmark-acceptance.mjs --tasks > /tmp/benchmark-tasks.json
node scripts/benchmark-acceptance.mjs --trials /path/to/trials.json > /tmp/trial-report.json
node scripts/benchmark-acceptance.mjs --check --summary
node_modules/.bin/vitest run scripts/benchmark-acceptance.test.mjs
```

默认输出 JSON，包含汇总、分组、每道题的前五名和候选集合、逐项字段缺口与试用失败原因。`--summary` 只看汇总。`--check` 在有分母的指标低于建议目标时返回非零退出码。分母为零时比率与达标判定均为 null，无试用数据时无法判定两分钟选型表现。

版本字段检查具名标识。 `node scripts/benchmark-coverage.mjs` 另外输出 `versionScope` 统计及不计项目、工具或环境标识的 `excludingImplementation`。两个结果都不验证题目和评分器能否完整复现。详见[目录复核说明](benchmark-explorer.md)。

## 中英文自然语言检索

2026-12-18 共 496 条中英文开发验收样例。404 条有解查询均在前五项命中至少一个可接受结果，92 条无解查询均保留原有硬条件。严格字段完整性 132/395（33.42%），未达到 95% 的建议目标。缺具名版本 204 项，缺最近实质更新依据 96 项，缺口可以重叠。人工计时试用尚未进行，两分钟指标没有分母。

另用 `node_modules/.bin/vitest run scripts/benchmark-{fieldwork,releases}.test.mjs` 检查语音、手动与模拟分界，网页加载条件、同一版本的材料组合、许可、哈希来源以及评分代码定位。`node scripts/benchmark-release-report.mjs --check` 校对三份增量 CSV。

2026-12-17 保留已有的 70 条检索样例，再为 14 个评测领域增加 123 对中英文口语需求。当批有解 292 条，无解 24 条。每种语言各有 146 条有解和 12 条无解。每条有解问法都有明确的可接受结果。无解检查要求零条完全匹配，用户主动放宽后出现的替代项另测。样例及修改前后的分领域结果见[检索复核记录](benchmark-discovery.md)。

单独运行 `node_modules/.bin/vitest run scripts/benchmark-{language,boundaries,specialties,requirements}.test.mjs` 检查语序、排除条件、偏好、跨分区约束和替代路径。这些开发回归样例已经用于调试。它们不能估计自然人群的选型成功率。

- `repo-natural` 检查修复已有仓库里的 bug。优先核对能否定位真实仓库、故障描述及测试补丁。代码补全、故障报告摘要、缺陷检测是不同任务。
- `links-natural` 使用缺少相关性标注的中文查询和前十个网址。即使有固定语料，也应保留原条件并显示完全匹配 0 项。只在用户主动选择后展示固定语料，并保留查询、筛选和排序。分享链接中的 `alternative=rerank` 仅用于这类明确选择的替代视图。
- 两组例子都应在中英文界面交叉输入。测试切换语言、手机布局、刷新、分享和返回原需求。更换查询会退出替代视图。人工试用时请参与者自行表述，保留第一次输入。

## 筛选、反查和指数回归

以下自动测试独立于场景命中率和人工试用统计。

```sh
node_modules/.bin/vitest run scripts/benchmark-conditions.test.mjs scripts/benchmark-actors.test.mjs scripts/benchmark-editions.test.mjs
```

- 核对名称和任务冲突、明确型号、发布方与评测方、第三方记录及同一证据内的匹配。所有公开名称均与语言条件组合测试。
- 核对数据许可范围、评分和推理依赖、设备组合、分区授权、费用边界与币种。带预算的无解查询需保留原条件，手动移除后才能计入候选。
- 在同一指数内遍历 AA 的 15 条和 SuperCLUE 的 20 条记录，验证 295 对组合与 590 个有方向的比较。核对交换、缺失权重、证据及中英文导出。此项只检验目录所记录的差异，不验证官方成绩。

## 组织人工试用

1. 用 `--tasks` 导出无答案任务单。安排不同地区的参与者使用中英文界面，交叉分配两种查询语言。记录实际使用的界面语言。地区由参与者自报。
2. 从读题开始计时。请参与者找到一个满足条件的基准，解释选择理由并找到数据、代码、申请或结果入口。观察员记录秒数、最终选择和两个判定。超时和中途放弃都保留，没有选中时用 null，未完成的环节填 false。
3. 每次试用一行对象，合并成 UTF-8 JSON 数组。不要包含姓名、邮箱、私有资源或凭证。下表是格式说明，不含真实试用成绩。

| 字段 | 取值 |
|---|---|
| caseId | 任务单中的完整 ID，例如 repo-en |
| userRegion | 参与者所在地，两位大写地区码 |
| uiLanguage | zh 或 en |
| seconds | 有解题的实际用时，非负数，允许小数 |
| selectedId | 有解题所选条目的公开目录 ID 或 null |
| reasonAccepted | 有解题是否说清任务和使用条件，由观察员判定，布尔值 |
| foundNext | 有解题是否找到适用入口，布尔值 |
| reportedNoMatch | 无解题是否明确识别无完全匹配且未偷换条件，布尔值，替代前四个有解题字段 |

有解题要求不超过 120 秒、选中预设候选、理由成立且找到入口，四者同时满足计一次成功，建议目标 80%。无解题单列，目标全部通过。失败记录中的 # 后为原数组从 1 起的序号。格式不合要求会报错，避免悄悄缩小分母。

## 解释自动报告

- `search.topFive` 调用网站同一目录检索函数，限定基准与套件。前五名中命中任一候选即通过，建议目标 90%。`search.noMatch` 要求完全匹配总数为零，建议目标 100%。这两项用于固定样例回归，不能推算真实访客成功率，也无法验证页面上的替代说明。
- 任务来自方案场景及跨领域公开目录，候选 ID 独立列在 `scripts/benchmark-acceptance-cases.mjs`。正式试用前请领域评审冻结可接受集合、硬条件和目录版本。新增数据可能使原无解题变成有解题。应复查任务与来源，保留旧版结果。
- `fields` 遍历去重基准主档。要求双语摘要、发布机构和地区、任务语言或明确非语言任务、场景地、使用方式及双语条件、版本、已判定的维护状态及双语出处说明、带依据的实质更新、具名且有证据的采用或第三方评测、来源和核验日全部具备。建议目标 95%。这是一项严格的已知值检查。未核实、待复核和缺证据均算缺口。缺采用证据不表示无人使用。
- `fields.unknown` 按字段列未知数、分母、比例和样例，`missingById` 可定位单条缺口。核验日沿用界面标明的目录核对日，单独列出具备逐条核验日期的数量 `individualReviews`。脚本检查结构和证据入口，来源是否准确仍需人工核对。
- 每项的 `groups` 按用户地区、界面语言、查询语言、任务语言、发布地、场景地、领域和访问方式给出分母、比率与最多四个失败例。任务分组来自题设条件，any 表示未限制。自动检索没有真实用户地区和界面语言，用 n/a 标识。字段报告按主档实际属性分组，缺值为 unknown。跨国或多标签主档各组分别计一次，全局只计一次，各组分母不能相加还原总数。
