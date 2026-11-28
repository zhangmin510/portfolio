const svgNS = 'http://www.w3.org/2000/svg'
const cityNames = { shenzhen: '深圳', guangzhou: '广州', suzhou: '苏州' }
const offsets = { shenzhen: [35, 0], guangzhou: [-29, -12], suzhou: [29, -4] }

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
    class: 'cv-locator-map', viewBox: '0 0 260 166', role: 'group', 'aria-label': '深圳、广州、苏州位置图，选择标签切换城市',
    width: '100%', height: '100%', preserveAspectRatio: 'xMidYMid meet'
  })
  container.replaceChildren(map)

  function marker(slug, city) {
    const [x, y] = city.point
    const [dx, dy] = offsets[slug]
    const group = element('g', {
      class: 'cv-loc-mark', role: 'button', tabindex: 0, transform: 'translate(' + x + ' ' + y + ')',
      'aria-label': '查看' + city.name + '城市视图', 'aria-pressed': String(slug === selected)
    })
    const label = element('g', { transform: 'translate(' + dx + ' ' + dy + ')' })
    label.append(
      element('rect', { x: -24, y: -12, width: 48, height: 24, fill: 'transparent' }),
      element('rect', { class: 'loc-label', x: -18, y: -8.5, width: 36, height: 17, rx: 3 }),
      element('text', { y: 3.5, 'text-anchor': 'middle' }, city.name)
    )
    group.append(
      element('path', { class: 'lead', d: 'M0 0L' + (dx > 0 ? dx - 17 : dx + 17) + ' ' + dy }),
      element('circle', { class: 'halo', r: 5.2 }), element('circle', { class: 'point', r: 2.8 }), label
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
      const controls = Object.entries(cityNames).map(([slug, name]) => {
        const button = document.createElement('button')
        button.type = 'button'
        button.textContent = name
        button.addEventListener('click', () => onCity(slug))
        markers.set(slug, button)
        return button
      })
      container.replaceChildren(...controls)
      update(selected)
    })
  return update
}
