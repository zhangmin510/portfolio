(() => {
  'use strict';

  const video = document.getElementById('keyword-film');
  const status = document.getElementById('player-status');
  const chapters = Array.from(document.querySelectorAll('.chapter'));
  if (!(video instanceof HTMLVideoElement) || !status) return;

  const yearOf = (chapter) => chapter.querySelector('.chapter-year').textContent.trim();
  const updateChapter = () => {
    chapters.forEach((chapter) => {
      const active = video.currentTime >= Number(chapter.dataset.time)
        && video.currentTime < Number(chapter.dataset.end);
      chapter.setAttribute('aria-pressed', String(active));
    });
  };

  // Keep only the most recent choice, even when several buttons are pressed
  // before the first metadata response arrives.
  let pending = null;
  const ready = () => {
    updateChapter();
    if (!pending || video.seeking || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
    const { chapter } = pending;
    pending = null;
    if (chapter.getAttribute('aria-pressed') !== 'true' || !video.paused) {
      status.textContent = '';
      return;
    }
    status.textContent = '已定位到 ' + yearOf(chapter) + ' 年，点击播放继续观看。';
  };
  const cue = () => {
    if (!pending || video.readyState < HTMLMediaElement.HAVE_METADATA) return;
    video.currentTime = pending.time;
    updateChapter();
    ready();
  };
  const choose = (chapter, play) => {
    // Each chapter opens on the preceding year's frame and dissolves for
    // 0.65 s. A paused preview should show the new year and all three words.
    // Explicit playback keeps the original start and its full transition.
    const current = { chapter, time: Number(chapter.dataset.time) + (play ? 0 : 1.5) };
    pending = current;
    const year = yearOf(chapter);
    status.textContent = '正在准备 ' + year + ' 年的画面…';
    // Reuse the yearbook frame while waiting for the selected video range.
    // The self-contained player still works with its default poster alone.
    if (!play && location.pathname.startsWith('/keyword-film/')) {
      const frame = new Image();
      frame.onload = () => {
        if (pending === current && video.paused) video.poster = frame.src;
      };
      frame.src = '../lab/years/' + year + '.webp';
    }
    cue();
    if (play) {
      video.play().catch(() => {
        if (pending === current && !video.error) {
          status.textContent = '请点击视频中的播放按钮继续。';
        }
      });
    }
  };

  video.addEventListener('loadedmetadata', cue);
  video.addEventListener('timeupdate', updateChapter);
  video.addEventListener('seeking', () => {
    if (!pending) status.textContent = '';
  });
  video.addEventListener('seeked', ready);
  video.addEventListener('canplay', ready);
  video.addEventListener('playing', () => { status.textContent = ''; });
  const showError = () => {
    pending = null;
    status.textContent = '视频暂时无法加载，请稍后重试或下载短片观看。';
  };
  video.addEventListener('error', showError);
  video.querySelector('source')?.addEventListener('error', showError);

  const requestedYear = new URL(location.href).searchParams.get('year');
  const requested = chapters.find(button => yearOf(button) === requestedYear);
  if (requested) choose(requested, false);
  chapters.forEach((chapter) => {
    chapter.addEventListener('click', () => {
      const url = new URL(location.href);
      url.searchParams.set('year', yearOf(chapter));
      if (/^https?:$/.test(url.protocol)) history.replaceState(history.state, '', url);
      choose(chapter, true);
    });
  });
})();
