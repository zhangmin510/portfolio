import {
  fileKinds,
  fileOrigins,
  gradingFor,
  gradingRoles,
  hasScoringLogic,
  filePath,
  fileSource,
  fileManifest,
  checkBytes,
  findFiles,
  localLimit,
} from './file-check.js'

const outcomes = {
  missing: [
    '未找到完全一致的文件。目录只收录部分文件，请核对压缩格式和分区。',
    'No exact match among the files indexed here. Check the archive format and split.',
  ],
  invalid: [
    '请粘贴完整的 64 位十六进制 SHA-256。',
    'Paste the full 64-character SHA-256 hexadecimal digest.',
  ],
  match: ['一致。文件内容与所列 SHA-256 匹配。', 'Match. File contents match the listed SHA-256.'],
  mismatch: [
    '不一致。文件大小相同，SHA-256 不同。请核对版本、分区和换行格式。',
    'Mismatch. Same size, different SHA-256. Check release, split and line endings.',
  ],
  size: [
    '大小不一致。请确认选中了同一个原始文件，留意压缩包和解压文件的区别。',
    'Size mismatch. Select the original file and check whether it is an archive or an extracted file.',
  ],
  large: [
    '该文件超过浏览器校验上限。请在本机计算 SHA-256 或粘贴完整摘要。',
    'This file is above the browser limit. Compute SHA-256 locally or paste its full digest.',
  ],
  unavailable: [
    '当前环境不支持浏览器校验。请使用 HTTPS、localhost 或本机工具。',
    'Browser verification unavailable. Use HTTPS, localhost or a local hashing utility.',
  ],
  failed: [
    '无法读取该文件。请重新选择，或在本机计算 SHA-256。',
    'Could not read this file. Reselect it or compute SHA-256 locally.',
  ],
}

