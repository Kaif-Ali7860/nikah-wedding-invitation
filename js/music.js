/* ==========================================================================
   MUSIC MODULE — "Jashn-e-Bahaara" Instrumental Audio Player
   Uses authorized project audio: assets/audio/Jashne Bahara Hai Instrumental.mp3
   - Starts synchronously inside the ribbon/open user gesture (no delay).
   - Never substitutes synthesized music.
   - If autoplay is blocked or audio is missing, shows Play icon cleanly with
     no repeated retries and never reports playing when it isn't.
   - Remembers when a guest pauses during the visit (sessionStorage + memory)
     so scrolling, language switching, or replaying the ribbon won't restart it.
   ========================================================================== */

window.WeddingMusic = (function () {
  'use strict';

  const AUDIO_SRC = 'assets/audio/Jashne%20Bahara%20Hai%20Instrumental.mp3';
  const GENTLE_VOLUME = 0.28;
  const PAUSED_SESSION_KEY = 'wedding_music_paused';

  let audio = null;
  let isPlaying = false;
  let isUnavailable = false;
  let autoplayAttempted = false;
  let userPaused = false;
  let errorNotified = false;

  try {
    userPaused = sessionStorage.getItem(PAUSED_SESSION_KEY) === '1';
  } catch (_) {
    userPaused = false;
  }

  function persistPaused(paused) {
    userPaused = paused;
    try {
      if (paused) sessionStorage.setItem(PAUSED_SESSION_KEY, '1');
      else sessionStorage.removeItem(PAUSED_SESSION_KEY);
    } catch (_) {
      /* ignore storage errors */
    }
  }

  function getControls() {
    return [
      document.getElementById('music-toggle'),
      document.getElementById('music-floating-btn')
    ].filter(Boolean);
  }

  function t(key, fallback) {
    return window.WeddingTranslations ? window.WeddingTranslations.get(key) : fallback;
  }

  function updateUI() {
    const labelText = isPlaying ? t('musicPause', 'Pause Music') : t('musicPlay', 'Play Music');

    getControls().forEach((btn) => {
      btn.classList.toggle('is-playing', isPlaying);
      btn.classList.toggle('is-unavailable', isUnavailable);
      btn.setAttribute('aria-pressed', String(isPlaying));
      btn.setAttribute('aria-label', labelText);
      btn.setAttribute('title', labelText);
    });
  }

  function ensureAudio() {
    if (audio || isUnavailable) return audio;
    audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = GENTLE_VOLUME;

    audio.addEventListener('playing', () => {
      isPlaying = !audio.paused && !audio.ended;
      updateUI();
    });

    audio.addEventListener('pause', () => {
      isPlaying = false;
      updateUI();
    });

    audio.addEventListener('ended', () => {
      isPlaying = false;
      updateUI();
    });

    audio.addEventListener('error', () => {
      isPlaying = false;
      isUnavailable = true;
      updateUI();
    });

    return audio;
  }

  function notifyMissingOnce(explicitUserTap) {
    if (!explicitUserTap || errorNotified) return;
    errorNotified = true;
    if (window.WeddingUI && window.WeddingUI.showToast) {
      window.WeddingUI.showToast(
        t('toastAudioUnavailable', 'Audio file could not be loaded: assets/audio/Jashne Bahara Hai Instrumental.mp3')
      );
    }
  }

  function attemptPlay(explicitUserTap) {
    if (isUnavailable) {
      isPlaying = false;
      updateUI();
      notifyMissingOnce(explicitUserTap);
      return;
    }

    const player = ensureAudio();
    if (!player) return;

    let promise;
    try {
      promise = player.play();
    } catch (_) {
      isPlaying = false;
      updateUI();
      return;
    }

    if (promise && typeof promise.then === 'function') {
      promise
        .then(() => {
          isPlaying = !player.paused && !player.ended;
          updateUI();
        })
        .catch(() => {
          // Blocked or failed — stay in Play state and do NOT retry automatically
          isPlaying = false;
          updateUI();
          if (explicitUserTap && isUnavailable) {
            notifyMissingOnce(true);
          }
        });
    }
  }

  function pause() {
    if (audio) {
      audio.pause();
    }
    isPlaying = false;
    updateUI();
  }

  function toggle() {
    if (isPlaying) {
      persistPaused(true);
      pause();
    } else {
      persistPaused(false);
      attemptPlay(true);
    }
  }

  // Called synchronously inside the ribbon/open user gesture handler
  function autoStartOnUnlock() {
    if (userPaused || isPlaying || autoplayAttempted || isUnavailable) {
      return;
    }
    autoplayAttempted = true;
    attemptPlay(false);
  }

  function init() {
    // Pre-create audio element quietly so play() executes instantly inside the opening gesture
    ensureAudio();
    getControls().forEach((btn) => {
      btn.addEventListener('click', toggle);
    });
    document.addEventListener('wedding:langchange', updateUI);
    updateUI();
  }

  return { init, start: () => attemptPlay(true), stop: pause, toggle, autoStartOnUnlock };
})();
