import { currencies, workloadUnits } from './conditions.js'

// Budget estimates are intentionally local and never change catalog filtering.
function decimal(s, places) {
  if (typeof s !== 'string') return false
  const parts = s.trim().split('.')
  if (parts.length === 1) return /^\d{1,12}$/.test(parts[0])
  return (
    parts.length === 2 &&
    places > 0 &&
    /^\d{0,12}$/.test(parts[0]) &&
    /^\d+$/.test(parts[1]) &&
    parts[1].length <= places
  )
}
export function estimate({ count, repeats, rate, fixed = '', judge = '', currency, unit }) {
  if (
    !currencies.includes(currency) ||
    !Object.hasOwn(workloadUnits, unit) ||
    !decimal(count, unit === 'hour' ? 4 : 0) ||
    +count <= 0 ||
    !decimal(repeats, 0) ||
    +repeats < 1 ||
    +repeats > 100000 ||
    !decimal(rate, 8) ||
    (judge !== '' && !decimal(judge, 8)) ||
    (fixed !== '' && !decimal(fixed, 8))
  )
    return
  const totalUnits = Number(count) * Number(repeats)
  const execution = totalUnits * Number(rate)
  const grading = totalUnits * Number(judge)
  const variable = execution + grading
  const total = variable + Number(fixed)
  if (totalUnits > Number.MAX_SAFE_INTEGER || total > Number.MAX_SAFE_INTEGER / 100) return
  return { totalUnits, total, variable, execution, grading, setup: Number(fixed), currency }
}

export const planner = ({ h, t, tr }, path) => {
  const data = path.volume
  const unit = data?.unit || 'item'
  const control = (key, title, value = '', placeholder = '') =>
    `<label><span>${title}</span><input name="${key}" autocomplete="off" inputmode="${key === 'repeats' || (key === 'count' && unit !== 'hour') ? 'numeric' : 'decimal'}" value="${value}" placeholder="${placeholder}" maxlength="21"></label>`
  return `<details class="planner"><summary>${t('估算我的评测开销', 'Estimate my evaluation cost')}</summary>
  <form class="workload" data-unit="${unit}" autocomplete="off">
    <p>${data ? t('已按上方的工作量预填数量，请按实际分区调整。', 'The quantity comes from the workload above. Adjust it for your split.') : t('工作量未核实，请填写本次实际数量。', 'Workload unconfirmed. Enter your actual quantity.')}
    ${t('切换单位会清空单价。选填项留空按 0 计。切换币种不会换算金额。', 'Changing units clears the rates. Blank optional amounts count as zero. Changing currency does not convert amounts.')}</p>
    <div class="plan-grid">
      <label><span>${t('计量单位', 'Unit')}</span><select name="unit">${Object.entries(workloadUnits)
        .map(([k, v]) => `<option value="${k}"${unit === k ? ' selected' : ''}>${h(tr(v))}</option>`)
        .join('')}</select></label>
      ${control('count', t('数量', 'Quantity'), data?.count)}
      ${control('repeats', t('重复次数', 'Repetitions'), 1)}
      <label><span>${t('币种', 'Currency')}</span><select name="currency">${currencies.map((c) => `<option${c === (path.price?.currency && path.price.currency !== 'any' ? path.price.currency : 'USD') ? ' selected' : ''}>${c}</option>`).join('')}</select></label>
      ${control('rate', t('每单位运行费', 'Cost per unit'), '', t('填写单价', 'Your rate'))}
      ${control('judge', t('每单位判分费（选填）', 'Grading per unit (optional)'), '', '0')}
      ${control('fixed', t('一次性开销（选填）', 'One-time cost (optional)'), '', '0')}
    </div>
    <div class="plan-result"><output aria-live="polite">${t('请填写数量和运行单价', 'Enter quantity and unit cost')}</output><button class="bare" type="reset">${t('重置', 'Reset')}</button></div>
    <small class="plan-breakdown" hidden></small>
    <small>${t('数量 × 重复次数 ×（运行单价 + 判分单价）+ 一次性开销。仅在本页计算，不写入分享链接，也不用于预算筛选。', 'Quantity × repetitions × (unit cost + grading) + one-time cost. Local only. Excluded from shared links and budget filters.')}</small>
  </form></details>`
}
export function updateEstimate(form, en, changed = '') {
  const out = form.querySelector('output')
  const detail = form.querySelector('.plan-breakdown')
  const fields = form.elements
  const unit = fields.namedItem('unit').value
  const count = fields.namedItem('count')
  count.inputMode = unit === 'hour' ? 'decimal' : 'numeric'
  if (changed === 'unit') {
    count.value = unit === form.dataset.unit ? count.defaultValue : ''
    fields.namedItem('rate').value = ''
    fields.namedItem('judge').value = ''
  }
  const values = Object.fromEntries(new FormData(form))
  const result = estimate(values)
  detail.hidden = !result
  if (!result) {
    detail.textContent = ''
    out.textContent =
      !values.rate || !values.count
        ? en
          ? 'Enter quantity and unit cost'
          : '请填写数量和运行单价'
        : en
          ? 'Check the amounts, quantity and repetition count'
          : '请核对金额、正数数量和整数次数'
    return
  }
  const number = (n, digits) => n.toLocaleString(en ? 'en-US' : 'zh-CN', { maximumFractionDigits: digits })
  const money = (n) => (n > 0 && n < 1e-8 ? '< 0.00000001' : number(n, 8))
  out.textContent =
    (en ? 'Estimate · ' : '预计开销 · ') +
    result.currency +
    ' ' +
    money(result.total) +
    '  /  ' +
    number(result.totalUnits, 4) +
    ' ' +
    workloadUnits[unit][+en]
  detail.textContent = [
    [en ? 'Run' : '运行', result.execution],
    [en ? 'Grading' : '判分', result.grading],
    [en ? 'Setup' : '一次性开销', result.setup],
  ]
    .map(([name, v]) => name + ' ' + money(v))
    .join('  ·  ')
}
