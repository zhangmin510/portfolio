const svgNS = 'http://www.w3.org/2000/svg'
// Label offsets fan out from the geographically crowded Pearl and Yangtze River deltas.
const offsets = {
  shanghai: [43, 0], beijing: [35, 7], shenzhen: [41, -1], chongqing: [-13, 26],
  guangzhou: [-39, -5], suzhou: [22, -32], chengdu: [-14, -27], hangzhou: [23, 26],
  wuhan: [-18, 22], nanjing: [-24, -28]
}

function element(name, attributes = {}, text = '') {
  const node = document.createElementNS(svgNS, name)
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value)
  if (text) node.textContent = text
  return node
}

export function createLocator(container, onCity) {
  const markers = new Map()
  let selected = null
  const update = (slug) => {
    selected = slug
    for (const [city, button] of markers) button.setAttribute('aria-pressed', String(city === slug))
  }

  const map = element('svg', {
    class: 'cv-locator-map', role: 'group', 'aria-label': '十城位置图，选择标签切换城市',
    preserveAspectRatio: 'xMidYMid meet'
  })
  container.replaceChildren(map)

  function marker(slug, city) {
    const [x, y] = city.point
    const [dx, dy] = offsets[slug] || [32, 0]
    const group = element('g', {
      class: 'cv-loc-mark', role: 'button', tabindex: 0, transform: 'translate(' + x + ' ' + y + ')',
      'aria-label': '查看' + city.name + '城市视图', 'aria-pressed': String(slug === selected)
    })
    const label = element('g', { class: 'loc-callout', transform: 'translate(' + dx + ' ' + dy + ')' })
    label.append(
      element('rect', { x: -25, y: -16, width: 50, height: 32, fill: 'transparent' }),
      element('rect', { class: 'loc-label', x: -20, y: -10, width: 40, height: 20, rx: 3 }),
      element('text', { y: 4.7, 'text-anchor': 'middle' }, city.name)
    )
    group.append(
      element('path', { class: 'lead', d: 'M0 0L' + dx + ' ' + dy }),
      element('circle', { class: 'halo', r: 5.1 }), element('circle', { class: 'point', r: 3 }), label
    )
    group.addEventListener('click', () => onCity(slug))
    group.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        onCity(slug)
      }
    })
    markers.set(slug, group)
    return group
  }

  fetch(new URL('./locator-data.json', import.meta.url))
    .then((response) => {
      if (!response.ok) throw new Error('区位图载入失败')
      return response.json()
    })
    .then((data) => {
      map.setAttribute('viewBox', data.viewBox)
      map.append(
        element('path', { d: data.land, fill: '#40584a', stroke: '#819177', 'stroke-width': 0.65, 'fill-rule': 'evenodd' }),
        element('path', { d: data.borders, fill: 'none', stroke: '#75856e', 'stroke-width': 0.55, 'stroke-dasharray': '1.7 1.1' }),
        element('path', { d: data.lakes, fill: '#2b4750', 'fill-rule': 'evenodd' }),
        element('path', { d: data.rivers, fill: 'none', stroke: '#63837e', 'stroke-width': 0.65 })
      )
      for (const [slug, city] of Object.entries(data.cities)) map.append(marker(slug, city))
      update(selected)
    })
    .catch(() => {
      container.textContent = '位置图暂时未能载入，可使用城市名称按钮切换。'
    })
  return update
}