export function fileView({ t, tr, h, btn, out, byId }) {
  const roleName = (detail) => tr(gradingRoles[detail.role]) + ' · L' + detail.first + '–' + detail.last
  function summary(r) {
    const files = r.fileReview?.files
    if (!files) return ''
    const counts = Object.keys(fileKinds)
      .map((kind) => {
        const n = files.filter((f) => f.kind === kind).length
        return n ? tr(fileKinds[kind]) + ' × ' + n : ''
      })
      .filter(Boolean)
    const scores = files.filter(hasScoringLogic).length
    if (scores) counts.push(t('含判分逻辑 ' + scores + ' 份', 'With scoring logic · ' + scores))
    return counts.join(' · ')
  }
  function panel(r) {
    if (!r.fileReview) return ''
    const { date, files } = r.fileReview
    const present = files.filter((f) => f.origin === 'read').length
    const sources = [
      present && t('本站重算 ', 'Recomputed ') + present,
      files.length > present && t('发布方提供 ', 'Publisher ') + (files.length - present),
    ]
      .filter(Boolean)
      .join(' · ')
    const canVerify = files.some((f) => f.bytes <= localLimit)
    const counts = new Map()
    for (const f of files) counts.set(f.sha256, (counts.get(f.sha256) || 0) + 1)
    const showFilter = files.length >= 5 || [...counts.values()].some((n) => n > 1)
    const local = t('选择本地文件', 'Choose local file')
    return `<details class="guide file-review" data-record="${h(r.id)}">
    <summary><span><strong>${t('文件校验', 'File verification')} · SHA-256</strong><small>${h(summary(r))}</small></span></summary>
    <div class="digest-actions"><span>${date} · ${sources}</span>${btn('manifest', r.id, t('下载校验清单', 'Save manifest') + ' · JSON', 'outline')}</div>
    <p>${t('仅核对列出的文件。匹配表示文件字节一致，许可、运行环境和成绩另行核实。', 'These checks cover only the listed files. A match confirms file bytes. Check licensing, runtime and results separately.')}</p>
    ${files.some(gradingFor) ? `<p>${t('下方行号指向已核对的代码片段，校验值覆盖整个文件。请另查依赖、裁判和完整运行条件。', 'Line numbers identify reviewed code. Digests cover the whole file. Check dependencies, judges and run requirements separately.')}</p>` : ''}
    ${present < files.length ? `<p>${t('LFS 项引用发布方记录，本站未重算该文件。', 'LFS entries use publisher digests. We have not recomputed those files.')}</p>` : ''}
    ${canVerify ? `<p>${t('可选择 128 MiB 以内的文件在浏览器本地比对。文件不会上传，也不会记录文件名。', 'Choose a file up to 128 MiB for a local check in this browser. No file is uploaded or filename recorded.')}</p>` : ''}
    ${showFilter ? `<div class="digest-filter"><input type="search" data-file-filter aria-label="${t('查找文件', 'Find files')}" placeholder="${t('筛选文件名、来源、类型或 SHA-256', 'Filter by path, source, type or SHA-256')}" autocomplete="off" spellcheck="false" maxlength="240"><output aria-live="polite">${files.length} / ${files.length}</output></div>` : ''}
    ${files
      .map((f, i) => {
        const path = filePath(f.url)
        const grade = gradingFor(f)
        return `<div class="digest-row" data-file-index="${i}">
        <span>${tr(fileKinds[f.kind])} · ${h(fileSource(f.url))}${counts.get(f.sha256) > 1 ? ' · ' + t('本清单有 ' + counts.get(f.sha256) + ' 个相同摘要', 'Same digest on ' + counts.get(f.sha256) + ' entries here') : ''}</span>
        ${out(f.url, path)}
        ${grade ? `<span class="score-source" data-role="${grade.role}">${out(grade.url, roleName(grade))}</span>` : ''}
        <span>${tr(fileOrigins[f.origin])} · ${f.bytes.toLocaleString('en-US')} ${t('字节', 'bytes')}</span>
        <code dir="ltr">${f.sha256}</code>
        ${f.bytes <= localLimit ? `<label class="outline digest-input"><span>${local}</span><input type="file" aria-label="${h(local + ' · ' + path)}" data-check-row="${i}" data-record="${h(r.id)}"></label><output aria-live="polite"></output>` : `<span>${t('超过 128 MiB，可用本机工具或下方命令核对。', 'Over 128 MiB. Use a local tool or the command below.')}</span>`}
      </div>`
      })
      .join('')}
    <details class="guide digest-help"><summary>${t('在终端核对大文件', 'Verify a large file in a terminal')}</summary>
      <p>${t('把 file.ext 替换为本地文件路径，再和上方 64 位摘要比较。', 'Replace file.ext with a local path. Compare the output with the 64 digits above.')}</p>
      <span>macOS</span><code>shasum -a 256 -- "file.ext"</code>
      <span>Linux</span><code>sha256sum -- "file.ext"</code>
      <span>PowerShell</span><code>Get-FileHash -Algorithm SHA256 -LiteralPath "file.ext"</code>
    </details></details>`
  }
  async function verify(input) {
    const r = byId.get(input.dataset.record)
    const row = r?.fileReview?.files[Number(input.dataset.checkRow)]
    const file = input.files?.[0]
    if (!file || !row) return
    const target = input.closest('.digest-row').querySelector('output')
    const active = String(Number(target.dataset.request || 0) + 1)
    target.dataset.request = active
    target.dataset.result = 'reading'
    target.textContent = t('本地校验中…', 'Checking locally…')
    input.value = ''
    const state = await checkBytes(file, row)
    if (!target.isConnected || target.dataset.request !== active) return
    target.dataset.result = state
    target.textContent = tr(outcomes[state])
  }
  function exportLines(r) {
    if (!r.fileReview) return []
    const date = r.fileReview.date
    return [
      t('文件校验', 'File verification') +
        ' · SHA-256 · ' +
        date +
        ' · ' +
        t('仅限所列文件', 'Listed files only'),
      ...fileManifest(r).files.map(
        (f) =>
          `${tr(fileKinds[f.kind])} · [${fileSource(f.url)} · ${f.path}](<${f.url}>)${f.grading ? ` · [${roleName(f.grading)}](<${f.grading.url}>)` : ''} · ${tr(fileOrigins[f.origin])} · ${f.bytes} ${t('字节', 'bytes')} · SHA-256 ${f.sha256}`,
      ),
    ]
  }

  function filter(input) {
    const box = input.closest('.file-review')
    const files = byId.get(box.dataset.record).fileReview.files
    const words = input.value.toLowerCase().trim().split(/\s+/)
    let count = 0
    for (const row of box.querySelectorAll('.digest-row')) {
      const f = files[+row.dataset.fileIndex]
      const fields = [
        f.kind,
        ...fileKinds[f.kind],
        ...(gradingRoles[gradingFor(f)?.role] || []),
        ...(hasScoringLogic(f) ? ['判分 评分', 'scoring scorer'] : []),
        fileSource(f.url),
        filePath(f.url),
        f.bytes,
        f.sha256,
        ...fileOrigins[f.origin],
      ]
        .join(' ')
        .toLowerCase()
      row.hidden = !words.every((w) => fields.includes(w))
      if (!row.hidden) count++
    }
    box.querySelector('.digest-filter output').textContent = count + ' / ' + files.length
  }

  function finder() {
    const prompt = t('粘贴完整 SHA-256', 'Paste a full SHA-256')
    const choose = t('按本地文件查找', 'Look up a local file')
    return `<details class="guide digest-finder">
      <summary>${t('用本地文件或 SHA-256 反查基准', 'Find benchmarks by local file or SHA-256')}</summary>
      <p>${t('在整个目录中查找字节一致的文件。可选 128 MiB 以内的文件，或粘贴完整摘要。仅在本机比对，所选文件和输入不会上传或保存。', 'Find identical files across the catalog. Choose a file up to 128 MiB or paste a full digest. The check runs locally. Files and input are never uploaded or saved.')}</p>
      <div class="digest-actions">
        <label class="outline digest-input">${choose}<input type="file" aria-label="${choose}" data-find-file></label>
        <span>${t('或', 'or')}</span>
        <input type="search" data-find-digest aria-label="${prompt}" placeholder="${prompt}" maxlength="100" autocomplete="off" spellcheck="false" autocapitalize="off">
      </div>
      <div class="digest-found" aria-live="polite"></div>
    </details>`
  }
  async function lookup(input) {
    const box = input.closest('.digest-finder')
    const target = box.querySelector('.digest-found')
    const selected = input.type === 'file'
    const data = selected ? input.files?.[0] : input.value.trim()
    if (selected && !data) return
    const active = String(Number(target.dataset.request || 0) + 1)
    target.dataset.request = active
    if (selected) {
      input.value = ''
      box.querySelector('[data-find-digest]').value = ''
    }
    delete target.dataset.result
    if (!data) {
      target.textContent = ''
      return
    }
    target.textContent = t('比对中…', 'Checking…')
    const { matches, state } = await findFiles(data, byId.values())
    if (!target.isConnected || target.dataset.request !== active) return
    target.dataset.result = state
    if (state !== 'match') {
      target.textContent = tr(outcomes[state])
      return
    }
    target.innerHTML =
      `<p>${t('完全匹配 ' + matches.length + ' 个文件。请继续核对用途与使用条件。', matches.length + ' exact file ' + (matches.length === 1 ? 'match' : 'matches') + '. Check task fit and usage terms.')}</p>` +
      matches
        .map(({ id, file }) =>
          btn(
            'detail',
            id,
            h(byId.get(id).name) +
              '<small>' +
              h(fileSource(file.url) + ' · ' + filePath(file.url)) +
              '</small>',
            'digest-hit',
          ),
        )
        .join('')
  }
  return { panel, summary, verify, exportLines, filter, finder, lookup }
}
