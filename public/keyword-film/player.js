(() => {
  'use strict';

  const video = document.getElementById('keyword-film');
  const status = document.getElementById('player-status');
  const retry = document.getElementById('player-retry');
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
  let interrupted = null;
  let timer;
  const stopWaiting = () => {
    clearTimeout(timer);
    retry.hidden = true;
  };
  const waitForMedia = (recover = false) => {
    stopWaiting();
    timer = setTimeout(() => {
      // One recovery attempt for a paused, stalled metadata seek. Never
      // interrupt playback or start a full preload in data-saver mode.
      if (recover && pending && video.paused && !navigator.connection?.saveData) {
        status.textContent = '视频载入较慢，正在重新定位…';
        video.preload = 'auto';
        video.load();
        waitForMedia();
        return;
      }
      status.textContent = '视频载入较慢，可以重试或下载原片。';
      retry.hidden = false;
    }, 9000);
  };
  const ready = () => {
    updateChapter();
    if (video.seeking || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
    if (!pending) return;
    stopWaiting();
    const { chapter } = pending;
    pending = null;
    if (!chapter || chapter.getAttribute('aria-pressed') !== 'true' || !video.paused) {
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
    interrupted = null;
    waitForMedia(!play);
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
    if (video.error) video.load();
    else cue();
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
  video.addEventListener('waiting', () => {
    if (!pending && !video.paused) waitForMedia();
  });
  video.addEventListener('playing', () => {
    stopWaiting();
    interrupted = null;
    status.textContent = '';
  });
  const showError = () => {
    stopWaiting();
    interrupted = pending || interrupted || { time: video.currentTime };
    pending = null;
    status.textContent = '视频暂时无法加载，请重试或下载原片观看。';
    retry.hidden = false;
  };
  video.addEventListener('error', showError);
  // An unavailable mobile source automatically falls back to the original.
  video.querySelector('source:last-of-type')?.addEventListener('error', showError);
  retry.addEventListener('click', () => {
    pending = pending || interrupted || { time: video.currentTime };
    interrupted = null;
    waitForMedia();
    status.textContent = '正在重新加载…';
    video.load();
    video.play().catch(() => {
      if (pending && !video.error) status.textContent = '请点击视频中的播放按钮继续。';
    });
  });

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
