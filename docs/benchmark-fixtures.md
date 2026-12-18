# 动态网页复测 · Reproduce the dynamic page checks

[目录](../public/benchmark-explorer/) · [复测脚本](../scripts/benchmark-fixtures.mjs) · [实际运行记录](../public/benchmark-explorer/render-20261218.json)

## 读页时机如何影响结果

2026-12-18 在本机用 Chrome 159 和 Node.js 24.14.0 复测。以下数字按页面上观察到的目标统计。每对测试都用新的浏览器上下文，禁用服务工作线程，并且只允许浏览器请求当前测试服务的本机地址。没有使用商业抓取 API。

| 测试页 | 计数单位 | 关掉 JS 后等待 | 开启 JS 后首次 DOM 读数 | 等目标出现 |
| --- | --- | --- | --- | --- |
| React 客户端挂载 | 3 个种子，每页 2 个字段 | 0/6 | 0/6 | 6/6 |
| Next.js 水合后请求 | 3 个种子，每页 2 个字段 | 0/6 | 0/6 | 6/6 |
| Thunderbit 本地商品目录 | 8 张商品卡 | 0/8 | 0/8 | 8/8 |

网页触发 `DOMContentLoaded` 时，浏览器已经完成初始文档解析，业务字段仍可能在请求中。前两页的接口延迟为 800 毫秒。第三页等 450 毫秒才发出请求。实测首次读数为零，其他机器或抓取策略的观测时机可能不同。抽取时应等待具体字段或可见卡片，并设置超时。

- [OpenCore 的任务生成器](https://github.com/opencoredev/scraping-bench/blob/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/src/tasks/hydration-tasks.ts)使用 `demo`、`fixture31a`、`fixture31b` 三个本地种子。[上游检查器](https://github.com/opencoredev/scraping-bench/blob/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/src/tasks/hydration-check.ts)检查初始响应、脚本包、相关的服务端组件响应与接口。本站额外记录 JS 开关、目标可见数和数据请求次数。`initialTextLength` 沿用检查器的字符串长度。
- [Thunderbit 的本地页面](https://github.com/thunderbit-operations/scraper-benchmark/blob/f01471d6eafb345df0f009f1fb517622c43a1dd7/tools/playwright/fixture-server.mjs#L131-L152)的原始 HTML 中没有商品名称。将渲染后每张卡片的编号、名称、类别、价格和评分与接口返回逐项对齐，共 40 个字段一致。[发布方脚本](https://github.com/thunderbit-operations/scraper-benchmark/blob/f01471d6eafb345df0f009f1fb517622c43a1dd7/tools/playwright/run_tests.mjs#L91-L115)另有商品名召回率与公网任务。本次只启动本机测试站，不执行公网用例。
- 这些测试回答限定页面上什么时候能读到内容。真实站点的登录状态、地理位置、翻页、反爬、内容缺失和结构保真度都要另外评估。抓取工具即使直接读取了接口，也需单独证明它读到了可见页面。

## 本机重跑 · Run locally

使用新建的空目录与 Node.js 24.14。下面的准备步骤下载指定提交和依赖。请在隔离的测试环境中检查外部项目的构建脚本，然后构建。`--ignore-scripts` 仅跳过安装阶段脚本。运行脚本检查 21 份来源文件的 SHA-256，依赖、编译结果和浏览器要另外管理。

Use an isolated working directory and Node.js 24.14. Copy the linked checker into it. The preparation commands download the pinned sources and dependencies. Review the build scripts before running them. The checker validates 21 input files before loading them. It assumes a trusted local build and browser.

~~~sh
# Place benchmark-fixtures.mjs in a new empty directory, then run these commands there.
npm install --ignore-scripts --no-audit --no-fund --save-exact playwright@1.63.0
git clone --filter=blob:none --no-checkout https://github.com/opencoredev/scraping-bench.git
git -C scraping-bench checkout --detach e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a
curl --fail --location --output fixture-server.mjs \
  https://raw.githubusercontent.com/thunderbit-operations/scraper-benchmark/f01471d6eafb345df0f009f1fb517622c43a1dd7/tools/playwright/fixture-server.mjs
export NEXT_TELEMETRY_DISABLED=1
npm --prefix scraping-bench ci --ignore-scripts --no-audit --no-fund
npm --prefix scraping-bench/fixtures/spa ci --ignore-scripts --no-audit --no-fund
npm --prefix scraping-bench/fixtures/spa run build
node benchmark-fixtures.mjs --spa scraping-bench --products fixture-server.mjs \
  --channel chrome --report run.json
~~~

本次最初只装了子目录依赖，Next.js 构建时缺 TypeScript 和 Node 类型。安装根目录锁定的开发依赖后，构建通过。用全新目录重跑时请保留根目录和子目录两份依赖。若机器上没有 Chrome，先用 `npx playwright install chromium` 准备浏览器并省略 `--channel chrome`。报告会记录真实引擎版本。检查器若发现摘要、字段、网络或时机与本次记录不一致会退出，请保留差异并检查原因。

## What the counts mean

The first two rows count two target fields per seed across three seeds. The last counts visible products. JavaScript disabled yielded zero targets, as did the first DOM read after DOMContentLoaded. Waiting for the target fields yielded six of six per page type, and eight products. All five fields per card matched the separate API response. These are local observations with fixed delays. They establish neither general web coverage nor a vendor ranking.

Install dependencies at both project levels. The fixture alone lacked TypeScript and Node type declarations during our first build. If you lack Chrome, install Chromium with `npx playwright install chromium` and omit `--channel chrome`. Record engine changes. A failed assertion indicates different inputs, observations or timing. Retain the discrepancy for review.
