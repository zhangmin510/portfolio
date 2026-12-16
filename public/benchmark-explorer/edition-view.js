import { comparisonFields, protocol } from './edition-compare.js'

// Names in history are the names of the evaluated components, which can be
// narrower than the catalog record that supplies the detail link.
export function editionView({ h, t, tr, icon, btn, out, byId }) {
  const partName = (p, sc) => {
    const n = p.name || byId.get(p.id)?.name || p.id
    return sc && p.label ? tr(p.label) : n
  }
  const weights = (row) =>
    row.delta === undefined || row.delta === 0
      ? ''
      : (row.delta > 0 ? '+' : '−') + Math.abs(row.delta) + t(' 个百分点', ' pp')
  const kind = (row, sc) =>
    ({
      left: t('仅 A 列出', 'Listed only in A'),
      right: t('仅 B 列出', 'Listed only in B'),
      revision: t('版本变化', 'Edition change'),
      weight: t('权重变化', 'Weight change'),
      unconfirmed: t('另一版待核实', 'Other side unverified'),
      shared: sc ? t('两期均列出', 'Both periods') : t('两版均有', 'Both editions'),
    })[row.kind]
  const label = (v) => (v.version === '2025 Annual' ? t('2025 年度', '2025 Annual') : v.version)
  const coverage = (v, sc) => {
    const count = v.parts?.length || 0
    const complete = v.parts?.filter((p) => p.weight != null).length || 0
    const scope = count
      ? count + (sc ? t(' 个公开分项', ' listed dimensions') : t(' 个已知测项', ' known components'))
      : t('分项未核实', 'Components unknown')
    const details = complete
      ? complete + '/' + count + t(' 项权重已知', ' weights known')
      : t('分项权重未核实', 'Weights unknown')
    return scope + ' · ' + details
  }
  const caution = (pair, sc) =>
    [
      !sc &&
        !pair.partial &&
        !pair.rows.some((r) => r.delta !== undefined) &&
        t('没有可直接比较的已知权重。', 'No pair of weights can be directly compared.'),
      pair.partial &&
        t(
          '至少一版仅有部分资料。缺项标为待核实，不能据此推断新增或移除。',
          'At least one record is partial. Missing entries cannot establish additions or removals.',
        ),
      sc
        ? t(
            '只对照中文总榜的公开栏目。同名栏目可能采用不同题集。',
            'Only published columns of the Chinese scorecards are compared. Tasks may change under the same heading.',
          )
        : t(
            '对照的是测项和方法。相同权重下，分区、裁判或重复次数仍可能不同。',
            'This comparison covers methodology. Splits, judges and retries can change even with identical weights.',
          ),
    ]
      .filter(Boolean)
      .join(' ')
  function chooser(versions, v, other, side) {
    const name = t('版本 ', 'Edition ') + side
    return `<label class="edition-choice"><span>${name}</span>
        <select id="version-${side}" aria-label="${name}">${versions.map((x) => `<option value="${h(x.version)}" ${v === x ? 'selected' : ''} ${x === other ? 'disabled' : ''}>${h(label(x))}</option>`).join('')}</select>
        <small>${v.partial ? t('部分披露', 'Partial') : h(v.date)}</small>
      </label>`
  }
  const evidence = (r, v, link) => {
    const extra = protocol(r.id, v).additionalSource
    return [link(v.url, t('原始出处', 'Source')), extra && link(extra, t('权重依据', 'Weight source'))]
      .filter(Boolean)
      .join(' · ')
  }
  function pairBody(r, versions, pair) {
    const { a, b, rows, counts } = pair
    const sc = r.id === 'superclue-index'
    const countCell = (n, title) => `<div><b>${n}</b><span>${title}</span></div>`
    const stats = [
      countCell(
        pair.partial && !counts.shared ? '—' : counts.shared,
        sc ? t('共有栏目', 'Shared columns') : t('共有测项', 'In both'),
      ),
      ...(!pair.partial
        ? [
            countCell(counts.left, t('仅 A 列出', 'A only')),
            countCell(counts.right, t('仅 B 列出', 'B only')),
          ]
        : [countCell(counts.unconfirmed, t('仅一方可核实', 'Unconfirmed'))]),
      !sc && !pair.partial && countCell(counts.revisions, t('版本变化', 'Revised')),
      !sc &&
        !pair.partial &&
        countCell(
          rows.some((r) => r.delta !== undefined) ? counts.weight : '—',
          t('已知权重变化', 'Weight changes'),
        ),
    ]
      .filter(Boolean)
      .join('')
    const field = (title, x, y, cls = '') =>
      `<div class="ed-line ${cls}"><div>${title}</div><div>${x}</div><div>${y}</div></div>`
    const detail = (v, k) => {
      const value = protocol(r.id, v)[k]
      return value
        ? h(tr(value))
        : `<span class="ed-unknown">${t('本版未核实', 'Unverified for this edition')}</span>`
    }
    const item = (v) =>
      `<div class="edition-date"><b>${h(v.date)}</b> ${evidence(r, v, out)}</div>${coverage(v, sc)}`
    const brief = `<div class="ed-grid">
        ${field(t('对照版本', 'Editions'), 'A · ' + h(label(a)), 'B · ' + h(label(b)), 'ed-titles')}
        ${field(t('范围与依据', 'Scope & source'), item(a), item(b), 'scopes')}
        ${field(t('当期说明', 'Release notes'), h(tr(a.summary)), h(tr(b.summary)))}
        ${Object.entries(comparisonFields)
          .map(([k, caption]) => field(tr(caption), detail(a, k), detail(b, k)))
          .join('')}
      </div>`
    const member = (v, p) => {
      if (!p)
        return `<span class="ed-unknown">${v.partial ? t('待核实', 'Unverified') : t('本期未列出', 'Not listed')}</span>`
      const name = h(partName(p, sc))
      const heading =
        p.id && byId.has(p.id) ? btn('detail', p.id, name + icon('right', 12), 'member-link') : name
      const weight = p.weight
        ? `<b class="ed-weight">${h(p.weight)}</b>`
        : `<span class="ed-unknown">${t('权重未核实', 'Weight unknown')}</span>`
      return `<div class="member-name">${heading}${weight}</div>${!sc ? `<small>${h(tr(p.note))}</small>` : ''}`
    }
    const rowHtml = rows
      .map((row) => {
        const delta = weights(row)
        return field(
          `<span class="ed-tag ${row.kind}">${kind(row, sc)}</span>${delta ? `<b class="delta">${h(delta)}</b>` : ''}`,
          member(a, row.left),
          member(b, row.right),
          'component ' + row.kind,
        )
      })
      .join('')
    return `<div class="pair-owner">${h(r.name)} ${out(r.links.docs, t('方法说明', 'Method'))}</div>
      <div class="edition-pickers">
        ${chooser(versions, a, b, 'A')}
        ${btn('swap-editions', '', icon('compare', 18), 'outline', t('交换 A、B 两版', 'Swap A and B'))}
        ${chooser(versions, b, a, 'B')}
      </div>
      <div class="ed-counts">${stats}</div>
      <p class="edition-caution ${pair.partial ? 'partial' : ''}">${icon('info', 15)}<span>${caution(pair, sc)}</span></p>
      <div class="edition-section"><h3 id="edition-parts" tabindex="-1">${sc ? t('榜单栏目', 'Scorecard columns') : t('测项与权重', 'Components & weights')}</h3>
      ${btn('jump-edition', 'method', t('查看方法与出处', 'Method & sources') + ' ↓', 'bare')}</div>
      ${!pair.partial && rows.every((row) => row.kind === 'shared') ? `<p class="ed-same">${sc ? t('两期栏目名称一致，请核对下方当期说明。', 'The headings match. Check the release notes below.') : t('未发现测项名称或已知权重变化，判分规则和执行条件仍可能改变。', 'No change in names or known weights. Judging and execution can still change.')}</p>` : ''}
      <div class="ed-grid members">
        ${field(t('对照结果', 'Comparison'), 'A · ' + h(label(a)), 'B · ' + h(label(b)), 'ed-titles')}
        ${rowHtml || `<p>${t('两期均无可核对的分项。', 'No confirmed components in either record.')}</p>`}
      </div>
      <div class="edition-section"><h3 id="edition-method" tabindex="-1">${t('方法与复现条件', 'Method and reproducibility')}</h3>
      ${btn('jump-edition', 'parts', t('返回对照', 'Components') + ' ↑', 'bare')}</div>
      ${brief}
      <div class="chips ed-originals">${[a, b].map((v) => btn('edition', r.id + '|' + v.version, t('查看 ', 'Open ') + h(label(v)) + icon('right', 14), 'outline')).join('')}</div>`
  }
  function exportPair(r, pair, url) {
    const sc = r.id === 'superclue-index'
    const content = [pair.a, pair.b]
      .map((v, i) =>
        [
          '## ' + (i ? 'B' : 'A') + ' · ' + label(v) + ' · ' + v.date,
          evidence(r, v, (href, name) => '[' + name + '](' + href + ')') + ' · ' + coverage(v, sc),
          tr(v.summary),
          ...Object.entries(comparisonFields).map(
            ([k, caption]) =>
              '**' +
              tr(caption) +
              '** · ' +
              (tr(protocol(r.id, v)[k]) || t('本版未核实', 'Unverified for this edition')),
          ),
        ].join('\n\n'),
      )
      .join('\n\n')
    const cell = (v, p) =>
      p
        ? [partName(p, sc), p.weight || t('权重未核实', 'Weight unknown'), tr(p.note)]
            .join(' · ')
            .replaceAll('|', '\\|')
        : v.partial
          ? t('待核实', 'Unverified')
          : t('本期未列出', 'Not listed')
    const head = '| ' + t('对照结果', 'Comparison') + ' | A | B |\n|---|---|---|\n'
    const table = pair.rows
      .map(
        (row) =>
          '| ' +
          [kind(row, sc), weights(row)].filter(Boolean).join(' · ') +
          ' | ' +
          cell(pair.a, row.left) +
          ' | ' +
          cell(pair.b, row.right) +
          ' |',
      )
      .join('\n')
    return (
      [
        '# ' + r.name + ' · ' + t('版本对比', 'Edition comparison'),
        url,
        caution(pair, sc),
        head + table,
        content,
        '[' + t('方法说明', 'Method') + '](' + r.links.docs + ')',
      ].join('\n\n') + '\n'
    )
  }
  return { pairBody, exportPair }
}
