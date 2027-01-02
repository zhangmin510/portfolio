# Terminal Portfolio

张敏的 AI 评测实验、学习路线、实验手记与交互全景图，基于 React + TypeScript + Vite 构建。

- 个人主页：[zhangmin.name](https://zhangmin.name/)
- 全景图目录：[zhangmin.name/panoramas/](https://zhangmin.name/panoramas/)

## 功能特性

- 首页可以切换人机一致性、模型升级和检索三个实验，分享链接保留样本。按 `/` 搜索，按 `⌘ K` 或 `Ctrl K` 进入终端
- [实验手记](https://zhangmin.name/notes/)可切换日夜模式、调整参数、下载 Markdown 和订阅[手记 RSS](https://zhangmin.name/notes/feed.xml)
- [三条学习路线](https://zhangmin.name/#paths)提供练习清单和深度链接。学习进度与专题收藏保存在浏览器本地，分享链接不带这些数据
- [年岁有词](https://zhangmin.name/keyword-film/)支持按六个有记录的年份定位，不自动播放
- 首页直接提供十三个网站入口，`sites` / `websites` 命令可查看介绍，`cd sites` 可按目录浏览
- `panoramas` 命令与全景图入口，连接 52 张独立目录发布的交互图谱
- 评测探索局：12 关游戏式知识地图、24 道情境挑战、4 个实验与全书阅读，进度本地保存
- 全景图目录支持主题筛选、关键词搜索与手机浏览，可切换[更新摘要](https://zhangmin.name/panoramas/?view=updates)查看每张图最近补充的内容。详见[本轮资料与统计期](docs/panoramas-2027-01-01.md)
- 真实表单驱动的命令行交互，兼容键盘、触屏与屏幕阅读器
- 命令历史 (↑/↓ 键)
- Tab 自动补全
- 支持目录切换、路径补全及 `pwd`、`ls`、`cat`、`history` 等内容浏览命令
- 支持 Ctrl+C 中断、Ctrl+L 清屏和常用终端行编辑快捷键
- 支持多种命令：`about`、`skills`、`projects`、`contact`、`neofetch` 等
- 可关闭并记忆偏好的机械键盘按键音效（Web Audio API）
- `hello world` 彩蛋：ASCII Art 逐行打字动画
- 键盘 & 鼠标可视化在桌面端默认显示，可通过 `keys:on/off` 开关并记住偏好
- 支持 `prefers-reduced-motion`
- 完整的 Open Graph、JSON-LD、robots、sitemap 与静态 404
- CSP、安全响应头和哈希资源长期缓存

## 终端交互

点击终端空白处开始输入，使用 `help` 查看命令。`projects` 显示三个精选项目，
`panoramas` 显示全景图与访问链接，也可以按目录浏览：

```text
ls
cd projects
cat obsidian-podium.md
cd ../panoramas
cat ai-subscription-token-atlas.html
cd ~
```

↑ / ↓ 浏览命令历史，Tab 补全命令或路径；Ctrl+C 取消当前输入，
Ctrl+L 清屏，Ctrl+A / E 移动到行首 / 行尾。页面内容以终端输出形式展示。

输入 `留言` 或 `feedback` 可在主页匿名留言，也可用 GitHub 账号发布。留言公开显示在 [portfolio Issues](https://github.com/zhangmin510/portfolio/issues)。

## 网站导航

| 网站 | 入口 |
| --- | --- |
| 全景图 · 知识地图 | [全景图总览](https://zhangmin.name/panoramas/) |
| Benchmark Explorer · 全球 AI 评测导航 | [检索与对比](https://zhangmin.name/benchmark-explorer/) |
| 评测探索局 · 游戏式评测学习 | [进入知识远征](https://zhangmin.name/panoramas/eval-quest/) |
| 评测前沿 · 模型与 Agent 评测 | [b.zhangmin.name](https://b.zhangmin.name/) |
| EvalTube · AI 评测视频 | [evaltube.zhangmin.name](https://evaltube.zhangmin.name/) |
| EvalPapers · 评测论文 | [evalpapers.zhangmin.name](https://evalpapers.zhangmin.name/)（[备用入口](https://evalpapers.zhangmin.workers.dev/)） |
| AI Time Capsule · AI 历史档案 | [timecapsule.zhangmin.name](https://timecapsule.zhangmin.name/) |
| AutoEval · 检索实验 | [autoeval.zhangmin.name](https://autoeval.zhangmin.name/) |
| 栈城日常 · 程序员生活模拟 | [programmer-life.zhangmin.name](https://programmer-life.zhangmin.name/) |
| 二阶魔方实验室 · 互动式教程 | [zhangmin.name/cube-guide/](https://zhangmin.name/cube-guide/) |
| 中国政策雷达 · 政策观察 | [zhengce.zhangmin.name](https://zhengce.zhangmin.name/) |
| 权重实验室 · 模型权重与推理 | [weights.zhangmin.name](https://weights.zhangmin.name/) |

导航数据统一维护在 `src/data/sites.json`，由 `src/data/portfolio.ts` 导出 `WEBSITES`，同时用于首页链接、终端输出和虚拟目录。

子项目的源码与构建说明见[子站目录](sites/README.md)，其中 Benchmark Explorer、中华舆图和评测探索局作为主页子路径发布，共用主页的 Cloudflare 部署。评测前沿的 Cloudflare 配置维护在 [AIHOT 的 `eval-frontier` 分支](https://github.com/zhangmin510/AIHOT/tree/eval-frontier/deploy/cloudflare)。

## 全景图目录

内容涵盖公共治理、数学与科学、模型与训练、Agent 与搜索、评测与可靠性、行业与基础设施、生活与成长、游戏与文化、硬件与桌面、市场与产业链，以及影视与创作。
以下目录均位于 `/panoramas/` 下，可直接访问或分享。

| 全景图 | 目录链接 |
| --- | --- |
| 星特朗 90DX 观测手册 | [celestron-90dx-guide/](https://zhangmin.name/panoramas/celestron-90dx-guide/) |
| 美中最高领导人班底对比 | [us-china-leadership-teams/](https://zhangmin.name/panoramas/us-china-leadership-teams/) |
| 新兴编程语言全景图 | [emerging-languages/](https://zhangmin.name/panoramas/emerging-languages/) |
| AI 使用痛点与解决方案全景图 | [ai-pain-points/](https://zhangmin.name/panoramas/ai-pain-points/) |
| 个人与企业上下文全景图 | [personal-enterprise-context/](https://zhangmin.name/panoramas/personal-enterprise-context/) |
| AI 搜索评测论文全景图 | [ai-search-benchmark-paper/](https://zhangmin.name/panoramas/ai-search-benchmark-paper/) |
| 油车保养全景图 | [car-maintenance/](https://zhangmin.name/panoramas/car-maintenance/) |
| 投资全景图 | [investment-atlas/](https://zhangmin.name/panoramas/investment-atlas/) |
| 人机一致性全景图 | [human-ai-agreement/](https://zhangmin.name/panoramas/human-ai-agreement/) |
| 中美 AI 算力全景 | [china-us-ai-compute/](https://zhangmin.name/panoramas/china-us-ai-compute/) |
| 政治全景图 | [politics-panorama/](https://zhangmin.name/panoramas/politics-panorama/) |
| 60 岁以后常见病全景图 | [senior-health/](https://zhangmin.name/panoramas/senior-health/) |
| AGI 全景图与判定器 | [agi-panorama/](https://zhangmin.name/panoramas/agi-panorama/) |
| 珠海航展全景对比 | [zhuhai-airshow/](https://zhangmin.name/panoramas/zhuhai-airshow/) |
| 大模型训练与推理全流程 | [llm-train-infer-pipeline/](https://zhangmin.name/panoramas/llm-train-infer-pipeline/) |
| 0–18 岁儿童常见病速查 | [child-health/](https://zhangmin.name/panoramas/child-health/) |
| PStack 与 AI 编程工作流全景图 | [pstack/](https://zhangmin.name/panoramas/pstack/) |
| 美元加息降息周期全景图 | [fed-rate-cycles/](https://zhangmin.name/panoramas/fed-rate-cycles/) |
| 中美搜索产品评测全景图 | [search-quality-atlas/](https://zhangmin.name/panoramas/search-quality-atlas/) |
| 美国国会制度全景图 | [us-congress-institutions/](https://zhangmin.name/panoramas/us-congress-institutions/) |
| 1–3岁宝宝律动舞 | [toddler-dance/](https://zhangmin.name/panoramas/toddler-dance/) |
| 美国国会运作与听证全景图 | [us-congress/](https://zhangmin.name/panoramas/us-congress/) |
| 《沟通的原则》交互全景图 | [communication-principles/](https://zhangmin.name/panoramas/communication-principles/) |
| 中国资产负债表全景图 | [china-balance-sheet/](https://zhangmin.name/panoramas/china-balance-sheet/) |
| 高官任职变动追踪 | [official-tenures/](https://zhangmin.name/panoramas/official-tenures/) |
| 黎曼猜想全景图 | [riemann-hypothesis/](https://zhangmin.name/panoramas/riemann-hypothesis/) |
| 红果短剧制作全景图 | [hongguo-short-drama/](https://zhangmin.name/panoramas/hongguo-short-drama/) |
| AI 全产业链上市公司图谱 | [ai-equity-atlas/](https://zhangmin.name/panoramas/ai-equity-atlas/) |
| AI Infra 全景图 | [ai-infra-book/](https://zhangmin.name/panoramas/ai-infra-book/) |
| DeepSeek Harness 全景图 | [deepseek-harness/](https://zhangmin.name/panoramas/deepseek-harness/) |
| 大模型评测图鉴 | [model-benchmark-atlas/](https://zhangmin.name/panoramas/model-benchmark-atlas/) |
| Mac mini 使用场景全景图 | [mac-mini-use-cases/](https://zhangmin.name/panoramas/mac-mini-use-cases/) |
| GTA 系列全景图 | [gta-series/](https://zhangmin.name/panoramas/gta-series/) |
| RSI · 递归自我改进全景图 | [recursive-self-improvement/](https://zhangmin.name/panoramas/recursive-self-improvement/) |
| 评测探索局：从度量衡到 AI 智能体 | [eval-quest/](https://zhangmin.name/panoramas/eval-quest/) |
| Managed Agent 全景图 | [managed-agent-atlas/](https://zhangmin.name/panoramas/managed-agent-atlas/) |
| AI 订阅与 Token Plan 全景图 | [ai-subscription-token-atlas/](https://zhangmin.name/panoramas/ai-subscription-token-atlas/) |
| MiniMind × nanochat | [minimind-nanochat-panorama/](https://zhangmin.name/panoramas/minimind-nanochat-panorama/) |
| 成长花园：1—7 岁女孩成长全景 | [girl-growth-1-7/](https://zhangmin.name/panoramas/girl-growth-1-7/) |
| 视频生成模型全景图 | [video-generation-atlas/](https://zhangmin.name/panoramas/video-generation-atlas/) |
| 联网搜索全景 | [search-panorama/](https://zhangmin.name/panoramas/search-panorama/) |
| 联网搜索技术图谱 | [search-technology/](https://zhangmin.name/panoramas/search-technology/) |
| 联网搜索评测图谱 | [search-evaluation/](https://zhangmin.name/panoramas/search-evaluation/) |
| Agent 开发历史与趋势 | [agent-evolution-atlas/](https://zhangmin.name/panoramas/agent-evolution-atlas/) |
| 开源模型微调全景 | [open-model-finetuning-atlas/](https://zhangmin.name/panoramas/open-model-finetuning-atlas/) |
| 大模型蒸馏全景图 | [llm-distillation-atlas/](https://zhangmin.name/panoramas/llm-distillation-atlas/) |
| AI 评测历史与趋势 | [ai-evaluation-panorama/](https://zhangmin.name/panoramas/ai-evaluation-panorama/) |
| 全球 AI 算力中心全景 | [ai-compute-atlas/](https://zhangmin.name/panoramas/ai-compute-atlas/) |
| AI 公司全景图 | [ai-company-atlas/](https://zhangmin.name/panoramas/ai-company-atlas/) |
| 大模型全景图 | [llm-landscape-atlas/](https://zhangmin.name/panoramas/llm-landscape-atlas/) |
| 大模型训练交互图谱 | [llm-training-atlas/](https://zhangmin.name/panoramas/llm-training-atlas/) |
| AI 评测行业全景 | [ai-evaluation-atlas/](https://zhangmin.name/panoramas/ai-evaluation-atlas/) |

各页提供的工具有所不同；部分支持 PNG、HTML、CSV/JSON 导出或打印，具体以页面菜单为准。
HTML 下载会恢复固定版本的 CDN 脚本地址，便于保存后单独打开；外部脚本与字体仍需要网络。

## 快速开始

```bash
# 安装依赖
npm ci

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 运行单元测试、类型检查与生产构建
npm run check

# 预览生产构建
npm run preview

# 使用 Cloudflare Workers 本地运行环境预览
npm run preview:cloudflare
```

## 部署

### Cloudflare Workers Static Assets（推荐）

项目已迁移到 Cloudflare Workers Static Assets：

- 构建命令：`npm run build`
- 部署命令：`npx wrangler deploy`
- Node.js：`22.16.0`
- Worker 名称：`terminal-portfolio`

页面和静态文件不经过 Worker，由 Static Assets 直接返回。这部分请求免费且不限量，不计入 Workers 免费版每天 10 万次的请求额度。
安全头与缓存策略写在 `public/_headers`。不存在的路径由 `not_found_handling: "404-page"` 返回带自定义页面的真实 `404`，避免产生 soft 404。
只有 `/private/` 私人空间、`/api/*`（匿名留言）和关键词影片的 mp4（按字节范围播放）会先经过 Worker，见 `wrangler.jsonc` 的 `run_worker_first`。

私人空间由本站独立鉴权，登录页不加载第三方资源。通过验证后才返回加密内容，在本地解锁。所有者可在权限管理中签发和撤销临时访问码。禁止把访问钥匙、解密后的内容或导入包提交到仓库或静态资源目录。
Worker 里保留同一套响应头，在每个请求都经过它的托管环境中照样生效。`worker/headers.test.js` 检查两边是否一致。

#### 方式一：连接 Git 仓库自动部署

1. 在 Cloudflare 控制台进入 **Workers & Pages**。
2. 创建或打开 `terminal-portfolio` Worker，并连接当前 Git 仓库。
3. 选择当前仓库，生产分支设置为 `main`。
4. Build command 填写 `npm run build`。
5. Deploy command 填写 `npx wrangler deploy`。
6. Root directory 保持为空（仓库根目录就是项目目录）。
7. 保存并部署。以后每次推送到 `main` 都会自动更新生产站点。

#### 方式二：从命令行直接部署

```bash
npm ci
npx wrangler login
npm run deploy:cloudflare
```

本地使用 Cloudflare 运行环境预览：

```bash
npm run preview:cloudflare
```

#### 绑定自己的域名

部署完成后，打开 Worker 的 **Settings > Domains & Routes**，添加
Custom Domain。域名已经由 Cloudflare 管理时，所需 DNS 记录和 HTTPS
证书会自动配置。

如果 Cloudflare 中已经创建了其他名称的 Worker，请同步修改
`wrangler.jsonc` 中的 `name`，再运行部署命令。

#### 流量统计与搜索引擎

主站和带 CSP 的子站已允许加载 `https://static.cloudflareinsights.com` 的统计脚本。统计结果回传到本站的
`/cdn-cgi/rum`，`connect-src 'self'` 已经覆盖。

1. 在 Cloudflare 控制台打开 **Web Analytics**，为 `zhangmin.name` 添加站点，选自动设置。
   同一个站点也统计各子域名。
2. 部署后检查页面里是否已注入脚本，输出大于 0 即可：
   `curl -s https://zhangmin.name/ | grep -c beacon.min.js`。为 0 时改用手动片段，
   把控制台给出的 token 加到页面里，并在 `connect-src` 中加入 `https://cloudflareinsights.com`。
3. 在 Google Search Console 添加网域资源 `zhangmin.name`，按提示在 Cloudflare DNS 中添加 TXT 记录验证，
   一次覆盖全部子域名；然后提交 `https://zhangmin.name/sitemap.xml` 和各子站的 sitemap。
4. Bing Webmaster Tools 可直接从 Search Console 导入站点和 sitemap。
5. 百度搜索资源平台需要逐个添加站点，用 CNAME 或文件验证，再提交 sitemap。

### Vercel（保留兼容）

原有 `vercel.json` 仍然保留，因此项目也可以继续部署到 Vercel：

```bash
npx vercel
npx vercel --prod
```

当前 Vercel 配置沿用首页 CSP；如需在 Vercel 使用全景图交互，需为 `/panoramas/`
同步 `public/_headers` 中的专用 CSP。

## 项目结构

```text
public/panoramas/
  index.html                 # 可搜索、可筛选的目录页
  feed.xml                   # 按更新日生成的全景图 RSS
  <主题>/index.html          # 各主题的发布快照
  vendor/                    # 固定版本的 Chart.js 与 html-to-image
public/cube-guide/           # 二阶魔方交互教程与高清图解
scripts/panoramas.json       # 标题、分类、原始文件映射与校验值
scripts/sync-panoramas.mjs    # 同步原始页面、生成目录、sitemap、RSS 与 llms.txt 并校验快照
scripts/panorama-seo.mjs      # 全景图的标题、canonical、分享卡片与结构化数据
scripts/panorama-static/      # 录好的全景图正文，构建时写入 HTML
sites/eval-quest/            # 评测探索局的便携源码、内容快照与构建脚本
src/data/portfolio.ts        # 个人资料、能力方向与项目
src/commands/index.ts        # 终端命令注册
scripts/benchmark-pages.mjs   # 构建时生成每个基准的中英文独立页面
scripts/benchmark-comparisons.mjs # 基准对比页的内容与来源
public/_headers              # Cloudflare 静态资源的安全头与缓存
worker/entry.js              # 站内私密存储绑定和 Worker 入口
worker/index.js              # 私人空间、留言接口与影片字节范围，也带同一套安全头、缓存与 404
```

## 自定义内容

### 实验与手记

在 `src/data/experiments.ts` 维护演示数据，在 `src/data/paths.ts` 管理学习路线。手记的标题、封面标识和实验地址位于 `src/data/notes.json`，正文与推导在 `scripts/notes-content.mjs`。修改后运行 `npm run sync:panoramas`，同时更新 HTML、Markdown、订阅和站点地图。生成结果和源文件一起提交。

图片在 `public/lab/`。制作分享封面时，配置 `PLAYWRIGHT_MODULE` 指向可用的 Playwright 模块，再运行 `node scripts/render-lab-covers.mjs`。常规构建使用已提交的图片。已有原作封面的专题保留原有元数据。

### 全景图

`public/panoramas/` 中的发布快照和脚本已提交到仓库，`npm run build` 使用这些文件，并从仓库内源码重建评测探索局。
新克隆的仓库无需相邻的原始文件目录，也无需先运行同步命令，就能构建完整站点。

高官任职变动追踪、DeepSeek Harness、大模型评测图鉴、Mac mini、GTA、RSI 与 Managed Agent 全景图的源码维护在 `src/panoramas/`，与发布快照一起保留在仓库中。
[新兴编程语言全景图](src/panoramas/emerging-languages.html) 将语言档案、原始资料、项目和调查摘录保存在 `language-data`。更新时核对版本、调查分母与代码运行环境，运行 `npm test -- scripts/emerging-languages.test.mjs`。页面工具菜单可导出单文件离线版。
[AI 使用痛点与解决方案全景图](src/panoramas/ai-pain-points.html) 支持离线查询和本机跟踪。[维护说明](docs/ai-pain-points.md) 记录了每周的来源核验、样本复算和发布检查。
[个人与企业上下文全景图](src/panoramas/personal-enterprise-context.html) 也可离线打开。论文、原表链接、产品与验收用例在页面的 `context-data` 中维护，三个虚构场景的规则在 `context-rules` 中。更新资料时请同步核对图表单位、版本日期和来源索引，运行 `npm test -- scripts/personal-enterprise-context.test.mjs` 检查引用与全部场景组合。
AI Infra 全景图的[完整 HTML](src/panoramas/ai-infra-book.html) 可直接离线打开，前半是本站整理的八层剖面，后半是李博杰《深入理解 AI Infra》的交互读本。同步脚本将前言、十二章原文及搜索索引拆到 `public/panoramas/ai-infra-book/chapters/`，在线阅读时按需加载。Worker 给这些章节片段加 `X-Robots-Tag: noindex`，它们只在读本页面里显示，不单独进入搜索结果。
RSI 的“逐轮案例”包含 Self-Refine、STaR、DGM、STOP 四组教学轨迹，支持阶段回放、自动播放、冻结改进器对照与轮次深链接；DGM 工具样例在浏览器内执行验证。

需要更新内容时，可编辑清单映射的原始页面：它们默认位于仓库旁的
`../html/` 和 `../girl-growth-1-7/`。标题、介绍、分类、更新日和更新摘要（`updateSummary`）维护在
`scripts/panoramas.json`。然后运行：

```bash
npm run sync:panoramas
node scripts/sync-panoramas.mjs --check
npm run check
```

同步命令生成目录与页面快照，并校验固定版本脚本。缺少原始目录时，会从已提交的
发布快照恢复内容并验证来源校验值；因此独立克隆中仍可更新目录信息或运行检查。

同步时还会按清单处理搜索与分享信息：
- 每张图补上缺少的 description、canonical、Open Graph、Twitter 卡片和结构化数据，页面自己写的标签保留不动；
  没有分享图的页面使用 `/og.jpg`。
- 标题不超过约 10 个字时改为「标题：副标题」，放得下时加上「· ZhangMin.name」。
- 删除 Google Fonts 链接；各页字体设置都以系统字体兜底。
- 生成 `public/sitemap.xml`、`public/panoramas/feed.xml`，以及 `public/llms.txt` 末尾的 `## Panoramas` 一节（这一节以上仍手工维护）。

这些改动都写在可还原的标记里，恢复快照时一并去掉。清单条目设置 `"noindex": true` 后，页面仍留在目录中，
但不进入 sitemap、RSS、llms.txt 和首页的最新列表。sitemap 里其他页面的更新日取自 git 中最近一次相关提交；
相关文件有未提交改动时取当天。
确认结果后，将清单、同步脚本与发布快照一起提交，再按上述部署流程发布。

多数全景图的列表和表格由脚本生成，直接下载的 HTML 里几乎没有正文，不运行脚本的爬虫读不到。构建时
`scripts/panorama-static.mjs` 会把 `scripts/panorama-static/<主题>.json` 里录好的正文写回 `dist/` 中对应的空容器。
页面脚本加载后用同样的内容覆盖，读者看到的页面不变。

录制结果只用于录制时的那一版源文件。修改过的页面会照常发布，但暂时不带这部分正文，构建日志会列出它们。
改完页面并运行 `npm run sync:panoramas` 后，重新录制并一起提交：

```bash
npm run capture:panoramas              # 只录改动过的页面
npm run capture:panoramas -- --all     # 全部重录
```

录制需要 Playwright，可用 `PLAYWRIGHT_MODULE` 和 `CHROMIUM_PATH` 指定本机的安装位置。工具会在电脑和手机宽度下比对
加入正文前后的页面，不一致就报错；随日期变化的内容不录。

`public/_headers` 为 `/panoramas/` 配置专用 CSP，支持页面内联交互与搜索图谱的内嵌页面。
发布快照不再加载 Google 字体。Chart.js 和 html-to-image 从本站的 `vendor/` 目录加载。

### 评测探索局

编辑 [sites/eval-quest](sites/eval-quest/README.md) 中的页面、交互和公开内容数据，然后运行：

```bash
npm run build:eval-quest
npm run sync:panoramas
npm run check
```

这是教学草稿的公开衍生版，保留资料时效、引用与未完成专家审读的边界。构建不读取私人笔记库；发布版不含本机路径或 Obsidian 跳转。学习进度不会从本地文件自动迁移，可通过学习护照导出/导入 JSON 存档。

### 个人资料与命令

个人信息、能力方向和项目数据统一维护在
`src/data/portfolio.ts`。命令名称、别名、帮助文本与快捷入口统一维护在
`src/commands/index.ts`，避免多处定义产生偏差。

## 技术栈

- React 18
- TypeScript
- Vite 8
- Vitest
- Cloudflare Workers Static Assets

## License

MIT
