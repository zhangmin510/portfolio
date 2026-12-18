#!/usr/bin/env node
// Report the current catalogue and frozen review cohorts. Only reads public metadata.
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
  maintenanceLabel,
  langs,
  regions,
  domains,
} from '../public/benchmark-explorer/catalog.js'
import {
  catalogDate,
  systemType,
  versionScopes,
  reviewKinds,
  maintenanceScopes,
  facets,
  accessLevels,
  resourceTypes,
} from '../public/benchmark-explorer/facets.js'
import {
  conditionOptions,
  costLabel,
  inspectionKinds,
  volumeLabel,
  hasEvidence,
} from '../public/benchmark-explorer/conditions.js'
import { gradingFor } from '../public/benchmark-explorer/file-check.js'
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
// Second pass on 2026-12-16. Freeze IDs before applying revisions or reclassifying evidence.
const followUpAccess = ['fquad', 'mustc']
const followUpMaintenance = `
  browsecomp-zh widesearch xbench-deepsearch rgb ccbench native-chinese-reader dureader dureader-retrieval
  followbench cfbench hellobench longbench-write lv-eval clongeval qmsum dialogsum
  lcsts chinese-simpleqa halueval felm halluqa chef flames cold
  cmexam mme seed-bench mmstar mme-realworld pope q-bench visulogic
  illusionbench vl-rewardbench chinaheritaqa chinese-text-recognition cc-ocr docgenome chartx chartbench
  video-mme mlvu mvbench tempcompass video-bench videovista worldsense omnibench
  air-bench magicdata-ramc cmath geoqa unigeo mathverse we-math cmm-math
  codereval codeapex codescope codeeditorbench naturalcodebench codeif codearena-alibaba sesql
  toolbench androidlab crud-rag vlabench embodiedeval dexart imagereward imgedit
  unireditbench crosswoz risawoz cgodial charactereval emobench logiqa mucgec
  drop vizwiz medqa afriqa masakhanews gpqa browsecomp deepsearchqa
  ifeval simpleqa bbq geneval hellaswag piqa socialiqa cosmosqa
  strategyqa commonsenseqa quartz qasc ropes abduction winogender sparc
  cosql scifact freshqa locomo longmemeval summ-eval multi-news billsum
  hans dnli swag blimp toxicity-prompts bold crows-pairs biasbios
  wildguard mathqa mt-bench apps concode intercode swe-lancer paperbench
  mle-bench visualwebarena mind2web tooltalk touchdown winoground blink egoschema
  temporalbench tvqa dalle-eval partiprompts casehold contractnli finqa financebench
  entailmentbank ambigqa longfact sintel eth3d kmmlu indommlu nusax
  wikilingua chartqa narrativeqa pg19 pgm oxford-pets flowers102 oxford5k
  paris6k voxceleb davis hpatches tum-rgbd flyingchairs sceneflow bonn-rgbd
  human36m jaquad jdocqa viquad vinewsqa phoner arabicmmlu hatexplain
  norquad fquad piaf multieurlex mlsum mtg-jamendo mustc tedlium
  uzh-fpv calvin rlbench drive-retina kvasir-seg
`
  .trim()
  .split(/\s+/)
