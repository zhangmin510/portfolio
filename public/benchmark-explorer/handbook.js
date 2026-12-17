import { steps, examples, topics } from './guide.js'

export const helpTitle = ['使用帮助', 'User guide']
export const intro = [
  '从一个评测问题开始，找到能实际使用的基准。',
  'Start from a task and find a benchmark you can use.',
]
export const exampleHash = (ex, en) => 'q=' + encodeURIComponent(ex.q[+en])
export function helpMarkdown(en, base) {
  const t = (a) => a[+en]
  const link = (label, hash) => '[' + label + '](' + base + '#' + hash + ')'
  return (
    [
      '# Benchmark Explorer · ' + t(helpTitle),
      t(intro),
      '[' +
        t(['打开目录', 'Open catalog']) +
        '](' +
        base +
        ') · [' +
        t(['在线帮助', 'Online guide']) +
        '](' +
        base +
        'help.html)',
      ...steps.map(([a, b], i) => i + 1 + '. **' + t(a) + '**　' + t(b)),
      ...examples.map((ex) => link(t(ex.q), exampleHash(ex, en)) + ' · ' + t(ex.hint)),
      ...topics.flatMap((s) =>
        ['## ' + t(s.title), ...s.paragraphs]
          .map((x) => (typeof x === 'string' ? x : t(x)))
          .concat(
            [
              ...s.files.map(([name, zh, eng]) => '[' + (en ? eng : zh) + '](' + base + name + ')'),
              ...s.links.map(([hash, zh, eng]) => link(en ? eng : zh, hash)),
            ].join(' · '),
          ),
      ),
    ].join('\n\n') + '\n'
  )
}
