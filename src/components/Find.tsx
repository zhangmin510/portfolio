import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { search } from '../data/search'

export default function Find() {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const hits = open ? search(query) : []
  function launch() {
    if (document.querySelector('dialog[open]')) return
    dialog.current?.showModal()
    setOpen(true)
    input.current?.focus()
    input.current?.select()
  }
  useEffect(() => {
    function key(event: globalThis.KeyboardEvent) {
      const t = event.target as HTMLElement | null
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.key !== '/' ||
        event.isComposing ||
        t?.isContentEditable ||
        t?.closest('input,textarea,select,[role="textbox"]') ||
        document.querySelector('dialog[open]')
      )
        return
      event.preventDefault()
      launch()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  function keys(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.nativeEvent.isComposing || !hits.length) return
    const links = Array.from(
      dialog.current?.querySelectorAll<HTMLAnchorElement>('.hit-list a') || [],
    )
    const focus = document.activeElement
    const current = links.indexOf(focus as HTMLAnchorElement)
    if (focus !== input.current && current === -1) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      ;(links[current + 1] || input.current)?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      ;(current === -1
        ? links[links.length - 1]
        : links[current - 1] || input.current
      )?.focus()
    } else if (e.key === 'Enter' && focus === input.current) {
      e.preventDefault()
      links[0]?.click()
    }
  }
  return (
    <>
      <button
        className="find-start"
        type="button"
        onClick={launch}
        aria-label="站内搜索"
        aria-haspopup="dialog"
        aria-keyshortcuts="/"
      >
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
          strokeWidth="1.9"
          strokeLinecap="round"
        >
          <circle cx="10.3" cy="10.3" r="7.4" />
          <path d="m16 16 5.5 5.5" />
        </svg>
        <span>搜索</span>
        <kbd>/</kbd>
      </button>
      <dialog
        className="find-dialog"
        ref={dialog}
        aria-label="搜索作品与全景图"
        onKeyDown={keys}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
        onClose={() => setOpen(false)}
      >
        <div className="find-frame">
          <div className="find-head">
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              aria-hidden="true"
            >
              <circle cx="10.3" cy="10.3" r="7.4" />
              <path d="m16 16 5 5" />
            </svg>
            <input
              type="search"
              ref={input}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                dialog.current?.querySelector('.hit-list')?.scrollTo(0, 0)
              }}
              autoComplete="off"
              maxLength={72}
              placeholder="搜索作品、问题、年份…"
              aria-label="输入搜索词"
            />
            <button
              className="x"
              aria-label="关闭搜索"
              onClick={() => dialog.current?.close()}
            >
              取消
            </button>
          </div>
          <div className="find-summary">
            <span role="status">
              {query.trim() ? hits.length + ' 个结果' : '试试这些问题和工具'}
            </span>
            <small>↑ ↓ 选择　↵ 打开</small>
          </div>
          <div className="hit-list">
            {hits.map((hit) => (
              <a
                key={hit.href}
                href={hit.href}
                onClick={() => dialog.current?.close()}
              >
                <small>{hit.kind}</small>
                <span>
                  <b>{hit.title}</b>
                  <span>{hit.detail}</span>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
            {!hits.length && (
              <div className="no-hits">
                <b>还没有找到匹配项</b>
                <p>可以把问题拆成几个关键词，或试试下面这些。</p>
                {['模型升级', '中文检索', '显存', '家乡', '短片'].map((q) => (
                  <button
                    type="button"
                    key={q}
                    onClick={() => {
                      setQuery(q)
                      input.current?.focus()
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}
