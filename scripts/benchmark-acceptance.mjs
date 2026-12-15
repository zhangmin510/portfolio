#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { byId, projects, results } from '../public/benchmark-explorer/catalog.js'
import { cases } from './benchmark-acceptance-cases.mjs'

const dimensions = [
  'userRegion',
  'uiLanguage',
  'queryLanguage',
  'taskLanguage',
  'publisherRegion',
  'scenarioRegion',
  'domain',
  'access',
]
const caseIndex = new Map(cases.map((c) => [c.caseId, c]))
const text = (s) => typeof s === 'string' && s.trim().length > 0
const pair = (a) => Array.isArray(a) && a.length === 2 && a.every(text)
const array = (a) => Array.isArray(a) && a.some((x) => text(x) && x !== 'unknown')
const url = (u) => text(u) && /^https?:\/\//.test(u)
const date = (d) => text(d) && /^\d{4}(-\d{2}(-\d{2})?)?$/.test(d)

function count(rows, target) {
  const failures = rows.filter((r) => !r.pass)
  const numerator = rows.length - failures.length
  const rate = rows.length ? numerator / rows.length : null
  return {
    numerator,
    denominator: rows.length,
    rate,
    metTarget: rate === null ? null : rate >= target,
    examples: failures.slice(0, 4).map(({ id, why }) => ({ id, why })),
  }
}

export function summarize(rows, target) {
  const groups = {}
  for (const key of dimensions) {
    const buckets = new Map()
    for (const row of rows) {
      const labels = [row[key]].flat().filter(Boolean)
      for (const label of new Set(labels.length ? labels : ['unknown'])) {
        if (!buckets.has(label)) buckets.set(label, [])
        buckets.get(label).push(row)
      }
    }
    groups[key] = Object.fromEntries([...buckets].map(([label, group]) => [label, count(group, target)]))
  }
  return { target, ...count(rows, target), groups }
}

export function automated() {
  const runs = cases.map((c) => {
    const rows = results({ q: c.q, tab: 'bench' })
    const firstFive = rows.slice(0, 5).map((r) => r.id)
    const hit = c.acceptable.some((id) => firstFive.includes(id))
    const expectedEmpty = !c.acceptable.length
    return {
      ...c,
      id: c.caseId,
      userRegion: 'n/a',
      uiLanguage: 'n/a',
      firstFive,
      total: rows.length,
      pass: expectedEmpty ? rows.length === 0 : hit,
      why: expectedEmpty ? 'unexpected-results' : 'missed-top-five',
    }
  })
  return {
    topFive: summarize(
      runs.filter((r) => r.acceptable.length),
      0.9,
    ),
    noMatch: summarize(
      runs.filter((r) => !r.acceptable.length),
      1,
    ),
    runs: runs.map(({ why, id, ...run }) => run),
  }
}

