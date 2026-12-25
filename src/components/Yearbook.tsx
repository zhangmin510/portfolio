import { useState } from 'react'
import { YEARLY_KEYWORDS } from '../data/portfolio'
const years = [...YEARLY_KEYWORDS].reverse()
export default function Yearbook() {
  const [selected, setSelected] = useState<number | null>(null)
  const chapter = years.find((entry) => entry.year === selected)
  const image = chapter
    ? '/lab/years/' + chapter.year + '.webp'
    : '/lab/film.webp'
  const title = chapter
    ? chapter.year + ' · ' + chapter.keywords.split(' ').join(' · ')
    : '年岁有词 · 六个年份，十八个词'
  const href = chapter ? '/keyword-film/?year=' + selected : '/keyword-film/'
  const time = chapter ? '从 ' + chapter.year + ' 年开始' : '00:50'
  return (
    <div className="yearbook">
      <a
        className="movie"
        href={href}
        aria-label={
          chapter
            ? '从 ' + selected + ' 年开始看《年岁有词》'
            : '播放年度关键词短片《年岁有词》，时长 50 秒'
        }
      >
        <img
          loading="lazy"
          decoding="async"
          src={image}
          width="896"
          height="504"
          alt={title}
        />
        <span>▶ {time}</span>
      </a>
      <div className="year-tabs" role="group" aria-label="选择短片章节">
        <button
          type="button"
          aria-pressed={selected === null}
          onClick={() => setSelected(null)}
        >
          全片
        </button>
        {years.map((entry) => (
          <button
            type="button"
            key={entry.year}
            aria-label={entry.year + ' 年，' + entry.keywords}
            aria-pressed={selected === entry.year}
            onClick={() => setSelected(entry.year)}
          >
            {entry.year}
          </button>
        ))}
      </div>
      <p className="year-cut" role="status">
        {chapter
          ? chapter.year + ' · ' + chapter.keywords.split(' ').join(' · ')
          : '按年份翻看关键词，点击画面播放短片。'}
      </p>
    </div>
  )
}
