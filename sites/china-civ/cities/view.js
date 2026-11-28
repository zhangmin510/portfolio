import { esc, link } from '../ui.js'
import { createLocator } from './locator.js'
import { cityProfiles } from './catalog.js'

const $ = (id) => document.getElementById(id)
const slugs = Object.values(cityProfiles)
const industries = [...'ABCDEFGHIJKLMNOPQRS']
const sectors = [
  { key: 'primary', name: '第一产业', short: '一产', color: 0 },
  { key: 'secondary', name: '第二产业', short: '二产', color: 1 },
  { key: 'tertiary', name: '第三产业', short: '三产', color: 2 }
]
const format = (n, digits = 2) => n.toLocaleString('zh-CN', { maximumFractionDigits: digits })
const missing = '未公布'
const share = (n, total) => 100 * n / total
const percent = (n, total) => {
  if (!Number.isFinite(n) || !total) return missing
  const v = share(n, total)
  return v > 0 && v < 0.01 ? '＜0.01%' : format(v, 2) + '%'
}
const persons = (wan) => Number.isFinite(wan) ? format(Math.round(wan * 10000), 0) : missing
const fact = (name, value, unit) =>
  '<div class="fact"><span>' + name + '</span><b>' + value + '<small>' + unit + '</small></b></div>'
const read = async (slug) => {
  const r = await fetch(new URL('../source-city-view/' + slug + '/data.json', import.meta.url))
  if (!r.ok) throw new Error('HTTP ' + r.status)
  return r.json()
}

function bar(values, total) {
  if (!values.every(({ value }) => Number.isFinite(value))) return ''
  let start = 0
  return '<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">' +
    values.map(({ value, color }) => {
      const length = share(value, total)
      const rect = '<rect x="' + start + '" y="0" width="' + length + '" height="10" class="sector-' + color + '"/>'
      start += length
      return rect
    }).join('') + '</svg>'
}

function structureChart(cities, kind, asAmount) {
  const isGdp = kind === 'gdp'
  const fields = isGdp ? sectors : sectors.slice(1)
  const legend = fields.map((f) => '<span><i class="swatch sector-' + f.color + '"></i>' + f.name + '</span>').join('')
  const rows = cities.map((city) => {
    const record = city[kind]
    const values = fields.map((f) => ({ color: f.color, value: record[f.key] }))
    const labels = fields.map((f) => '<span>' + f.short + ' ' +
      (asAmount && Number.isFinite(record[f.key]) ? format(record[f.key], 4) + ' ' + record.unit : percent(record[f.key], record.total)) + '</span>').join('')
    return '<div class="structure-row"><b>' + city.name + '</b><div>' +
      bar(values, record.total) + '<div class="structure-values">' + labels + '</div></div></div>'
  }).join('')
  return '<p class="overline">' + (isGdp ? '2024 全年 · 现价人民币' : '2023 年末 · 二、三产业法人单位') +
    '</p><h3>' + (isGdp ? '三次产业增加值' : '分产业从业人员') + '</h3><div class="legend">' + legend + '</div>' + rows
}

function insight(city, national, names) {
  const { jobs, gdp, slug } = city
  const intro = '2024 年，第三产业占全市 GDP 的 ' + percent(gdp.tertiary, gdp.total) + '。'
  const focus = { hangzhou: 'I', shenzhen: 'I', guangzhou: 'L', suzhou: 'C' }[slug]
  const sector = focus || Object.keys(jobs.industry).filter((id) => Number.isFinite(jobs.industry[id]))
    .sort((a, b) => jobs.industry[b] - jobs.industry[a])[0]
  if (!sector || !Number.isFinite(jobs.industry[sector])) return intro
  return intro + '2023 年末，' + names[sector] + '占本市二、三产业法人单位就业的 ' +
    percent(jobs.industry[sector], jobs.total) + '，全国同期为 ' + percent(national.industry[sector], national.total) + '。'
}

