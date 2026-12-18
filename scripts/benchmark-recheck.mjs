#!/usr/bin/env node
// Reproduce the 17 Dec evidence extracts from the catalog at this release.
// The ID sets refer to the pre-review records. They survive reclassification
// (e.g. ivista-wake is now a protocol within the IVISTA suite).
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { atDecember17Review, maintenanceLabel } from '../public/benchmark-explorer/catalog.js'
import { conditionOptions, inspectionKinds } from '../public/benchmark-explorer/conditions.js'
import { csv } from './benchmark-coverage.mjs'
export const reviewDate = '2026-12-17'
export const termsIds = `
  alignbench androidlab backtestbench cail2018 ccbench cfbench cfinbench
  cgodial charactereval chlogic clongeval codeapex codeif codereval
  cold crud-rag dexart dureader fatigueview flames gaokao-bench
  halluqa illusionbench intellicockpitbench ivista-wake logiqa longbench-write medqa
  mmbench mmstar mucgec provbench stockbench superclue-auto t2i-compbench
  unigeo vbench vlabench web24 writingbench abduction alce
  alfred alfworld androidworld arena-hard bfcl browsecomp carla
  casehold cola convfinqa crafter entailmentbank factscore finance-agent
  freshqa geneval mt-bench openbookqa osworld paperbench partiprompts
  proofwriter quarel scraping-bench simpleqa socialiqa strategyqa summ-eval
  swag swe-lancer tau2-bench terminal-bench tooltalk tvqa visualwebarena
  webarena wikisql winogender assin averitec babyai bonn-rgbd
  bop calvin cifar10 davis deepmind-mathematics docvqa drive-retina
  faith-finance flowers102 fquad gtsrb hatexplain law-citation-cn melting-pot
  nadi oxford5k paris6k readerlm-eval tedlium vot xsum
`
  .trim()
  .split(/\s+/)
export const statusIds = `
  backtestbench browsecomp-zh codeapex codereval fatigueview followbench halueval
  illusionbench intellicockpitbench provbench q-bench seed-bench toolbench video-bench
  vlabench wenetspeech ambigqa casehold concode dnli entailmentbank
  freshqa hellaswag kmmlu locomo longmemeval multi-news qasc
  summ-eval touchdown toxicity-prompts wikilingua fquad germanquad law-citation-cn
  mustc norquad pgm piaf vinewsqa
`
  .trim()
  .split(/\s+/)

function row(r, checked) {
  if (checked !== reviewDate) throw new Error('Incorrect review date for ' + r.id)
  return {
    '编号 / ID': r.id,
    '名称 / Name': r.name,
    '机构 / Publisher': r.org,
    '机构所在地 / Publisher regions': r.country.join(' | '),
    '版本 / Version': r.version || '未披露 / Undisclosed',
    '核对日 / Checked': checked,
    '目录 / Catalog': 'https://zhangmin.name/benchmark-explorer/#item=' + r.id,
  }
}
export function licenseRows() {
  return termsIds.flatMap((id) => {
    const r = atDecember17Review(id)
    const paths = r.paths.filter((p) => p.license)
    if (!paths.length) throw new Error('No terms review for ' + id)
    return paths.map(({ license: l, scope, langs }) => ({
      ...row(r, l.checked),
      适用范围: scope[0],
      Scope: scope[1],
      '分区语言 / Languages': (langs || []).join(' | '),
      数据许可: conditionOptions.license[l.policy][0],
      'Data terms': conditionOptions.license[l.policy][1],
      '条款或材料 / Terms or materials': l.name,
      核对说明: l.note[0],
      Findings: l.note[1],
      '出处 / Source': l.url,
      '补充出处 / Additional source': l.extra,
      '条款链接 / Terms URL': l.terms,
    }))
  })
}
export function maintenanceRows() {
  return statusIds.map((id) => {
    const r = atDecember17Review(id)
    const i = r.inspection
    return {
      ...row(r, i.checked),
      核对后状态: maintenanceLabel(r)[0],
      'Reviewed status': maintenanceLabel(r)[1],
      核对内容: inspectionKinds[i.kind][0],
      Check: inspectionKinds[i.kind][1],
      核对说明: i.note[0],
      Findings: i.note[1],
      '出处 / Source': i.url,
      '补充出处 / Additional source': i.extra,
      状态说明: r.maintenance[0],
      'Status scope': r.maintenance[1],
      '状态依据 / Maintenance evidence': r.maintenanceUrl,
      '最近实质更新 / Last material change': r.updated,
      '变更依据 / Change source': r.updated ? r.links.update : '',
    }
  })
}
export function extracts() {
  return [
    ['maintenance-20261217.csv', maintenanceRows()],
    ['licenses-20261217.csv', licenseRows()],
  ].map(([name, rows]) => ({
    name,
    path: new URL('../public/benchmark-explorer/' + name, import.meta.url),
    content: csv(rows).replaceAll('\r\n', '\n'),
    rows: rows.length,
  }))
}
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const {
    values: { check },
  } = parseArgs({ options: { check: { type: 'boolean' } } })
  for (const { name, content, path, rows } of extracts()) {
    if (check) {
      if (readFileSync(path, 'utf8') !== content) throw new Error('Review extract differs: ' + name)
    } else writeFileSync(path, content)
    console.log(name, rows)
  }
}