// Freeze the remaining 175 usage gaps and the 40 open maintenance cases before the latest round.
const usageCohort = `
  ccbench native-chinese-reader chid cmrc2018 dureader-retrieval qmsum dialogsum chinese-simpleqa
  halueval chef flames cold c-safeqa cfinbench mmstar illusionbench
  omnibench wenetspeech geoqa unigeo codereval codeapex codeif sesql
  toolbench crud-rag chaystack vlabench dexart robomind t2i-compbench hps-v2
  imgedit crosswoz cgodial charactereval logiqa chlogic mucgec fcgec
  vizwiz medqa afriqa masakhanews tau2-bench ragtruth bbq bfcl
  hellaswag piqa winogrande socialiqa quarel abduction winogender boolq
  coqa quac qasper spider sparc cosql scifact freshqa
  quality locomo booksum summ-eval billsum paws swag cola
  toxigen bold crows-pairs winobias wildguard minif2f proofnet mathqa
  mbpp tooltalk touchdown clevr gqa nlvr2 nocaps winoground
  egoschema tvqa partiprompts speechcommands pubmedqa medmentions casehold contractnli
  convfinqa financebench taskmaster arc-prize terminal-bench proofwriter entailmentbank codah
  holisticbias gaia truthfulqa fgvc-aircraft sintel eth3d nusax masakhapos
  carla tabarena germanquad narrativeqa pg19 deepmind-mathematics deepmind-lab alchemy
  melting-pot clrs docvqa infographicvqa oxford-pets flowers102 oxford5k paris6k
  voxceleb vggsound lrs2 cifar10 cityscapes davis vot mpii-pose
  motchallenge tum-rgbd flyingchairs sceneflow bonn-rgbd div2k korquad jdocqa
  viquad vinewsqa phoner nadi hatexplain afrisenti norquad polemo
  fquad assin ecthr webnlg sick xsum newsqa fever
  feverous lambada clotho musdb mustc tedlium uzh-fpv calvin
  babyai ale fashion-mnist gtsrb drive-retina camelyon kvasir-seg
`
  .trim()
  .split(/\s+/)
