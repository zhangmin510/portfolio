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

提示“可先输入”时就能打字，目录加载后会自动搜索。如果加载失败，点击“重新加载”可保留已输入的查询、筛选和对比清单。分享前请检查链接中的查询内容，避免写入敏感信息。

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

汽车座舱可以按听写、语音意图、车控或驾驶员监测细分。“车内录音转写”看 AISHELL-5，“一句话下好几个指令”看 MAC-SLU。CAR-bench 检查模拟车控。要确认车窗能否实际升降，搜“实车语音开窗”或“手机远程关窗”。IVISTA 另有实车唤醒试验，单独测唤醒率和唤醒时间。

网页解析先看输入。“Web Fetch 成功率”用实时网址，“ReadPage 去广告保留正文”可用已有 HTML。要测公式、表格或代码块，检查精标分项的语言。WebMainBench 精标中，表格、公式和独立代码块在同一页出现的只有 3 页，均为英文。搜“中文同页表格与公式”可查看对应交集。scraping-bench 核心集有两题检查动态字段。

法律任务先选法域和语言。可以搜“中文合同风险检测”“多轮美国法律咨询”。合同纠错、风险检测和修订建议使用不同判分方法。金融任务还要区分财报证据、同比计算、历史回测和模拟交易。

搜“不要美国团队”可排除相应发布方。用“最好能离线”调整排序，改成“必须离线”只保留确有离线路径的候选。遇到待核对条件时，先看证据和限制，再决定是否移除该条件。

“公开代码”检查代码是否可获取。“开源代码”还要求有可核对的仓库许可，目前识别 MIT、Apache 2.0、BSD 2 或 3 条款、GPL 2.0 或 3.0。使用数据、分发结果或商用前，请单独核实相应条款。

目录在浏览器里用词表和规则识别需求。没有识别出的细节请用筛选器复核，尤其要核对同一分区的许可、运行环境和预算。页面中的示例与回归检查只用来验证检索逻辑。

