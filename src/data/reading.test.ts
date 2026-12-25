import { describe, expect, it } from 'vitest'
import { PANORAMA_FILES } from '../commands/filesystem'
import {
  cellRank,
  experiment,
  labNames,
  retrievalExample,
  upgradeExample,
} from './experiments'
import { pathNotes, paths } from './paths'
import { search } from './search'
import { PROJECTS, WEBSITES, YEARLY_KEYWORDS, localLink } from './portfolio'

describe('home experiments', () => {
  for (const lab of labNames) {
    it('renders the stated counts and stable cell positions for ' + lab, () => {
      const ranks = Array.from({ length: 100 }, (_, i) => cellRank(lab, i))
      expect(new Set(ranks).size).toBe(100)
      expect(Math.min(...ranks)).toBe(0)
      expect(Math.max(...ranks)).toBe(99)
      for (const second of [false, true]) {
        const sample = experiment(lab, second)
        expect(
          ['match', 'block', 'mismatch'].map(
            (group) => ranks.filter((i) => sample.group(i) === group).length,
          ),
        ).toEqual(sample.counts.map(([, count]) => count))
        expect(sample.url).toMatch(/^\/panoramas\/[a-z-]+\/\?.+#[a-z-]+$/)
      }
    })
  }
  it('preserves both marginal scores in both paired examples', () => {
    for (const regressions of [0, 20] as const) {
      const x = upgradeExample(regressions)
      expect(x.both + x.regressions).toBe(70)
      expect(x.both + x.fixed).toBe(76)
      expect(x.both + x.regressions + x.fixed + x.neither).toBe(100)
    }
  })
  it('distinguishes precision and recall for the exact teaching data', () => {
    expect(retrievalExample(false)).toMatchObject({
      hits: 10,
      missed: 10,
      noise: 0,
      precision: 100,
      recall: 50,
    })
    expect(retrievalExample(true)).toMatchObject({
      hits: 20,
      missed: 0,
      noise: 5,
      precision: 80,
      recall: 100,
    })
  })
})

describe('local navigation and study notes', () => {
  it('indexes the public topics, launchers, repositories and film chapters', () => {
    for (const page of PANORAMA_FILES)
      expect(
        search(page.slug).map((x) => x.href),
        page.slug,
      ).toContain(page.href)
    for (const site of WEBSITES)
      expect(
        search(site.name).map((x) => x.href),
        site.name,
      ).toContain(localLink(site.href))
    for (const project of PROJECTS)
      expect(search(project.name).map((x) => x.href)).toContain(project.href)
    for (const entry of YEARLY_KEYWORDS)
      expect(search(String(entry.year))[0].href).toBe(
        '/keyword-film/?year=' + entry.year,
      )
    expect(search('2023').map((x) => x.href)).not.toContain(
      '/keyword-film/?year=2023',
    )
  })
  it('supports aliases, multiple words and full-width characters', () => {
    expect(search('中文 检索 重排')[0].href).toContain(
      '/benchmark-explorer/#q=',
    )
    expect(search('ＫＡＰＰＡ')[0].href).toContain('#paradox')
    expect(search('显存')[0].href).toContain('#c-kv')
    expect(search('西湖')[0].href).toContain('whc-1334')
    expect(search('不存在的关键字3265')).toHaveLength(0)
  })
  it('makes an individual Markdown file for each route without leaking other progress', () => {
    const used = new Set<string>()
    for (const path of paths) {
      const note = pathNotes(
        path,
        [path.steps[1].href, 'other-activity'],
        'https://zhangmin.name',
      )
      expect(note).toContain('https://zhangmin.name/#path-' + path.id)
      expect(note.match(/- \[x\]/g)).toHaveLength(1)
      expect(note.match(/- \[ \]/g)).toHaveLength(2)
      expect(note).not.toContain('other-activity')
      for (const step of path.steps) {
        expect(note).toContain('https://zhangmin.name' + step.href)
        expect(used.has(step.href)).toBe(false)
        used.add(step.href)
      }
    }
  })
})
