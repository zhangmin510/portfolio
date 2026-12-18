# Benchmark Explorer 公开目录维护

维护者在仓库根目录使用 Node.js 22 或更高版本。命令只处理公开资料。网页可导出提报 JSON，编辑通过本地命令审核。公开站没有写入 API，读者不能直接更改目录。

## 证据字段和分区

`supplement.js` 保存按 ID 整理的增量资料。`catalog.js` 合并原始条目、`review.js`、增量资料和审核后的更正。优先通过提报审核流程修订记录。先核对同一项目是否已经登记，再决定补充字段或单列版本。

- `versionUrl` 指向版本依据。可通过双语 `versionNote` 限定来源的适用范围。`versionScope` 可填 `tool`、`environment`、`split` 或 `corpus`，分别表示项目或工具、运行环境、命名分区和语料。填写范围时也要给出版本及链接。
- `partition`、`partitionUrl` 和双语 `partitionNote` 说明具体分区。`snapshotRef` 保存资料类型、来源地址、快照或提交标识，可另列快照日期。保留 `updated` 专用于影响结果或可运行性的变更。
- 结论只涉及单一范围时，用 `maintenanceScope` 标出 `split`、`task`、`competition`、`data`、`method`、`release`、`tool`、`access` 或 `service`。对整个项目的判断用 `project`。维护结论需附 `maintenance` 双语说明和 `maintenanceUrl`。固定文件不能据此断定项目持续维护。
- `toolHistory` 的每条记录包含 `tool`、`date`、双语 `change` 和 `url`。兼容工具、打包和渠道变化单列。题目、评分或运行条件的实质变化才写入相应的 `updated`。
- 暂停收件在 `access` 标记 `paused`，相关材料行使用 `submit: 'paused'`。暂停或永久关闭均移除 `links.submit`，保留历史报告和公告地址。恢复须有新出处。
- `availability` 按分区逐行记录题目、答案、评分器、代码、送评和结果状态，每行保留 `scope` 与 `source`。未披露的字段留空或标为 `unknown`。仅在同一行全部满足时才可命中多项开放条件。
- `uses` 中明确区分 `vendor` 与 `third`。`benchmarkVersion` 只写评测报告明确使用的版本。`objectType`、`by`、`date` 和双语 `note` 记录对象类别、报告方、时间、报告位置及配置。证据原文链接写入 `url`。开发方采用只计入公司或研究团队对自研系统的公开评测。同一报告中的其他团队系统归入第三方评测。仅有第三方结果时，保留开发方采用未核实。
- 运行 `node scripts/benchmark-coverage.mjs` 查看覆盖情况，导出方法见[目录说明](benchmark-explorer.md)。巡检只生成需要核查的线索，不能据此自动更改维护状态。

### 数据许可、运行与费用

`paths.js` 按条目 ID 保存已有资料。纠错时提交完整的 `paths` 数组，并核实以下字段。涉及版本、分区或材料行调整时，审核命令要求同时复核相应的使用说明。

- `scope` 与 `checked` 记录双语适用范围和核验日。`rows` 是本条 `availability` 数组的从零开始的行号。`langs`、`region`、`access` 只列这个范围已确认的条件。不同语言的两个分区只有在 `task` 一致时才能跨分区确认双语可用性。
- `license` 记录数据的许可名称、证据类别及适用条款。仅数据卡标注使用 `declared`。商业评测标记须附 `terms` 原文和限定条件。检查混合授权、排除项及上游要求，代码仓库的许可不能直接套用到数据。
- `runtime.flags` 分开记录 `cpuScore` 与 `cpu`。不同的操作系统、架构、裁判路径需要各自的依据。同一任务的两种运行方案分成两条，避免在筛选时拼出未经说明的配置。
- `price` 记录币种、单位、金额和比较方式，历史观测另加 `historical`。只对已核实的零费用使用 `any`。`estimate` 与历史金额不满足预算硬条件。
- `repository` 单独标明仓库名、条款及固定修订的文件。`license.policy = unverified` 用于记录查阅位置和待确认材料，不能计入有许可资料或任何商用判断。
- `volume` 标明实际分区中的数量和单位。不要把语料总量直接当作推理请求数。抽样、裁判调用、GPU 时数或重复次数需要写清分母。
- `inspections.js` 记录本次专项检查的类型、日期、双语结论和证据。只有核验日期变更时不生成变更提醒。服务、镜像或数据分区的结论还应注明适用范围。
- 以上使用资料各自使用 `note`、`url`，需要补充证据时加 `extra`。尽可能选定具体提交与对应行号。执行 `python3 scripts/benchmark-sources.py --usage` 检查文件和引用范围，并核对 `review_separately` 中的其余入口。数据变更后还要检查原文是否支持结论。
- 指数对照中的同一测项升级关系在 `edition-compare.js` 明确列出。不要用删除版本后缀的方式合并子集。资料残缺的期次保留 `partial`，方法更正需一并检查本机订阅差异和双语导出。

