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
  // Keep directory context when coming back from a topic. Entering via the
  // homepage or an external link must open the whole catalogue.
  const fromTopic = document.referrer.startsWith(location.origin + '/panoramas/') &&
    /^\/panoramas\/[a-z0-9-]+\//.test(new URL(document.referrer).pathname);
  let hiddenReturn = false;
  try {
    const stamp = Number(sessionStorage.getItem('portfolio:topic-back'));
    sessionStorage.removeItem('portfolio:topic-back');
    hiddenReturn = !document.referrer && Math.abs(Date.now()-stamp)<30000;
  } catch {}
  const returning = hiddenReturn || fromTopic || performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  const params = new URLSearchParams(location.search || (returning ? saved?.search || '' : ''));
  const savedFilter = document.getElementById('saved-filter');
  const bookmarkKey = 'zhangmin:topics:v1';
  const savedTopics = new Set();
  let onlySaved = params.get('saved') === '1';
  let unavailable = false;
  function loadTopics() {
    savedTopics.clear();
    try {
      const data = JSON.parse(localStorage.getItem(bookmarkKey) || '[]');
      if (Array.isArray(data)) data.forEach(slug => {if (typeof slug === 'string') savedTopics.add(slug);});
      unavailable = false;
    } catch { unavailable = true; }
    let count = 0;
    cards.forEach(card => {
      const marked = savedTopics.has(card.pathname.split('/')[2]);
      if (marked) count++;
      card.toggleAttribute('data-bookmarked', marked);
    });
    savedFilter.querySelector('span').textContent = count;
    savedFilter.setAttribute('aria-label','我的收藏，' + count + ' 张');
  }
  loadTopics();
  savedFilter.hidden = false;
  savedFilter.addEventListener('click',()=>{ onlySaved=!onlySaved; update(); });
  addEventListener('storage', e=> { if(!e.key || e.key===bookmarkKey){loadTopics(); update();} });
  addEventListener('pageshow',e=> { if(e.persisted){loadTopics(); update();} });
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
      card.hidden = !!((onlySaved && !card.hasAttribute('data-bookmarked')) || (selectedCategory && card.dataset.category !== selectedCategory) || !terms.every(term => card.dataset.search.toLocaleLowerCase().includes(term)));
      if (!card.hidden) visible++;
    });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === selectedCategory)));
    category.value = selectedCategory;
    clear.hidden = !onlySaved && !selectedCategory && !terms.length;
    date.hidden = !clear.hidden;
    status.textContent = '展示 ' + visible + ' / ' + cards.length + ' 张全景图';
    empty.hidden = visible !== 0;
    savedFilter.setAttribute('aria-pressed', String(onlySaved));
    if (!visible) {
      const noBookmarks = onlySaved && !cards.some(card=>card.hasAttribute('data-bookmarked'));
      empty.querySelector('h2').textContent = noBookmarks ? '还没有收藏的全景图' : '没有找到匹配的全景图';
      empty.querySelector('p').textContent = noBookmarks
        ? unavailable ? '浏览器未允许本地存储，可以用浏览器书签保存。' : '打开一张全景图，在顶部点「收藏」。收藏只保存在当前浏览器。'
        : onlySaved ? '试试其他关键词，或取消收藏筛选。' : '试试其他关键词，或浏览全部主题。';
    }
    const url = new URL(location.href);
    onlySaved ? url.searchParams.set('saved','1') : url.searchParams.delete('saved');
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
    onlySaved = false;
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
  if (returning && saved && searchKey(saved.search) === searchKey(location.search) && !location.hash) requestAnimationFrame(() => scrollTo(0, Number(saved.y) || 0));
})();
