// Refresh the metadata index from an audited local snapshot. No body text,
// retrieved answers, scripts, page URLs or third-party reference text are copied.
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { isDeepStrictEqual } from 'node:util'
const hash = (file) => createHash('sha256').update(file).digest('hex')
const label = 'd11b06c8577e79ebc42ce673b6d221e56de4659d'
const manifest = '9c63423d3f6cd1cc6a85e548331643dbdb8a47e374e71d6b3745e4fba949d6f1'
const reference = 'd74ddd64fdd38af47e6aa4765b551ab7b46a3233ad818cb0762fc786cd65da06'

const draftRevision = '847bc59008428e44238334ceb0c7ec529cea9834'
const previous = 'cda0d216a03de1b6468988963d1c532bf6c87bb797034ee56488d64db9098aa1'
export function extract(input, full, draft) {
  assert.equal(hash(draft), previous, 'Unexpected pre-release manifest')
  const history = new Map(
    draft
      .toString()
      .trimEnd()
      .split('\n')
      .map((line) => {
        const row = JSON.parse(line)
        return [row.id, JSON.parse(row.task)]
      }),
  )
  assert.equal(history.size, 532)
  assert.equal(hash(input), manifest, 'The published viewer file differs. Review the release first.')
  assert.equal(hash(full), reference, 'Full benchmark input does not match the locked reference')
  const rows = input
    .toString()
    .trimEnd()
    .split('\n')
    .map((line) => JSON.parse(line))
  const cases = JSON.parse(full).cases
  assert.equal(rows.length, 532)
  assert.deepEqual(
    rows.map((r) => r.id),
    [...history.keys()],
    'The draft and current links share line numbers',
  )
  assert.equal(cases.length, 532)
  assert.equal(new Set(rows.map((row) => row.id)).size, rows.length)
  const index = new Map(cases.map((c) => [c.id, c]))
  const out = []
  rows.forEach(({ task, language, id }, i) => {
    const src = JSON.parse(task)
    const c = index.get(id)
    assert.equal(src.id, id)
    assert.equal(src.track, c.track)
    const prior = history.get(id)
    assert.equal(prior.id, id)
    const revisions = ['main', 'full'].filter(
      (scope) => !isDeepStrictEqual(prior.content_scopes?.[scope], src.content_scopes?.[scope]),
    )
    if (c.track !== 'dynamic') {
      assert.equal(revisions.length, 0)
      return
    }
    for (const key of ['category', 'target_region', 'target_language', 'url']) assert.equal(src[key], c[key])
    assert.ok(c.content_scopes.main && c.content_scopes.full)
    const { schema, minimum_records } = src.acceptance_contract || {}
    assert.equal(schema, c.acceptance_contract?.schema)
    assert.equal(minimum_records, c.acceptance_contract?.minimum_records)
    assert.equal(language, c.target_language?.split('-')[0] || 'und')
    out.push([
      i + 1,
      id,
      new URL(c.url).hostname,
      language,
      c.target_region || '',
      schema || '',
      c.category,
      minimum_records || 0,
      revisions,
    ])
  })
  assert.equal(out.length, 100)
  assert.equal(out.filter((row) => row[8].length).length, 17)
  assert.equal(out.flatMap((row) => row[8]).length, 19)
  return out
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [, , viewer, full, draft, flag] = process.argv
  assert.ok(
    viewer && full && draft && !draft.startsWith('--'),
    'Expected v5 viewer, full dataset.json and the untagged 847bc590 viewer',
  )
  const rows = extract(readFileSync(viewer), readFileSync(full), readFileSync(draft))
  const file = new URL('../public/benchmark-explorer/lex-dynamic.js', import.meta.url)
  const text = [
    '// Metadata subset derived by scripts/benchmark-dynamic.mjs. No captured page content.',
    '// LexBench Web Fetch. Copyright 2026 LexMount. Apache-2.0 applies to project metadata.',
    '// https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch/blob/' + label + '/THIRD_PARTY.md',
    "export const revision = '" + label + "'",
    "export const draftRevision = '" + draftRevision + "'",
    '// Viewer line, case id, host, target language, target region, schema, category, positive record minimum or 0, revised scopes.',
    'export default [',
    ...rows.map((r) => '  ' + JSON.stringify(r) + ','),
    ']',
    '',
  ].join('\n')
  if (flag === '--check') assert.equal(readFileSync(file, 'utf8'), text)
  else {
    assert.equal(flag, undefined, 'Unknown argument')
    writeFileSync(file, text)
  }
  console.log('Matched ' + rows.length + ' dynamic cases across the two locked inputs.')
}
