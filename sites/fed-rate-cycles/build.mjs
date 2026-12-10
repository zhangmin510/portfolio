import { readFile } from 'node:fs/promises'

async function readSnapshot(filename) {
  return JSON.parse(await readFile(new URL(filename, import.meta.url), 'utf8'))
}

function endOfMonth(month) {
  const [year, number] = month.split('-').map(Number)
  return new Date(Date.UTC(year, number, 0)).toISOString().slice(0, 10)
}

function regionalObservations(snapshot, keys) {
  const observations = new Map()
  for (const row of snapshot.rows) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(row.month) || observations.has(row.month)) {
      throw new Error('Invalid or duplicate regional month: ' + row.month)
    }
    for (const key of keys) {
      if (row[key] !== null && !(Number.isFinite(row[key]) && row[key] > 0)) {
        throw new Error('Invalid ' + key + ' level for ' + row.month)
      }
    }
    observations.set(row.month, row)
  }
  return observations
}

function monthlyRows(rows, asOf, mainland, hongKong) {
  const seen = new Set()
  let previous
  return rows.map(({ month, gold, stock, bond }) => {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month) || seen.has(month) || month >= asOf.slice(0, 7)) {
      throw new Error('Invalid, duplicate or incomplete asset month: ' + month)
    }
    if (previous) {
      const prior = new Date(previous + '-01T00:00:00Z')
      prior.setUTCMonth(prior.getUTCMonth() + 1)
      if (prior.toISOString().slice(0, 7) !== month) throw new Error('Missing asset month before ' + month)
    }
    previous = month
    seen.add(month)
    for (const level of [gold, stock, bond]) {
      if (level !== null && !(Number.isFinite(level) && level > 0))
        throw new Error('Invalid price for ' + month)
    }
    const cn = mainland.get(month)
    const hk = hongKong.get(month)
    return {
      date: endOfMonth(month),
      gold,
      stocks: stock,
      bonds: bond,
      cnStocks: cn?.cnStocks ?? null,
      cnBonds: cn?.cnBonds ?? null,
      hkStocks: hk?.hkStocks ?? null,
      hkBonds: hk?.hkBonds ?? null,
    }
  })
}

function policyEvents({ baseline, events, asOf }) {
  if (!events.length) throw new Error('No policy changes')
  let prev = baseline
  const rows = [{ date: prev.date, rate: prev.upper, lower: prev.lower }]
  for (const event of events) {
    if (
      event.date <= prev.date ||
      event.date > asOf ||
      event.lower > event.upper ||
      event.priorUpper !== prev.upper ||
      event.priorLower !== prev.lower ||
      Math.round((event.upper - prev.upper) * 100) !== event.deltaBp
    ) {
      throw new Error('Inconsistent Fed decision on ' + event.date)
    }
    rows.push({ date: event.date, rate: event.upper, lower: event.lower, deltaBp: event.deltaBp })
    prev = event
  }
  return rows
}

function buildCycles(policy, monthly) {
  const index = new Map(monthly.map((row) => [row.date.slice(0, 7), row.date]))
  const lastDate = monthly.at(-1).date
  let offset = 0
  const cycles = policy.cycles.map((cycle) => {
    const { start, end, fromUpper, toUpper, deltaBp, count, assetBaseMonth, assetEndMonth } = cycle
    const events = policy.events.slice(offset, offset + count)
    if (
      events[0]?.date !== start ||
      events.at(-1)?.date !== end ||
      events.some((event) => Math.sign(event.deltaBp) !== Math.sign(deltaBp)) ||
      Math.round((toUpper - fromUpper) * 100) !== deltaBp ||
      events.reduce((sum, event) => sum + event.deltaBp, 0) !== deltaBp
    ) {
      throw new Error('Inconsistent cycle starting ' + start)
    }
    offset += count
    const baseDate = index.get(assetBaseMonth) ?? endOfMonth(assetBaseMonth)
    const endDate = cycle.ongoing && lastDate < endOfMonth(assetEndMonth) ? lastDate : endOfMonth(assetEndMonth)
    return {
      id: cycle.id,
      direction: cycle.direction,
      start,
      end,
      from: fromUpper,
      to: toUpper,
      fromLower: cycle.fromLower,
      toLower: cycle.toLower,
      deltaBp,
      count,
      title: cycle.title,
      note: cycle.context,
      source: cycle.source,
      open: cycle.ongoing,
      baseDate,
      endDate,
    }
  })
  if (offset !== policy.events.length) throw new Error('Unassigned policy changes')
  return cycles
}