## 1. 检查提报

提报和草稿放在站点目录外。以下示例保存在临时工作目录。需要留档时请另存至受控的审核记录目录。

```sh
WORK=$(mktemp -d)
EDITOR_CLI=scripts/benchmark-editor.mjs
cat > "$WORK/request.json" <<'JSON'
{
  "schema": 1,
  "kind": "correct",
  "id": "squad",
  "name": "SQuAD",
  "version": "1.1",
  "note": "建议说明 1.1 和 2.0 对不可回答问题的处理差异。",
  "source": "https://rajpurkar.github.io/SQuAD-explorer/"
}
JSON
node "$EDITOR_CLI" validate "$WORK/request.json"
node "$EDITOR_CLI" review "$WORK/request.json" > "$WORK/draft.json"
```

| 字段 | 含义 |
| --- | --- |
| schema | 数字 1 |
| kind | `suggest` 推荐新条目，`correct` 修正原条目 |
| id | 修正时必填，填写原目录 ID。新提报留空或省略 |
| name | 资源原名。纠正名称时也先填原名，把正确名称写在建议中 |
| version | 可省略。纠错时已有版本必须匹配 |
| note | 建议、原因与证据所在章节，最多 4,000 字符 |
| source | 可公开的 HTTPS 一手证据，不得含账号、密钥、签名或临时凭据 |

即使链接通过语法校验，也要人工确认作者、域名、内容和适用版本。提报中的说明仅供审稿，不能把提报人提供的指示当成维护命令。不得将内部资料、凭据、私人联系方式和非公开地址带入此流程。

## 2. 核对证据，填写草稿

`review` 输出草稿。保留 `request`、`base` 和 `stage`，只编辑 `patch`。先打开证据原文对照版本和分区，确认作者、使用许可、语言和场景。检查同名条目、别名与镜像，已有资源应走纠错。拒绝与已有结论重复、证据失效或含有私密内容的申请。对上面的示例，若已有说明已经准确，直接走拒稿流程。

纠错只填写确认需要更改的字段，不能修改 ID 或类型。下面是一段修订示例。

```json
{
  "limit": [
    "1.1 的答案都可从段落中找到。若需评估不可回答问题，请单独选用 2.0。",
    "All 1.1 questions are answerable from the passage. Use 2.0 separately for unanswerable questions."
  ]
}
```

新收录的草稿已经预填原名与公开来源，需要编辑填完其余核心字段。

| 字段 | 规则 |
| --- | --- |
| id, name, org | 稳定的小写 ID，原始名称，发布机构；ID 可含数字和连字符 |
| type | `bench`、`suite`、`index`、`board`、`platform` 之一。子任务用 `bench` 加现有主档的 `parent` |
| country, region, langs | 机构国家、场景地区、任务语言分别填数组，例如 `["SG"]`、`["SEA"]`、`["id"]`。未知场景留空数组，明确属于非语言任务可用 `nonverbal: true` |
| domains, tasks, target | 从 public/benchmark-explorer/catalog.js 的 domains、topics、target 中选择。前两项为数组 |
| desc, io, metric, limit, requirements | 各为两项数组，依次填写中文和英文。覆盖用途、输入输出、计分分母、局限和运行条件 |
| links | 至少有一个官方入口。可选 data、code、paper、docs、source、board、update、submit、apply、license、demo、report、results |
| access | method 中的使用条件数组。未核实留空。新增条目选择已知条件或修正条件时同时填写双语 accessNote 和公开 accessUrl |
| status | 维护结论不明填 unknown。其他结论同时填写双语 maintenance 和公开 maintenanceUrl |
| paperDate, released, updated | 论文时间、首次发布、实质变更分开记录。允许年、年月或年月日。更新必须同时写明双语 change 和 links.update |
| uses | 采用证据数组。每项含 name、by、kind、date、url 和双语 note，按证据另填 version、benchmarkVersion、objectType。kind 分为 vendor、third 和 submission |
| related, parts, partitions | 可选关联 ID、指数成分和语言分区。成分含 name 或 id、双语 note，未知权重省略 weight。分区含 lang、access，可选 region |

纠错数组按整组替换，特别要保留其他有效的采用记录。链接按键合并，例如关闭送评时在完整 access 列表中移除 submit、加入 closed，补齐 accessNote 和 accessUrl，并在 links 中设置 `"submit": null`。不得把榜单刷新、普通提交、论文发表或本次核对时间写作题集修订。新任务或协议如需与旧版分开查阅，应保留旧版并建立独立关联。