// Keep the displayed directory audit date separate from per-record verification.
const catalogReview =
  readFileSync(new URL('../public/benchmark-explorer/app.js', import.meta.url), 'utf8').match(
    /reviewedOn\s*\|\|\s*['"](\d{4}-\d{2}-\d{2})['"]/,
  )?.[1] ?? null
const individual = (r) => date(r.reviewedOn) && r.reviewedOn.length === 10
const core = {
  summary: (r) => pair(r.desc),
  publisherRegion: (r) => text(r.org) && array(r.country),
  taskLanguage: (r) => array(r.langs) || r.nonverbal === true,
  scenarioRegion: (r) => array(r.region),
  requirements: (r) => array(r.access) && pair(r.requirements),
  version: (r) => text(r.version) && !/^(unknown|未披露|未核实)$/i.test(r.version),
  maintenance: (r) =>
    ['fixed', 'active', 'archived', 'replaced'].includes(r.status) &&
    pair(r.maintenance) &&
    url(r.maintenanceUrl),
  update: (r) => date(r.updated) && pair(r.change) && url(r.links?.update),
  adoption: (r) =>
    r.uses?.some((u) => text(u.name) && text(u.by) && url(u.url) && text(u.kind) && pair(u.note)),
  source: (r) => Object.values(r.links ?? {}).some(url),
  review: (r) => individual(r) || (!r.reviewedOn && catalogReview !== null),
}

export function completeness(records = projects) {
  const rows = records.map((r) => {
    const why = Object.keys(core).filter((k) => !core[k](r))
    return {
      id: r.id,
      userRegion: 'n/a',
      uiLanguage: 'n/a',
      queryLanguage: 'n/a',
      domain: r.domains,
      access: r.access,
      taskLanguage: r.nonverbal ? 'nonverbal' : r.langs,
      publisherRegion: r.country,
      scenarioRegion: r.region,
      why,
      pass: !why.length,
    }
  })
  const unknown = Object.fromEntries(
    Object.keys(core).map((key) => {
      const ids = rows.filter((r) => r.why.includes(key)).map((r) => r.id)
      return [
        key,
        {
          count: ids.length,
          denominator: rows.length,
          rate: rows.length ? ids.length / rows.length : null,
          examples: ids.slice(0, 5),
        },
      ]
    }),
  )
  const individualReviews = records.filter(individual).length
  return {
    ...summarize(rows, 0.95),
    catalogReview,
    individualReviews,
    unknown,
    missingById: Object.fromEntries(rows.filter((r) => !r.pass).map((r) => [r.id, r.why])),
  }
}

export function manual(trials) {
  if (!Array.isArray(trials)) throw new Error('Expected an array of trial records')
  const runs = trials.map((t, i) => {
    const invalid = (key) => {
      throw new Error('Invalid trial #' + (i + 1) + ' field ' + key)
    }
    const c = caseIndex.get(t?.caseId)
    if (!c) invalid('caseId')
    if (!text(t.userRegion) || !/^[A-Z]{2}$/.test(t.userRegion)) invalid('userRegion')
    if (!['zh', 'en'].includes(t.uiLanguage)) invalid('uiLanguage')
    const why = []
    if (c.acceptable.length) {
      if (!Number.isFinite(t.seconds) || t.seconds < 0) invalid('seconds')
      if (t.selectedId !== null && (!text(t.selectedId) || !byId.has(t.selectedId))) invalid('selectedId')
      for (const key of ['reasonAccepted', 'foundNext']) if (typeof t[key] !== 'boolean') invalid(key)
      if (t.seconds > 120) why.push('timeout')
      if (!c.acceptable.includes(t.selectedId)) why.push('wrong-selection')
      if (!t.reasonAccepted) why.push('missing-rationale')
      if (!t.foundNext) why.push('missing-next-step')
    } else {
      if (typeof t.reportedNoMatch !== 'boolean') invalid('reportedNoMatch')
      if (!t.reportedNoMatch) why.push('missed-no-match')
    }
    return {
      ...c,
      userRegion: t.userRegion,
      uiLanguage: t.uiLanguage,
      id: c.caseId + '#' + (i + 1),
      why,
      pass: !why.length,
    }
  })
  return {
    within120s: summarize(
      runs.filter((t) => t.acceptable.length),
      0.8,
    ),
    noMatch: summarize(
      runs.filter((t) => !t.acceptable.length),
      1,
    ),
    failures: runs.filter((r) => !r.pass).map(({ id, why }) => ({ id, why })),
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({
    options: {
      trials: { type: 'string' },
      tasks: { type: 'boolean' },
      check: { type: 'boolean' },
      summary: { type: 'boolean' },
    },
  })
  if (values.tasks)
    console.log(
      JSON.stringify(
        cases.map(({ caseId, q }) => ({ caseId, q })),
        null,
        2,
      ),
    )
  else {
    const search = automated()
    const fields = completeness()
    const human = manual(values.trials ? JSON.parse(readFileSync(values.trials, 'utf8')) : [])
    const metrics = {
      topFive: search.topFive,
      noMatch: search.noMatch,
      fields,
      within120s: human.within120s,
      humanNoMatch: human.noMatch,
    }
    const summary = Object.fromEntries(
      Object.entries(metrics).map(([key, { numerator, denominator, rate, target, metTarget }]) => [
        key,
        { numerator, denominator, rate, target, metTarget },
      ]),
    )
    console.log(JSON.stringify(values.summary ? summary : { summary, search, fields, human }, null, 2))
    if (values.check && Object.values(metrics).some((metric) => metric.metTarget === false))
      process.exitCode = 1
  }
}
