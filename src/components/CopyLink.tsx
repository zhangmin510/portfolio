import { useEffect, useRef, useState } from 'react'

export default function CopyLink({
  href,
  label = '复制链接',
  className = 'copy-link',
}: {
  href: string
  label?: string
  className?: string
}) {
  const [result, setResult] = useState<'copied' | 'manual' | null>(null)
  const manual = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (result === 'manual') {
      manual.current?.select()
      return
    }
    if (!result) return
    const timer = window.setTimeout(() => setResult(null), 2200)
    return () => window.clearTimeout(timer)
  }, [result])
  useEffect(() => setResult(null), [href])
  async function copy() {
    const url = new URL(href, window.location.href).href
    try {
      await navigator.clipboard.writeText(url)
      setResult('copied')
    } catch {
      setResult('manual')
    }
  }
  return (
    <>
      <button
        type="button"
        className={className}
        onClick={copy}
        aria-live="polite"
        title={label}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.8 1.8M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.8-1.8" />
        </svg>
        {result === 'copied'
          ? '已复制'
          : result === 'manual'
            ? '请手动复制'
            : label}
      </button>
      {result === 'manual' && (
        <input
          ref={manual}
          className="copy-fallback"
          readOnly
          aria-label="选中并复制链接"
          onFocus={(e) => e.target.select()}
          value={new URL(href, window.location.href).href}
          onBlur={() => setResult(null)}
        />
      )}
    </>
  )
}
