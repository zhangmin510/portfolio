// The three labels in the footer are reading prompts, never measured values.
// Pages with an original photograph/illustration keep the cover in their source.
const cards = [
  [
    'celestron-90dx-guide',
    '目镜里的土星，',
    '到底有多大？',
    '按口径和视场算出 56 张模拟图。',
    '找目标 看大小 逐月查',
    'telescope',
  ],
  [
    'us-china-leadership-teams',
    '两位领导人，',
    '身边都有谁？',
    '从贴身秘书到执行部门，左右对照。',
    '贴身 中枢 执行',
    'people',
  ],
  [
    'emerging-languages',
    'Bun 改用 Rust，',
    '我的代码要改吗？',
    '从一段 TypeScript 读懂语言和运行时。',
    '语言 运行时 工具链',
    'languages',
  ],
  [
    'ai-pain-points',
    'AI 又做错了，',
    '这次怎么改？',
    '从 18 个问题中找到处理办法。',
    '定位问题 修正步骤 验收方法',
    'loop',
  ],
  [
    'personal-enterprise-context',
    '同一句请求，',
    'AI 该用哪些信息？',
    '换个收件人，看哪些资料还能用。',
    '个人偏好 企业知识 行动权限',
    'context',
  ],
  [
    'notes',
    '先猜一个答案，',
    '再动手验证。',
    '三个小实验，拆开评测数字背后的问题。',
    '先猜 试算 复核',
    'book',
  ],
  [
    'note-agreement',
    '判断一致九成，',
    '也会全漏掉？',
    '把人工和 AI 拦下的名单放在一起看。',
    '通过率 一致率 分歧',
    'people',
  ],
  [
    'note-upgrade',
    '模型涨了 6 分，',
    '还会丢掉 20 题？',
    '改一改退步的代价，再看总分。',
    '进步 退步 代价',
    'sliders',
  ],
  [
    'note-search',
    '十篇全都对，',
    '还漏了什么？',
    '给每多读一篇和每漏掉一篇标个价。',
    '查准率 查全率 成本',
    'search',
  ],
  [
    'panoramas',
    '从一个问题',
    '走进全景图',
    '挑一个主题，沿着导读做一次小实验。',
    '找问题 看导读 动手试',
    'map',
  ],
  [
    'car-maintenance',
    '下一次保养，',
    '先查什么？',
    '切换用车工况，再回到手册核对。',
    '车龄 里程 工况',
    'wheel',
  ],
  [
    'investment-atlas',
    '加仓以后，',
    '回本要涨多少？',
    '用虚构的买入记录，试算成本和涨幅。',
    '价格 数量 均价',
    'coins',
  ],
  [
    'china-us-ai-compute',
    '一颗芯片，',
    '谁在用它？',
    '沿合作关系，查看厂商和云服务商。',
    '芯片 云厂商 集群',
    'chip',
  ],
  [
    'politics-panorama',
    '一项政策，',
    '如何走进日常？',
    '顺着传导链，检查每一步的假设。',
    '政策 就业 收入',
    'columns',
  ],
  [
    'senior-health',
    '六十岁以后，',
    '该问医生什么？',
    '整理观察记录，准备下一次就诊的问题。',
    '信号 记录 咨询',
    'pulse',
  ],
  [
    'agi-panorama',
    '同一组证据，',
    '能判定 AGI 吗？',
    '换一套判定标准，看看结论如何变化。',
    '能力 证据 判定',
    'balance',
  ],
  [
    'zhuhai-airshow',
    '比较两场航展，',
    '先看什么？',
    '在规模与国际化之间切换，核对口径。',
    '规模 参展方 口径',
    'plane',
  ],
  [
    'child-health',
    '孩子不舒服，',
    '该记下什么？',
    '按年龄查看观察提示，整理就诊问题。',
    '年龄 症状 变化',
    'pulse',
  ],
  [
    'pstack',
    'AI 写完代码，',
    '怎么验收？',
    '给不同工具同一项任务，对照工作流。',
    '复现 证据 验收',
    'prompt',
  ],
  [
    'fed-rate-cycles',
    '同一轮降息，',
    '资产走势相同吗？',
    '选定一段时间，把回报与回撤分开看。',
    '利率 回报 回撤',
    'coins',
  ],
  [
    'search-quality-atlas',
    '两家搜索产品，',
    '测的是一回事吗？',
    '从公开资料里找到实际评测的环节。',
    '召回 排序 答案',
    'search',
  ],
  [
    'us-congress-institutions',
    '一份法案，',
    '怎样走过两院？',
    '跟随同一份法案，切换立法程序。',
    '提案 审议 表决',
    'columns',
  ],
  [
    'toddler-dance',
    '一起跟着节拍，',
    '跳支小舞吧。',
    '挑一段适合亲子互动的小动作。',
    '热身 律动 收尾',
    'music',
  ],
  [
    'us-congress',
    '五分钟听证，',
    '能问出什么？',
    '换一个证人角色，比较回应的差别。',
    '证人 提问 回应',
    'mic',
  ],
  [
    'china-balance-sheet',
    '你欠的一笔钱，',
    '是谁的资产？',
    '改一笔虚构的贷款，追踪借贷两端。',
    '家庭 银行 企业',
    'balance',
  ],
  [
    'official-tenures',
    '两个人的任期，',
    '何时有过交集？',
    '选择两个人，沿时间轴核对任职记录。',
    '姓名 机构 时间',
    'people',
  ],
  [
    'riemann-hypothesis',
    '质数的分布，',
    '与零点有何关系？',
    '动手观察重建曲线，再回看研究历程。',
    '质数 零点 曲线',
    'wave',
  ],
  [
    'ai-infra-book',
    '模型跑得慢，',
    '瓶颈在哪里？',
    '查一个概念，读一节，再做一道自测题。',
    '计算 存储 通信',
    'book',
  ],
  [
    'deepseek-harness',
    '模型调用工具，',
    '结果去了哪里？',
    '跟着一次调用，寻找权限判断的位置。',
    '模型 工具 反馈',
    'loop',
  ],
  [
    'model-benchmark-atlas',
    '同名的评测，',
    '分数能直接比吗？',
    '对照不同厂商披露的版本和运行条件。',
    '任务 版本 计分',
    'balance',
  ],
  [
    'recursive-self-improvement',
    '越改越好，',
    '还是记住了题？',
    '比较逐轮成绩和隐藏测试的差异。',
    '生成 反馈 复测',
    'loop',
  ],
  [
    'ai-subscription-token-atlas',
    '同样的任务，',
    '每月花多少钱？',
    '试着多重试一次，看看估算怎么变。',
    '用量 重试 账单',
    'coins',
  ],
  [
    'minimind-nanochat-panorama',
    '从零训练，',
    '两套代码怎么读？',
    '把 MiniMind 与 nanochat 放在一起看。',
    '数据 训练 推理',
    'prompt',
  ],
  [
    'girl-growth-1-7',
    '孩子又长大了，',
    '一起玩点什么？',
    '翻看相邻两个月的亲子活动和对话。',
    '月份 游戏 对话',
    'flower',
  ],
  [
    'video-generation-atlas',
    '从文字到画面，',
    '视频怎样生成？',
    '选两代模型，对照技术路线与示例。',
    '提示词 模型 画面',
    'video',
  ],
  [
    'search-panorama',
    '一次搜索，',
    '还是多步研究？',
    '看问题如何变成检索、阅读和核对。',
    '提问 取证 核实',
    'map',
  ],
  [
    'search-technology',
    '从网页到答案，',
    '中间发生了什么？',
    '跟着一条连线，读懂排序与生成。',
    '索引 排序 生成',
    'search',
  ],
  [
    'search-evaluation',
    '搜对了网页，',
    '就能答对吗？',
    '把检索质量和回答质量分开测。',
    '排序 标注 答案',
    'balance',
  ],
  [
    'agent-evolution-atlas',
    '一个 Agent，',
    '怎么记住上一步？',
    '沿着工具调用，追踪状态和反馈。',
    '计划 工具 记忆',
    'loop',
  ],
  [
    'open-model-finetuning-atlas',
    '微调模型，',
    '改了哪些参数？',
    '对比不同做法和最终交付的文件。',
    '底座 参数 产物',
    'sliders',
  ],
  [
    'llm-distillation-atlas',
    '一个小模型，',
    '怎样向大模型学？',
    '追踪教师信号，检查学生的学习效果。',
    '教师 信号 学生',
    'people',
  ],
  [
    'ai-evaluation-panorama',
    '评测怎么变，',
    '才看得见新错误？',
    '回到关键转折点，对照前后的方法。',
    '任务 方法 错误',
    'search',
  ],
  [
    'ai-compute-atlas',
    '一座算力中心，',
    '真的投产了吗？',
    '在同一区域比较两项工程，核对来源。',
    '选址 规划 投产',
    'chip',
  ],
  [
    'ai-company-atlas',
    '两家 AI 公司，',
    '服务同一群人吗？',
    '从产业链的同一环节看产品和客户。',
    '环节 产品 客户',
    'map',
  ],
  [
    'llm-landscape-atlas',
    '两个模型，',
    '用起来差多少钱？',
    '固定输入与输出，对照公开报价。',
    '模型 用量 报价',
    'coins',
  ],
  [
    'llm-training-atlas',
    '一段训练样本，',
    '模型在学哪部分？',
    '区分上下文和参与计算损失的内容。',
    '输入 预测 损失',
    'sliders',
  ],
  [
    'ai-evaluation-atlas',
    '同一个任务，',
    '该用哪个基准？',
    '对比评测方法，找到适用范围。',
    '任务 基准 边界',
    'balance',
  ],
  [
    'eval-quest',
    '模型高了 6 分，',
    '就值得换吗？',
    '把进步和退步的题分开数一遍。',
    '原成绩 新成绩 净改善',
    'quest',
  ],
  [
    'managed-agent-atlas',
    '任务失败了，',
    '谁来决定重试？',
    '走一遍恢复流程，找出需要审核的动作。',
    '故障 重试 审核',
    'loop',
  ],
]

