;(() => {
  const $ = (id) => document.getElementById(id)
  const theme = $('theme')
  const prefersDark = matchMedia('(prefers-color-scheme:dark)')
  const themeKey = 'zhangmin:notes-theme'
  const setTheme = (mode) => {
    const dark = mode ? mode === 'dark' : prefersDark.matches
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    theme.textContent = dark ? '日间' : '夜读'
    theme.setAttribute('aria-label', dark ? '切换到日间阅读' : '切换到夜间阅读')
  }
  let preferred
  try {
    preferred = localStorage.getItem(themeKey)
  } catch {}
  setTheme(preferred)
  theme.hidden = false
  theme.addEventListener('click', () => {
    preferred =
      document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    setTheme(preferred)
    try {
      localStorage.setItem(themeKey, preferred)
    } catch {}
  })
  prefersDark.addEventListener('change', () => setTheme(preferred))
  const copy = $('copy'),
    note = $('notice')
  let timer
  copy.hidden = false
  copy.addEventListener('click', async () => {
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(location.href)
      note.textContent = '已复制链接'
      note.hidden = false
      timer = setTimeout(() => {
        note.hidden = true
      }, 2400)
    } catch {
      note.textContent = '请手动复制链接'
      const field = document.createElement('input')
      field.readOnly = true
      field.value = location.href
      field.setAttribute('aria-label', '手动复制链接')
      field.addEventListener('blur', () => {
        note.hidden = true
      })
      field.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') copy.focus()
      })
      note.appendChild(field)
      note.hidden = false
      field.focus({ preventScroll: true })
      field.select()
    }
  })
  const slider = $('value')
  if (!slider) return
  const bar = document.querySelector('progress')
  const updateBar = () => {
    bar.value =
      scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)
  }
  bar.hidden = false
  addEventListener('scroll', updateBar, { passive: true })
  addEventListener('resize', updateBar)
  addEventListener('pageshow', updateBar)
  updateBar()
  function calculate(n) {
    switch (slider.dataset.mode) {
      case 'agreement': {
        const agreement = 90 + 2 * n
        const k = ((agreement / 100 - 0.905) / 0.095)
          .toFixed(3)
          .replace('-', '−')
        return `一致率 ${agreement}%，人工拦下的 5 条里，AI 找到 ${n} 条，漏掉 ${5 - n} 条。κ 约为 ${k}。`
      }
      case 'upgrade': {
        const score = 6 - n
        return `修好 ${6 + n} 题，退步 ${n} 题。总分增加 6 分，加权净收益为 ${score < 0 ? '−' + Math.abs(score) : score} 点。`
      }
      case 'search': {
        const cost = 10 + 10 * n
        return `读前 10 篇共 ${cost} 点，读前 25 篇共 25 点。${cost === 25 ? '两种选择成本相同。' : (cost > 25 ? '长清单' : '短清单') + '少花 ' + Math.abs(cost - 25) + ' 点。'}`
      }
    }
  }
  const params = new URL(location.href).searchParams
  const initial = Number(params.get('v'))
  if (
    params.get('v')?.trim() &&
    Number.isFinite(initial) &&
    initial >= Number(slider.min) &&
    initial <= Number(slider.max) &&
    Number.isInteger(initial / Number(slider.step))
  )
    slider.value = String(initial)
  const reset = $('reset')
  reset.hidden = false
  slider.parentElement.hidden = false
  function update(write) {
    $('reading').textContent = slider.value
    $('answer').textContent = calculate(slider.valueAsNumber)
    if (write) {
      const url = new URL(location.href)
      url.searchParams.set('v', slider.value)
      url.hash = 'experiment'
      history.replaceState(history.state, '', url)
    }
  }
  reset.addEventListener('click', () => {
    slider.value = slider.defaultValue
    update(true)
  })
  slider.addEventListener('input', () => update(true))
  update(false)
})()
