// Counts correspond to render-20261218.json. The test compares the panels to
// the recorded local run. This module never loads test pages in the catalog.
export const renderDocs = 'https://github.com/zhangmin510/portfolio/blob/main/docs/benchmark-fixtures.md'
export const renderData = './render-20261218.json'
export const renderDate = '2026-12-18'
export const reruns = {
  'scraping-hydration': {
    caption: ['每种页面各 3 个种子，每页核对 2 个字段', 'Three seeds per page type, two fields per page'],
    rows: [
      ['React · Client mount', 0, 0, 6, 6],
      ['Next.js · Hydration', 0, 0, 6, 6],
    ],
    note: [
      '原项目的检查器在初始响应和脚本包中均未找到目标值。页面触发数据请求后才读到运单与工单字段。读页时应等目标出现。仅等 DOMContentLoaded 会漏读。',
      'The upstream check found no target values in the initial responses or bundles. Shipment and work order fields appeared after data requests. Wait for the fields themselves. DOMContentLoaded was too early here.',
    ],
  },
  'thunderbit-dynamic': {
    caption: ['8 张商品卡片，逐项对照本地接口', 'Eight product cards compared with the local API'],
    rows: [[['可见商品', 'Visible products'], 0, 0, 8, 8]],
    note: [
      '原始 HTML 不含商品名。等待卡片出现后，编号、名称、分类、价格和评分共 40 个字段与接口一致。接口单独返回 8 条。此处按字段复核，原程序的召回率按商品名计。',
      'Initial HTML had no product names. After the cards appeared, all 40 fields across IDs, names, categories, prices and ratings matched the eight API records. The publisher measures recall by product name.',
    ],
  },
}
export function renderPanel(id, { section, t, tr, out }) {
  const check = reruns[id]
  if (!check) return ''
  const rows = check.rows
    .map(
      ([mode, disabled, ready, after, n]) =>
        `<tr><th scope="row">${Array.isArray(mode) ? tr(mode) : mode}</th><td>${disabled} / ${n}</td><td>${ready} / ${n}</td><td>${after} / ${n}</td></tr>`,
    )
    .join('')
  return section(
    t('本站复跑', 'Local rerun') + ' · ' + renderDate,
    `<div class="loader-trials render-trials"><table>
  <caption>${tr(check.caption)}</caption><thead><tr>
  <th scope="col">${t('观察项', 'Check')}</th>
  <th scope="col">${t('禁用 JS', 'JS off')}</th>
  <th scope="col">${t('初始 DOM', 'Initial DOM')}</th>
  <th scope="col">${t('等待后', 'After wait')}</th></tr>
  </thead><tbody>${rows}</tbody></table>
  <p>${tr(check.note)}</p>
  <p>${t('Chrome 159、Node.js 24.14、本机测试页。初始 DOM 在 DOMContentLoaded 后立即读取。该结果仅限这些页面。', 'Chrome 159 and Node.js 24.14, using local fixtures. Initial DOM was read immediately after DOMContentLoaded. Results apply only to these pages.')}</p>
  <div class="chips links"><a download href="${renderData}">${t('下载复跑记录 · JSON', 'Download run · JSON')}</a>
  ${out(renderDocs, t('复测方法与脚本', 'Reproduction guide and script'))}</div>
  </div>`,
  )
}
