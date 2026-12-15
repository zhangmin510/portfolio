#!/usr/bin/env node
// Report the current catalogue and two frozen review cohorts. Only reads public metadata.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import {
  byId,
  projects,
  records,
  recordKind,
  countUses,
  method,
  role,
  status,
  langs,
  regions,
  domains,
} from '../public/benchmark-explorer/catalog.js'
import {
  catalogDate,
  systemType,
  versionScopes,
  facets,
  accessLevels,
  resourceTypes,
} from '../public/benchmark-explorer/facets.js'
import reviewSnapshot from '../public/benchmark-explorer/review.js'
import { completeness } from './benchmark-acceptance.mjs'

// The 2026-12-15 initial directory contained 355 unique benchmarks. Membership here is
// independent of later changes to access and status. Do not add future projects to these cohorts.
const accessGaps =
  'native-chinese-reader lcsts c-safeqa cfinbench mme-realworld docgenome chartbench codearena-alibaba sesql unireditbench risawoz cgodial chlogic quarel booksum biasbios wildguard math apps textvqa textcaps temporalbench tvqa proofwriter voxceleb jdocqa viquad vinewsqa indommlu fquad ecthr webnlg sick mlsum lambada mlqa wikilingua mustc tedlium ale crafter tabarena nuscenes'.split(
    ' ',
  )
const alreadyClassified = new Set(
  'mmmu tau2-bench mmbench deepresearch-bench osworld webwalkerqa aa-omniscience germanquad bfcl omnidocbench wenetspeech robotwin spider math hle vggsound motchallenge babyai'.split(
    ' ',
  ),
)
const originalGaps = Object.keys(reviewSnapshot).filter((id) => !alreadyClassified.has(id))
const rowsFor = (ids) =>
  ids.map((id) => {
    const row = byId.get(id)
    if (!row || recordKind(row) !== 'bench') throw new Error('Missing original benchmark ' + id)
    return row
  })
const present = (items, key) => items.filter((item) => item[key]).length
const distribution = (items, key) =>
  Object.fromEntries(Object.entries(Object.groupBy(items, key)).map(([k, v]) => [k, v.length]))
const accessGroup = (r) =>
  ['self', 'apply', 'partial', 'reference'].find((key) => r.access.includes(key)) || 'other'
const has = (r, kind) => r.uses.some((u) => u.kind === kind)
const gates = completeness().missingById
export function reviewCounts(items) {
  const complete = items.filter((r) => !gates[r.id])
  return {
    projects: items.length,
    accessGroups: distribution(items, accessGroup),
    offline: items.filter((r) => r.access.includes('offline')).length,
    accessUnconfirmed: items.filter((r) => r.proof.includes('unconfirmed')).length,
    statuses: distribution(items, (r) => r.status),
    withStatus: items.filter((r) => r.proof.includes('verified')).length,
    withRevision: present(items, 'updated'),
    withVersion: present(items, 'version'),
    versionScope: distribution(
      items.filter((r) => r.version),
      (r) => r.versionScope ?? 'other',
    ),
    withVendor: items.filter((r) => has(r, 'vendor')).length,
    withThirdParty: items.filter((r) => has(r, 'third')).length,
    reports: distribution(
      items.flatMap((r) => r.uses),
      (u) => u.kind,
    ),
    allCoreFields: complete.length,
    excludingImplementation: complete.filter((r) => !r.proof.includes('implementation')).length,
    missing: distribution(
      items.flatMap((r) => gates[r.id] || []),
      (k) => k,
    ),
  }
}
export function coverage() {
  const regionsOfInterest = ['CN', 'US']
  const cohorts = {
    all: projects,
    initialAccess: rowsFor(accessGaps),
    initialMaintenance: rowsFor(originalGaps),
  }
  for (const code of regionsOfInterest) cohorts[code] = projects.filter((r) => r.country.includes(code))
  return {
    asOf: catalogDate,
    resources: distribution(records, recordKind),
    ...Object.fromEntries(Object.entries(cohorts).map(([k, v]) => [k, reviewCounts(v)])),
  }
}

const cn = (v) => v?.[0] || ''
const labels = (list, legend) => list.map((s) => cn(legend[s]) || s).join('、')
const accessName = {
  self: '可自测分区',
  apply: '需申请',
  partial: '部分公开',
  reference: '仅供参考',
  other: '核查详情',
}
const link = (r) =>
  'https://zhangmin.name/benchmark-explorer/#' +
  new URLSearchParams({
    item: r.id,
    ...(r.version ? { v: r.version } : {}),
    ...(r.snapshotRef ? { ref: r.snapshotRef.ref } : {}),
  })
const releases = (r) =>
  r.versionScope ? cn(versionScopes[r.versionScope]) : r.version ? '项目所列标识' : '未披露'
const namesFor = (r, kind) =>
  Array.from(new Set(r.uses.filter((u) => u.kind === kind).map((u) => u.name))).join('、') || '未核实'
