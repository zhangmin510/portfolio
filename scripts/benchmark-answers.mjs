#!/usr/bin/env node
// Inspect a public JSONL export locally. Only aggregate counts leave this process.
import { createReadStream } from 'node:fs'
import { createInterface } from 'node:readline'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const markers = new Set(['hidden', '[hidden]', '<hidden>', 'withheld', '[redacted]', '<redacted>'])
const needsReview = new Set(['-1', 'null', 'n/a', 'none', '<noanswer>', '[]', '{}'])

export function classify(value) {
  if (value === undefined) return 'missing'
  if (value === null) return 'empty'
  if (typeof value === 'string') {
    const text = value.trim().toLowerCase()
    if (!text) return 'empty'
    if (markers.has(text)) return 'placeholder'
    if (needsReview.has(text)) return 'ambiguous'
  }
  if (value === -1) return 'ambiguous'
  if (typeof value === 'object') {
    // Nested metadata can be present even if no reference is released.
    return Object.keys(value).length ? 'nested' : 'empty'
  }
  return 'present'
}

export async function inspectAnswers(input, field) {
  const parts = field.split('.')
  if (parts.some((part) => !part.trim())) throw new Error('请指定答案字段路径，例如 qa.answer')
  const counts = { rows: 0, present: 0, empty: 0, missing: 0, placeholder: 0, ambiguous: 0, nested: 0 }
  const lines = createInterface({ input, crlfDelay: Infinity })
  let number = 0
  for await (const line of lines) {
    number++
    if (!line.trim()) continue
    let record
    try {
      record = JSON.parse(line)
    } catch {
      throw new Error(`第 ${number} 行不是有效的 JSON`)
    }
    if (!record || typeof record !== 'object' || Array.isArray(record))
      throw new Error(`第 ${number} 行应为一个对象`)
    let value = record
    for (const key of parts) {
      value = value != null && typeof value === 'object' && Object.hasOwn(value, key) ? value[key] : undefined
    }
    counts.rows++
    counts[classify(value)]++
  }
  if (!counts.rows) throw new Error('输入中没有可核对的记录')
  return counts
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [file, field, ...rest] = process.argv.slice(2)
  if (!file || !field || rest.length) {
    console.error('用法  node scripts/benchmark-answers.mjs <文件.jsonl 或 -> <字段路径>')
    process.exitCode = 2
  } else {
    try {
      const counts = await inspectAnswers(file === '-' ? process.stdin : createReadStream(file), field)
      console.log(JSON.stringify(counts))
    } catch (e) {
      console.error(e.code || e.message)
      process.exitCode = 1
    }
  }
}
