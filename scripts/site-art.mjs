// Artwork for the five standalone tools and guides on the main domain.
// These are illustrations. The skyline and tiles are not statistical plots.
const mint = '#83e7c0', gold = '#ffbc74', blue = '#a1bcff'
const svg = (content) => `<svg width="336" height="308" viewBox="-168 -154 336 308" fill="none" stroke-linecap="round" stroke-linejoin="round" style="flex:none">${content}</svg>`
const halo = (color) => `<circle r="144" stroke="${color}" opacity=".35" stroke-width="2" stroke-dasharray="2 10"/><circle r="127" fill="#14212a" stroke="${color}" stroke-opacity=".5"/>`

const globe = svg(`${halo(gold)}
  <g stroke="${gold}" stroke-width="2.8" transform="rotate(-19)">
    <circle r="99"/><ellipse rx="47" ry="99"/>
    <path d="M-99 0H99M0-99V99M-84-52Q0-32 84-52M-84 52Q0 32 84 52" opacity=".7"/>
    <circle cx="-47" r="9" fill="${mint}" stroke="#14212a"/>
  </g>
  <path d="M79 75l42 42" stroke="${mint}" stroke-width="14"/>
  <circle cx="49" cy="46" r="47" fill="#172630" stroke="${mint}" stroke-width="7"/>
  <path d="M30 46l13 14 26-29" stroke="${mint}" stroke-width="8"/>`)

const list = svg(`${halo(blue)}
  <rect x="-51" y="-94" width="153" height="184" rx="14" transform="rotate(12)" stroke="${gold}" fill="#34322a" stroke-width="3"/>
  <rect x="-89" y="-84" width="162" height="191" rx="14" stroke="${blue}" fill="#1c2a40" stroke-width="4"/>
  <rect x="-42" y="-97" width="68" height="25" rx="8" fill="${blue}"/>
  ${[-36, 12, 60].map(y => `<g transform="translate(-62 ${y})"><path d="M0 1l9 9 16-20" stroke="${mint}" stroke-width="6"/><path d="M45-5h64M45 9h43" stroke="${blue}" stroke-width="4"/></g>`).join('')}`)

const terrain = []
for (let q = -2; q <= 2; q++) {
  for (let r = -2; r <= 2; r++) {
    if (Math.abs(q + r) > 2) continue
    const y = (r + q / 2) * 51
    const fill = ['#315344', '#284a56', '#526644', '#26554a'][Math.abs(5 * q + r) % 4]
    terrain.push(`<path transform="translate(${q*44} ${y})" fill="${fill}" stroke="${mint}" stroke-opacity=".6" stroke-width="1.6" d="M-28 0l14-24h28l14 24-14 24h-28Z"/>`)
  }
}
const map = svg(`${halo(mint)}${terrain.join('')}
  <path d="M-88-48Q-81 38-17 31T60 85" stroke="${blue}" stroke-width="6"/>
  <g stroke="${gold}" stroke-width="4"><path d="M-98-10l13-21 15 21M-72-22l17-30 20 30" fill="#183535"/>
    <path d="M44 17Q10-17 10-39A34 34 0 0 1 78-39Q78-17 44 17Z" fill="#3a3629"/>
    <circle cx="44" cy="-39" r="11" fill="${gold}"/></g>`)

const skyline = svg(`${halo(mint)}<circle cx="67" cy="-51" r="28" fill="${gold}"/>
  <g stroke="${mint}" stroke-width="4" fill="#1c3a40">
    <path d="M-108 55H108M-88 55V-17L-49-34V55M-43 55V-75L-11-92V55M-28-85V-112M3 55V-32L34-18V55M46 55V4H89V55"/>
    <path d="M-73 0v35M-61-5v40M-30-54v88M16-3v36M58 16v17M73 16v17" stroke-width="3" opacity=".7"/>
  </g>
  <path d="M-97 72h89M16 72h58M-64 89H5M22 89h41M-21 105H24" stroke="${blue}" stroke-width="4"/>`)

const cube = svg(`${halo(blue)}
  <g stroke="#0d171f" stroke-width="6">
    <path d="M0-112L98-56 0 0-98-56Z" fill="#f9f5e8"/>
    <path d="M-98-56L0 0V112L-98 56Z" fill="${mint}"/>
    <path d="M98-56L0 0V112L98 56Z" fill="${gold}"/>
    <path d="M-49-84L49-28V84M49-84L-49-28V84M-98 0L0 56 98 0"/>
  </g>
  <path d="M-144-20Q-173 74-72 115L-86 87M-72 115L-104 119" stroke="${blue}" stroke-width="6"/>`)

export const siteArt = [
  ['benchmark-explorer', '评测工具　/　Benchmark Explorer', '想测中文检索，<br>该选<em>哪个基准</em>？',
    '从任务和语言出发，核对版本与出处。', globe, '<b>任务</b>　 /　 语言　 /　 证据', '挑选评测基准'],
  ['benchmark-help', '评测工具　/　使用指南', '选好基准，<br>接下来<em>查什么</em>？',
    '核对数据分区、许可和实际费用。', list, '<b>分区</b>　 /　 许可　 /　 成本', '查看使用指南'],
  ['china-civ', '中华舆图　/　中国文明地图', '家乡的山河，<br>怎样<em>塑造城市</em>？',
    '把地形和人口放在同一张地图上。', map, '<b>地形</b>　 /　 人口　 /　 遗产', '在地图上找家乡'],
  ['china-cities', '中华舆图　/　城市视图', '一座城市里，<br>人们<em>在哪工作</em>？',
    '比较十座城市的产业与就业结构。', skyline, '<b>十座城市</b>　 /　 产业增加值　 /　 法人单位就业', '对照城市数据'],
  ['cube-guide', '动手实验　/　二阶魔方', '白面拼好了，<br><em>一层</em>就对了吗？',
    '转动角块，看清两条公式在换什么。', cube, '<b>拼白层</b>　 /　 找角位　 /　 调朝向', '跟着图解练习'],
]