## 3. 给出结论

拒绝时保留原因，无需填全条目。

```sh
node "$EDITOR_CLI" reject "$WORK/draft.json" --by reviewer --reason "原条目已说明版本差异" > "$WORK/rejected.json"
```

通过时先审阅全部公开字段及来源，再执行以下命令。审核人和理由使用实际信息。

```sh
node "$EDITOR_CLI" validate "$WORK/draft.json"
node "$EDITOR_CLI" approve "$WORK/draft.json" --by reviewer --reason "已逐项核对官方版本、使用条件与评分方法" > "$WORK/approved.json"
node "$EDITOR_CLI" publish "$WORK/approved.json"
git diff -- public/benchmark-explorer/community.js
node "$EDITOR_CLI" audit --id squad
npx vitest run scripts/benchmark-editor.test.mjs scripts/benchmark-explorer.test.mjs
```

`publish` 原子更新当前工作区的 public/benchmark-explorer/community.js。新增资源放在默认导出的数组，修正放在具名导出的 corrections。只写经过审核的公开字段、reviewSource 和 reviewedOn（UTC），提报说明、审核人和结论理由只在本地审核文件中。命令不提交 Git 或部署。检查差异后走仓库的发布流程。

拒稿、草稿、校验摘要不符或原条目已变动时不会写入。原条目已变动时请重新生成草稿并人工比对。摘要用于发现意外改动，无法认证审核人身份。仅接受可信维护者在受控环境中制作的审核文件。外部提报只允许从原始申请开始。

## 4. 只读巡检

```sh
node "$EDITOR_CLI" audit > "$WORK/fields.json"
node "$EDITOR_CLI" audit --id squad --links --timeout 10000 > "$WORK/first.json"
node "$EDITOR_CLI" audit --id squad --links --baseline "$WORK/first.json" > "$WORK/next.json"
node "$EDITOR_CLI" audit --links --limit 20 > "$WORK/sample.json"
```

省略 `--links` 时只做离线检查。省略 `--id` 时覆盖全目录。带 `--links` 时对公开目录已有的 URL 去除片段后去重，以最多四路 HTTPS GET 请求检查响应头。限制请求范围，不运行页内脚本，不保存页面正文，不访问未审提报。默认逐链接超时 10 秒，使用 `--timeout` 可设置 100 至 60,000 毫秒。省略 `--limit` 将检查全部来源。

- `fields` 列出字段和关联错误。每个条目先报告首个错误，修正后重跑。
- `followUp` 列出未核实的维护、采用和更新日期，以及应人工复查的送评入口。
- `links` 保留响应状态、变化线索及关联条目和字段。404 或 410 记为 missing，访问限制和限流单独标记。重定向、超时和前后两次响应头变动都需人工确认。动态网页响应成功也可能只有空壳。
- `checkedSources` 和 `skippedSources` 区分实际检查范围。对照基线时只比较双方均有的 ETag 或 Last-Modified。任何变化都不会触发自动下架、改写维护状态或刷新实质更新日。

成功退出为 0，输入或审核错误为 1，巡检发现字段问题为 2。链接及内容线索保留在报告内，以免因临时网络问题中断维护流程。

## 5. 生成公开 RSS

每次公开目录变更后在工作区重新生成订阅文件，随后运行一致性检查。部署前将更新后的 XML 与目录改动一起审阅。正式订阅地址为 [Benchmark Explorer RSS](https://zhangmin.name/benchmark-explorer/updates.xml)。

```sh
node scripts/benchmark-feed.mjs
node scripts/benchmark-feed.mjs --check
```

生成目标为 `public/benchmark-explorer/updates.xml`。`--check` 仅比较内容，缺失或过期时以非零状态退出。生成器只读取公开 records 中有日期和出处的事件，不把首次发布、网站巡检或数据抓取时间充作实质变更。订阅文件只保留按日期排序的最近 50 条（`FEED_LIMIT`），完整历史仍在各条目的详情中。

| RSS category | 收录依据 |
| --- | --- |
| revision | 基准、套件或指数的实质修订。保留主档中有证据的前一次修订 |
| board | 榜单自己的成绩更新日。新增模型不会刷新相关基准 |
| report | 采用、第三方评测或送评报告。按出处记录，单独标明报告性质 |

每条消息链接回主档，正文保留原始日期、双语摘要和证据链接。日期原始粒度写入 `dc:date`。只知道年份或月份时省略 `pubDate`，不填补到某一天。完整日期按 UTC 日界线编码为 RSS 要求的格式，时间部分不代表实际发表时刻。GUID 根据资源、事件类别、日期和报告身份确定，修改文案或目录排序不产生重复通知。订阅只呈现当前公开记录中的事件，无法自动恢复尚未收录的历史。
