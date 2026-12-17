import {
  evidenceFields,
  volumeLabel,
  conditionKeys,
  conditionOptions,
  needsPath,
  eligiblePaths,
  budgetEntry,
  costUnits,
  costLabel,
  currencies,
  relatedConditions,
} from './conditions.js'
import { planner } from './planner.js'

export function usageView({ h, t, tr, out, btn, names, label, icon, results }) {
  const source = (u) => out(u, t('依据', 'Source'))
  const note = (v) =>
    h(tr(v.note)) +
    ' ' +
    source(v.url) +
    (v.extra ? ' · ' + out(v.extra, t('补充依据', 'Also see')) : '') +
    (v.terms ? ' · ' + out(v.terms, t('许可原文', 'License text')) : '') +
    (v.checked ? ' · ' + t('许可核对 ', 'Terms checked ') + h(v.checked) : '')
  const cost = (p) => costLabel(p, t(false, true)) + (p.historical ? t('（历史记录）', ' (historical)') : '')
  const rights = (v) => tr(conditionOptions.license[v.policy]) + ' · ' + v.name
  const describe = (p, key) => {
    if (key === 'license') return rights(p.license)
    if (key === 'volume') return volumeLabel(p.volume, t(false, true))
    if (key === 'repository') return p.repository.repo + ' · ' + p.repository.name
    if (key === 'price') return cost(p.price)
    return p.runtime.flags.map((k) => tr(conditionOptions.runtime[k])).join(' · ')
  }
  const evidenceKeys = (p) => evidenceFields.filter((k) => p[k])
  const labelFor = (k) =>
    k === 'volume'
      ? t('工作量依据', 'Workload')
      : k === 'repository'
        ? t('仓库许可', 'Repository license')
        : tr(label[k === 'price' ? 'pricing' : k])
  function pathPanel(r, matching = [], interactive = false) {
    const order =
      matching.length && matching.length < r.paths.length
        ? [...matching, ...r.paths.filter((p) => !matching.includes(p))]
        : r.paths
    const firstRuntime = order.findIndex((p) => p.runtime && !p.price?.historical)
    const missingTerms = !r.paths.some((p) => p.license)
    const setup = r.paths.some((p) => p.price?.unit === 'dataset')
    const quoted = r.paths.some(
      (p) =>
        p.price &&
        !p.price.historical &&
        p.price.unit !== 'dataset' &&
        ['lt', 'lte', 'eq'].includes(p.price.op),
    )
    const gaps = []
    if (missingTerms)
      gaps.push(
        t(
          '题集许可未核实。下载或使用前请向发布方确认适用条款。',
          'Dataset terms are unverified. Check the intended use with the publisher before downloading or using the material.',
        ),
      )
    if (!quoted)
      gaps.push(
        setup
          ? t(
              '数据获取条件已列出。运行、算力和判分费用需另核。',
              'Data access is documented. Check execution, compute and grading charges separately.',
            )
          : r.paths.some((p) => p.price)
            ? t(
                '下列费用仅供参考，当前运行报价未核实。',
                'The cost examples are for reference. Current execution rates are unverified.',
              )
            : t(
                '公开运行费用未核实。可使用自己的单价估算。',
                'Public execution rates are unverified. You can estimate using your own rates.',
              ),
      )
    const rows = order.map(
      (p, index) => `<div class="usage-path ${matching.includes(p) ? 'path-match' : ''}">
      <div class="path-head"><b>${h(tr(p.scope))}</b><small>${matching.includes(p) ? t('符合所选条件 · ', 'Matches · ') : ''}${t('核对', 'Checked')} ${h(p.checked)}</small></div>
      ${p.languageEvidence ? `<p>${out(p.languageEvidence, t('目标语种未标注 · 原始清单', 'Target language untagged · Manifest'))}</p>` : ''}
      ${evidenceKeys(p)
        .map(
          (k) => `<div class="path-claim"><b>${labelFor(k)}</b>
      <div><strong>${h(describe(p, k))}</strong><p>${note(p[k])}</p></div></div>`,
        )
        .join('')}
      ${index === firstRuntime && gaps.length ? `<p class="no-quote">${gaps.join(' ')}</p>` : ''}
      ${interactive && (p.volume || (index === 0 && !r.paths.some((v) => v.volume))) ? planner({ h, t, tr }, p) : ''}
    </div>`,
    )
    if (rows.length <= 4) return rows.join('')
    const visible = matching.length && matching.length < rows.length ? Math.min(3, matching.length) : 1
    const hidden = rows.length - visible
    const extras = rows
      .slice(visible)
      .map((body, i) => {
        if (hidden <= 4) return body
        const p = order[visible + i]
        const count = p.volume ? ' · ' + h(volumeLabel(p.volume, t(false, true))) : ''
        return `<details class="sub-path"><summary>${h(tr(p.scope))}${count}</summary>${body}</details>`
      })
      .join('')
    return (
      rows.slice(0, visible).join('') +
      `<details class="other-paths"><summary>${t('查看其他分区与配置', 'Other splits and configurations')} (${hidden})</summary>${extras}</details>`
    )
  }
  function pathSummary(r, selection) {
    if (!selection || !r.paths.length) return ''
    const { hard, filters } = selection
    const entries = eligiblePaths(r, filters, hard)
    if (!entries.length) return ''
    const extra = entries.length - 3
    const more =
      extra > 0
        ? `<small>${t('另有 ' + extra + ' 条路径，详见分区', extra + ' more in split details')}</small>`
        : ''
    return `<div class="hit-path">${entries
      .slice(0, 3)
      .map((p) => {
        const claims = evidenceKeys(p).filter(
          (k) =>
            hard.documented?.includes(k) ||
            filters.documented?.includes(k) ||
            (k === 'price'
              ? hard.budget || filters.budget || filters.pricing || hard.pricing
              : hard[k] || filters[k] || (k === 'license' && (hard.licenseName || filters.licenseName))),
        )
        return `<small>${[h(tr(p.scope)), ...claims.map((k) => h(describe(p, k)))].join(' · ')}</small>`
      })
      .join('')}${more}</div>`
  }
  function exportPath(p, cite) {
    return [
      '**' + tr(p.scope) + '** · ' + t('核对', 'Checked') + ' ' + p.checked,
      ...(p.languageEvidence
        ? [cite(t('目标语种未标注', 'Target language untagged'), p.languageEvidence)]
        : []),
      ...evidenceKeys(p).map((k) =>
        [
          labelFor(k),
          cite(describe(p, k), p[k].url),
          tr(p[k].note),
          p[k].extra && cite(t('补充依据', 'Additional source'), p[k].extra),
          p[k].terms && cite(t('许可原文', 'License text'), p[k].terms),
          p[k].checked && t('许可核对 ', 'Terms checked ') + p[k].checked,
        ]
          .filter(Boolean)
          .join(' · '),
      ),
    ].join('\n\n')
  }
  function applied(state, spec) {
    const hard = Object.fromEntries(Object.entries(spec.hard).filter(([k]) => !state.skip.includes(k)))
    return needsPath(hard) || needsPath(state.filters) ? { hard, filters: state.filters } : null
  }
  const heading = () => t('数据许可、环境与费用', 'Licensing, runtime & costs')
  function guidance(selection, empty = false) {
    if (!selection) return ''
    const on = (k) => selection.hard[k] || selection.filters[k]
    const tasks = on('tasks') || []
    const car = tasks.some((k) => k.startsWith('car-') || k === 'cockpit')
    const web = tasks.some((k) => k.startsWith('js-') || k.startsWith('page-'))
    const hints = [
      empty &&
        car &&
        t(
          '请分开选择语音识别、界面延迟和实际执行。现有车窗与空调规程无法证明执行器位移、总线信号或实际降温。',
          'Separate speech recognition, display latency and physical execution. The listed window and AC protocols cannot establish actuator travel, bus signals or measured cooling.',
        ),
      empty &&
        web &&
        t(
          '请区分首次加载、滚动后的内容与工具自主操作。虚拟列表仅核对初始行，合成站的公共浏览器负责点击和滚动。',
          'Distinguish the initial view from loaded content and autonomous actions. Virtualized lists check initial rows. A shared browser handles clicks and scrolling on synthetic sites.',
        ),
      on('documented') &&
        t(
          '按资料覆盖范围筛选。请打开详情核对分区、许可和适用条件。',
          'Filter by available documentation. Check the specific split and its terms in the details.',
        ),
      on('pending') &&
        t(
          '这些要求缺少可核对的结构化信息，暂不计入完全匹配。',
          'Unverified requirements cannot qualify for an exact match.',
        ),
      on('budget') &&
        t(
          '只按相同币种和计费单位核对预算。历史估算与局部费用无法证明整次开销。',
          'Limits require the same currency and unit. Estimates and partial fees cannot confirm total cost.',
        ),
      (on('license') || on('licenseName')) &&
        t(
          '许可只覆盖所列的数据范围。代码、上游素材和外部服务需单独核对。',
          'Licenses cover the specified data. Check code, upstream content and services separately.',
        ),
      on('runtime') &&
        !car &&
        !web &&
        t(
          '仅按同一流程的公开说明匹配。CPU 评分不保证可用 CPU 推理，示例硬件不代表最低要求。',
          'Match documented routes. CPU scoring alone cannot establish CPU inference. Example hardware may exceed the minimum.',
        ),
    ].filter(Boolean)
    return `<div class="usage-hints${empty ? ' none' : ''}">${icon('info', 16)}<div>${hints.map((s) => `<span>${s}</span>`).join('')}</div></div>`
  }
  function alternatives(state, spec) {
    const list = relatedConditions(state, spec.hard, results)
    if (!list.length) return ''
    return `<div class="near"><div class="near-title"><strong>${t('任务相近，仍需核对', 'Related tasks to check')}</strong>
      <span>${t('未计入匹配结果', 'Excluded from matches')}</span></div>
      ${list
        .map(({ r, missing }) => {
          const reasons = missing.map((k) => {
            if (k === 'documented')
              return t('缺少所选范围的使用资料', 'No matching documentation for this scope')
            if (k === 'budget') {
              const prices = r.paths.map((p) => p.price).filter(Boolean)
              return prices.length
                ? t('仅有 ', 'Available charge · ') + h(cost(prices[0]))
                : t('缺少同口径报价', 'No matching charge documented')
            }
            if (k === 'licenseName')
              return r.licenseName.length
                ? names('licenseName', r.licenseName)
                : t('许可名称未核实', 'License name unverified')
            if (k === 'license')
              return r.license.length
                ? names('license', r.license)
                : t('数据许可未核实', 'Data license unverified')
            if (k === 'runtime') return t('运行条件未满足或未核实', 'Runtime unsupported or unverified')
            return labelFor(k)
          })
          return `<div class="near-row">${btn('detail', r.id, h(r.name) + icon('right', 13), 'link')}<span>${reasons.join(' · ') || t('各项条件未能在同一分区核实', 'No single split confirms every condition')}</span></div>`
        })
        .join('')}</div>`
  }
  function budgetForm(filters) {
    const cap = budgetEntry(filters.budget?.[0] || '')
    const option = (key, name, current) =>
      `<option value="${key}" ${current === key ? 'selected' : ''}>${h(name)}</option>`
    return `<section class="filter-group amount-group"><h3>${tr(label.budget)}</h3>
      <form id="budget-form">
       <select name="unit" aria-label="${t('计费单位', 'Cost unit')}">${Object.entries(costUnits)
         .map(([k, name]) => option(k, tr(name), cap?.unit))
         .join('')}</select>
       <select name="op" aria-label="${t('上限方式', 'Comparison')}">${option('lte', '≤', cap?.op) + option('lt', '<', cap?.op)}</select>
       <select name="currency" aria-label="${t('币种', 'Currency')}">${currencies.map((k) => option(k, k, cap?.currency)).join('')}</select>
       <input name="amount" inputmode="decimal" placeholder="0.00" aria-label="${t('预算金额', 'Budget amount')}" pattern="[0-9]{1,12}([.][0-9]{1,8})?" required maxlength="21" value="${h(cap?.amount)}">
       <button class="solid" type="submit">${t('设置上限', 'Set limit')}</button>
       ${cap ? btn('drop', 'budget', t('移除', 'Remove'), 'bare') : ''}
      </form><small>${t('只核对有来源的费用或上限。未披露、历史估算与其他币种均不换算。', 'Only documented charges or ceilings qualify. No conversion of estimates or currencies.')}</small></section>`
  }
  return { heading, applied, pathPanel, pathSummary, exportPath, guidance, alternatives, budgetForm }
}
