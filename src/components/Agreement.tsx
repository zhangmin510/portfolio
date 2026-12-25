import { useEffect, useRef, useState } from 'react'
import { experiment, labNames, cellRank } from '../data/experiments'
import CopyLink from './CopyLink'

export { agreementExample } from '../data/experiments'

export default function Agreement() {
  const [index, setIndex] = useState(0)
  const [second, setSecond] = useState(false)
  const method = useRef<HTMLDialogElement>(null)
  const name = labNames[index]
  const current = experiment(name, second)
  const address = `/?lab=${name}&sample=${second ? 2 : 1}`
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(window.location.search)
      const i = labNames.findIndex((n) => n === params.get('lab'))
      if (i >= 0) {
        setIndex(i)
        setSecond(params.get('sample') === '2')
      }
    }
    restore()
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])
  const select = (next: number, sample: boolean) => {
    setIndex(next)
    setSecond(sample)
    const url = new URL(window.location.href)
    url.searchParams.set('lab', labNames[next])
    url.searchParams.set('sample', sample ? '2' : '1')
    if (url.hash && url.hash !== '#top') url.hash = ''
    window.history.replaceState(window.history.state, '', url)
  }
  return (
    <article className="lab" aria-labelledby="try">
      <div className="row labbar">
        <span>
          <span className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          ~/lab/{name}
          <span className="demo-note">· 教学示例</span>
        </span>
        <button
          type="button"
          className="lab-next"
          onClick={() => select((index + 1) % labNames.length, false)}
        >
          {' '}
          <span>
            {index + 1}/{labNames.length}
          </span>{' '}
          换个实验 <span aria-hidden="true">→</span>
        </button>
      </div>
      <div className="labmain">
        <h2 id="try" aria-live="polite">
          {current.title}
        </h2>
        <p className="minor">{current.hint}</p>
        <div className="dist" role="group" aria-label={current.optionLabel}>
          {current.choices.map((label, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={second === (i === 1)}
              onClick={() => select(index, i === 1)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="matrix">
          <div className="squares" aria-hidden="true">
            {Array.from({ length: 100 }, (_, i) => (
              <i key={i} className={current.group(cellRank(name, i))} />
            ))}
          </div>
          <div className="legend">
            {current.counts.map(([label, num], i) => (
              <p key={label}>
                <i className={'marker ' + ['match', 'block', 'mismatch'][i]} />
                {label} <b>{num}</b>
              </p>
            ))}
            <p className="kappa">
              {current.metric}{' '}
              <b className={current.value.startsWith('−') ? 'neg' : ''}>
                {current.value}
              </b>
            </p>
          </div>
        </div>
        <div className="readout" role="status" aria-atomic="true">
          {current.before}
          <b>{current.emphasis}</b>
          {current.after}
          <span className="sr-only">
            {current.metric} 为 {current.value}。数据为教学示例。
          </span>
        </div>
        <div className="labfoot">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => method.current?.showModal()}
          >
            怎么算的？
          </button>
          <CopyLink href={address} label="分享" />
          <a href={current.url}>{current.cta} ↗</a>
        </div>
      </div>
      <dialog
        ref={method}
        aria-labelledby="why"
        onClick={(e) => {
          if (e.currentTarget === e.target) e.currentTarget.close()
        }}
      >
        <div className="row top">
          <h2 id="why">{current.question}</h2>
          <button
            className="x"
            aria-label="关闭说明"
            onClick={() => method.current?.close()}
          >
            ×
          </button>
        </div>
        <div className="info">
          {current.notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
          <p>
            <a href={`/notes/${name}/`}>读实验手记，换个条件再算一次 →</a>
          </p>
          <p>
            以上数据均为教学示例。<a href={current.url}>完整实验</a>
            {name === 'agreement' && (
              <>
                {' '}
                ·{' '}
                <a href="https://scikit-learn.org/stable/modules/generated/sklearn.metrics.cohen_kappa_score.html">
                  公式说明
                </a>
              </>
            )}
          </p>
        </div>
      </dialog>
    </article>
  )
}
