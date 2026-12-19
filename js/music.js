/* ==========================================================================
   MUSIC MODULE — "Jashn-e-Bahaara" Instrumental Audio Player
   Uses authorized project audio: assets/audio/Jashne Bahara Hai Instrumental.mp3
   - Attempts autoplay immediately when the website opens (works wherever the
     browser allows it).
   - If the browser blocks unmuted autoplay on load, stays cleanly on the Play
     icon (never falsely showing playing) and unlocks on the very first touch,
     click, ribbon pull, or key press anywhere on the page.
   - Never substitutes synthesized music.
   - Remembers when a guest pauses during the visit (sessionStorage + memory)
     so scrolling, language switching, or replaying the ribbon won't restart it.
   ========================================================================== */

window.WeddingMusic = (function () {
  'use strict';

  const AUDIO_SRC = 'assets/audio/Jashne%20Bahara%20Hai%20Instrumental.mp3';
  const GENTLE_VOLUME = 0.28;
  const PAUSED_SESSION_KEY = 'wedding_music_paused';
  const GESTURE_EVENTS = ['pointerdown', 'touchstart', 'click', 'keydown'];

  let audio = null;
  let isPlaying = false;
  let isUnavailable = false;
  let userPaused = false;
  let errorNotified = false;
  let gestureArmed = false;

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

  function disarmGestureListeners() {
    if (!gestureArmed) return;
    gestureArmed = false;
    GESTURE_EVENTS.forEach((evt) => {
      document.removeEventListener(evt, onFirstGesture, true);
    });
  }

  function onFirstGesture(e) {
    if (userPaused || isPlaying || isUnavailable) {
      disarmGestureListeners();
      return;
    }
    // Let the explicit Play/Pause buttons handle their own click directly
    if (e.target && e.target.closest && e.target.closest('#music-toggle, #music-floating-btn')) {
      return;
    }
    disarmGestureListeners();
    attemptPlay(false);
  }

  function armGestureListeners() {
    if (gestureArmed || userPaused || isPlaying || isUnavailable) return;
    gestureArmed = true;
    GESTURE_EVENTS.forEach((evt) => {
      document.addEventListener(evt, onFirstGesture, { capture: true, passive: true });
    });
  }

  function ensureAudio() {
    if (audio || isUnavailable) return audio;
    audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.autoplay = true;
    audio.preload = 'auto';
    audio.volume = GENTLE_VOLUME;

    audio.addEventListener('playing', () => {
      isPlaying = !audio.paused && !audio.ended;
      if (isPlaying) disarmGestureListeners();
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
      disarmGestureListeners();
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
      if (!explicitUserTap) armGestureListeners();
      return;
    }

    if (promise && typeof promise.then === 'function') {
      promise
        .then(() => {
          isPlaying = !player.paused && !player.ended;
          if (isPlaying) disarmGestureListeners();
          updateUI();
        })
        .catch(() => {
          isPlaying = false;
          updateUI();
          if (explicitUserTap && isUnavailable) {
            notifyMissingOnce(true);
          } else if (!userPaused && !isUnavailable) {
            // Browser blocked autoplay before user gesture — arm one-shot unlock
            armGestureListeners();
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
    disarmGestureListeners();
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
    if (userPaused || isPlaying || isUnavailable) {
      return;
    }
    disarmGestureListeners();
    attemptPlay(false);
  }

  function init() {
    ensureAudio();
    getControls().forEach((btn) => {
      btn.addEventListener('click', toggle);
    });
    document.addEventListener('wedding:langchange', updateUI);
    updateUI();

    // Try autoplaying immediately on page load (respecting user pause memory)
    if (!userPaused) {
      attemptPlay(false);
    }
  }

  return { init, start: () => attemptPlay(true), stop: pause, toggle, autoStartOnUnlock };
})();
