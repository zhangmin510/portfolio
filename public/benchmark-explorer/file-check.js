// Compare the selected bytes locally. No network, storage or filename logging.
import gradingLines from './grading-lines.js'
export const gradingRoles = {
  measure: ['指标计算', 'Metric computation'],
  rule: ['规则判定', 'Rule check'],
  rollup: ['分数汇总', 'Score aggregation'],
  verdict: ['裁判输出处理', 'Judge output handling'],
}
export function gradingFor(f) {
  if (f.kind !== 'code' || f.origin !== 'read' || !Object.hasOwn(gradingLines, f.sha256)) return
  const [role, first, last] = gradingLines[f.sha256]
  const url = f.url + (new URL(f.url).hostname === 'github.com' ? '#L' + first + '-L' + last : '')
  return { role, first, last, url }
}
export const hasScoringLogic = (f) => ['rule', 'measure'].includes(gradingFor(f)?.role)
export const fileKinds = {
  items: ['题目或输入', 'Items or inputs'],
  labels: ['答案或标注', 'Answers or labels'],
  manifest: ['清单或配置', 'Manifest or configuration'],
  code: ['代码或脚本', 'Code or script'],
}
export const fileOrigins = {
  read: ['本站按文件重算', 'Recomputed from file bytes'],
  lfs: ['发布方 LFS 记录', 'Publisher LFS record'],
}
export const localLimit = 128 * 1024 * 1024
export const filePath = (url) => {
  const path = new URL(url).pathname
  const pinned = path.match(/\/(?:blob|resolve|raw)\/[a-f0-9]{40}\/(.+)$/)
  return decodeURIComponent(pinned?.[1] || path.split('/').at(-1))
}
export const fileSource = (url) => {
  const { hostname, pathname } = new URL(url)
  const parts = pathname.slice(1).split('/')
  return hostname === 'github.com'
    ? 'GitHub · ' + parts[0]
    : hostname === 'huggingface.co'
      ? 'Hugging Face · ' + parts[1]
      : hostname
}
async function compute(file, cryptoAPI) {
  if (file.size > localLimit) return 'large'
  if (!cryptoAPI?.digest) return 'unavailable'
  try {
    const bytes = await file.arrayBuffer()
    const hash = await cryptoAPI.digest('SHA-256', bytes)
    const key = Array.from(new Uint8Array(hash), (x) => x.toString(16).padStart(2, '0')).join('')
    return key
  } catch {
    return 'failed'
  }
}
export async function checkBytes(file, record, cryptoAPI = globalThis.crypto?.subtle) {
  if (file.size !== record.bytes) return 'size'
  const key = await compute(file, cryptoAPI)
  if (key.length !== 64) return key
  return key === record.sha256 ? 'match' : 'mismatch'
}

// The digest never leaves this call. Return public matches only. No file names,
// user-provided hashes or file metadata go into navigation or saved filters.
export async function findFiles(input, records, cryptoAPI = globalThis.crypto?.subtle) {
  const pasted = typeof input === 'string'
  let key
  if (pasted) {
    key = input
      .trim()
      .replace(/^sha[- ]?256[\s:=]*/i, '')
      .toLowerCase()
    if (!/^[a-f0-9]{64}$/.test(key)) return { state: 'invalid', matches: [] }
  } else if (input.size > localLimit) return { state: 'large', matches: [] }
  const candidates = []
  for (const r of records) {
    for (const f of r.fileReview?.files || []) {
      if (pasted || input.size === f.bytes) candidates.push({ id: r.id, file: f })
    }
  }
  if (!candidates.length) return { state: 'missing', matches: [] }
  if (!pasted) key = await compute(input, cryptoAPI)
  if (key.length !== 64) return { state: key, matches: [] }
  const matches = candidates.filter(({ file }) => file.sha256 === key)
  return { state: matches.length ? 'match' : 'missing', matches }
}
export function fileManifest(r) {
  return {
    id: r.id,
    name: r.name,
    version: r.version || null,
    versionScope: r.versionScope || null,
    versionUrl: r.versionUrl || null,
    partition: r.partition || null,
    partitionUrl: r.partitionUrl || null,
    snapshot: r.snapshotRef || null,
    checkDate: r.fileReview.date,
    algorithm: 'SHA-256',
    files: r.fileReview.files.map((f) => ({ ...f, path: filePath(f.url), grading: gradingFor(f) })),
  }
}