export async function fedAtlasSnapshot() {
  const [data, markets, cn, hk] = await Promise.all([
    readSnapshot('policy.json'),
    readSnapshot('assets.json'),
    readSnapshot('mainland.json'),
    readSnapshot('hong-kong.json'),
  ])
  const monthly = monthlyRows(
    markets.rows,
    data.asOf,
    regionalObservations(cn, ['cnStocks', 'cnBonds']),
    regionalObservations(hk, ['hkStocks', 'hkBonds']),
  )
  if (!monthly.length) throw new Error('No asset observations')
  const assets = [
    ['gold', 'gold', '黄金', '美元金价', '世界银行 · 大宗商品月度价格', '现货价格', 'global', 'gold'],
    [
      'stock',
      'stocks',
      '美股',
      '标普 500 基金 · VFINX',
      'Vanguard · 500 Index Fund',
      '基金净值，未加回分配',
      'us',
      'stocks',
    ],
    [
      'bond',
      'bonds',
      '美债',
      '长期美国国债基金 · VUSTX',
      'Vanguard · Long-Term Treasury Fund',
      '基金净值，未加回分配',
      'us',
      'bonds',
    ],
  ].map(([series, key, name, instrument, source, returnBasis, market, kind]) => {
    const { url, method } = markets.sources[series]
    return { key, name, instrument, basis: method, source, url, returnBasis, market, kind, currency: 'USD' }
  })
  for (const [key, name, market, kind, snapshot, returnBasis] of [
    ['cnStocks', 'A股', 'cn', 'stocks', cn, '价格指数，不含股息'],
    ['cnBonds', '内地债券', 'cn', 'bonds', cn, '国债净价，不含票息'],
    ['hkStocks', '港股', 'hk', 'stocks', hk, '价格指数，不含股息'],
    ['hkBonds', '港元债券', 'hk', 'bonds', hk, 'ETF 场内价格，不含派息'],
  ]) {
    const record = snapshot.sources[key]
    const { instrument, method, url, currency, basis } = record
    const source = record.source || '中证指数 · ' + record.name
    if (
      !instrument ||
      !method ||
      !record.name ||
      !basis ||
      !url?.startsWith('https://') ||
      currency !== (market === 'cn' ? 'CNY' : 'HKD')
    )
      throw new Error('Missing regional source metadata for ' + key)
    const additionalSources = [
      ['dataUrl', '每日收盘数据'],
      ['officialUrl', '编制机构或基金管理人说明'],
      ['checkUrl', '香港金管局市场统计'],
      ['archiveUrl', '补充历史行情'],
    ]
      .filter(([field]) => record[field])
      .map(([field, name]) => ({ name, url: record[field] }))
    assets.push({
      key,
      name,
      market,
      kind,
      instrument,
      basis: [method, record.limitations].filter(Boolean).join(' '),
      returnBasis,
      source,
      url,
      currency,
      additionalSources,
    })
  }
  for (const asset of assets) {
    const observations = monthly.filter((row) => row[asset.key] !== null)
    if (!observations.length) throw new Error('No published observations for ' + asset.key)
    asset.availableFrom = observations[0].date.slice(0, 7)
    asset.availableThrough = observations.at(-1).date.slice(0, 7)
    asset.observations = observations.length
  }
  return (
    JSON.stringify({
      asOf: data.asOf,
      assetThrough: monthly.at(-1).date.slice(0, 7),
      policy: policyEvents(data),
      cycles: buildCycles(data, monthly),
      assets,
      monthly,
      sources: [
        ...data.sources,
        {
          name: '世界银行 · 本版黄金月度数据工作簿',
          url: markets.sources.gold.workbook,
          detail: markets.sources.gold.vintage,
        },
      ],
      methodology: [
        '相邻的同向调息合并为一轮，轮内暂停仍计入区间。末次调息到下次反向调息之间留白。一次单独调息也计为一轮。',
        '政策线按美联储公布的生效日绘制。2008 年 12 月 16 日起使用目标区间上限，之前使用单一目标利率。100 个基点等于 1 个百分点。',
        '每轮以首次调息前一个月为基准，以末次调息所在月为终点。最近一轮只计入已有完整报价的月份。按各指标的月度观测计算，调息当月还包含会议前后的其他交易日。',
        '累计涨跌为末月观测值除以基准月观测值再减一。最大回撤为窗口内任一月度观测值相对此前最高观测值的最大跌幅。月内的高低点可能超出图中幅度。',
        '黄金与美国股债使用美元，内地股债使用人民币，香港股债使用港元。跨市场比较保留本币涨跌，未换汇、未年化、未调整通胀。各标的的股息、债息处理和月度取值方式见下方说明。',
      ],
    }) + '\n'
  )
}
