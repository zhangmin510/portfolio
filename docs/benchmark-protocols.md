# 实车车控、复杂动态网页与数据核查

2026-12-17 · [实车执行](https://zhangmin.name/benchmark-explorer/#tab=bench&q=实车车控执行) · [动态网页](https://zhangmin.name/benchmark-explorer/#tab=bench&q=复杂动态网页解析) · [分项指引](https://zhangmin.name/benchmark-explorer/help.html#fieldtests) · [复核清单](https://zhangmin.name/benchmark-explorer/help.html#recheck)

## 先定判据，再选条目

接口返回、显示反馈、动作执行和物理效果各有判据。浏览网页时也要区分初始渲染、后续加载、字段提取和自主交互。可以用下面的中英文短句检查结果。

| 需求 | 适用范围与出处 |
| --- | --- |
| 实车语音开窗 / Open the right window by voice in a real car | [IVISTA 2023 A1 车窗](https://zhangmin.name/benchmark-explorer/#item=ivista-voice-control)按座位查看 20 条口令的完成情况。[试验表 A.2](https://autoindex.org.cn/upload/default/20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf#page=23)和[评价表 4](https://autoindex.org.cn/upload/default/20250402/02bc021c0fcd44f1c6bb75c78f915e76.pdf#page=5)对应同一修订号。未提供玻璃位移容差。 |
| 语音分区能否分清座位 / Identify the speaker's seat in a car | [2026 附件 D 的语音分区试验](https://autoindex.org.cn/upload/default/20261103/57d16a682db296c96bcb00148a079ca2.pdf#page=22)有 100 次分区判断，允许用唤醒词。语音结束至界面变化另有计时项。 |
| 实车弱网解锁和启动空调 / Test a car app under weak reception for unlocking and AC start | [IVISTA 手机远控](https://autoindex.org.cn/upload/default/20261103/57d16a682db296c96bcb00148a079ca2.pdf#page=27)分别计算解闭锁 20 次、空调启动 20 次。解锁耗时另测正常信号下 3 次。 |
| 手机解锁和闭锁有回执吗 / Does a remote car lock cycle include phone feedback? | [C-ICAP 附录 C 第 116 页](https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf#page=116)用成对指令和回执，分母为 30 组。弱网分信号与方向计算。[表 1-92](https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf#page=49)给出阈值。 |
| 手机钥匙无感解锁距离稳定吗 / Passive entry distance stability in a real car | [C-ICAP 距离试验](https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf#page=118)按路线计算标准差。成功样本不足时使用规程规定的值。绝对解锁距离、异常动作和延迟各自有不同口径。 |
| 手机控制车窗和空调 / Phone control of car windows and AC | [C-ICAP 远程车控](https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf#page=119)每项 30 组。车窗段落在关闭处重复写了“开启”，实施前请向发布方核对。需要计时打开空调面板时另看[触屏项](https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf#page=77)。 |
| 复杂动态网页的中文表格行 / Chinese dynamic page table rows | [TDesign 例题](https://zhangmin.name/benchmark-explorer/#item=lexbench-web-fetch&caseQ=tdesign)要求至少三条记录。首屏抽取、还原表格结构和抓完全量虚拟列表是三个不同目标。 |
| 跨域 iframe 提取标题 / Read the title from a cross-origin iframe | [Stagehand 源码](https://github.com/browserbase/stagehand/blob/f61568c911ea94b04265d2066812e5ef1f7789d0/packages/evals/tasks/bench/extract/iframe_hn.ts)检查一个标题。另列 [Shadow DOM](https://github.com/browserbase/stagehand/blob/f61568c911ea94b04265d2066812e5ef1f7789d0/packages/evals/tasks/bench/act/shadow_dom.ts)和[双层框架](https://github.com/browserbase/stagehand/blob/f61568c911ea94b04265d2066812e5ef1f7789d0/packages/evals/tasks/bench/act/nested_iframes_2.ts)的指定动作反馈。仅在浏览器中检查目标和断言，未运行模型或完整 Agent。 |

两个中国套件下新增 11 个分项，另把既有 `ivista-wake` 归到 IVISTA。车外唤醒防御、行车中受限动作与多模态支持分开记录。本站只核对公开试验与计分资料，未进行实车试验。未将[测试时间为 2026 年、依据为 2023 修订版的车型报告](https://www.autoindex.org.cn/newinfo/detailsNew.html?id=718)计为新版采用。机构未公开的费用、原始记录及试验授权仍需单独确认。

## 维护与许可

[本轮固定名单](../scripts/benchmark-recheck.mjs)基于更新前 388 个独立基准。40 个维护项与 105 个许可项重合 14 个，合计 131 个原始 ID，其中 100 个有中国或美国机构参与。`ivista-wake` 仍可用原编号访问。以任务或版本划分的路径、镜像和中英文说明均不增加独立基准数。

| 核对范围 | 原维护项 | 仍待复核 | 原许可项 | 数据许可仍未核实 |
| --- | ---: | ---: | ---: | ---: |
| 中国参与 | 16 | 14 | 40 | 9 |
| 美国参与 | 18 | 18 | 43 | 8 |
| 其中中美联合 | 2 | 2 | 3 | 0 |
| 无中美机构参与 | 8 | 7 | 25 | 6 |
| 按编号去重 | 40 | 37 | 105 | 23 |

[维护复核表](../public/benchmark-explorer/maintenance-20261217.csv)为 40 个编号逐项记录来源、结论范围和日期。[Q-Bench 发布包](https://github.com/Q-Future/Q-Bench/releases/tag/v1.0.1.1014datarelease)可锁定 A1 开发分区。[WenetSpeech 勘误](https://github.com/wenet-e2e/WenetSpeech/commit/d293df833f053154fe5e2cec2c46a5b39a7175ad)和[法律引注数据修订](https://github.com/vickywu97/legal-hallucination-bench/blob/e27576041e6d6308c3c3f801ed8f1cebb7e2f42c/CHANGELOG.md#L8-L21)确认了相应范围的实质维护。其余 37 项的未决原因涉及材料冲突 14、访问 13、文件 3、服务 3、时效 2、勘误 2。复核日和最后实质变更日分开保存，未以复核日期改写基准版本。

[许可复核表](../public/benchmark-explorer/licenses-20261217.csv)按 115 条使用路径列出中英文说明及原文。按 105 个编号计，49 个需另查上游、17 个适用混合或分项条款、8 个限研究或非商用、6 个只有发布方声明、2 个有条件商用依据、23 个缺少可确认的数据许可。涉及第三方内容、服务、训练用途或再分发时，请按实际使用范围核实。

- [Scraping Bench](https://github.com/opencoredev/scraping-bench/blob/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/README.md#L111-L113)明确说明 MIT 覆盖的项目材料。被访问站点的内容另计。
- [Social IQa v1.4](https://maartensap.com/social-iqa/) 的标准与扩展包均附 `LICENCE-CC-BY-4.txt`。检查[署名、变更说明和许可链接](https://creativecommons.org/licenses/by/4.0/)等要求。
- [CFBench 的伦理声明](https://arxiv.org/pdf/2408.01122v2#page=9)说明数据处理方式。未确认题本与约束材料的统一复用授权。
- [LMSYS 的人工判断数据](https://huggingface.co/datasets/lmsys/mt_bench_human_judgments/blob/f7d2896d2cc5d80f8b55c2bbc722613555233c25/README.md#L37-L49)含 MT-Bench 的全部 80 组双轮用户问题。原题文件另有 39 组参考答案，授权范围待确认。

`node scripts/benchmark-recheck.mjs --check` 核对两份导出与当前记录。`node scripts/benchmark-coverage.mjs --out ../benchmark-audit` 在新目录中导出累计统计及逐项证据。`当前维护待复核` 和 `题集许可待核实` 覆盖当前目录。较早批次的专项名单仅用于追溯。

## 复核动态网页任务

[LexBench Web Fetch v5](https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch/blob/d11b06c8577e79ebc42ce673b6d221e56de4659d/README.md)的 532 题中，`track=dynamic` 有 100 个不同编号。其中 34 题指定正文、19 题指定表格行、30 题指定名称与链接。目标市场为中国的有 12 条，美国 52 条。目标语言标为中文 12、英文 53、其他语种 31、未指定 4。数据由任务本身的显式标注确定，语种和市场独立匹配。

[查看 17 个修订任务](https://zhangmin.name/benchmark-explorer/#item=lexbench-web-fetch&changed=1)。主内容和完整页面的验收范围分别对比，有 3 条只改 main、12 条只改 full、2 条两处都改。当前查看器按零开始的行索引导航，目录给出的文件行号从 1 开始。复核时逐行比对了查看器的全部 532 条记录。上游查看器可继续更新，追溯时按固定文件、行号和任务 ID 确认。

下面的命令下载三份发布方原文件到临时目录。校验 SHA-256、编号、目标标注与验收规则后，对比本站的衍生元数据。项目资料遵循 [Apache 2.0 和上游内容说明](https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch/blob/d11b06c8577e79ebc42ce673b6d221e56de4659d/THIRD_PARTY.md)。本站不分发原网页正文、参考答案或私有题库。

```sh
tmpdir=$(mktemp -d)
hf=https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch/resolve
revision=d11b06c8577e79ebc42ce673b6d221e56de4659d
draft=847bc59008428e44238334ceb0c7ec529cea9834
curl --fail --location "$hf/$revision/data/category-balanced.jsonl" --output "$tmpdir/current.jsonl"
curl --fail --location "$hf/$revision/definitions/evaluation/category-balanced/dataset.json" --output "$tmpdir/dataset.json"
curl --fail --location "$hf/$draft/data/category-balanced.jsonl" --output "$tmpdir/draft.jsonl"
node scripts/benchmark-dynamic.mjs "$tmpdir/current.jsonl" "$tmpdir/dataset.json" "$tmpdir/draft.jsonl" --check
```

## 对照 HTTP 和浏览器加载

使用 [web-extraction-eval 固定提交](https://github.com/rabiayrk/web-extraction-eval/tree/d41b5c4d873d17a5328442a421162e969590ac77)的 handwritten 提取器、[加载器](https://github.com/rabiayrk/web-extraction-eval/blob/d41b5c4d873d17a5328442a421162e969590ac77/wxeval/fetch.py#L38-L86)与[原生判分器](https://github.com/rabiayrk/web-extraction-eval/blob/d41b5c4d873d17a5328442a421162e969590ac77/wxeval/eval/metrics.py#L108-L204)。在同一份页面与真值上仅切换加载方式。每种变体包含商品、招聘两类网站，种子为 1 到 5。下表为每组 10 个实例等权平均。每个实例按匹配记录数除以真值记录数计算覆盖率，按字段计算微平均 F1。

| 变体 | HTTP 覆盖率 | 浏览器覆盖率 | HTTP 字段 F1 | 浏览器字段 F1 |
| --- | ---: | ---: | ---: | ---: |
| 客户端渲染 | 0% | 100% | 0 | 1 |
| 无限滚动 | 22.34% | 100% | 0.3660 | 1 |
| 加载更多 | 22.34% | 100% | 0.3660 | 1 |
| 仅下一页链接 | 100% | 100% | 1 | 1 |

[40 组对照 CSV](../public/benchmark-explorer/extraction-20261217.csv)含两个本地模式、真值哈希与[原作者浏览器记录](https://github.com/rabiayrk/web-extraction-eval/blob/d41b5c4d873d17a5328442a421162e969590ac77/results/runs.csv)的对应行。原作者使用共享浏览器。纯 HTTP 是本站补做的本地对照。浏览器的真值数、预测数、匹配数、覆盖率、字段 F1、重复率和误合并率均与原始日志一致。独立检出上游提交后重跑，两种模式的结果均可重复。公共浏览器处理点击和滚动，两个模式都可通过[后备规则](https://github.com/rabiayrk/web-extraction-eval/blob/d41b5c4d873d17a5328442a421162e969590ac77/wxeval/systems/base.py#L75-L100)找下一页。结果只适用于这组手写规则和生成页面。

以下示例使用 Python 3.12 和临时工作目录。准备仓库与依赖需要网络。复跑只访问本机合成站，模型调用预算为零。原复核环境为 macOS arm64、Python 3.12.12、Playwright 1.66.0、Chrome 159.0.8154.60。使用本机 Chrome 时可跳过安装 Chromium，并在最后一行追加 `--chrome "/path/to/chrome"`。

```sh
work=$(mktemp -d)
git clone https://github.com/rabiayrk/web-extraction-eval.git "$work/upstream"
git -C "$work/upstream" checkout --detach d41b5c4d873d17a5328442a421162e969590ac77
python3.12 -m venv "$work/venv"
py="$work/venv/bin/python"
"$py" -m pip install httpx==0.29.0 parsel==1.12.1 numpy==2.5.5 scipy==1.18.1 playwright==1.66.0
"$py" -m playwright install chromium
"$py" scripts/benchmark-rerun.py "$work/upstream" --out "$work/comparison.csv"
```

## 自动回归的边界

`node scripts/benchmark-acceptance.mjs --summary` 检查 14 个领域的中英文编写样例。376 个有解问题在前五项命中，76 个无解问题返回零条。没有开展真人限时试用。独立基准严格字段齐全 125/390，未达到建议的 95%。未确认具名版本 214、实质变更日期 106、维护状态 37、任务适用地区 22、发布方所在地 1、任务语种 1、已核实采用证据 2。缺口可重叠。`--check` 会把完整率缺口计为未达标。
