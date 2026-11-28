import { esc, link } from '../ui.js'
import { createLocator } from './locator.js'

const $ = (id) => document.getElementById(id)
const slugs = ['shenzhen', 'guangzhou', 'suzhou']
const industries = [...'ABCDEFGHIJKLMNOPQRS']
const sectors = [
  { key: 'primary', name: '第一产业', short: '一产', color: 0 },
  { key: 'secondary', name: '第二产业', short: '二产', color: 1 },
  { key: 'tertiary', name: '第三产业', short: '三产', color: 2 }
]
const format = (n, digits = 2) => n.toLocaleString('zh-CN', { maximumFractionDigits: digits })
const share = (n, total) => 100 * n / total
const percent = (n, total) => {
  const v = share(n, total)
  return v > 0 && v < 0.01 ? '＜0.01%' : format(v, 2) + '%'
}
const persons = (wan) => format(Math.round(wan * 10000), 0)
const fact = (name, value, unit) =>
  '<div class="fact"><span>' + name + '</span><b>' + value + '<small>' + unit + '</small></b></div>'
const read = async (slug) => {
  const r = await fetch(new URL('../source-city-view/' + slug + '/data.json', import.meta.url))
  if (!r.ok) throw new Error('HTTP ' + r.status)
  return r.json()
}

function bar(values, total) {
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
      (asAmount ? format(record[f.key], 4) + ' ' + record.unit : percent(record[f.key], record.total)) + '</span>').join('')
    return '<div class="structure-row"><b>' + city.name + '</b><div>' +
      bar(values, record.total) + '<div class="structure-values">' + labels + '</div></div></div>'
  }).join('')
  return '<p class="overline">' + (isGdp ? '2024 全年 · 现价人民币' : '2023 年末 · 二、三产业法人单位') +
    '</p><h3>' + (isGdp ? '三次产业增加值' : '分产业从业人员') + '</h3><div class="legend">' + legend + '</div>' + rows
}

function insight(city, peers) {
  const picked = city.jobs
  if (city.slug === 'shenzhen')
    return '2023 年末，信息传输、软件和信息技术服务业有 ' + format(picked.industry.I) + ' 万名从业人员，占本市二、三产业法人单位就业的 ' +
      percent(picked.industry.I, picked.total) + '，在三城中占比最高。'
  if (city.slug === 'guangzhou')
    return '2024 年，第三产业占全市 GDP 的 ' + percent(city.gdp.tertiary, city.gdp.total) + '。2023 年末，租赁和商务服务业占全市二、三产业法人单位就业的 ' +
      percent(picked.industry.L, picked.total) + '，在三城中最高。'
  return '2023 年末，制造业占本市二、三产业法人单位就业的 ' + percent(picked.industry.C, picked.total) + '。深圳和广州的相应占比分别为 ' +
    peers.slice(0, 2).map((c) => percent(c.jobs.industry.C, c.jobs.total)).join('、') + '。'
}

function sourceNotes(cities, national) {
  return '<p>GDP 按全市行政范围、当年价格及各市 2024 年度公报初步核算版本比较。就业取 2023 年末第五次全国经济普查，按单位所属行业统计。两组数据的年份与分母各自独立。</p>' +
    cities.map((c) => '<article><h3>' + esc(c.name) + '</h3><p>' + esc(c.scope + c.jobs.note) +
      '个体经营户另有 ' + format(c.jobs.selfEmployed, 4) + ' 万名从业人员。</p>' + link(c.gdp.source, '年度统计公报') +
      link(c.jobs.source, '第五次经济普查公报') + '</article>').join('') +
    '<article><h3>全国参照</h3><p>' + esc(national.note) + ' 本图用各行业公布人数除以官方合计。因原表独立取整，百分比之和可能有尾差。</p>' +
    link(national.source, '第五次全国经济普查公报（第二号）表 2-3') + '</article>'
}