const inspectionCohort = `
  browsecomp-zh mmbench webwalkerqa followbench halueval seed-bench q-bench illusionbench
  video-bench wenetspeech codereval codeapex toolbench vlabench hellaswag qasc
  freshqa locomo longmemeval summ-eval multi-news dnli toxicity-prompts math
  concode touchdown casehold financebench entailmentbank ambigqa kmmlu wikilingua
  germanquad pgm vggsound vinewsqa norquad fquad piaf mustc
`
  .trim()
  .split(/\s+/)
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
    withUsagePath: items.filter((r) => r.paths.length).length,
    withDataTerms: items.filter((r) => r.documented.includes('license')).length,
    withTermsReview: items.filter((r) => r.paths.some((p) => p.license)).length,
    unconfirmedTerms: items.filter(
      (r) => r.license.includes('unverified') && !r.documented.includes('license'),
    ).length,
    withRepositoryTerms: items.filter((r) => r.documented.includes('repository')).length,
    withAnyTerms: items.filter((r) => r.documented.some((k) => ['license', 'repository'].includes(k))).length,
    withWorkload: items.filter((r) => r.documented.includes('volume')).length,
    withInspection: items.filter((r) => r.inspection).length,
    releaseReview: items.filter((r) => r.releaseReview).length,
    withFileDigest: items.filter((r) => r.fileReview).length,
    withInputDigest: items.filter((r) => r.reproducibility.includes('inputs')).length,
    withGradingSource: items.filter((r) => r.fileReview?.files.some(gradingFor)).length,
    withMetricOrRuleSource: items.filter((r) => r.reproducibility.includes('scoring')).length,
    withInputsLabelsAndMetric: items.filter((r) =>
      ['inputs', 'answers', 'scoring'].every((k) => r.reproducibility.includes(k)),
    ).length,
    withExplicitUseTerms: items.filter((r) => r.documented.includes('usageScope')).length,
    fileOrigins: distribution(
      items.flatMap((r) => r.fileReview?.files ?? []),
      (f) => f.origin,
    ),
    inspectionTypes: distribution(
      items.filter((r) => r.inspection),
      (r) => r.inspection.kind,
    ),
    withRuntime: items.filter((r) => r.runtime.length).length,
    withCost: items.filter((r) => r.pricing.length).length,
    withCurrentChargeOrLimit: items.filter((r) => r.pricing.includes('limit')).length,
    withEstimatedOrHistoricalCost: items.filter((r) => r.pricing.includes('estimate')).length,
    withHistoricalCost: items.filter((r) => r.paths.some((p) => p.price?.historical)).length,
    withFreeDataAccess: items.filter((r) =>
      r.paths.some(
        (p) =>
          p.price?.unit === 'dataset' && !p.price.historical && p.price.op === 'eq' && p.price.amount === 0,
      ),
    ).length,
    licenseTypes: distribution(
      items.flatMap((r) => r.license),
      (x) => x,
    ),
    offline: items.filter((r) => r.access.includes('offline')).length,
    accessUnconfirmed: items.filter((r) => r.proof.includes('unconfirmed')).length,
    statuses: distribution(items, (r) => r.status),
    scopedFindings: distribution(
      items.filter((r) => r.proof.includes('scoped')),
      (r) => r.maintenanceScope,
    ),
    fixedByScope: distribution(
      items.filter((r) => r.status === 'fixed'),
      (r) => r.maintenanceScope || 'unspecified',
    ),
    toolsAndServices: items.filter((r) => r.toolHistory?.length).length,
    submissionsPaused: items.filter((r) => r.access.includes('paused')).length,
    withSubmissions: items.filter((r) => has(r, 'submission')).length,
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
    usageAudit: rowsFor(usageCohort),
    maintenanceAudit: rowsFor(inspectionCohort),
    followUpAccess: rowsFor(followUpAccess),
    followUpMaintenance: rowsFor(followUpMaintenance),
  }
  for (const code of regionsOfInterest) {
    const publishedHere = (r) => r.country.includes(code)
    cohorts[code] = projects.filter(publishedHere)
    cohorts['usageAudit' + code] = cohorts.usageAudit.filter(publishedHere)
    cohorts['maintenanceAudit' + code] = cohorts.maintenanceAudit.filter(publishedHere)
    cohorts['followUp' + code] = cohorts.followUpMaintenance.filter(publishedHere)
  }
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
    维护状态: cn(maintenanceLabel(r)),
    结论范围: cn(maintenanceScopes[r.maintenanceScope]) || '见维护说明',
    工具与服务: (r.toolHistory || [])
      .map((x) => [x.date, x.tool, cn(x.change), x.url].join(' · '))
      .join('\n'),
    维护说明: cn(r.maintenance),
    维护出处: r.maintenanceUrl,
    专项复核: cn(inspectionKinds[r.inspection?.kind]),
    复核说明: cn(r.inspection?.note),
    Inspection: r.inspection?.note[1],
    复核来源: r.inspection?.url,
    交叉核对: r.inspection?.extra,
    专项复核日: r.inspection?.checked,
    文件核对日: r.fileReview?.date,
    可查文件校验值: r.fileReview?.files.length,
    按文件重算: r.fileReview?.files.filter((f) => f.origin === 'read').length,
    发布方LFS记录: r.fileReview?.files.filter((f) => f.origin === 'lfs').length,
    复测核对日: r.releaseReview?.date,
    复测说明: r.releaseReview?.checks.map((c) => cn(reviewKinds[c.kind]) + ' · ' + cn(c.note)).join(' | '),
    'Rerun notes': r.releaseReview?.checks.map((c) => reviewKinds[c.kind][1] + ' · ' + c.note[1]).join(' | '),
    复测依据: r.releaseReview?.checks.flatMap((c) => [c.url, c.extra].filter(Boolean)).join(' | '),
    使用资料: labels(r.documented, conditionOptions.documented),
    数据条款或声明可查: r.documented.includes('license') ? '是' : '否',
    数据许可说明: r.paths
      .filter((p) => p.license)
      .map((p) =>
        [
          cn(p.scope),
          cn(conditionOptions.license[p.license.policy]),
          p.license.name,
          p.license.checked || p.checked,
          cn(p.license.note),
          p.license.url,
          p.license.extra,
          p.license.terms,
        ]
          .filter(Boolean)
          .join(' · '),
      )
      .join('\n'),
    仓库条款: r.paths
      .filter((p) => p.repository)
      .map((p) => p.repository.repo + ' · ' + p.repository.name + ' · ' + p.repository.url)
      .join('\n'),
    运行与判分依据: r.paths
      .filter((p) => p.runtime)
      .map((p) => cn(p.scope) + ' · ' + cn(p.runtime.note) + ' · ' + p.runtime.url)
      .join('\n'),
    工作量与来源: r.paths
      .filter((p) => p.volume)
      .map(
        (p) => cn(p.scope) + ' · ' + volumeLabel(p.volume) + ' · ' + cn(p.volume.note) + ' · ' + p.volume.url,
      )
      .join('\n'),
    费用与来源:
      r.paths
        .filter((p) => p.price)
        .map(
          (p) =>
            cn(p.scope) +
            ' · ' +
            (p.price.historical ? '历史记录 · ' : '') +
            costLabel(p.price) +
            ' · ' +
            cn(p.price.note) +
            ' · ' +
            p.price.url,
        )
        .join('\n') || '未核实',
    补充依据: (r.references || []).map((x) => [cn(x.label), x.url].join(' · ')).join('\n'),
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
    送评对象数: countUses(r, {}, 'submission'),
    送评对象: namesFor(r, 'submission'),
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
function usageRows(r) {
  const urls = (v) => [v?.url, v?.extra, v?.terms].filter(Boolean).join('\n')
  return r.paths.map((p) => ({
    ID: r.id,
    条目: r.name,
    类型: recordKind(r),
    发布地: labels(r.country, regions),
    适用范围: cn(p.scope),
    Scope: p.scope[1],
    语言: labels(p.langs, langs),
    使用方式: labels(p.access, method),
    分区材料: p.rows.map((j) => cn(r.availability[j].scope)).join('、'),
    许可类别: cn(conditionOptions.license[p.license?.policy]),
    许可名称或声明: p.license?.name,
    许可核对日: p.license && (p.license.checked || p.checked),
    许可说明: cn(p.license?.note),
    Terms: p.license?.note[1],
    许可依据: urls(p.license),
    许可资料已披露: hasEvidence(p, 'license') ? '是' : '否',
    仓库: p.repository?.repo,
    仓库许可: p.repository?.name,
    仓库说明: cn(p.repository?.note),
    Repository: p.repository?.note[1],
    仓库依据: urls(p.repository),
    工作量: p.volume?.count,
    工作量单位: p.volume?.unit,
    工作量说明: cn(p.volume?.note),
    Workload: p.volume?.note[1],
    工作量依据: urls(p.volume),
    运行条件: labels(p.runtime?.flags || [], conditionOptions.runtime),
    环境说明: cn(p.runtime?.note),
    Runtime: p.runtime?.note[1],
    环境依据: urls(p.runtime),
    费用: p.price && costLabel(p.price),
    费用类型:
      p.price && (p.price.historical ? '历史记录' : p.price.op === 'estimate' ? '估计' : '费用或上限'),
    费用说明: cn(p.price?.note),
    Cost: p.price?.note[1],
    费用依据: urls(p.price),
    核验日: p.checked,
    详情: link(r),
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
export function csv(rows) {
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
    ['使用资料补录', rowsFor(usageCohort).map(projectRow)],
    ['题集许可待核实', projects.filter((r) => !r.documented.includes('license')).map(projectRow)],
    ['当前维护待复核', projects.filter((r) => r.status === 'review').map(projectRow)],
    ['费用依据', projects.filter((r) => r.documented.includes('price')).map(projectRow)],
    ['维护专项复核', rowsFor(inspectionCohort).map(projectRow)],
    [
      '专项未决',
      rowsFor(inspectionCohort)
        .filter((r) => r.proof.includes('unresolved'))
        .map(projectRow),
    ],
    ['使用条件复核', rowsFor(accessGaps).map(projectRow)],
    ['维护状态复核', rowsFor(originalGaps).map(projectRow)],
    ['前轮使用条件', rowsFor(followUpAccess).map(projectRow)],
    ['前轮维护复核', rowsFor(followUpMaintenance).map(projectRow)],
    [
      '前轮189项中待复核',
      rowsFor(followUpMaintenance)
        .filter((r) => r.proof.includes('unresolved'))
        .map(projectRow),
    ],
    ['采用记录', projects.flatMap(reports)],
    ['分区使用条件', projects.flatMap(materials)],
    ['许可环境与费用', records.flatMap(usageRows)],
  ]
  const files = jobs
    .filter(([, rows]) => rows.length)
    .map(([name, rows]) => [join(dir, name + rows.length + '.csv'), csv(rows)])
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