function sourceNotes(cities, national) {
  return '<p>十城按 2024 年中国内地城市全市行政范围的现价 GDP 排序，直辖市按全市统计。GDP 使用各市年度公报版本，金额单位为亿元人民币。就业取 2023 年末第五次全国经济普查，按单位所属行业统计。</p>' +
    link('https://zscqj.beijing.gov.cn/zscqj/zwgk/rdjj/543530753/index.html', '各地 2024 年万亿元 GDP 城市名单（北京市知识产权局转载）') +
    cities.map((c) => '<article><h3>' + esc(c.name) + '</h3><p>' + esc(c.scope + c.gdp.note + c.jobs.note) +
      (Number.isFinite(c.jobs.selfEmployed) ? '另列个体经营户从业人员 ' + format(c.jobs.selfEmployed, 4) + ' 万人。' : '') +
      '</p>' + link(c.gdp.source, '2024 年 GDP 公报') +
      (c.gdp.alternateSource ? link(c.gdp.alternateSource, 'GDP 公报另一个发布页') : '') +
      link(c.jobs.source, '2023 年就业普查原表') +
      link('../source-city-view/' + c.slug + '/data.json', '查看已收录数值（JSON）') +
      (c.jobs.extraSources || []).map((s) => link(s.url, s.title)).join('') + '</article>').join('') +
    '<article><h3>全国参照</h3><p>' + esc(national.note) + ' 本图用各行业公布人数除以官方合计。因原表独立取整，百分比之和可能有尾差。</p>' +
    link(national.source, '第五次全国经济普查公报（第二号）表 2-3') + '</article>'
}