[座舱语音指令](https://zhangmin.name/benchmark-explorer/#item=mac-slu) · [实车语音唤醒](https://zhangmin.name/benchmark-explorer/#item=ivista-wake) · [网页精标](https://zhangmin.name/benchmark-explorer/#item=webmainbench) · [动态字段](https://zhangmin.name/benchmark-explorer/#item=scraping-bench) · [中文合同审查](https://zhangmin.name/benchmark-explorer/#item=zhifa-bench) · [量化策略回测](https://zhangmin.name/benchmark-explorer/#item=backtestbench)

## 按文件反查基准，锁定复测版本

手上只有一份文件时，打开目录顶部的“使用指引”，展开“用本地文件或 SHA-256 反查基准”。选择不超过 128 MiB 的本地文件，或粘贴完整的 64 位十六进制摘要。这个工具只在浏览器里比对，不上传文件、不保存输入。请在这里核对非公开摘要，普通搜索框的内容会写入分享链接。

打开结果的“文件校验”可下载这条记录的 JSON 清单，按行比对本地文件。大文件可用 macOS 的 shasum -a 256、Linux 的 sha256sum 或 Windows PowerShell 的 Get-FileHash 计算，再粘贴摘要。没有命中时，检查是否比错压缩包、解压文件、换行格式或版本。目录只覆盖已列出的文件。

同一个摘要可能对应多个路径。命中表示文件字节一致，完整题库、许可、环境和模型结果仍需单独确认。2026-12-18 的清单覆盖 345 个独立基准及 1 个分项。882 条记录中 874 条按文件重算，8 条取自发布方 Git LFS 记录。

要检查算法怎样判分，打开“文件校验”里的指标计算或规则判定链接。158 个基准的 193 份脚本已标注行号，其中 136 个基准定位到指标或判定规则。仅做分数汇总或处理模型裁判输出的脚本另列。行号指向核对过的片段，校验值覆盖整个文件。

在更多筛选里按“版本标识范围”区分数据版本、评分协议、运行环境与工具。分区名或年份可以帮你定位材料，但无法证明题目不变。“复测资料”中的条件须同时满足。试搜“有数据版本也要有实质更新记录”，在详情中分别核对版本出处与变更日期。

[下载文件校验清单 · 882 行 CSV](https://zhangmin.name/benchmark-explorer/checksums-20261218.csv) · [下载版本与复测说明 · 222 行 CSV](https://zhangmin.name/benchmark-explorer/releases-20261218.csv) · [本站重算过输入文件](https://zhangmin.name/benchmark-explorer/#tab=bench&reproducibility=recomputedInputs) · [指标计算与判分规则](https://zhangmin.name/benchmark-explorer/#tab=bench&reproducibility=scoring) · [核对输入、标注与判分代码](https://zhangmin.name/benchmark-explorer/#tab=bench&reproducibility=inputs&reproducibility=answers&reproducibility=scoring) · [文件与方法差异](https://zhangmin.name/benchmark-explorer/#tab=bench&reproducibility=compared) · [重复文件示例](https://zhangmin.name/benchmark-explorer/#item=fatigueview) · [金融任务的评分与题目变更](https://zhangmin.name/benchmark-explorer/#item=finance-agent)

## 区分听懂、执行与实车状态

想找真实车控结果，可以搜“一句话降温并开车窗”。ICT-300 的问界 M7 报告记录了两个动作，零跑 T03 报告中有听懂开窗却没执行的例子。详情把口令观察与分项计分分开。日常功能、识别纠错和对话三项合计满分 35 分，手机远控另计。

只关心实车时，把“必须实车”写进查询。语音调温需要区分设定值与舱内测温。若还要求 CAN 回传、车窗位移或舱内实际温度，现有证据无法覆盖。奔驰的 15 个模拟样例适合先核对工具名和参数。车主反馈、媒体报道、规程及车型成绩的证据范围各不相同。

Euro NCAP 的车窗与空调项目查按键、触控规程。语音另查拨号、媒体和导航。13 份车型页给出功能组表现，不能据此推算具体口令的成功率。本站核对了公开资料，未操作实车。

[ICT-300 实车记录](https://zhangmin.name/benchmark-explorer/#item=ict300-voice) · [新出行语音规程](https://zhangmin.name/benchmark-explorer/#item=xcx-ic-test) · [Euro NCAP 车型结果](https://zhangmin.name/benchmark-explorer/#item=euro-ncap-controls) · [语音信息娱乐](https://zhangmin.name/benchmark-explorer/#item=sd203-voice) · [按键与触控](https://zhangmin.name/benchmark-explorer/#item=sd203-manual) · [模拟工具与参数](https://zhangmin.name/benchmark-explorer/#item=mb-agent-comfort) · [车主观察](https://zhangmin.name/benchmark-explorer/#item=tesla-owner-controls)

## 对比初始页面、渲染结果与接口

如果抓取器拿到 HTML 却读不到内容，先查“React 挂载和 Next.js 水合”。本站在本地用 3 个种子各跑两种页面。禁用脚本或只等 DOMContentLoaded 时，6 个页面均未显示目标字段。等待脚本请求完成并出现目标内容后，每页的 2 个字段都能读到。

如果要核对接口和渲染结果，查看 Thunderbit 的动态商品页。本站对照了 8 条接口记录，每条核对 5 个字段，40 个值均相符。要测单页路由、可见性触发或 DOM 变化，可查 Obscura 的独立关卡，未在本次复跑范围内。

这些对照仅说明固定样例在指定等待条件下的表现。要测线上网站，把“必须是线上网站”写入查询。若只能找到本地页面，请单独检查站点、采集时间、浏览器和等待策略后再决定能否采用。

[下载本地渲染对照 · JSON](https://zhangmin.name/benchmark-explorer/render-20261218.json) · [挂载与水合记录](https://zhangmin.name/benchmark-explorer/#item=scraping-hydration) · [商品与接口对照](https://zhangmin.name/benchmark-explorer/#item=thunderbit-dynamic) · [路由与观察器](https://zhangmin.name/benchmark-explorer/#item=obscura-render)

## 选择实车车控和动态网页任务

实车动作要指定渠道。IVISTA 车内语音试验按座位记录开窗结果，弱信号下的手机试验检查门锁与空调。C-ICAP 手机远控分别统计车窗和空调各 30 次，检查实车响应和 App 反馈。车外误触发、行车限制与正常执行分别计分。请核对试验规程的版本与适用车型。本站未做实车试验。

搜“手机远程解闭锁”可比较两套规程。C-ICAP 把解锁和闭锁算一组，IVISTA 把它们分开记录。“手机钥匙无感解锁距离”看不同来向的波动。若只测界面响应，可分别查语音结束到画面变化、触屏打开空调面板的时长。

用“动态网页表格行”查 LexBench Web Fetch，展开动态网页任务索引，按语言、站点或 ID 查找原始规则。V5 有 100 个动态任务，其中 19 个核对表格行，1 个标注中文。站点可能变化，复测时请保存采集时间和页面状态。

试搜“微博热搜链接”“B 站全站排行榜”或“USGS 地震地图列表”，可定位到原始清单的行号。虚拟列表只标首屏行数。在索引中可勾选仅看 v5 改过验收范围的 17 项，分别对照草稿与正式版的 main、full。复制链接会保留索引内的搜索和修订筛选。

“离线测无限滚动”可看 Web Extraction Eval。浏览器统一完成滚动和点击，适合测加载后字段是否抽全。本站对两个合成站、四种加载方式和五个种子重跑了 handwritten 基线。40 次的记录数、覆盖率、字段 F1 等七项均与原始记录相符。

搜“纯 HTTP 和浏览器对照”。同一手写提取器在同一批页面上，纯 HTTP 的平均记录覆盖率分别为客户端渲染 0%、无限滚动与加载更多各 22.34%、仅下一页链接 100%。浏览器四组均为 100%。每组 10 个站点实例等权平均，只代表本次本地对照。CSV 的 published_browser 列是原作者的浏览器结果。

“跨域 iframe 提取标题”可看 Stagehand。另两个例子检查 Shadow DOM 点击反馈和嵌套框架按钮。本站用浏览器检查了三个页面的目标与反馈，未运行完整模型或 Agent。

[下载 40 组加载对照 · CSV](https://zhangmin.name/benchmark-explorer/extraction-20261217.csv) · [车内语音控车](https://zhangmin.name/benchmark-explorer/#item=ivista-voice-control) · [弱信号远控](https://zhangmin.name/benchmark-explorer/#item=ivista-remote) · [手机远控](https://zhangmin.name/benchmark-explorer/#item=cicap-remote) · [门锁与回执](https://zhangmin.name/benchmark-explorer/#item=cicap-lock) · [无感解锁距离](https://zhangmin.name/benchmark-explorer/#item=cicap-key) · [语音分区识别](https://zhangmin.name/benchmark-explorer/#item=ivista-zone-2026) · [语音响应计时](https://zhangmin.name/benchmark-explorer/#item=ivista-ui-time) · [触控界面计时](https://zhangmin.name/benchmark-explorer/#item=cicap-touch-ac) · [动态网页索引](https://zhangmin.name/benchmark-explorer/#item=lexbench-web-fetch) · [合成站抽取](https://zhangmin.name/benchmark-explorer/#item=web-extraction-eval) · [框架和 Shadow DOM](https://zhangmin.name/benchmark-explorer/#item=stagehand-frames)

## 确定能否自测或离线运行

打开“更多筛选”，查找使用资料、运行与判分、许可或预算。在条目内逐行核对题目、参考答案、判分程序、送评和结果。验证集有答案时可以自评，隐藏答案的测试集仍可能需要官方送评。

可自测的流程也可能依赖联网工具、模型裁判、容器或特定硬件。CPU 能运行判分器时，还要单独核对生成模型的算力。数据、代码和权重准备阶段也可能需要联网。

只需正式分数时，优先查看送评状态与对应版本。MMBench 的官方在线评测已关闭，历史榜和本地分区仍可分别查阅。本站提供导航与资料核对，不接收模型或代跑评测。

[C-Eval 分区](https://zhangmin.name/benchmark-explorer/#item=ceval) · [MMBench 在线与本地](https://zhangmin.name/benchmark-explorer/#item=mmbench)

## 逐项核对许可

数据许可适用于所列版本或分区。仓库许可仅描述对应仓库文件。另查原始文章、图片、音频、模型权重和外部服务条款。可下载、免费注册或使用开源代码都不能单独证明数据允许商用。

例如 SciFact 的原仓库分别说明声明标注、摘要库和代码的许可，托管数据卡另有标注。先确定实际使用的文件来源。看到“分项授权”或“数据许可未核实”时，打开所列出处，向权利人确认尚不明确的部分。

“有许可或上游资料”包含需要另查的原始材料。搜索“有明确数据许可”可查看明确限研究、商用需另获许可或列明商业评测条件的分区。“允许商业评测（有条件）”要求有覆盖该分区的授权依据，仍须遵守署名等条件。仅有发布方标注、条款冲突或授权不明的条目无法通过商业评测筛选。

“许可核对”是目录查阅出处的日期。以 Social IQA 为例，下载 v1.4 压缩包可查看 LICENCE-CC-BY-4.txt。HateXplain 的同一数据卡列出两种不同条款，应在复用前核实。

[SciFact 许可差异](https://zhangmin.name/benchmark-explorer/#item=scifact) · [Social IQA 版本许可](https://zhangmin.name/benchmark-explorer/#item=socialiqa) · [HateXplain 许可冲突](https://zhangmin.name/benchmark-explorer/#item=hatexplain) · [需另查上游的基准](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&license=upstream) · [明确列出用途条件](https://zhangmin.name/benchmark-explorer/#tab=bench&documented=usageScope) · [有仓库许可的条目](https://zhangmin.name/benchmark-explorer/#documented=repository) · [许可待核实的基准](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&license=unverified)

## 下载维护和许可复核清单

2026-12-18 复查前一轮未决的 37 项维护和 23 项数据许可。两项同时出现的基准有 2 个，按编号去重共 58 个。NorQuAD 可固定到 ltg/norquad 的 472 条测试记录，原始标识有重复，建议保留复合标识。其余 36 项维护待复核。原有 23 项数据许可仍缺明确依据，本次新增的奔驰模拟样例同样缺少数据单独授权，全目录共 24 项。

2026-12-17 复核 131 个基准，按原目录编号去重。其中 100 个有中国或美国团队参与。40 个维护项和 105 个许可项有 14 个重叠。按编号可回到当前详情，下载表保留本次结论和中英文说明。

维护方面，Q-Bench 只确认 A1 开发分区，WenetSpeech 有官方勘误，legal-hallucination-bench 更新了题集，旧成绩仅适用于当时版本。其余 37 项保留待复核状态。核对日期和最近实质更新分列，空白表示未核实日期。

许可表按 115 条使用路径列出。按基准去重后，49 个需核对上游，17 个分项授权或条款有差异，8 个限研究或非商业使用，6 个仅有许可标注，2 个有支持有条件商业评测的依据，23 个仍未核实数据许可。没有明示授权时，应先向权利方确认。

[下载 12 月 18 日复查 · 60 行 CSV](https://zhangmin.name/benchmark-explorer/followup-20261218.csv) · [下载维护复核 · 40 行 CSV](https://zhangmin.name/benchmark-explorer/maintenance-20261217.csv) · [下载数据许可 · 115 行 CSV](https://zhangmin.name/benchmark-explorer/licenses-20261217.csv) · [NorQuAD 测试集](https://zhangmin.name/benchmark-explorer/#item=norquad) · [Q-Bench · A1](https://zhangmin.name/benchmark-explorer/#item=q-bench) · [WenetSpeech 勘误](https://zhangmin.name/benchmark-explorer/#item=wenetspeech) · [法律引注题集版本](https://zhangmin.name/benchmark-explorer/#item=law-citation-cn) · [中国团队 · 维护待复核](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=CN&status=review) · [美国团队 · 维护待复核](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=US&status=review) · [中国团队 · 数据许可未核实](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=CN&license=unverified) · [美国团队 · 数据许可未核实](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=US&license=unverified)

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

When you see “You can type now”, enter your query. Search starts when the catalog loads. If the download fails, select Reload to keep your query, filters and comparison list. The link includes your search text. Check it for sensitive information before sharing.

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

For a cockpit, choose transcription, voice intent, control or driver monitoring. Try AISHELL-5 for in-car speech, MAC-SLU for multiple commands, and CAR-bench for simulated actions. For window movement, try “open a real car window by voice” or “close windows from a phone”. IVISTA separately tests wake rate and time.

For web pages, start with the input. Try “Web Fetch success rate” for live URLs or “ReadPage remove ads and keep the article” for saved HTML. Check annotation languages for formulas, tables and code blocks. Only three annotated WebMainBench pages contain tables, formulas and separate code blocks together. All three are English. Try “tables and formulas on the same Chinese page”. Two tasks in the scraping-bench core set check dynamic fields.

For law, specify jurisdiction and language. Try “Chinese contract risk detection” or “multi-turn US legal consultations”. Clause correction and risk review use different grading methods. In finance, separate filing evidence, growth calculations, backtesting and simulated trades.

Try “no US teams” to exclude a publisher region. “Offline if possible” affects the order. “Must run offline” requires a documented path. For unverified requirements, read the evidence before relaxing a constraint.

“Public code” checks availability. “Open-source code” also checks the repository license against MIT, Apache 2.0, BSD 2- or 3-Clause and GPL 2.0 or 3.0. Check data terms, redistribution rights and commercial permissions separately.

The browser matches phrases and rules locally. Check the filter chips for missed details, especially terms, runtime and budgets for the same split. Examples and regression checks evaluate catalog search only.

[Cockpit speech](https://zhangmin.name/benchmark-explorer/#item=mac-slu) · [Vehicle wake-word tests](https://zhangmin.name/benchmark-explorer/#item=ivista-wake) · [HTML annotations](https://zhangmin.name/benchmark-explorer/#item=webmainbench) · [Dynamic fields](https://zhangmin.name/benchmark-explorer/#item=scraping-bench) · [Chinese contracts](https://zhangmin.name/benchmark-explorer/#item=zhifa-bench) · [Backtesting](https://zhangmin.name/benchmark-explorer/#item=backtestbench)

## Identify files and pin the right release

Open Guide at the top of the catalog and expand “Find benchmarks by local file or SHA-256”. Choose a file up to 128 MiB or paste a complete 64-character hexadecimal digest. The finder works in your browser without uploading files or saving the input. Use it for private digests. The main search box includes queries in share links.

Open File verification to save the entry’s JSON manifest or compare a local file with a specific row. For larger files, compute SHA-256 with shasum -a 256 on macOS, sha256sum on Linux or Get-FileHash in PowerShell. Check archive vs extracted contents, line endings and revisions when there is no match. Only listed files can match.

Multiple paths can share a digest. A match confirms identical bytes for that file. Check dataset completeness, rights, environment and model results separately. The 2026-12-18 manifest spans 345 benchmarks and one subtask. Of 882 entries, 874 were hashed from file bytes and eight use publisher Git LFS metadata.

For scoring logic, open the metric or rule link under File verification. We marked lines in 193 scripts across 158 benchmarks. Of these benchmarks, 136 include metric or rule code. Aggregation and judge output handling are tagged separately. Lines identify inspected sections. Digests cover whole files.

In More filters, use Identifier scope to separate dataset releases, protocols, environments and tools. A split name or year alone cannot establish stable inputs. All selected Rerun materials must be present. Try “datasets with a known version and a revision date” and verify the release and the dated change separately.

[File checksums · 882-row CSV](https://zhangmin.name/benchmark-explorer/checksums-20261218.csv) · [Release and rerun notes · 222-row CSV](https://zhangmin.name/benchmark-explorer/releases-20261218.csv) · [Recomputed input checksums](https://zhangmin.name/benchmark-explorer/#tab=bench&reproducibility=recomputedInputs) · [Metric and rule code](https://zhangmin.name/benchmark-explorer/#tab=bench&reproducibility=scoring) · [Check inputs, labels and scoring code](https://zhangmin.name/benchmark-explorer/#tab=bench&reproducibility=inputs&reproducibility=answers&reproducibility=scoring) · [File and method comparisons](https://zhangmin.name/benchmark-explorer/#tab=bench&reproducibility=compared) · [Repeated files](https://zhangmin.name/benchmark-explorer/#item=fatigueview) · [Financial evaluation changes](https://zhangmin.name/benchmark-explorer/#item=finance-agent)

## Recognizing a command, executing it and checking vehicle state

Try “lowering the temperature and opening the passenger window in one command”. The ICT-300 AITO M7 report describes both actions. The T03 report gives an example of recognizing a window request without acting. Check individual observations beside the 35-point voice rubric. Phone controls are scored separately.

Add “real car required” for hardware. A changed temperature setting and a measured cabin temperature answer different questions. CAN telemetry, window displacement and actual cabin temperature remain unconfirmed. Use the 15 Mercedes-Benz examples for tool names and arguments. Owner notes, field reports, protocols and vehicle scores each have their own scope.

Euro NCAP describes buttons and touch controls for climate and windows. Its voice section covers calling, media and navigation. The 13 vehicle reports provide category scores, which cannot determine individual command success rates. We reviewed public documents and did not operate vehicles.

[ICT-300 observations](https://zhangmin.name/benchmark-explorer/#item=ict300-voice) · [XChuxing voice rubric](https://zhangmin.name/benchmark-explorer/#item=xcx-ic-test) · [Euro NCAP vehicle reports](https://zhangmin.name/benchmark-explorer/#item=euro-ncap-controls) · [Voice infotainment](https://zhangmin.name/benchmark-explorer/#item=sd203-voice) · [Buttons and touch](https://zhangmin.name/benchmark-explorer/#item=sd203-manual) · [Mock tools and arguments](https://zhangmin.name/benchmark-explorer/#item=mb-agent-comfort) · [Owner observations](https://zhangmin.name/benchmark-explorer/#item=tesla-owner-controls)

## Compare initial HTML, rendered pages and API data

If your fetcher returns HTML but misses fields, try “React mount and Next.js hydration”. We ran two local pages with three seeds each. None of the six showed the targets with scripts disabled or at DOMContentLoaded. After the data requests and a wait for the target, both fields were visible on every page.

Thunderbit provides a dynamic product page for comparing the API with rendered records. We matched five fields on each of eight products, 40 values in all. Obscura has separate routing, visibility and DOM mutation cases outside this local rerun.

The paired runs cover fixed examples and specific wait conditions. Ask for a “live website” to require a public site. Before applying a local example to your own site, check the host, sampling time, browser and wait strategy.

[Download local rendering checks · JSON](https://zhangmin.name/benchmark-explorer/render-20261218.json) · [Mount and hydration checks](https://zhangmin.name/benchmark-explorer/#item=scraping-hydration) · [Product and API checks](https://zhangmin.name/benchmark-explorer/#item=thunderbit-dynamic) · [Routing and observers](https://zhangmin.name/benchmark-explorer/#item=obscura-render)

## Choose vehicle control and dynamic page tests

Specify the control channel. IVISTA checks voice requests by seat and tests phone control of locks and AC under weak signal. C-ICAP checks physical response and app feedback over 30 trials each for windows and AC. Keep normal execution separate from outside triggers and restricted actions. Check the applicable edition and vehicle type. We did not conduct vehicle trials.

Search for “remote car lock” to compare two protocols. C-ICAP counts unlock and lock as one cycle. IVISTA counts individual actions. “Passive entry distance” checks variation across approaches. Screen timing is separate for spoken requests and taps on the climate panel.

Search for “dynamic table rows” and open the case index in LexBench Web Fetch. Filter by language, host or ID to find the source rule. Of 100 dynamic cases in v5, 19 check table rows and one of these specifies Chinese. Record retrieval times and page states when testing live sites.

Search “Weibo trending links”, “Bilibili site ranking” or “USGS earthquake list” for links to the relevant lines. Virtualized lists cover the initial viewport. In the index, filter for the 17 cases whose scope changed in v5 and compare main and full against the draft. Copy link keeps your index query and revision filter.

For “offline infinite scroll”, try Web Extraction Eval. Its shared browser handles scrolling and clicks. Evaluate the resulting fields. We reran the handwritten baseline across two generated sites, four loading variants and five seeds. All seven measures, including counts, coverage and field F1, matched the published log in all 40 runs.

Search “HTTP and browser comparison”. With the same handwritten extractor, plain HTTP covered 0% for client rendering, 22.34% each for infinite scroll and Load more, and 100% for next-only links. The browser reached 100% in all four. These local results average ten site instances per group equally. The published_browser columns refer to the upstream browser run.

For “extract a title from a cross-origin iframe”, open Stagehand. Separate cases check Shadow DOM feedback and a nested-frame button. We checked the three targets and responses in a browser without running a model or the full agent.

[Download 40 paired runs · CSV](https://zhangmin.name/benchmark-explorer/extraction-20261217.csv) · [In-cabin voice control](https://zhangmin.name/benchmark-explorer/#item=ivista-voice-control) · [Weak-signal control](https://zhangmin.name/benchmark-explorer/#item=ivista-remote) · [App control](https://zhangmin.name/benchmark-explorer/#item=cicap-remote) · [Locks and app feedback](https://zhangmin.name/benchmark-explorer/#item=cicap-lock) · [Passive entry distance](https://zhangmin.name/benchmark-explorer/#item=cicap-key) · [Voice zones](https://zhangmin.name/benchmark-explorer/#item=ivista-zone-2026) · [Speech response timing](https://zhangmin.name/benchmark-explorer/#item=ivista-ui-time) · [Touch response timing](https://zhangmin.name/benchmark-explorer/#item=cicap-touch-ac) · [Dynamic page index](https://zhangmin.name/benchmark-explorer/#item=lexbench-web-fetch) · [Generated-site extraction](https://zhangmin.name/benchmark-explorer/#item=web-extraction-eval) · [Frames and Shadow DOM](https://zhangmin.name/benchmark-explorer/#item=stagehand-frames)

## Check self-evaluation and offline access

Open Filters to find documentation, runtime, grading, licensing and budget options. Check questions, references, scoring code, submissions and results by split. A labeled validation set can support self-evaluation while a hidden test still requires official scoring.

Self-evaluation can require web tools, model judges, containers or specific hardware. If a scorer runs on CPU, still check inference hardware. Setup may require downloading data, code or weights.

For official scores, check submission status and the matching version first. MMBench closed online scoring. Historical results and local splits have separate entries. This directory offers guidance and links without accepting models or running evaluations.

[C-Eval splits](https://zhangmin.name/benchmark-explorer/#item=ceval) · [MMBench online and local](https://zhangmin.name/benchmark-explorer/#item=mmbench)

## Check licensing by component

Data terms apply to the stated release or split. Repository terms describe the linked repository files. Check source media, weights and external services separately. Downloads, free registration or open-source code alone do not establish commercial rights to data.

SciFact lists separate terms for claim annotations, abstracts and code, while a hosted card has a different declaration. Identify your files first. For mixed or unknown terms, open the source and confirm permission with the rights holder.

License or upstream details can include material that still needs clearance. Search for “explicit dataset license” to see splits with research restrictions, a separate approval requirement or stated commercial conditions. The commercial filter requires evidence for the stated split. Attribution or other obligations may apply. A label alone, a conflict or unclear scope does not qualify.

Terms checked records when the directory reviewed the source. The Social IQA v1.4 archive includes LICENCE-CC-BY-4.txt. The HateXplain card lists two different licenses. Resolve that discrepancy before reuse.

[SciFact terms](https://zhangmin.name/benchmark-explorer/#item=scifact) · [Social IQA release terms](https://zhangmin.name/benchmark-explorer/#item=socialiqa) · [HateXplain licensing conflict](https://zhangmin.name/benchmark-explorer/#item=hatexplain) · [Upstream rights to check](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&license=upstream) · [Stated usage conditions](https://zhangmin.name/benchmark-explorer/#tab=bench&documented=usageScope) · [Repository terms](https://zhangmin.name/benchmark-explorer/#documented=repository) · [Unverified data terms](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&license=unverified)

## Download maintenance and license reviews

On 2026-12-18 we revisited 37 maintenance and 23 data-license questions. Two projects overlap, leaving 58 distinct IDs. NorQuAD can be pinned to the 472 test records in ltg/norquad. Preserve composite keys because original IDs repeat. Maintenance is unresolved for 36 projects. All 23 prior data grants remain unverified, as does the new Mercedes-Benz sample, bringing the catalog total to 24.

The 2026-12-17 review covers 131 original IDs, including 100 involving teams from China or the US. Fourteen IDs occur in both the 40 maintenance and 105 licensing checks. The extracts preserve the bilingual findings. Catalog links open current details.

The Q-Bench finding applies to A1 development data only. WenetSpeech published corrections. The legal-hallucination-bench questions changed and prior results apply to the earlier version. Another 37 records retain review flags. Check dates and material changes are separate. A blank date means unconfirmed.

The licensing file lists 115 usage paths. By distinct project, 49 need upstream checks, 17 have mixed terms, 8 restrict use to research or noncommercial purposes, 6 have labels only, 2 have evidence for conditional commercial evaluation, and 23 lack confirmed data terms. Seek clarification from rights holders where necessary.

[18 Dec follow-up · 60-row CSV](https://zhangmin.name/benchmark-explorer/followup-20261218.csv) · [Download maintenance findings · 40-row CSV](https://zhangmin.name/benchmark-explorer/maintenance-20261217.csv) · [Download data terms · 115-row CSV](https://zhangmin.name/benchmark-explorer/licenses-20261217.csv) · [NorQuAD test split](https://zhangmin.name/benchmark-explorer/#item=norquad) · [Q-Bench · A1](https://zhangmin.name/benchmark-explorer/#item=q-bench) · [WenetSpeech corrections](https://zhangmin.name/benchmark-explorer/#item=wenetspeech) · [Legal citation versions](https://zhangmin.name/benchmark-explorer/#item=law-citation-cn) · [China · pending maintenance](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=CN&status=review) · [US · pending maintenance](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=US&status=review) · [China · unverified data terms](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=CN&license=unverified) · [US · unverified data terms](https://zhangmin.name/benchmark-explorer/#tab=bench&targetType=bench&country=US&license=unverified)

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