const icons = {
  telescope:
    'M12 52L66 20L76 37L22 69ZM66 20L80 12L92 32L76 37M8 55L14 51L23 67L17 70ZM48 54V66M48 66L30 92M48 66L66 92M48 66V90',
  languages:
    'M2 57L50 81L98 57M2 71L50 95L98 71M2 43L50 67L98 43L50 19ZM39 37L28 43L39 49M61 37L72 43L61 49M54 34L46 52',
  context:
    'M32 50a11 11 0 1 1 0-22a11 11 0 1 1 0 22M12 74q0-17 20-17t20 17M56 71V25l24-9v55M80 35l12 6v30M64 35h7M64 45h7M64 55h7M7 81h89',
  book: 'M50 81Q32 68 8 77V20Q32 11 50 23Q68 11 92 20V77Q68 68 50 81V23 M19 32q10-3 20 1 M19 45q10-3 20 1 M19 58q10-3 20 1 M61 33q10-4 20-1 M61 46q10-4 20-1',
  plane:
    'M45 39V17Q50 -2 55 17V39L92 58V67L55 57V78L69 86V92L50 87L31 92V86L45 78V57L8 67V58Z',
  search:
    'M72 42A30 30 0 1 1 12 42A30 30 0 1 1 72 42M65 65L90 90 M27 36H56M27 48H44',
  pulse:
    'M15 48C-3 20 27 4 43 19L50 26L57 19C73 4 103 20 85 48L50 86L32 67 M7 54H28L39 37L53 63L62 49H75',
  chip: 'M19 19H81V81H19ZM34 34H66V66H34ZM32 7V18M50 7V18M68 7V18M32 82V93M50 82V93M68 82V93M7 32H18M7 50H18M7 68H18M82 32H93M82 50H93M82 68H93',
  prompt:
    'M8 18H92V82H8ZM8 35H92M19 26H20M28 26H29M37 26H38M26 49L39 59L26 69M49 69H70',
  columns:
    'M50 9L92 31V35H8V31ZM16 44V72M29 44V72M43 44V72M57 44V72M71 44V72M84 44V72M12 79H88M6 88H94',
  balance:
    'M50 13V85M27 86H73M16 31L84 20M16 31L4 62Q18 77 32 62ZM84 20L68 51Q82 66 96 51ZM4 62H32M68 51H96',
  people:
    'M41 35A14 14 0 1 1 13 35A14 14 0 1 1 41 35M87 35A14 14 0 1 1 59 35A14 14 0 1 1 87 35M7 80Q8 57 27 57Q42 57 45 69M55 69Q58 57 73 57Q92 57 93 80 M34 79H66M58 72L66 79L58 86',
  music:
    'M40 69V22L83 12V59M40 36L83 26M40 69A14 10 -20 1 1 13 78A14 10 -20 1 1 40 69M83 59A14 10 -20 1 1 56 68A14 10 -20 1 1 83 59',
  mic: 'M34 25A16 16 0 1 1 66 25V47A16 16 0 1 1 34 47Z M21 43V48A29 29 0 1 0 79 48V43M50 77V90M34 90H66M35 30H44M35 42H44',
  video:
    'M8 18H92V82H8Z M8 30H92M8 70H92M21 18V29M36 18V29M50 18V29M64 18V29M79 18V29M21 71V82M36 71V82M50 71V82M64 71V82M79 71V82M41 39L62 50L41 61Z',
  wheel:
    'M88 50A38 38 0 1 1 12 50A38 38 0 1 1 88 50M12 49Q50 34 88 49M41 86L35 61L14 56M59 86L65 61L86 56M56 55A6 6 0 1 1 44 55A6 6 0 1 1 56 55',
  coins:
    'M11 25A23 10 0 1 1 57 25A23 10 0 1 1 11 25M11 25V65Q11 75 34 75M57 25V36M11 39Q11 49 34 49M11 52Q11 62 32 62M91 62A23 23 0 1 1 45 62A23 23 0 1 1 91 62 M61 53L68 61L75 53M61 62H75M61 68H75M68 61V74',
  wave: 'M7 50H93M14 15V85M8 66C24 66 27 12 40 12S59 88 70 88S81 27 93 27M30 21V79M55 21V79M79 21V79',
  loop: 'M16 44A35 35 0 0 1 81 32L64 31M81 32L85 15M84 56A35 35 0 0 1 19 68L36 69M19 68L15 85M36 48L47 59L65 39',
  sliders:
    'M13 22H27M44 22H87M13 50H58M75 50H87M13 78H37M54 78H87M27 14H44V30H27ZM58 42H75V58H58ZM37 70H54V86H37Z',
  map: 'M11 20L37 12L63 20L89 12V80L63 88L37 80L11 88ZM37 12V36M37 55V80M63 20V47M63 69V88M21 55C46 20 53 86 79 46M76 36L86 46M86 36L76 46',
  flower:
    'M50 44C22 18 34 9 50 9S78 18 50 44C76 16 85 28 85 44S76 72 50 44C78 70 66 79 50 79S22 70 50 44C24 72 15 60 15 44S24 16 50 44M50 80V93M51 92Q70 85 84 87',
  quest:
    'M11 79L35 43L46 58L68 24L91 79ZM26 58L35 64L44 56M57 42L70 48L78 42M68 24V7L88 12L68 18',
}
export function atlasArt(manifest) {
  const entries = new Map(manifest.pages.map((page) => [page.slug, page]))
  const colors = ['#89e6c3', '#ffbc74', '#a1bcff', '#e1b1f4', '#ffb3ac']
  const categories = [...new Set(manifest.pages.map((page) => page.category))]
  return cards.map(([slug, first, second, note, labels, icon]) => {
    const story = slug === 'notes' || slug.startsWith('note-')
    const page = story
      ? { title: '实验手记', category: '张敏' }
      : slug === 'panoramas'
        ? { title: '全景图目录', category: '张敏' }
        : entries.get(slug)
    const color =
      colors[
        (categories.indexOf(page.category) + colors.length) % colors.length
      ]
    if (!icons[icon]) throw new Error(icon)
    const drawing = `<svg viewBox="0 0 340 312" width="340" height="312" style="flex:none" fill="none" color="${color}">
      <g stroke="currentColor">
        <circle cx="170" cy="156" r="145" opacity=".2"/>
        <circle cx="170" cy="156" r="127" stroke-width="3" stroke-dasharray="1 9" opacity=".5"/>
        <ellipse cx="170" cy="156" rx="169" ry="60" transform="rotate(-38,170,156)" opacity=".35"/>
        <circle cx="170" cy="156" r="102" fill="#14212a" stroke-width="2" stroke-opacity=".8"/>
        <circle cx="56" cy="68" r="6" fill="#0d1117" stroke-width="2"/>
        <circle cx="286" cy="243" r="6" fill="currentColor"/>
        <path d="${icons[icon]}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" transform="translate(98 84) scale(1.44)"/>
      </g></svg>`
    const topics = labels.split(' ')
    return [
      slug,
      page.category + '　/　' + page.title,
      `${first}<br><em style="color:${color}">${second}</em>`,
      note,
      drawing,
      `<b style="color:${color}">${topics[0]}</b>　 /　 ${topics[1]}　 /　 ${topics[2]}`,
      story ? '读手记，动手试' : '展开全景图',
    ]
  })
}