async function init() {
  const [shenzhen, guangzhou, suzhou, national] = await Promise.all([...slugs, 'national'].map(read))
  const cities = [shenzhen, guangzhou, suzhou].map((c, i) => ({ ...c, slug: slugs[i] }))
  const names = { ...national.names, A: '农、林、牧、渔业（经济普查范围）' }
  const query = new URLSearchParams(location.search)
  let city = cities.find((c) => c.slug === query.get('city')) || cities[0]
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
    if (industry !== 'C') url.searchParams.set('industry', industry)
    if ($('industries').open) url.searchParams.set('table', $('industry-unit').value)
    if ($('structure-mode').value === 'amount') url.searchParams.set('structure', 'amount')
    history.replaceState(null, '', url)
  }

  function drawStructures() {
    const amounts = $('structure-mode').value === 'amount'
    $('gdp-chart').innerHTML = structureChart(cities, 'gdp', amounts)
    $('jobs-chart').innerHTML = structureChart(cities, 'jobs', amounts)
  }

  function drawTable() {
    const table = $('industries').querySelector('table')
    const count = $('industry-unit').value === 'people'
    table.caption.textContent = '2023 年末二、三产业法人单位 · ' + (count ? '从业人数（人）' : '各行业占本市普查法人单位就业比重')
    table.tBodies[0].innerHTML = industries.map((id) =>
      '<tr data-code="' + id + '"' + (industry === id ? ' data-highlight' : '') +
      '><th scope="row">' + esc(names[id]) + '</th>' + cities.map((c) =>
        '<td>' + (count ? persons(c.jobs.industry[id]) : percent(c.jobs.industry[id], c.jobs.total)) + '</td>').join('') + '</tr>'
    ).join('')
  }

  function drawIndustry() {
    const reference = national.industry[industry] / national.total
    const records = [...cities.map((c) => ({ name: c.name, selected: c === city, value: c.jobs.industry[industry] / c.jobs.total })),
      { name: '全国', value: reference }]
    const limit = Math.max(...records.map((r) => r.value))
    const rows = records.map((r) => '<div class="industry-row' + (r.selected ? ' selected' : r.name === '全国' ? ' national' : '') +
      '"><b>' + r.name + '</b><svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><rect width="' +
      (r.value / limit * 100) + '" height="10"/></svg><strong>' + percent(r.value, 1) + '</strong></div>').join('')
    const rail = industry === 'G'
    const limited = (rail && city.slug === 'suzhou') || (industry === 'A' && city.slug === 'shenzhen')
    const ratio = (city.jobs.industry[industry] / city.jobs.total) / reference
    $('industry-chart').innerHTML = '<div class="industry-grid"><div>' + rows + '</div><div class="industry-comparison">' +
      esc(city.name) + ' · ' + esc(names[industry]) + '<b>' + persons(city.jobs.industry[industry]) + ' 人</b>' +
      (limited ? '行业覆盖差异见下方说明。' : '就业占比为全国同期的 ' + format(ratio) + ' 倍。') + '</div></div>'
    $('industry-note').textContent = '各条表示该行业占当地二、三产业法人单位从业人数的比重。' +
      (rail ? '苏州普查表未计入铁路运输业，交通运输、仓储和邮政业的跨城比较须留意该差异。'
        : industry === 'A' ? '广州、苏州和全国的本行只含农林牧渔专业及辅助性活动。深圳公报对兼营第二、三产业活动的法人单位另有说明。'
        : '苏州法人单位就业总数按当地公报口径，未含铁路运输业。')
  }

  function selectCity(slug) {
    city = cities.find((c) => c.slug === slug) || cities[0]
    document.title = city.name + '城市视图 · 深圳、广州、苏州 | 中华舆图'
    $('city-title').textContent = city.name + '城市视图'
    $('city-insight').textContent = insight(city, cities)
    $('city-map').href = '../#place=' + city.id
    $('city-facts').innerHTML = fact('2024 年现价 GDP', format(city.gdp.total), '亿元') +
      fact('2023 年末法人单位就业', format(city.jobs.total, 4), '万人')
    document.querySelectorAll('.city-switch button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.city === city.slug)))
    highlightCity(city.slug)
    drawIndustry()
    updateUrl()
  }

  const highlightCity = createLocator($('locator'), selectCity)
  for (const b of document.querySelectorAll('.city-switch button')) b.onclick = () => selectCity(b.dataset.city)
  chooser.onchange = () => { industry = chooser.value; drawIndustry(); drawTable(); updateUrl() }
  $('structure-mode').onchange = () => { drawStructures(); updateUrl() }
  $('industry-unit').onchange = () => { drawTable(); updateUrl() }
  $('industries').ontoggle = updateUrl
  drawStructures()
  drawTable()
  selectCity(city.slug)
  $('view').hidden = false
  $('status').hidden = true
}

init().catch((error) => {
  console.error(error)
  $('status').textContent = '城市数据暂时未能载入，请刷新重试。'
})
