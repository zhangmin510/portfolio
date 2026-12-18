#!/usr/bin/env node
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { records } from '../public/benchmark-explorer/catalog.js'

const home = 'https://zhangmin.name/benchmark-explorer/'
const file = new URL('../public/benchmark-explorer/updates.xml', import.meta.url)
const categories = {
  revision: '实质更新 / Revision',
  board: '榜单成绩 / Board results',
  report: '评测报告 / Evaluation report',
}
const roles = {
  vendor: '开发方公开采用 / First party',
  third: '第三方评测 / Third party',
  submission: '官方送评 / Official submission',
}
const xml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
// Readers poll the whole file, so the feed carries only the latest events.
export const FEED_LIMIT = 50
const guid = (parts) => 'be-' + createHash('sha256').update(JSON.stringify(parts)).digest('hex')
const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0)

export function events(list) {
  const entries = new Map()
  for (const r of list) {
    function add(kind, date, source, detail, use = null) {
      if (!date) return
      const day = date + (date.length === 4 ? '-01-01' : date.length === 7 ? '-01' : '')
      if (
        !/^\d{4}(-\d{2}){0,2}$/.test(date) ||
        !Number.isFinite(Date.parse(day)) ||
        !new Date(day).toISOString().startsWith(day)
      )
        throw Error('Invalid date ' + r.id)
      if (!source || new URL(source).protocol !== 'https:' || !detail?.[0] || !detail[1]) {
        throw Error('Missing evidence or translation ' + r.id)
      }
      // A corrected title, translation or record ordering must not create a new event.
      const identity = [kind, r.id, date]
      if (use) identity.push(use.kind, use.name, use.version, use.benchmarkVersion, source)
      const key = guid(identity)
      if (!entries.has(key))
        entries.set(key, { key, kind, date, source, detail, use, id: r.id, name: r.name })
    }
    const category = r.type === 'board' ? 'board' : 'revision'
    add(category, r.updated, r.links.update, r.change)
    if (r.previousUpdate) {
      const { date, url, change } = r.previousUpdate
      add(category, date, url, change)
    }
    for (const { date, url, change } of r.history || []) add(category, date, url, change)
    for (const use of r.uses || []) {
      if (!Object.hasOwn(roles, use.kind)) throw Error('Unknown evidence role ' + r.id)
      add('report', use.date, use.url, use.note, use)
    }
  }
  return [...entries.values()].sort((a, b) => compare(b.date, a.date) || compare(a.key, b.key))
}

function formatItem({ key, kind, date, source, detail, use, id, name }) {
  const object = use ? ' · ' + use.name + (use.version ? ' ' + use.version : '') : ''
  const title = name + object + ' · ' + (use ? roles[use.kind] : categories[kind])
  const by = use ? [use.by, use.benchmarkVersion].filter(Boolean).join(' · ') : ''
  const link = home + '#item=' + encodeURIComponent(id)
  const summary =
    [date, by, ...new Set(detail)].filter(Boolean).map(xml).join('<br/>') +
    '<br/><a href="' +
    xml(source) +
    '">原始出处 / Source</a>'
  const lines = [
    '<item>',
    '<guid isPermaLink="false">' + key + '</guid>',
    '<title>' + xml(title) + '</title>',
    '<link>' + xml(link) + '</link>',
    '<category>' + kind + '</category>',
    '<dc:date>' + date + '</dc:date>',
  ]
  // RSS pubDate needs a time. Only full source days are serialized, at the UTC day boundary.
  if (date.length === 10) lines.push('<pubDate>' + new Date(date).toUTCString() + '</pubDate>')
  lines.push('<description>' + xml(summary) + '</description>', '</item>')
  return lines.join('\n')
}

export function render(entries) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    '<channel>',
    '<title>Benchmark Explorer · 全球 AI 评测动态</title>',
    '<link>' + home + '</link>',
    '<atom:link href="' + home + 'updates.xml" rel="self" type="application/rss+xml"/>',
    '<description>实质更新、榜单成绩与评测报告。Benchmark revisions, board results and evaluation reports.</description>',
    ...entries.map(formatItem),
    '</channel>',
    '</rss>',
    '',
  ].join('\n')
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  if (args.length && (args.length !== 1 || args[0] !== '--check')) {
    throw Error('Usage: node scripts/benchmark-feed.mjs [--check]')
  }
  const entries = events(records)
  const published = entries.slice(0, FEED_LIMIT)
  const content = render(published)
  if (args[0] === '--check') {
    if (readFileSync(file, 'utf8') !== content)
      throw Error('RSS 需要更新。请执行 node scripts/benchmark-feed.mjs')
  } else writeFileSync(file, content)
  console.log(
    args.length ? 'Checked' : 'Generated',
    published.length,
    'of',
    entries.length,
    'events',
    Object.fromEntries(Object.keys(categories).map((k) => [k, published.filter((e) => e.kind === k).length])),
  )
}