async function init() {
  const [records, national] = await Promise.all([Promise.all(slugs.map(read)), read('national')])
  const cities = records.map((c, i) => ({ ...c, slug: slugs[i] })).sort((a, b) => b.gdp.total - a.gdp.total)
  const names = { ...national.names, A: '农、林、牧、渔业（经济普查范围）' }
  const query = new URLSearchParams(location.search)
  const defaultCity = cities.find((c) => c.slug === 'hangzhou')
  let city = cities.find((c) => c.slug === query.get('city')) || defaultCity
  const peerQuery = query.get('peers')
  const chosen = new Set(peerQuery ? peerQuery.split(',').filter((slug) => slugs.includes(slug)) : slugs)
  chosen.add(city.slug)
  const peers = () => cities.filter((c) => chosen.has(c.slug))

  document.querySelector('.city-switch').innerHTML = cities.map((c) =>
    '<button type="button" data-city="' + c.slug + '">' + esc(c.name) + '</button>').join('')
  $('peer-options').innerHTML = cities.map((c) =>
    '<label><input type="checkbox" value="' + c.slug + '">' + esc(c.name) + '</label>').join('')

  let industry = industries.includes(query.get('industry')) ? query.get('industry') : 'C'
  const chooser = $('industry')
  chooser.innerHTML = industries.map((id) => '<option value="' + id + '">' + esc(names[id]) + '</option>').join('')
  chooser.value = industry
  $('source-list').innerHTML = sourceNotes(cities, national)
  $('industry-unit').value = query.get('table') === 'people' ? 'people' : 'share'
  $('industries').open = query.has('table') || location.hash === '#industries'
  $('sources').open = location.hash === '#sources'
  $('structure-mode').value = query.get('structure') === 'amount' ? 'amount' : 'share'

  function updateUrl() {
    const url = new URL(location.href)
    url.search = ''
    url.searchParams.set('city', city.slug)
    if (chosen.size !== cities.length) url.searchParams.set('peers', peers().map((c) => c.slug).join(','))
    if (industry !== 'C') url.searchParams.set('industry', industry)
    if ($('industries').open) url.searchParams.set('table', $('industry-unit').value)
    if ($('structure-mode').value === 'amount') url.searchParams.set('structure', 'amount')
    history.replaceState(null, '', url)
  }

  function drawStructures() {
    const amounts = $('structure-mode').value === 'amount'
    $('gdp-chart').innerHTML = structureChart(peers(), 'gdp', amounts)
    $('jobs-chart').innerHTML = structureChart(peers(), 'jobs', amounts)
  }

  function drawTable() {
    const table = $('industries').querySelector('table')
    const count = $('industry-unit').value === 'people'
    table.caption.textContent = '2023 年末二、三产业法人单位 · ' + (count ? '从业人数（人）' : '各行业占本市普查法人单位就业比重')
    table.tHead.rows[0].innerHTML = '<th scope="col">行业门类</th>' + peers().map((c) =>
      '<th scope="col">' + esc(c.name) + '</th>').join('')
    table.tBodies[0].innerHTML = industries.map((id) =>
      '<tr data-code="' + id + '"' + (industry === id ? ' data-highlight' : '') +
      '><th scope="row">' + esc(names[id]) + '</th>' + peers().map((c) =>
        '<td>' + (count ? persons(c.jobs.industry[id]) : percent(c.jobs.industry[id], c.jobs.total)) + '</td>').join('') + '</tr>'
    ).join('')
  }

  function drawIndustry() {
    const reference = national.industry[industry] / national.total
    const visible = peers()
    const records = [...visible.map((c) => ({ name: c.name, selected: c === city,
      value: Number.isFinite(c.jobs.industry[industry]) ? c.jobs.industry[industry] / c.jobs.total : null })),
      { name: '全国', value: reference }]
    const limit = Math.max(...records.map((r) => r.value ?? 0))
    const rows = records.map((r) => {
      const bar = r.value === null ? '<span></span>' :
        '<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><rect width="' +
        (r.value / limit * 100) + '" height="10"/></svg>'
      return '<div class="industry-row' + (r.selected ? ' selected' : r.name === '全国' ? ' national' : '') +
        '"><b>' + esc(r.name) + '</b>' + bar + '<strong>' + percent(r.value, 1) + '</strong></div>'
    }).join('')
    const value = city.jobs.industry[industry]
    const limited = city.jobs.industryNotes?.[industry]
    const benchmark = Number.isFinite(value) && !limited ?
      '就业占比为全国同期的 ' + format((value / city.jobs.total) / reference) + ' 倍。' : ''
    $('industry-chart').innerHTML = '<div class="industry-grid"><div>' + rows + '</div><div class="industry-comparison">' +
      esc(city.name) + ' · ' + esc(names[industry]) + '<b>' + (Number.isFinite(value) ? persons(value) + ' 人' : missing) +
      '</b>' + (limited ? esc(limited) : benchmark) + '</div></div>'
    const notes = [...new Set(visible.map((c) => c.jobs.industryNotes?.[industry]).filter(Boolean))]
    $('industry-note').textContent = ['各条表示该行业占当地二、三产业法人单位从业人数的比重。', ...notes].join('')
  }

  function drawPeers() {
    for (const input of $('peer-options').querySelectorAll('input')) {
      input.checked = chosen.has(input.value)
      input.disabled = city.slug === input.value
    }
    $('peer-summary').textContent = '选择对比城市（' + chosen.size + ' / ' + cities.length + '）'
    $('structure-heading').textContent = chosen.size === cities.length ? '十城产业与就业结构' :
      peers().map((c) => c.name).join('、') + '产业与就业结构'
    drawStructures()
    drawIndustry()
    drawTable()
    updateUrl()
  }

  function selectCity(slug) {
    city = cities.find((c) => c.slug === slug) || cities[0]
    chosen.add(city.slug)
    document.title = city.name + '城市视图 · 内地 GDP 十强 | 中华舆图'
    $('rank-line').textContent = '2024 年内地城市 GDP  第 ' + (cities.indexOf(city) + 1) + ' 位'
    $('city-title').textContent = city.name + '城市视图'
    $('city-insight').textContent = insight(city, national, names)
    $('city-map').href = '../#place=' + city.id
    $('city-facts').innerHTML = fact('2024 年现价 GDP', format(city.gdp.total), '亿元') +
      fact('2023 年末法人单位就业', format(city.jobs.total, 4), '万人')
    document.querySelectorAll('.city-switch button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.city === city.slug)))
    highlightCity(city.slug)
    drawPeers()
  }

  const highlightCity = createLocator($('locator'), selectCity)
  $('peer-options').onchange = (event) => {
    const input = event.target
    if (input.checked) chosen.add(input.value)
    else chosen.delete(input.value)
    drawPeers()
  }
  $('only-focus').onclick = () => { chosen.clear(); chosen.add(city.slug); drawPeers() }
  $('all-peers').onclick = () => { for (const c of cities) chosen.add(c.slug); drawPeers() }
  for (const b of document.querySelectorAll('.city-switch button')) b.onclick = () => selectCity(b.dataset.city)
  chooser.onchange = () => { industry = chooser.value; drawIndustry(); drawTable(); updateUrl() }
  $('structure-mode').onchange = () => { drawStructures(); updateUrl() }
  $('industry-unit').onchange = () => { drawTable(); updateUrl() }
  $('industries').ontoggle = updateUrl
  selectCity(city.slug)
  $('view').hidden = false
  $('status').hidden = true
  if (['#sources', '#industries'].includes(location.hash)) {
    document.querySelector(location.hash).scrollIntoView()
  }
}

init().catch((error) => {
  console.error(error)
  $('status').textContent = '城市数据暂时未能载入，请刷新重试。'
})
