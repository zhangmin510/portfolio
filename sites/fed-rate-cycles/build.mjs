import { readFile } from 'node:fs/promises'

async function readSnapshot(filename) {
  return JSON.parse(await readFile(new URL(filename, import.meta.url), 'utf8'))
}

function endOfMonth(month) {
  const [year, number] = month.split('-').map(Number)
  return new Date(Date.UTC(year, number, 0)).toISOString().slice(0, 10)
}

function monthlyRows(rows, asOf) {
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
    return { date: endOfMonth(month), gold, stocks: stock, bonds: bond }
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
  const [data, markets] = await Promise.all([readSnapshot('policy.json'), readSnapshot('assets.json')])
  const monthly = monthlyRows(markets.rows, data.asOf)
  if (!monthly.length) throw new Error('No asset observations')
  const assets = [
    ['gold', 'gold', '黄金', '美元金价', '世界银行 · 大宗商品月度价格'],
    ['stock', 'stocks', '美股', '标普 500 基金 · VFINX', 'Vanguard · 500 Index Fund'],
    ['bond', 'bonds', '美债', '长期美国国债基金 · VUSTX', 'Vanguard · Long-Term Treasury Fund'],
  ].map(([series, key, name, instrument, source]) => {
    const { url, method } = markets.sources[series]
    return { key, name, instrument, basis: method, source, url }
  })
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
        '每轮以首次调息前一个月为基准，以末次调息所在月为终点。最近一轮只计入已有完整报价的月份。月均价含整月交易，单次会议前后的涨跌也会计入。',
        '累计涨跌为末月均价除以基准月均价再减一。最大回撤为窗口内任一月均价相对此前最高月均价的最大跌幅。月内的高低点可能超出图中幅度。',
        '三条线均以美元计价，展示名义价格变化。基金的股息、利息与资本利得分配均不加回。涨跌按税前计算，未扣除通胀。各轮持续时间不同，图中累计涨跌未经年化。',
      ],
    }) + '\n'
  )
}
