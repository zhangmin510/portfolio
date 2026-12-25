import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import Home from './components/Home'

const Terminal = lazy(() => import('./components/Terminal'))

export default function App() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [command, setCommand] = useState<string | null>(null)
  const [shortcut, setShortcut] = useState('⌘K')
  const openTerminal = useCallback((initial = '') => {
    if (!dialog.current || document.querySelector('dialog[open]')) return
    setCommand(initial)
    dialog.current.showModal()
  }, [])

  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut('Ctrl K')
    function press(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.shiftKey ||
        event.altKey ||
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== 'k'
      )
        return
      if (document.querySelector('dialog[open]')) return
      event.preventDefault()
      openTerminal()
    }
    window.addEventListener('keydown', press)
    try {
      if (
        !window.location.hash && !window.location.search &&
        localStorage.getItem('terminal-on-start') === 'on'
      )
        openTerminal()
    } catch {
      /* Site storage can be disabled. */
    }
    return () => window.removeEventListener('keydown', press)
  }, [openTerminal])

  return (
    <>
      <Home openTerminal={openTerminal} shortcut={shortcut} />
      <dialog
        className="terminal-modal"
        ref={dialog}
        aria-label="张敏的交互式终端"
        onClose={() => setCommand(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        {command !== null && (
          <Suspense fallback={<p role="status">正在打开终端…</p>}>
            <Terminal
              initialCommand={command}
              onClose={() => dialog.current?.close()}
            />
          </Suspense>
        )}
      </dialog>
    </>
  )
}
