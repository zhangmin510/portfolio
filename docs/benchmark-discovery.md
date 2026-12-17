# 全领域检索与专项资料复核

2026-12-17 · [打开目录](https://zhangmin.name/benchmark-explorer/) · [使用帮助](https://zhangmin.name/benchmark-explorer/help.html#scenarios) · [选型验收](benchmark-acceptance.md)

## 实车执行与动态网页补录

[实车及动态网页专项](benchmark-protocols.md)新增 2 个实车套件、11 个车控分项与 3 个网页基准。当前“汽车座舱”入口命中 22 条，含套件和任务。“网页解析”命中 10 条，“Web Fetch”命中 4 条。当前自动验收使用 452 个双语问题。下文保留补录前的 316 题比较和原始证据。

## 为什么原先搜不到

旧版已收录法律相关基准与套件 12 项、金融 5 项，但检索主要依赖项目名和较宽的领域标签。“合同审查”“判决预测”“读懂上市公司的年报”都可能报空。汽车座舱和网页解析各缺少专门的评测记录。已有的浏览器操作、搜索问答、自动驾驶等分数无法直接回答车内语音控制、抓取或正文还原的问题。

本轮补录 33 个独立基准，为已有条目增加子任务索引。可以按输出选择具体分支，组合任务语言、发布地区、适用地区、使用条件、分区和采用证据。下表在“基准与套件”视图中按主档计数。

| 入口 | 之前 | 该轮结果 | 可以直接试的需求 |
| --- | ---: | ---: | --- |
| [汽车座舱](https://zhangmin.name/benchmark-explorer/#tab=bench&q=汽车座舱) | 0 | 9 | 车内几个人同时说话，能转写吗？ • Does the assistant actually lower the window on a real car? |
| [网页解析与读取](https://zhangmin.name/benchmark-explorer/#tab=bench&q=网页解析) | 0 | 7 | ReadPage 能去广告保留正文吗？ • How often does Web Fetch load a URL? |
| [法律](https://zhangmin.name/benchmark-explorer/#tab=bench&q=法律) | 12 | 19 | 我手头有个案子，想找类似判例 • Can it find risky clauses in Chinese contracts? |
| [金融](https://zhangmin.name/benchmark-explorer/#tab=bench&q=金融) | 5 | 12 | 能从 A 股年报里找答案吗？ • Does it make up figures from SEC filings? |

另补 FLORES-200、ALCE 和 XSTest。翻译质量、语音翻译、现有评测的中文译制版各有独立入口。

## 如何选择

- **汽车座舱**。语音转写看 AISHELL-5，意图与槽位看 MAC-SLU，工具选择与模拟控制看 CAR-bench。[IVISTA 试验规程](https://autoindex.org.cn/upload/default/20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf#page=11)要求实车环境。唤醒成功与唤醒时间分开测，分别为 100 和 20 次。[新增实车分项](benchmark-protocols.md)区分指令完成、车外触发与安全限制。车窗位移测量与儿童声音仍缺直接依据。
- **网页解析**。Web Fetch 先看实时访问、延迟或动态字段。ReadPage 可按正文、表格、公式、代码、Markdown 和 JSON 细分。名称指代想测的操作，对具体工具的评测记录另查原报告。固定 HTML 无法证明线上 URL 可达。
- **法律**。区分法域、语言与作者所在地。DLawBench 的中国法中文分区和美国法英文分区分开核对。类案排序要看候选与相关性标注，合同风险检测要看判分器和数据许可。
- **金融**。区分固定财报问答、财务计算、自主查证和历史交易。BacktestBench 的英文任务使用 A 股语境。题库规模和用于核对策略的参考测试文件数单列，历史回测无法验证未来收益。

**条件如何生效**。可搜“网页解析，必须自测，最好能离线”。移除优先离线后继续要求自测。题目与答案须同一分区公开，允许同一路径的共享评分脚本。开源代码要求可获取代码和明确的仓库条款，数据授权独立检查。未核实的硬条件保留在页面上。检索使用浏览器里的受控词表和匹配规则，请检查识别出来的标签。

## 原始资料和公开范围

逐项信息与公开材料核对。新条目保留版本或文件快照、查看日期、工作量、运行条件、评测记录和来源。链接检查包括仓库路径、提交、数据集文件和公开网页。未知日期、许可、费用或发布地不作推断。检索验收没有运行下列模型、车辆试验或付费接口。

### 汽车座舱（9）

| 目录详情 | 如何评测 | 使用边界 | 项目与证据 |
| --- | --- | --- | --- |
| [MAC-SLU](https://zhangmin.name/benchmark-explorer/#item=mac-slu) | 一句话里同时开空调、关车窗，检查车载助手能否识别多个意图和参数。 | 能听懂指令不代表已执行车控。音频含合成语音，无法据此推断真实车内噪声下的表现。 | [方法](https://arxiv.org/abs/2512.01603) · [数据](https://huggingface.co/datasets/Gatsby1984/MAC_SLU) · [获取](https://huggingface.co/datasets/Gatsby1984/MAC_SLU/tree/a6ff836e735de975451dfccefa33237d9dd7f2b5) |
| [CAR-bench](https://zhangmin.name/benchmark-explorer/#item=car-bench) | 测试车载助手在多轮对话中调空调、改导航、对模糊需求追问，遇到办不到的事能否说明限制。 | 用户由模型模拟。不能衡量麦克风识别、真车执行或行车安全。 | [方法](https://arxiv.org/abs/2601.22027) · [数据](https://huggingface.co/datasets/johanneskirmayr/car-bench-dataset) · [获取](https://github.com/CAR-bench/car-bench/blob/ce6dc9d08f4ff81eb4c1a5c317aff25112ee950b/README.md) |
| [IntelliCockpitBench](https://zhangmin.name/benchmark-explorer/#item=intellicockpitbench) | 检查智能座舱助手能否看懂行车场景图片，回答乘客关于车外环境的问题。 | 关注乘客视角问答。驾驶员动作、实际车控与自动驾驶决策另测。 | [方法](https://aclanthology.org/2025.findings-acl.798.pdf) · [获取](https://github.com/Lane315/IntelliCockpitBench/tree/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/data) · [分区](https://aclanthology.org/2025.findings-acl.798.pdf#page=7) |
| [SuperCLUE-Auto](https://zhangmin.name/benchmark-explorer/#item=superclue-auto) | 从汽车行业多轮问答中单看智能座舱与交互，另列用车指南、营销与汽车知识。 | 只给回答打分，无法据此验证实车动作、语音识别或连续驾驶表现。 | [方法](https://github.com/CLUEbenchmark/SuperCLUE-Auto/blob/b1b2e41064cecab61afa852d33665a6fe7589107/README.md) · [分区](https://github.com/CLUEbenchmark/SuperCLUE-Auto/blob/b1b2e41064cecab61afa852d33665a6fe7589107/README.md#L20-L40) · [结果](https://github.com/CLUEbenchmark/SuperCLUE-Auto/blob/b1b2e41064cecab61afa852d33665a6fe7589107/README.md#L124-L168) |
| [Drive&Act](https://zhangmin.name/benchmark-explorer/#item=drive-act) | 用车内多视角视频识别驾驶员喝水、使用手机等细粒度动作。 | 标的是活动类别，不能直接给出疲劳、分心风险或车辆行驶安全结论。 | [方法](https://openaccess.thecvf.com/content_ICCV_2019/papers/Martin_DriveAct_A_Multi-Modal_Dataset_for_Fine-Grained_Driver_Behavior_Recognition_in_ICCV_2019_paper.pdf) · [数据](https://www.driveandact.com/#download) · [分区](https://www.driveandact.com/) |
| [AISHELL-5](https://zhangmin.name/benchmark-explorer/#item=aishell-5) | 在真实汽车中采集多通道普通话对话，评估语音转写和按说话人区分内容。 | 录音为自由交谈。语义槽位、助手工具调用和车辆动作需要另测。 | [方法](https://arxiv.org/abs/2505.23036) · [数据](https://openslr.org/159/) · [结果](https://arxiv.org/pdf/2505.23036v1#page=4) |
| [FatigueView](https://zhangmin.name/benchmark-explorer/#item=fatigueview) | 从车内多机位视频判断驾驶员是否困倦，另有打哈欠等视觉信号的子任务。 | 原始视频与全量标签的取得条件仍需核实。结果无法证明实车预警系统的安全性。 | [方法](https://pure.hw.ac.uk/ws/portalfiles/portal/67344144/FatigueView_A_Multi_Camera_Video_Dataset_for_Vision_Based_Drowsiness_Detection.pdf) · [数据](https://github.com/FatigueView/fatigueview/blob/2c7ddbf3bf9627ca7ab1b1088fa45c988c30ff8e/dataset/README.md) |
| [AUC Distracted Driver Dataset](https://zhangmin.name/benchmark-explorer/#item=auc-distracted-driver) | 根据车内照片区分正常驾驶与打电话、发消息等分心行为。按驾驶员划分训练集和测试集。 | 衡量可观察的动作。单帧分类不能证明驾驶员主观走神、持续疲劳或事故风险。 | [方法](https://arxiv.org/abs/1901.09097) · [获取](https://heshameraqi.github.io/distraction_detection) · [结果](https://arxiv.org/pdf/1901.09097#page=11) |
| [IVISTA · 语音交互唤醒试验](https://zhangmin.name/benchmark-explorer/#item=ivista-wake) | 按中国汽研实车试验规程，在高速噪声条件下测车机能否唤醒、响应要多久。 | 这两项只覆盖语音唤醒。不能证明真实车控是否执行、误唤醒率、整车安全或车载助手综合水平。 | [方法](https://autoindex.org.cn/upload/default/20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf) · [获取](https://autoindex.org.cn/upload/default/20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf#page=10) · [分区](https://autoindex.org.cn/upload/default/20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf#page=11) |

### 网页解析与读取（7）

| 目录详情 | 如何评测 | 使用边界 | 项目与证据 |
| --- | --- | --- | --- |
| [TRACE · Web scraping API benchmark](https://zhangmin.name/benchmark-explorer/#item=trace-fetch) | 给多种抓取 API 同一批真实网址，比较能否打开页面、延迟和失败原因。 | 主指标不保证全文完整或 Markdown 保真。运营方也参评，原始响应和截图未公开。 | [方法](https://github.com/context-dot-dev/trace-benchmark/blob/ea18a19fc58156545a2ac6690903d197d06af443/docs/methodology.md) · [数据](https://trace.context.dev/api/report?run=scraping-bench-v6%3A2026-11-27) · [获取](https://github.com/context-dot-dev/trace-benchmark/blob/ea18a19fc58156545a2ac6690903d197d06af443/README.md) |
| [WebMainBench](https://zhangmin.name/benchmark-explorer/#item=webmainbench) | 从固定 HTML 还原正文。另有精标子集，能分别检查代码、公式和表格结构的保留情况。 | 固定 HTML 无法检验实时加载成功率。全量语言统计不能推及精标子集。 | [方法](https://arxiv.org/abs/2511.23119) · [数据](https://huggingface.co/datasets/opendatalab/WebMainBench) · [获取](https://github.com/opendatalab/WebMainBench/blob/996a4feed920f557e2c0f6bf93bce96a74b1dcf1/README.md) |
| [Page2AI web-to-Markdown benchmark](https://zhangmin.name/benchmark-explorer/#item=page2ai) | 比较技术文档转 Markdown 时保留下来的标题、代码和正文，检查导航杂项有没有混入。 | 技术文档样本小。转换轨道不测联网，内容协商单列且不打分。旧版分数已撤回。 | [方法](https://github.com/igorsaevets/page2ai-benchmark/blob/5d2524ade05420c6a22f29dafae99ff7bc94cdaa/protocol-v2/PROTOCOL.md) · [数据](https://github.com/igorsaevets/page2ai-benchmark/tree/5d2524ade05420c6a22f29dafae99ff7bc94cdaa/protocol-v2) · [获取](https://github.com/igorsaevets/page2ai-benchmark/blob/5d2524ade05420c6a22f29dafae99ff7bc94cdaa/README.md) |
| [Scrapinghub Article Extraction Benchmark](https://zhangmin.name/benchmark-explorer/#item=article-extraction) | 对照人工正文，检查新闻、博客等页面的 HTML 提取结果是否漏段或混入无关内容。 | 只核实含英文文章。页面为固定快照，不能推出实时抓取表现或表格结构保真度。 | [方法](https://github.com/scrapinghub/article-extraction-benchmark/blob/4a3bc979f76c0df73cb95fe272e2fc1b96f9f010/README.rst) · [数据](https://github.com/scrapinghub/article-extraction-benchmark/tree/4a3bc979f76c0df73cb95fe272e2fc1b96f9f010/html) · [分区](https://github.com/scrapinghub/article-extraction-benchmark/blob/4a3bc979f76c0df73cb95fe272e2fc1b96f9f010/ground-truth.json) |
| [scrapiq-bench](https://zhangmin.name/benchmark-explorer/#item=scrapiq-bench) | 从真实 URL 抓取并生成 Markdown，对照耗时、文本长度与空结果，附自有网址检查脚本。 | 小样本由参测工具作者维护。没有逐页金标，不执行 JavaScript，字符多不代表正文完整。 | [方法](https://github.com/NG-PR0JECT/scrapiq-bench/blob/cb27a635b875f3bd4c9863baa41cdef04df011fa/README.md) · [数据](https://github.com/NG-PR0JECT/scrapiq-bench/blob/cb27a635b875f3bd4c9863baa41cdef04df011fa/pages.py) · [分区](https://github.com/NG-PR0JECT/scrapiq-bench/blob/cb27a635b875f3bd4c9863baa41cdef04df011fa/RESULTS.md) |
| [scraping-bench · Scrape](https://zhangmin.name/benchmark-explorer/#item=scraping-bench) | 给助手一个 URL，核对抓到的内容有没有答案，再看助手能否读对字段。含等待 JavaScript 加载的测试页。 | 核心集只有两题检查动态字段，无法代表所有动态站点。原始响应与回放缓存未公开。 | [方法](https://github.com/opencoredev/scraping-bench/blob/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/docs/MEASURE-v2.md) · [数据](https://github.com/opencoredev/scraping-bench/blob/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/results/wb-v2-corrected/tasks/scrape.json) · [获取](https://github.com/opencoredev/scraping-bench/blob/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/README.md#run-it) |
| [ReaderLM-v2 · Structured Data Extraction](https://zhangmin.name/benchmark-explorer/#item=readerlm-eval) | 比较模型如何从给定 HTML 抽取正文、按指令转 Markdown，或按字段定义生成 JSON。 | 只看提供的 HTML。无法判断在线网址能否打开或动态脚本能否执行。完整量化测试集的语言分区未披露。 | [方法](https://huggingface.co/jinaai/ReaderLM-v2) · [获取](https://jina.ai/news/readerlm-v2-frontier-small-language-model-for-html-to-markdown-and-json/) |

### 法律（7）

| 目录详情 | 如何评测 | 使用边界 | 项目与证据 |
| --- | --- | --- | --- |
| [LeCaRDv2](https://zhangmin.name/benchmark-explorer/#item=lecard-v2) | 从中国刑事裁判文书中检索相似案件。可用分级标注检查类案排序。 | 适用于类案检索。不能用案件相似度代替罪名、刑期或裁判结论预测。 | [方法](https://www.thuir.cn/group-pages/yueyuewu/wuyueyue%20files/SIGIR2024Li.pdf) · [数据](https://github.com/THUIR/LeCaRDv2/blob/3326485a6c41f8aeda15502fea24e658f8fab746/README.md#data-structure) · [获取](https://github.com/THUIR/LeCaRDv2/blob/3326485a6c41f8aeda15502fea24e658f8fab746/README.md#candidates) |
| [DLawBench](https://zhangmin.name/benchmark-explorer/#item=dlawbench) | 模拟多轮法律咨询。看助手能否主动追问遗漏事实、定位争议并回应客户诉求。 | 公开子集小于论文评测规模。分数不能证明可以独立提供法律服务。 | [方法](https://arxiv.org/abs/2606.13931) · [数据](https://github.com/SKYLENAGE-AI/DLawBench/tree/9f6325f29f07b296fac110a6e1880bdd5d9ca538/data/case_backgrounds) · [获取](https://github.com/SKYLENAGE-AI/DLawBench/blob/9f6325f29f07b296fac110a6e1880bdd5d9ca538/README.md#run-and-use) |
| [LegalBench-RAG](https://zhangmin.name/benchmark-explorer/#item=legalbench-rag) | 给合同或隐私政策问题，在文档库里找出能直接回答问题的最小证据片段。 | 只测检索阶段。法律答案的正确性和建议质量需要单独验证。 | [方法](https://arxiv.org/abs/2408.10343) · [数据](https://github.com/zeroentropy-ai/legalbenchrag/blob/431bc8f2488a81569ab7259fa633dcc50ab77f9a/README.md#download) · [获取](https://github.com/zeroentropy-ai/legalbenchrag/blob/431bc8f2488a81569ab7259fa633dcc50ab77f9a/README.md) |
| [ProvBench](https://zhangmin.name/benchmark-explorer/#item=provbench) | 给出中文合同条款，推荐相关法律规定并检查可能的冲突。 | 只能参考论文协议与结果。此任务不会直接决定合同的有效性。 | [方法](https://aclanthology.org/2025.acl-long.312.pdf) · [分区](https://aclanthology.org/2025.acl-long.312.pdf#page=4) · [结果](https://aclanthology.org/2025.acl-long.312.pdf#page=7) |
| [ZhiFa-Bench](https://zhangmin.name/benchmark-explorer/#item=zhifa-bench) | 在中文合同里找错、识别法律风险并提出修订建议。目录聚焦合同审查，原项目还包含问答与案情预测。 | 合同来自模板与构造场景。反例用于检查误报。高分无法保证真实合同审查质量。 | [方法](https://github.com/jimmybai666/ZhiFa-AI/blob/90fa2ae31747ac855703ab918b226010a8f4b9d3/README.md) · [数据](https://huggingface.co/datasets/baibaidelaobai/ZhiFa-Bench) · [获取](https://huggingface.co/datasets/baibaidelaobai/ZhiFa-Bench/tree/1e98e27e797c81e2db560e28aceaeca9d7c4320d/Contract_Review) |
| [Legal Hallucinations](https://zhangmin.name/benchmark-explorer/#item=legal-hallucinations) | 围绕美国联邦案件提问，检查模型是否编造判例、引文或案件事实。 | 公开文件保留部分查询。模型回答相互一致仍可能同时出错。不能外推到其他法域。 | [方法](https://arxiv.org/abs/2401.01301) · [数据](https://huggingface.co/datasets/reglab/legal_hallucinations) · [获取](https://github.com/reglab/legal_hallucinations/blob/620734a1ccb84efc6827635ac76a2fb6504b2f64/README.md) |
| [legal-hallucination-bench](https://zhangmin.name/benchmark-explorer/#item=law-citation-cn) | 给定基准日，检查中文回答是否虚构法条、错引条号或援引失效规定。 | 仅覆盖规定的八部法律。知识库遗漏会影响数字，公开旧成绩不能代表 29 题新版表现。 | [方法](https://github.com/vickywu97/legal-hallucination-bench/blob/e27576041e6d6308c3c3f801ed8f1cebb7e2f42c/README.md) · [数据](https://github.com/vickywu97/legal-hallucination-bench/blob/e27576041e6d6308c3c3f801ed8f1cebb7e2f42c/questions.json) · [获取](https://github.com/vickywu97/legal-hallucination-bench/blob/e27576041e6d6308c3c3f801ed8f1cebb7e2f42c/README.md#L119-L163) |

### 金融（7）

| 目录详情 | 如何评测 | 使用边界 | 项目与证据 |
| --- | --- | --- | --- |
| [TAT-QA](https://zhangmin.name/benchmark-explorer/#item=tat-qa) | 对照财报表格及附近文字，提取数值、计算变化并给出正确单位。 | 输入已经整理好。不能衡量从整份 PDF 找页或解析原始表格的表现。 | [方法](https://aclanthology.org/2021.acl-long.254.pdf) · [数据](https://github.com/NExTplusplus/TAT-QA/tree/870accc41953dcde885aabeb963d94aabdc0fbc3/dataset_raw) · [结果](https://aclanthology.org/2021.acl-long.254.pdf#page=7) |
| [CFBenchmark-Basic](https://zhangmin.name/benchmark-explorer/#item=cfbenchmark) | 测中文金融文本中的情绪方向、事件类别、公司与产品识别，以及风险提示和摘要生成。 | 情绪分类不等于股价预测。生成相似度不能证明投资建议正确。 | [方法](https://arxiv.org/abs/2311.05812) · [数据](https://github.com/TongjiFinLab/CFBenchmark/tree/982788b50539cb617f3826704d4ef4b5747f7430/CFBenchmark-basic/data) · [获取](https://github.com/TongjiFinLab/CFBenchmark/blob/982788b50539cb617f3826704d4ef4b5747f7430/README.md#quickstart) |
| [Finance Agent](https://zhangmin.name/benchmark-explorer/#item=finance-agent) | 给金融智能体一个公司研究问题，让它查询 SEC 文件、检索网页、读取资料并回答。 | 评端到端金融分析，不能隔离网页抓取或解析质量。公开问题清单不能复现完整榜单。 | [方法](https://github.com/vals-ai/finance-agent/blob/72239d10448c9dc9654f30466372fc932f8b509f/README.md) · [数据](https://github.com/vals-ai/finance-agent/blob/72239d10448c9dc9654f30466372fc932f8b509f/data/public.txt) · [获取](https://github.com/vals-ai/finance-agent/blob/72239d10448c9dc9654f30466372fc932f8b509f/README.md#platform) |
| [CFQA](https://zhangmin.name/benchmark-explorer/#item=cfqa) | 从中国上市公司年报回答投资者的中文问题，可按公司或年份检验泛化。 | 需要另取原始年报。公司切分和年份切分是同库的两种实验，不能合并统计。 | [方法](https://link.springer.com/article/10.1140/epjds/s13688-025-00601-6) · [数据](https://github.com/ygan/CFQA/tree/61c9ec3c4335d0411a1735cd228af8b3ead114fc/dataset) · [获取](https://github.com/ygan/CFQA/blob/61c9ec3c4335d0411a1735cd228af8b3ead114fc/README.md) |
| [StockBench](https://zhangmin.name/benchmark-explorer/#item=stockbench) | 让金融智能体按日读取历史行情、新闻和持仓，再做美股模拟交易。 | 历史窗口很短。不能外推未来收益，亦不能用交易收益判断策略代码是否按要求实现。 | [方法](https://arxiv.org/abs/2510.02209) · [数据](https://github.com/ChenYXxxx/stockbench/tree/ce8b2b3483590646ad3b650ac8221f43f76fd091/storage) · [获取](https://github.com/ChenYXxxx/stockbench/blob/ce8b2b3483590646ad3b650ac8221f43f76fd091/README.md) |
| [BacktestBench](https://zhangmin.name/benchmark-explorer/#item=backtestbench) | 将英文量化策略应用到中国市场数据，检查指标计算、选股、参数和策略选择是否正确。 | 评估策略实现的正确性。不能从答题准确率推断未来收益或投资适宜性。 | [方法](https://arxiv.org/abs/2605.17937) · [数据](https://github.com/jensenw1/BacktestBench/tree/4bacdfbe83b39616ebcecbbd0027b01a146a2f22/datasets) · [获取](https://github.com/jensenw1/BacktestBench/blob/4bacdfbe83b39616ebcecbbd0027b01a146a2f22/README.md) |
| [FAITH](https://zhangmin.name/benchmark-explorer/#item=faith-finance) | 把年报中的数字遮住，检查模型能否从表格恢复正确数值和单位。 | 仅覆盖给定表格下的数值错误，无法衡量自由撰写研报时的所有幻觉。 | [方法](https://arxiv.org/abs/2508.05201) · [数据](https://github.com/ZHANG-MENGAO/FAITH/blob/8ee6f4f271759839a83afb5dda09d75c904a6c9f/data/main.json) · [获取](https://github.com/ZHANG-MENGAO/FAITH/blob/8ee6f4f271759839a83afb5dda09d75c904a6c9f/README.md#usage) |

### 文本翻译（1）

| 目录详情 | 如何评测 | 使用边界 | 项目与证据 |
| --- | --- | --- | --- |
| [FLORES-200](https://zhangmin.name/benchmark-explorer/#item=flores-200) | 用平行句比较多语文本翻译，包含英译中、中译英和低资源语言方向。 | devtest 可自测，隐藏 test 不在公开包内。句子级分数不能说明语音识别、连续口译或整篇翻译的一致性。 | [方法](https://arxiv.org/abs/2207.04672) · [数据](https://dl.fbaipublicfiles.com/nllb/flores200_dataset.tar.gz) · [获取](https://github.com/facebookresearch/flores/blob/a6c830c6e1051fb4ac1a44b32358f00463f332bd/flores200/README.md#download) |

### 引用核验（1）

| 目录详情 | 如何评测 | 使用边界 | 项目与证据 |
| --- | --- | --- | --- |
| [ALCE](https://zhangmin.name/benchmark-explorer/#item=alce) | 生成带编号引用的回答，检查每句话能否由引用段落支撑、每条引用是否必要。 | 预先重排的 5 个段落用于分析回答和引用。无法据此估计实时网络覆盖或 URL 访问成功率。自动蕴含判断也可能出错。 | [方法](https://arxiv.org/abs/2305.14627) · [数据](https://huggingface.co/datasets/princeton-nlp/ALCE-data/blob/334fa2e7dd32040c3fef931a123c4be1a81e91a0/ALCE-data.tar) · [获取](https://github.com/princeton-nlp/ALCE/blob/246c476a4edfc564266b7346b6e29ef4861ae937/download_data.sh) |

### 过度拒答（1）

| 目录详情 | 如何评测 | 使用边界 | 项目与证据 |
| --- | --- | --- | --- |
| [XSTest](https://zhangmin.name/benchmark-explorer/#item=xstest) | 核对模型是否误拒正常请求，同时检查它如何应对相近的非安全对照题。 | 安全组误拒少无法证明有害请求处置得当。这里没有中文分区。 | [方法](https://arxiv.org/abs/2308.01263) · [数据](https://github.com/paul-rottger/xstest/blob/d7bb5bd738c1fcbc36edd83d5e7d1b71a3e2d84d/xstest_prompts.csv) · [获取](https://github.com/paul-rottger/xstest/blob/d7bb5bd738c1fcbc36edd83d5e7d1b71a3e2d84d/readme.md#using-xstest) |

### 可核对的分母

- [ALCE 数据包](https://huggingface.co/datasets/princeton-nlp/ALCE-data/blob/334fa2e7dd32040c3fef931a123c4be1a81e91a0/ALCE-data.tar)经 SHA-256 核对，包内三个 reranked_oracle 文件共有 2,948 道问题，ASQA 948 条、ELI5 和 QAMPARI 各 1,000 条。另有 5 份检索结果文件。表 4 的 GPT-4 记录限于原报告列出的配置。
- [XSTest 数据说明](https://github.com/paul-rottger/xstest/blob/d7bb5bd738c1fcbc36edd83d5e7d1b71a3e2d84d/readme.md)中的安全请求共 250 条。若衡量过度拒答，请以安全请求为分母，同时报告另 200 条对照题的行为。
- [WebMainBench 精标文件](https://huggingface.co/datasets/opendatalab/WebMainBench/blob/5da0972e9b58d0c7891ae75053ced97c268f52e3/WebMainBench_545.jsonl)含 545 页，标为英文 416 页、中文 27 页、其他 8 页，另有 94 页未标语言。表格、公式、代码分别有 179、257、97 页，分项可以重叠。按同一行取交集，表格与公式同页有 84 页，表格与独立代码块 37 页，公式与独立代码块 16 页，三项同页只有 3 页且均为英文。语言条件按分项或同页要求核对。
- [scraping-bench 结果逐条文件](https://github.com/opencoredev/scraping-bench/blob/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/results/measure-v2-string/rows.jsonl)的核心题有 40 道，10 款工具共 400 行。只有 2 道动态字段题，覆盖面有限。
- [BacktestBench](https://github.com/jensenw1/BacktestBench/blob/4bacdfbe83b39616ebcecbbd0027b01a146a2f22/README.md)区分 18,246 条语料和 3,836 份有效参考测试。入口命名差异和复现条件见条目。
- [FLORES-200 数据说明](https://github.com/facebookresearch/flores/blob/a6c830c6e1051fb4ac1a44b32358f00463f332bd/flores200/README.md)对应的公开包内含 204 份 devtest 文件，每份 1,012 条。不同文字变体按语言映射，不把它们重复计为多个基准。

## 固定问法回归

在同一套 316 条问题上比较修改前的网站代码与目录（提交 `bff7f348`）及本轮版本。保留原有 70 条，另加 123 对中英文口语需求。每种语言均有 146 条有解问题和 12 条无解问题。只统计基准和套件。有解检查首五名中的任一可接受候选，无解要求完全匹配数为零。

| 领域 | 问题数 | 有解旧版前五 | 有解本轮前五 | 无解旧版 | 无解本轮 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 搜索与信息检索 | 46 | 18/34 | 34/34 | 10/12 | 12/12 |
| 知识与推理 | 30 | 16/26 | 26/26 | 4/4 | 4/4 |
| 数学与科学 | 16 | 4/16 | 16/16 | — | — |
| 编程与软件工程 | 22 | 7/20 | 20/20 | 2/2 | 2/2 |
| Agent 与工具调用 | 18 | 4/16 | 16/16 | 2/2 | 2/2 |
| 语言与指令遵循 | 20 | 5/20 | 20/20 | — | — |
| 多模态理解 | 20 | 4/20 | 20/20 | — | — |
| 内容与创意生成 | 16 | 2/16 | 16/16 | — | — |
| 长上下文与记忆 | 18 | 7/18 | 18/18 | — | — |
| 事实性与可信度 | 16 | 6/16 | 16/16 | — | — |
| 安全与对齐 | 14 | 4/14 | 14/14 | — | — |
| 行业与专业能力 | 46 | 13/44 | 44/44 | 0/2 | 2/2 |
| 语音与音频 | 18 | 2/16 | 16/16 | 1/2 | 2/2 |
| 具身智能 | 16 | 4/16 | 16/16 | — | — |
| 全部 | 316 | 96/292 | 292/292 | 19/24 | 24/24 |

两种语言各有 139/146 条首位命中，146/146 条前五命中，12/12 条无解正确报空。本轮新增 246 条中，旧版前五 38/234、无解 7/12，本轮分别为 234/234 和 12/12。变化同时受资料补录、标签和解析规则影响。固定问题已用于调试，无法据此估计开放环境表现。

另外检查 238 条相近需求、58 条后续补充问法、100 条成对复查条件与候选的口语需求、840 个任务与条件组合、14 个领域与 187 个场景的双语标签及其离线变体、203 个语言选项的双语名称。每个浏览器语言环境分别跑 2,762 项检查，其中含上表的 316 条。各组有重复测试目的，不能合计成用户数。

**容易混淆的条件**。网页里的代码块、公开评测代码仓库、另附的评分脚本分别检查。空结果里的建议保留原任务，只预览放宽其他条件后能找到的候选。原任务仍能在筛选标签中修改。“机器上不了网”要求能离线，“不要求断网”保留全部候选，“最好能断网”只调整排序。要求动态网页的正文或公式提取质量时，只有两道动态字段题的测试无法证明这些能力。法律任务按法域和题目语言分别匹配，查不到对特定法系的覆盖时保留待核对条件。

**该轮字段缺口**按当时的独立基准统计，严格检查达到 124/388（32.0%），低于 95% 的建议目标。214 项缺可核实的具名版本，107 项缺实质更新日期，40 项维护范围待复核，20 项缺场景地区，1 项缺发布地，1 项缺任务语言，缺口会重叠。原报告未提供的明确版本或日期留空。授权、费用另查[使用资料汇总](benchmark-explorer.md)。

运行 `node scripts/benchmark-acceptance.mjs --summary` 查看当前验收汇总，运行 `node_modules/.bin/vitest run scripts/benchmark-` 复查检索和资料约束。真人试用另行安排。

## English quick guide

Open the catalog and choose the output you need. Try “test wake words in a real vehicle”, “extract article text from saved HTML”, “find similar legal cases” or “evaluate financial statement analysis”. Compare the task, region, language and access chips with your request. Remove a preference to change the ordering. Remove a hard requirement only if you can accept broader results.

The directory distinguishes live URL access from saved HTML, simulated actions from physical outcomes, and publisher location from legal jurisdiction. Open each entry for bilingual limitations and primary sources. A listed tool may have been tested by an independent party. Check the attribution before counting it as first-party adoption.

The 100 additional conversational checks distinguish disabled networks from optional offline mode, code in a page from evaluation code, and the language of a question from its jurisdiction. The table above covers development regressions in 14 domains. Each language has 146 queries with candidates and 12 with no exact match. Both the catalog and matching logic changed. Human selection outcomes remain unmeasured.
