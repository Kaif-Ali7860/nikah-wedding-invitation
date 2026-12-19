/* ==========================================================================
   MUSIC MODULE — "Jashn-e-Bahaara" Instrumental (Header Play/Pause Button)
   File: assets/audio/Jashne Bahara Hai Instrumental.mp3
   - Button lives directly below the language selector (#header-music-btn)
     on both mobile and desktop.
   - Icon & aria-label ("Pause music" / "Play music") update strictly from
     the <audio> element's real playback events (playing / pause / ended).
   - Tapping Pause immediately pauses audio and remembers the pause for this
     visit (sessionStorage + memory), disarming all first-tap listeners.
   - Tapping Play starts or resumes playback from the exact currentTime.
   - Attempts autoplay on load & arms first-tap fallback (never forces audio).
   - Never substitutes synthesized music.
   ========================================================================== */

window.WeddingMusic = (function () {
  'use strict';

  const AUDIO_SRC = 'assets/audio/Jashne%20Bahara%20Hai%20Instrumental.mp3';
  const GENTLE_VOLUME = 0.55;
  const PAUSED_SESSION_KEY = 'wedding_music_paused';
  const UNLOCK_EVENTS = ['click', 'touchend', 'pointerup', 'keydown'];

  let audio = null;
  let isUnavailable = false;
  let userPaused = false;
  let listenersArmed = false;

  try {
    userPaused = sessionStorage.getItem(PAUSED_SESSION_KEY) === '1';
  } catch (_) {
    userPaused = false;
  }

  function isActuallyPlaying() {
    return Boolean(audio && !audio.paused && !audio.ended);
  }

  function persistPaused(paused) {
    userPaused = paused;
    try {
      if (paused) sessionStorage.setItem(PAUSED_SESSION_KEY, '1');
      else sessionStorage.removeItem(PAUSED_SESSION_KEY);
    } catch (_) {
      /* ignore storage restrictions */
    }
  }

  function getButton() {
    return document.getElementById('header-music-btn');
  }

  function updateUI() {
    const btn = getButton();
    if (!btn) return;
    const playing = isActuallyPlaying();
    const labelEl = document.getElementById('header-music-label');
    const shortText = playing
      ? (window.WeddingTranslations ? window.WeddingTranslations.get('musicPauseShort') : 'Pause')
      : (window.WeddingTranslations ? window.WeddingTranslations.get('musicPlayShort') : 'Play');
    const ariaText = playing ? 'Pause music' : 'Play music';

    btn.classList.toggle('is-playing', playing);
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', ariaText);
    btn.setAttribute('title', ariaText);
    if (labelEl) labelEl.textContent = shortText;
  }

  function disarmListeners() {
    if (!listenersArmed) return;
    listenersArmed = false;
    UNLOCK_EVENTS.forEach((evt) => {
      document.removeEventListener(evt, onFirstUserGesture, true);
    });
  }

  function armListeners() {
    if (listenersArmed || isActuallyPlaying() || userPaused || isUnavailable) return;
    listenersArmed = true;
    UNLOCK_EVENTS.forEach((evt) => {
      document.addEventListener(evt, onFirstUserGesture, { capture: true, passive: true });
    });
  }

  function onFirstUserGesture(e) {
    if (userPaused || isActuallyPlaying() || isUnavailable) {
      disarmListeners();
      return;
    }
    if (e.target && e.target.closest && e.target.closest('#header-music-btn')) {
      return;
    }
    attemptPlay();
  }

  function syncFromElement() {
    if (isActuallyPlaying()) {
      disarmListeners();
    }
    updateUI();
  }

  function ensureAudio() {
    if (audio || isUnavailable) return audio;

    audio = document.getElementById('bg-music');
    if (!audio) {
      audio = new Audio(AUDIO_SRC);
      audio.preload = 'auto';
      audio.setAttribute('playsinline', '');
      document.body.appendChild(audio);
    }

    audio.loop = true;
    audio.muted = false;
    audio.volume = GENTLE_VOLUME;

    // UI strictly reflects actual audio element state changes
    audio.addEventListener('playing', syncFromElement);
    audio.addEventListener('play', syncFromElement);
    audio.addEventListener('pause', syncFromElement);
    audio.addEventListener('ended', syncFromElement);
    audio.addEventListener('error', () => {
      isUnavailable = true;
      disarmListeners();
      updateUI();
    });

    return audio;
  }

  function attemptPlay() {
    if (userPaused || isUnavailable) return;
    const player = ensureAudio();
    if (!player) return;

    if (!player.paused && !player.ended) {
      syncFromElement();
      return;
    }

    player.muted = false;
    player.volume = GENTLE_VOLUME;

    let promise;
    try {
      promise = player.play();
    } catch (_) {
      syncFromElement();
      if (!userPaused && !isUnavailable) armListeners();
      return;
    }

    if (promise && typeof promise.then === 'function') {
      promise
        .then(() => {
          syncFromElement();
        })
        .catch(() => {
          // Blocked — keep Play icon and arm first-tap fallback
          syncFromElement();
          if (!userPaused && !isUnavailable) armListeners();
        });
    }
  }

  function toggle() {
    const player = ensureAudio();
    if (!player || isUnavailable) return;

    if (!player.paused && !player.ended) {
      // Guest chose to pause — keep it paused and disarm first-tap unlock
      persistPaused(true);
      disarmListeners();
      player.pause();
    } else {
      // Guest chose to play / resume from current position
      persistPaused(false);
      disarmListeners();
      attemptPlay();
    }
  }

  function autoStartOnUnlock() {
    if (userPaused || isActuallyPlaying() || isUnavailable) return;
    attemptPlay();
  }

  function init() {
    const btn = getButton();
    if (btn) {
      btn.addEventListener('click', toggle);
    }

    ensureAudio();
    document.addEventListener('wedding:langchange', updateUI);
    updateUI();

    if (!userPaused) {
      armListeners();
      attemptPlay();
    }
  }

  return { init, autoStartOnUnlock };
})();