const missingLabels = {
  version: '版本标识',
  maintenance: '维护结论',
  update: '实质更新',
  taskLanguage: '语言',
  scenarioRegion: '适用地',
}
function projectRow(r) {
  const snap = r.snapshotRef
  const sources = Array.from(new Set([r.accessUrl, ...r.availability.map((a) => a.source)].filter(Boolean)))
  return {
    ID: r.id,
    基准: r.name,
    目录: link(r),
    发布机构: r.org,
    发布地区: labels(r.country, regions),
    领域: labels(r.domains, domains),
    用途: cn(r.desc),
    输入输出: cn(r.io),
    任务语言: r.nonverbal ? '无需自然语言' : labels(r.langs, langs),
    适用地: labels(r.region, regions),
    场景依据: r.regionUrl,
    获取归类: accessName[accessGroup(r)],
    使用方式: labels(r.access, method),
    获取说明: cn(r.accessNote),
    运行条件: cn(r.requirements),
    获取待核实: r.proof.includes('unconfirmed') ? '是' : '否',
    获取依据: sources.join('\n'),
    维护状态: cn(status[r.status]),
    维护说明: cn(r.maintenance),
    维护出处: r.maintenanceUrl,
    实质更新: r.updated || '未披露',
    变更内容: cn(r.change),
    变更出处: r.links.update,
    标识类型: releases(r),
    版本标识: r.version,
    版本说明: cn(r.versionNote),
    版本出处: r.versionUrl,
    分区: r.partition,
    分区说明: cn(r.partitionNote),
    分区依据: r.partitionUrl,
    快照标识: snap?.ref,
    快照来源: snap?.url,
    开发方采用数: countUses(r),
    开发方披露对象: namesFor(r, 'vendor'),
    第三方覆盖数: countUses(r, {}, 'third'),
    第三方评测对象: namesFor(r, 'third'),
    数据: r.links.data,
    代码: r.links.code,
    论文: r.links.paper,
    核验日: r.reviewedOn,
    原43项: accessGaps.includes(r.id) ? '是' : '否',
    原337项: originalGaps.includes(r.id) ? '是' : '否',
    核心字段缺口: (gates[r.id] || []).map((k) => missingLabels[k] || k).join('、'),
  }
}
function reports(r) {
  return r.uses.map((u) => ({
    ID: r.id,
    基准: r.name,
    发布地区: labels(r.country, regions),
    关系: cn(role[u.kind]),
    报告方: u.by,
    对象类型: cn(facets.objectType[systemType(u)]) || '未核实',
    对象: u.name,
    对象版本: u.version || '未披露',
    报告所用基准版本: u.benchmarkVersion || '未披露',
    日期: u.date || '未披露',
    位置及条件: cn(u.note),
    English: u.note?.[1],
    原始出处: u.url,
    详情: link(r),
    目录核验日: r.reviewedOn,
  }))
}
function materials(r) {
  return r.availability.map((a) => ({
    ID: r.id,
    基准: r.name,
    范围: cn(a.scope),
    ...Object.fromEntries(
      Object.keys(resourceTypes).map((k) => [cn(resourceTypes[k]), cn(accessLevels[a[k]]) || '未核实']),
    ),
    说明: cn(a.note),
    来源: a.source,
    目录: link(r),
  }))
}
export function cell(v) {
  const s = String(v ?? '')
  return '"' + (/^\s*[=\-+@]/.test(s) ? "'" : '') + s.replaceAll('"', '""') + '"'
}
function csv(rows) {
  const keys = Object.keys(rows[0])
  return (
    '\ufeff' +
    [keys, ...rows.map((row) => keys.map((k) => row[k]))].map((row) => row.map(cell).join(',')).join('\r\n') +
    '\r\n'
  )
}
function exportCSV(dir, summary) {
  const jobs = [
    ['基准证据', projects.map(projectRow)],
    ['使用条件复核', rowsFor(accessGaps).map(projectRow)],
    ['维护状态复核', rowsFor(originalGaps).map(projectRow)],
    ['采用记录', projects.flatMap(reports)],
    ['分区使用条件', projects.flatMap(materials)],
  ]
  const files = jobs.map(([name, rows]) => [join(dir, name + rows.length + '.csv'), csv(rows)])
  files.push([join(dir, 'coverage.json'), JSON.stringify(summary, null, 2) + '\n'])
  if (files.some(([f]) => existsSync(f))) throw new Error('输出文件已存在，请使用新目录。')
  mkdirSync(dir, { recursive: true })
  for (const [path, value] of files) writeFileSync(path, value, { flag: 'wx' })
}
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const {
    values: { out },
  } = parseArgs({ options: { out: { type: 'string' } } })
  const summary = coverage()
  if (out) exportCSV(resolve(out), summary)
  console.log(JSON.stringify(summary, null, 2))
}
