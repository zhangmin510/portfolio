import { useState, useEffect } from 'react'
import { paths, pathNotes } from '../data/paths'
import CopyLink from './CopyLink'

const storageKey = 'zhangmin:steps:v1'
export default function StudyPaths() {
  const [active, setActive] = useState(0)
  const [done, setDone] = useState<string[]>([])
  const [sessionOnly, setSessionOnly] = useState(false)
  const path = paths[active]
  const count = path.steps.filter((step) => done.includes(step.href)).length
  useEffect(() => {
    function restore() {
      try {
        const data = JSON.parse(window.localStorage.getItem(storageKey) || '[]')
        if (Array.isArray(data))
          setDone(data.filter((x) => typeof x === 'string'))
      } catch {
        setSessionOnly(true)
      }
    }
    function selectPath() {
      const next = paths.findIndex(
        (r) => window.location.hash === '#path-' + r.id,
      )
      if (next < 0) return
      setActive(next)
      document
        .getElementById('paths')
        ?.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    restore()
    selectPath()
    window.addEventListener('hashchange', selectPath)
    window.addEventListener('pageshow', restore)
    window.addEventListener('storage', restore)
    return () => {
      window.removeEventListener('hashchange', selectPath)
      window.removeEventListener('pageshow', restore)
      window.removeEventListener('storage', restore)
    }
  }, [])
  function toggle(href: string) {
    const next = done.includes(href)
      ? done.filter((entry) => entry !== href)
      : [...done, href]
    setDone(next)
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      setSessionOnly(true)
    }
  }
  function download() {
    const data = pathNotes(path, done, window.location.origin)
    const file = URL.createObjectURL(
      new Blob([data], { type: 'text/markdown;charset=utf-8' }),
    )
    const a = document.createElement('a')
    a.href = file
    a.download = path.name + '.md'
    a.click()
    window.setTimeout(() => URL.revokeObjectURL(file), 30000)
  }
  return (
    <section className="band" id="paths" aria-labelledby="paths-title">
      <div className="row headline">
        <h2 id="paths-title">
          <span className="num">02 /</span>学习路线
        </h2>
        <CopyLink href={'/#path-' + path.id} label="分享这条路线" />
      </div>
      <div className="path-tabs" role="group" aria-label="选择一个问题">
        {paths.map((p, i) => (
          <button
            key={p.id}
            aria-pressed={i === active}
            onClick={() => {
              setActive(i)
              window.history.replaceState(
                window.history.state,
                '',
                '#path-' + p.id,
              )
            }}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div className="path-layout">
        <div className="path-note" aria-live="polite">
          <div className="path-meta">张敏的做法　/　{path.time}</div>
          <h3>{path.title}</h3>
          <p>{path.take}</p>
          <button className="path-export" onClick={download}>
            下载练习清单 <span>↓ MD</span>
          </button>
        </div>
        <div>
          <ol className="path-list">
            {path.steps.map((step, i) => (
              <li key={step.href}>
                <label title="记录完成状态">
                  <input
                    type="checkbox"
                    checked={done.includes(step.href)}
                    onChange={() => toggle(step.href)}
                    aria-label={'标记完成，第' + (i + 1) + '步，' + step.label}
                  />
                </label>
                <a href={step.href}>
                  <span>
                    <b>{step.label}</b>
                    <small>{step.note}</small>
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ol>
          <p className="path-count" role="status">
            {count === path.steps.length
              ? '完成了。' + path.outcome
              : `已完成 ${count}/${path.steps.length}　·　${sessionOnly ? '本次浏览有效' : '勾选后，进度保存在当前浏览器'}`}
          </p>
        </div>
      </div>
    </section>
  )
}
