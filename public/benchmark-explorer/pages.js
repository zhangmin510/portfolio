// Entries with a page of their own. scripts/benchmark-pages.mjs writes those pages
// at build time; the explorer links to them from the entry details.
const kinds = new Set(['bench', 'suite', 'index'])
export const hasPage = (r) => kinds.has(r.type)
export const pagePath = (id, en = false) => '/benchmark-explorer/' + (en ? 'en/' : '') + id + '/'
export const directoryPath = (en = false) => '/benchmark-explorer/' + (en ? 'en/' : 'all/')
