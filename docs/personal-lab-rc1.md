# 张敏个人站 RC1

独立预览站为 [首页](https://personal-lab-rc1-1225.zhangmin.workers.dev/)、[全景图目录](https://personal-lab-rc1-1225.zhangmin.workers.dev/panoramas/) 和 [分享封面](https://personal-lab-rc1-1225.zhangmin.workers.dev/share-preview/)。正式站保留原来的流量和域名。

## 本地复核

在 Node.js 24 下安装锁文件中的依赖，按顺序执行以下命令。

```sh
npm ci
npm run check
node scripts/prepare-candidate.mjs
npx --no-install wrangler dev --local --config wrangler.candidate.jsonc --ip 127.0.0.1 --port 8789
```

正式构建输出在 `dist/client`。候选脚本只写入 `dist/candidate`，将站内导航改为同源地址，保留原页面的规范地址，禁止搜索索引，并添加封面预览和返回正式站的入口。候选 Worker 只接收静态资源绑定。留言不会转发。作品列表中使用独立子域名的应用仍然是各自已发布的站点。

用 `wrangler deploy --config wrangler.candidate.jsonc --name personal-lab-rc1-1225 --dry-run` 可再次核对打包目标和绑定。默认 `wrangler.jsonc` 指向正式站。

## 修改入口

- `src/components/Home.tsx` 维护三件精选作品的操作说明、作品分组与更新选读。实际链接、图谱条数、上架顺序取自现有清单。
- `src/components/Agreement.tsx` 是 100 条回答的教学实验。两组样本分别通过 50 条和 95 条。跳转时会把选中的通过率带到完整实验。
- `scripts/navigation/guides.mjs` 维护 47 份导读和延伸阅读。修改后执行 `npm run sync:panoramas` 以同步静态页面。
- `scripts/render-lab-covers.mjs` 用已安装的 Playwright、Chrome 和中文字体生成四张 PNG。可以用 `PLAYWRIGHT_MODULE` 指向 Playwright 模块。正常构建直接使用已提交的图像。
- `public/panoramas/directory.js` 保存关键词、主题、浏览模式与滚动位置。只有更新视图按日期重排。
