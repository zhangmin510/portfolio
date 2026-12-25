// Only topic slugs are saved. Shared URLs never include the reading list.
;(() => {
  const nav = document.querySelector(
    '.portfolio-navigation[data-placement="page"]',
  )
  if (!nav) return
  const bookmark = nav.querySelector('[data-pano-save]')
  const share = nav.querySelector('[data-pano-share]')
  const feedback = nav.querySelector('#portfolio-reader-note')
  if (!bookmark || !share || !feedback) return
  const slug = bookmark.dataset.panoSave
  const key = 'zhangmin:topics:v1'
  // Exported visualizations opt out of referrers. Signal a directory return
  // explicitly inside this tab, without putting search terms in topic URLs.
  if (document.documentElement.hasAttribute('data-visualize-standalone')) {
    nav
      .querySelector('[data-panorama-return]')
      ?.addEventListener('click', (e) => {
        if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
          try {
            sessionStorage.setItem('portfolio:topic-back', String(Date.now()))
          } catch {}
        }
      })
  }
  function items() {
    const data = JSON.parse(localStorage.getItem(key) || '[]')
    return new Set(
      Array.isArray(data)
        ? data.filter((s) => typeof s === 'string' && /^[a-z0-9-]+$/.test(s))
        : [],
    )
  }
  function show(saved) {
    bookmark.setAttribute('aria-pressed', String(saved))
    bookmark.textContent = saved ? '已收藏' : '收藏'
    bookmark.title = saved ? '从当前浏览器的收藏中移除' : '收藏到当前浏览器'
  }
  function restore() {
    try {
      show(items().has(slug))
    } catch {
      show(false)
    }
    feedback.hidden = true
  }
  let timer
  function notify(text, mode) {
    clearTimeout(timer)
    feedback.replaceChildren(document.createTextNode(text))
    feedback.hidden = false
    if (mode === 'manual') {
      const field = document.createElement('input')
      field.value = location.href
      field.readOnly = true
      field.setAttribute('aria-label', '选中并复制分享链接')
      feedback.append(field)
      field.addEventListener('focus', () => field.select())
      field.addEventListener('blur', () => {
        feedback.hidden = true
      })
      field.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') share.focus()
      })
      field.focus({ preventScroll: true })
      field.setSelectionRange(0, field.value.length)
      return
    }
    if (mode === 'saved') {
      const a = document.createElement('a')
      a.href = '/panoramas/?saved=1'
      a.textContent = '查看收藏 →'
      feedback.append(a)
    }
    timer = setTimeout(() => {
      if (!feedback.matches(':focus-within')) feedback.hidden = true
    }, 3600)
  }
  bookmark.addEventListener('click', () => {
    try {
      const topics = items()
      if (topics.has(slug)) topics.delete(slug)
      else topics.add(slug)
      localStorage.setItem(key, JSON.stringify([...topics]))
      const saved = topics.has(slug)
      show(saved)
      notify(saved ? '已收藏到本机' : '已移出收藏', 'saved')
    } catch {
      notify('浏览器未允许本地存储，请使用浏览器书签。')
    }
  })
  share.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.href)
      notify('已复制当前链接')
    } catch {
      notify('请手动复制', 'manual')
    }
  })
  bookmark.hidden = share.hidden = false
  restore()
  addEventListener('pageshow', restore)
  addEventListener('storage', (event) => {
    if (!event.key || event.key === key) restore()
  })
  feedback.addEventListener('focusout', () => {
    feedback.hidden = true
  })
})()
