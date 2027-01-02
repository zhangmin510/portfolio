#!/usr/bin/env node
// Regenerate the public December 18 snapshots without fetching upstream files.
// Files with identical bytes but distinct publication paths retain distinct rows.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { atDecember18Review, records, recordKind, maintenanceLabel } from '../public/benchmark-explorer/catalog.js'
import { versionScopes, reviewKinds } from '../public/benchmark-explorer/facets.js'
import {
  fileKinds,
  fileOrigins,
  filePath,
  gradingFor,
  gradingRoles,
} from '../public/benchmark-explorer/file-check.js'
import { csv } from './benchmark-coverage.mjs'

const checkDate = '2026-12-18'
const bilingual = (tuple) => tuple?.join(' / ') || ''
function base(r) {
  const address = new URLSearchParams({ item: r.id })
  if (r.version) address.set('v', r.version)
  return {
    '编号 / ID': r.id,
    '名称 / Name': r.name,
    '类型 / Type': recordKind(r),
    '机构 / Publisher': r.org,
    '机构所在地 / Publisher regions': r.country.join(' | '),
    '核对日 / Checked': checkDate,
    '目录 / Catalog': 'https://zhangmin.name/benchmark-explorer/#' + address,
    '版本或标识 / Identifier': r.version || '',
    '适用范围 / Identifier scope': bilingual(versionScopes[r.versionScope]),
    '任务或分区 / Task or split': r.partition,
  }
}
function review(r, check) {
  return {
    ...base(r),
    '复核类型 / Check': bilingual(reviewKinds[check.kind]),
    结论: check.note[0],
    Findings: check.note[1],
    '原始依据 / Source': check.url,
    '补充依据 / Additional source': check.extra,
    '维护结论 / Maintenance': bilingual(maintenanceLabel(r)),
    '维护依据 / Maintenance evidence': r.maintenanceUrl,
    '最近实质更新 / Last material change': r.updated,
    '变更依据 / Change source': r.updated ? r.links.update : '',
    '分区依据 / Split source': r.partitionUrl,
    '版本来源 / Identifier source': r.versionUrl,
  }
}
function fileRow(r, f) {
  const grade = gradingFor(f)
  return {
    ...base(r),
    '文件类型 / File type': bilingual(fileKinds[f.kind]),
    '文件 / Path': filePath(f.url),
    '字节 / Bytes': f.bytes,
    'SHA-256': f.sha256,
    '校验来源 / Digest origin': bilingual(fileOrigins[f.origin]),
    '文件来源 / File source': f.url,
    '判分步骤 / Scoring step': bilingual(gradingRoles[grade?.role]),
    '起始行 / First line': grade?.first,
    '结束行 / Last line': grade?.last,
    '定位依据 / Code reference': grade?.url,
  }
}
export function releaseExtracts() {
  const checks = [],
    notes = [],
    files = []
  for (const { id } of records) {
    const r = atDecember18Review(id)
    if (r.releaseReview?.date === checkDate)
      for (const c of r.releaseReview.checks) {
        const rows = ['maintenance', 'terms'].includes(c.kind) ? checks : notes
        rows.push(review(r, c))
      }
    if (r.fileReview?.date === checkDate) for (const f of r.fileReview.files) files.push(fileRow(r, f))
  }
  return [
    ['followup', checks],
    ['releases', notes],
    ['checksums', files],
  ].map(([stem, rows]) => {
    const name = stem + '-' + checkDate.replaceAll('-', '') + '.csv'
    return {
      name,
      path: new URL('../public/benchmark-explorer/' + name, import.meta.url),
      content: csv(rows).replaceAll('\r\n', '\n'),
      rows: rows.length,
    }
  })
}
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const {
    values: { check },
  } = parseArgs({ options: { check: { type: 'boolean' } } })
  for (const { name, path, content, rows } of releaseExtracts()) {
    if (check) {
      if (readFileSync(path, 'utf8') !== content) throw new Error('Outdated public release extract ' + name)
    } else writeFileSync(path, content)
    console.log(name, rows)
  }
}
