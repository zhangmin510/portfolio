// Two actions per topic and one hand-picked continuation, independent of publication order.
export const guides = {
  'celestron-90dx-guide': [
    '先看开头三张图，比一比月亮、木星和昴星团在目镜里各占多大。',
    '查当月的高度表，挑一个 30° 以上的目标，按步骤找到它，再和模拟图对照。',
    'riemann-hypothesis',
  ],
  'us-china-leadership-teams': [
    '先看开头的对齐说明，弄清为什么要拿总书记、国家主席、军委主席三个职务合起来和美国总统比。',
    '在四圈人里各挑一个美国和中国的岗位，对照谁任命、管什么，再看中国条目标的是官方、研究、媒体还是推断。',
    'official-tenures',
  ],
  'emerging-languages': [
    '先拆解 Bun，看看你写的语言、执行脚本的运行时与实现工具的语言各负责哪一层。',
    '到「代码实验」选择 Rattle，勾选第二条规则，看看哪 81 组错误结果会被拦下。',
    'ai-infra-book',
  ],
  'ai-pain-points': [
    '先试「查表格」，算一遍只含已付款订单的金额，打开完整步骤，看看怎样验收。',
    '从问题地图中选一个最近遇到的症状，复制指令试一次，再到「我的记录」写下有效和仍然出错的部分。',
    'personal-enterprise-context',
  ],
  'personal-enterprise-context': [
    '先读一遍客户周报，再把收件人换成项目组。注意哪条内部记录只在组内出现。',
    '把收件人改回客户，关闭写作偏好，再确认发送。对比措辞、可用事实和操作权限分别受什么影响。',
    'search-evaluation',
  ],
  'ai-search-benchmark-paper': [
    '找一项熟悉的搜索任务，看看它从哪里出题、多久需要更新。',
    '在空白查找里同时选两个维度，先读命中项，再看最接近的基准还缺什么。',
    'search-quality-atlas',
  ],
  'car-maintenance': [
    '找到自己车型的保养手册，记下车龄和当前里程。',
    '换一次用车工况，对比下次安排，再回到手册核对每个项目的周期。',
  ],
  'investment-atlas': [
    '从股票、基金、期权中选一项，看看示例里有哪些成本。',
    '在虚构案例里只改一次加仓价格，比较平均成本和回本涨幅的变化。',
    'china-balance-sheet',
  ],
  'human-ai-agreement': [
    '两组判断都能达到 90% 一致。先猜猜，人工拦下的回答里，有多少条 AI 也拦下了？',
    '在「为什么不一致」中把一致率固定在 0.90，将正类占比从 0.50 调到 0.95，观察 κ 如何变化。',
    'eval-quest',
  ],
  'china-us-ai-compute': [
    '先看规模页，确认这一组数字按什么单位和年份统计。',
    '选一款芯片，沿合作网络追踪芯片厂和云厂的连接，打开对应的来源。',
    'ai-compute-atlas',
  ],
  'politics-panorama': [
    '选一场熟悉的会议，从一项决议出发找它可能影响的生活指标。',
    '沿传导链读到就业、物价或收入，再找出哪一步最依赖假设。',
    'us-congress-institutions',
  ],
  'senior-health': [
    '从系统总览开始，找到专题里的急症提示和资料来源。',
    '对照男女共性与差异，分开记录需要了解的信号和想向医生确认的问题。',
  ],
  'agi-panorama': [
    '先挑一条你最看重的 AGI 标准，读完定义再给出判断。',
    '保持证据不变，切换判定规则，找出会让结论翻转的那一项。',
    'recursive-self-improvement',
  ],
  'zhuhai-airshow': [
    '在定位图里找出珠海和另一场熟悉的航展。',
    '切换规模与国际化指标，留意两场航展的顺序，再核对统计口径。',
    'china-us-ai-compute',
  ],
  'llm-train-infer-pipeline': [
    '沿全流程找到训练、预填充和逐词生成三个位置。',
    '在 KV 显存估算器里把上下文长度加倍，保留其他参数，看看显存需求怎样变。',
    'ai-infra-book',
  ],
  'child-health': [
    '先选年龄阶段，查看这一阶段的主题和急症提示。',
    '选一项症状，对照家庭观察与就医提示，把疑问记下来向医生确认。',
    'girl-growth-1-7',
  ],
  pstack: [
    '选一个自己做过的开发任务，先写下一条可检查的完成条件。',
    '用同一个任务切换编程工具，对比提示词里怎样复现问题、收集证据和验收。',
    'deepseek-harness',
  ],
  'fed-rate-cycles': [
    '挑一轮调息，看清起止日期与各市场的计价币种。',
    '固定同一段时期，比较两类资产的累计变化与最大回撤，再看数据缺口。',
    'investment-atlas',
  ],
  'search-quality-atlas': [
    '先把一次搜索拆成找文档、回答问题和给出依据。',
    '对照两款产品，检查它们公开的评测是否衡量同一个环节。',
    'ai-search-benchmark-paper',
  ],
  'us-congress-institutions': [
    '顺着时间轴看看两院如何形成，再比较任期。',
    '跟随同一法案切换立法程序，标出需要两院分别表决的步骤。',
    'us-congress',
  ],
  'toddler-dance': [
    '按年龄选一支舞，先看慢动作和口令。',
    '对照热身、律动和收尾三个阶段，记下最喜欢的动作。',
    'girl-growth-1-7',
  ],
  'us-congress': [
    '先找出法案经过的委员会，再看听证室里的角色。',
    '换一个证人身份和回应方式，对比同样五分钟里能问到的信息。',
    'us-congress-institutions',
  ],
  'communication-principles': [
    '先选一段似曾相识的日常对话，想好自己会怎么接。',
    '比较几种回应，找出哪一句把对人下判断变成了描述具体情况。',
    'girl-growth-1-7',
  ],
  'china-balance-sheet': [
    '先用示例数字认清表里的资产、负债和净资产。',
    '用虚构数字改动一笔贷款，再对照部门关系图，找到同一笔债务的另一端。',
    'investment-atlas',
  ],
  'official-tenures': [
    '搜索一个人物或机构，查看一段任职记录的起止日期。',
    '把两个名字放进关系图，前后移动日期，找出任期重叠的那一段。',
    'politics-panorama',
  ],
  'riemann-hypothesis': [
    '从素数分布问题开始，看看黎曼猜想试图解释什么。',
    '在实验中观察重建曲线的变化，再把证明路线、形式化和独立核验分开阅读。',
  ],
  'hongguo-short-drama': [
    '先看制作流程，找出一集短剧从剧本到送审的几个环节。',
    '选一个场景，对照剧本、分镜和成片要求，列出要准备的素材。',
    'video-generation-atlas',
  ],
  'ai-equity-atlas': [
    '先找一个产业环节，再看公司为什么被归在这里。',
    '打开一只主题 ETF，对照跟踪指数和成分记录，核对公司业务依据。',
    'ai-company-atlas',
  ],
  'ai-infra-book': [
    '从八层剖面里点开一个标橙色的层，看它卡在哪里、2026 年有什么突破。',
    '沿着这一层的「原书怎么算」进入对应小节，读完试一道自测题。',
    'llm-train-infer-pipeline',
  ],
  'deepseek-harness': [
    '从一次文件读取开始，沿图找到模型请求和工具调用。',
    '追踪工具结果怎样回到模型，看看在哪个节点需要权限判断。',
    'managed-agent-atlas',
  ],
  'model-benchmark-atlas': [
    '先选一家厂商和一个年份，打开一道评测示例。',
    '换一家厂商，比较同名任务的版本、打分方法与运行条件是否一致。',
    'ai-evaluation-atlas',
  ],
  'mac-mini-use-cases': [
    '按想完成的任务选一个场景，查看所需设备。',
    '对照两个案例，把所需软件和实际操作列成一份清单。',
    'pstack',
  ],
  'gta-series': [
    '在发行年表里找到最熟悉的一作。',
    '沿城市谱系换到另一作，比较视角、地图和玩法怎样变化。',
  ],
  'recursive-self-improvement': [
    '先分清被改进的模型和执行改进的系统。',
    '在反馈实验里只改变一项条件，对比逐轮得分和隐藏测试结果。',
    'agi-panorama',
  ],
  'ai-subscription-token-atlas': [
    '选一个模型，分清输入、输出和缓存的单价。',
    '保持任务量相同，调整重试次数，观察当月估算费用的变化。',
    'llm-landscape-atlas',
  ],
  'minimind-nanochat-panorama': [
    '把两个项目放到同一条训练流程上，找到数据入口。',
    '选择同一个训练环节，对照两个项目的实现和所需资源。',
    'llm-training-atlas',
  ],
  'girl-growth-1-7': [
    '按月龄找到当前阶段，挑一个日常观察场景。',
    '比较前后两个月的活动提示，选一句适合家里的亲子话术。',
    'toddler-dance',
  ],
  'video-generation-atlas': [
    '沿技术年表找到一款熟悉的视频生成模型。',
    '对照相邻两代模型的技术路线与公开示例，注意各自适用的场景。',
    'hongguo-short-drama',
  ],
  'search-panorama': [
    '从一条查询开始，分清找回文档与生成回答。',
    '沿图对照一次检索和多步研究，看看评测需要多核实哪些环节。',
    'search-quality-atlas',
  ],
  'search-technology': [
    '先找到基础检索节点，看看查询怎样得到候选结果。',
    '沿连线追踪排序与回答生成，记录两个环节各自需要的输入。',
    'search-evaluation',
  ],
  'search-evaluation': [
    '从一次熟悉的搜索出发，先判断你要找文档还是要答案。',
    '对照检索排序和回答质量两个节点，比较各自需要的标注。',
    'ai-search-benchmark-paper',
  ],
  'agent-evolution-atlas': [
    '在时间线上找出从回答问题到动手操作的转折。',
    '挑一个 Agent 架构，沿工具调用找到状态保存和任务反馈的位置。',
    'managed-agent-atlas',
  ],
  'open-model-finetuning-atlas': [
    '选一个具体任务，先找出训练样本应包含的字段。',
    '对照两种微调方法，比较训练时更新的参数和交付产物。',
    'llm-distillation-atlas',
  ],
  'llm-distillation-atlas': [
    '在总览里找到教师模型、学生模型与训练数据。',
    '选一种方法，沿流程检查学生接收哪些信号，最后怎样验证效果。',
    'open-model-finetuning-atlas',
  ],
  'ai-evaluation-panorama': [
    '在时间线上找出一道熟悉的评测任务。',
    '沿一次评测方式的变化，比较前后两种方法各自能看见的错误。',
    'ai-evaluation-atlas',
  ],
  'ai-compute-atlas': [
    '在地图上选一个项目，先确认它目前处于什么阶段。',
    '筛选同一区域的两个项目，区分规划规模和已投产规模，再打开资料来源。',
    'china-us-ai-compute',
  ],
  'ai-company-atlas': [
    '选一家熟悉的公司，查看它所在的环节和业务方向。',
    '找到同一环节的另一家公司，比较两者提供的产品和服务对象。',
    'llm-landscape-atlas',
  ],
  'llm-landscape-atlas': [
    '在目录里找到一个模型的准确版本和发布时间。',
    '选择两个有官方报价的版本，在同一用量下比较输入和输出成本。',
    'ai-subscription-token-atlas',
  ],
  'llm-training-atlas': [
    '沿流程找到数据进入模型的第一步。',
    '选一段训练样本，看看哪些内容用于提供上下文，哪些参与计算损失。',
    'llm-train-infer-pipeline',
  ],
  'ai-evaluation-atlas': [
    '选择一条评测赛道，看看有哪些具体方向。',
    '在同一方向打开两个基准，比较任务、评测方法和适用范围。',
    'model-benchmark-atlas',
  ],
  'eval-quest': [
    '从第一关的量尺问题开始，选一个你愿意用来比较模型的指标。',
    '在实验工坊打开「配对比较」，调整新答对与新答错的题数，观察净改善。',
    'human-ai-agreement',
  ],
  'managed-agent-atlas': [
    '从任务入口出发，找到状态保存和工具调用。',
    '走一遍失败恢复案例，标出能直接重试和需要人工审核的动作。',
    'deepseek-harness',
  ],
}
