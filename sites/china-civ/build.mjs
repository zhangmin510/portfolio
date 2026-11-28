import { cityProfiles } from './cities/catalog.js'
import { copyFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = dirname(fileURLToPath(import.meta.url))
const destination = resolve(source, '../../public/china-civ')
const assets = [
  'index.html',
  'style.css',
  'app.js',
  'cities/index.html',
  'cities/view.js',
  'cities/catalog.js',
  'cities/view.css',
  'cities/locator.js',
  'cities/locator.css',
  'cities/locator-data.json',
  ...[...Object.values(cityProfiles), 'national'].map((city) => 'source-city-view/' + city + '/data.json'),
  'map.js',
  'ui.js',
  'taiwan.js',
  'districts.js',
  'source-hkmo/hk/dataset.json',
  'source-hkmo/mo/dataset.json',
  'source-hkmo/hk/README.md',
  'source-hkmo/mo/README.md',
  'data/tw-localities.json',
  'source-taiwan/grain.json',
  'source-taiwan/population/README.md',
  'source-taiwan/GDP.md',
  'source-taiwan/GRAIN.md',
  'almanac.js',
  'explorer.js',
  'compass.svg',
  'places.json',
  'statistics.json',
  'city-indicators.json',
  'campus.json',
  'air-traffic.json',
  'data/geography.json',
  'data/relief.png',
  'data/counties.json',
  'data/county-shapes.json',
  'data/county-license.txt',
  'TERRAIN.md',
  'COUNTIES.md',
  'CAMPUS.md',
  'source-air-traffic/README.md',
  'source-statistics/README.md',
  'source-places/README.md'
]
for (const asset of assets) {
  const target = resolve(destination, asset)
  await mkdir(dirname(target), { recursive: true })
  await copyFile(resolve(source, asset), target)
}
console.log('China Civ: prepared ' + assets.length + ' offline assets')
