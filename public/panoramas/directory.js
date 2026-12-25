(() => {
  const input = document.getElementById('search');
  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.card')];
  const gallery = document.getElementById('gallery');
  const category = document.getElementById('category');
  const clear = document.getElementById('clear-filter');
  const date = document.querySelector('.result-date');
  const byUpdate = [...cards].sort((a, b) => b.dataset.updated.localeCompare(a.dataset.updated));
  const status = document.getElementById('result-count');
  const empty = document.getElementById('empty');
  const key = 'portfolio:panorama-directory:v1';
  let saved;
  try { saved = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch {}
  const params = new URLSearchParams(location.search || (saved?.search || ''));
  input.value = params.get('q') || '';
  const toggle = document.querySelector('.view-toggle');
  const views = [...document.querySelectorAll('.view-toggle button')];
  const note = document.querySelector('.release-note');
  let showUpdates = params.get('view') === 'updates';
  if (toggle) toggle.hidden = false;
  function setView(updates) {
    if (updates || showUpdates) gallery.append(...(updates ? byUpdate : cards));
    showUpdates = updates;
    views.forEach(button => button.setAttribute('aria-pressed', String((button.dataset.view === 'updates') === updates)));
    if (note) note.hidden = !updates;
    cards.forEach(card => {
      const change = card.querySelector('.card-change');
      if (!change) return;
      card.querySelector('.card-description').hidden = updates;
      change.hidden = !updates;
    });
  }
  let selectedCategory = params.get('category') || '';
  if (!filters.some(b => b.dataset.category === selectedCategory)) selectedCategory = '';
  function update() {
    const terms = input.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    cards.forEach(card => {
      card.hidden = !!((selectedCategory && card.dataset.category !== selectedCategory) || !terms.every(term => card.dataset.search.toLocaleLowerCase().includes(term)));
      if (!card.hidden) visible++;
    });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === selectedCategory)));
    category.value = selectedCategory;
    clear.hidden = !selectedCategory && !terms.length;
    date.hidden = !clear.hidden;
    status.textContent = '展示 ' + visible + ' / ' + cards.length + ' 张全景图';
    empty.hidden = visible !== 0;
    const url = new URL(location.href);
    input.value.trim() ? url.searchParams.set('q', input.value.trim()) : url.searchParams.delete('q');
    selectedCategory ? url.searchParams.set('category', selectedCategory) : url.searchParams.delete('category');
    showUpdates ? url.searchParams.set('view', 'updates') : url.searchParams.delete('view');
    url.searchParams.sort();
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  }
  function save() {
    try { sessionStorage.setItem(key, JSON.stringify({search: location.search, y: scrollY})); } catch {}
  }
  setView(showUpdates);
  views.forEach(button => button.addEventListener('click', () => {
    setView(button.dataset.view === 'updates');
    update();
  }));
  input.addEventListener('input', update);
  category.addEventListener('change', () => { selectedCategory = category.value; update(); });
  filters.forEach(button => button.addEventListener('click', () => { selectedCategory = button.dataset.category; update(); }));
  function reset() {
    input.value = '';
    selectedCategory = '';
    update();
    input.focus();
  }
  clear.addEventListener('click', reset);
  document.getElementById('reset').addEventListener('click', reset);
  document.addEventListener('click', event => { if (event.target.closest('.card')) save(); });
  addEventListener('pagehide', save);
  update();
  const searchKey = search => { const params = new URLSearchParams(search); params.sort(); return params.toString(); };
  if (saved && searchKey(saved.search) === searchKey(location.search) && !location.hash) requestAnimationFrame(() => scrollTo(0, Number(saved.y) || 0));
})();
