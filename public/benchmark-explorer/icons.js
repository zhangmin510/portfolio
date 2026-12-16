const paths = {
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.7 2.5c-1 .6-1.7 1.2-1.7 2.5M12 17h.01',
  all: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  search: 'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0M15 15l6 6',
  knowledge: 'M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14',
  math: 'M20 7V4H5l8 8-8 8h15v-3',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  agents: 'M12 2v4M5 6h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2V8q0-2 2-2M8.5 11v3m7-3v3M1 11v5m22-5v5',
  language: 'M2 6h13M8 3v3m4 0q-1 8-9 12M5 10l6 6m1 5 5-12 5 12m-8-4h6',
  vision: 'M3 4h18v16H3zM3 17l6-6 4 4 3-3 5 5M16 8a1 1 0 1 0-2 0 1 1 0 1 0 2 0',
  creative: 'M11 4q0 8 8 8-8 0-8 9 0-9-9-9 9 0 9-8M19 2v5m-2.5-2.5h5',
  context: 'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h3',
  factual: 'm4 12 5 5L20 6M20 12a9 9 0 1 1-6-8',
  safety: 'm12 2 9 4v6q0 5-9 10-9-5-9-10V6zM9 12l2 2 4-4',
  industry: 'M3 7h18v14H3zM8 7V3h8v4M3 13h18m-9-1v3',
  audio: 'M3 10v4m4-8v12m5-16v20m5-15v10m4-7v4',
  robotics: 'm12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
  globe: 'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
  star: 'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z',
  plus: 'M12 5v14M5 12h14',
  cross: 'm6 6 12 12m0-12L6 18',
  down: 'm6 9 6 6 6-6',
  right: 'm9 6 6 6-6 6',
  copy: 'M9 9h12v12H9zM15 5V3H3v12h2',
  link: 'M10 14a5 5 0 0 1 0-7l3-3a5 5 0 0 1 7 7l-2 2M14 10a5 5 0 0 1 0 7l-3 3a5 5 0 0 1-7-7l2-2',
  filter: 'M3 7h5m4 0h9M3 17h10m4 0h4M8 4v6m8 4v6',
  list: 'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
  sort: 'M4 6h11M4 12h7M4 18h4M18 6v14m-3-3 3 3 3-3',
  ext: 'M6 18 18 6M7 6h11v11',
  check: 'm5 12 5 5 9-10',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  compare: 'M4 4h6v16H4zM14 4h6v16h-6z',
  info: 'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 11v5m0-9v.5',
  menu: 'M3 6h18M3 12h18M3 18h18',
  index: 'm2 17 6-7 5 4 8-10m-6 0h6v6',
  board: 'M4 20V10h5v10zm5-16h6v16H9zm6 9h5v7h-5z',
  platform: 'm2 8 10-5 10 5zM6 11v7m6-7v7m6-7v7M3 21h18',
  topic: 'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0M16 8l-2.5 5.5L8 16l2.5-5.5z',
}
export function icon(key, size = 17) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="${paths[key] || paths.all}"/></svg>`
}
export function mark(r) {
  const d = r.domains[0],
    key =
      {
        'browsecomp-zh': 'globe',
        widesearch: 'all',
        browsecomp: 'topic',
        mmmu: 'vision',
        gpqa: 'math',
        govreport: 'context',
      }[r.id] || (['platform', 'board', 'index'].includes(r.type) ? r.type : d)
  return `<span class="mark ${key}">${icon(key, 22)}</span>`
}
