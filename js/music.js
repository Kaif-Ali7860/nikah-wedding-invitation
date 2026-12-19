/* ==========================================================================
   MUSIC MODULE — "Jashn-e-Bahaara" Instrumental Audio Player
   Place your authorized MP3 at: assets/audio/jashn-e-bahaara-instrumental.mp3
   Starts ONLY after guest opens the invitation or taps Play.
   Gracefully handles missing audio or blocked autoplay without breaking UI.
   ========================================================================== */

window.WeddingMusic = (function () {
  'use strict';

  const AUDIO_SRC = 'assets/audio/Jashne%20Bahara%20Hai%20Instrumental.mp3';
  const GENTLE_VOLUME = 0.30;

  let audio = null;
  let isPlaying = false;
  let isUnavailable = false;
  let userPaused = false;
  let errorNotified = false;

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
    const labelEl = document.getElementById('music-floating-label');
    const labelText = isPlaying ? t('musicPause', 'Pause Music') : t('musicPlay', 'Play Music');

    getControls().forEach((btn) => {
      btn.classList.toggle('is-playing', isPlaying);
      btn.classList.toggle('is-unavailable', isUnavailable);
      btn.setAttribute('aria-pressed', String(isPlaying));
      btn.setAttribute('aria-label', labelText);
    });

    if (labelEl) {
      labelEl.textContent = labelText;
    }
  }

  function ensureAudio() {
    if (audio || isUnavailable) return audio;
    audio = new Audio();
    audio.src = AUDIO_SRC;
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = GENTLE_VOLUME;

    audio.addEventListener('playing', () => {
      isPlaying = true;
      updateUI();
    });

    audio.addEventListener('pause', () => {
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
    if (!explicitUserTap) return;
    if (errorNotified && !isUnavailable) return;
    errorNotified = true;
    if (window.WeddingUI && window.WeddingUI.showToast) {
      window.WeddingUI.showToast(
        t('toastAudioUnavailable', 'Audio file could not be loaded: assets/audio/Jashne Bahara Hai Instrumental.mp3')
      );
    }
  }

  function play(explicitUserTap) {
    if (isUnavailable) {
      notifyMissingOnce(explicitUserTap);
      return;
    }

    const player = ensureAudio();
    if (!player) return;

    const promise = player.play();
    if (promise && typeof promise.then === 'function') {
      promise
        .then(() => {
          isPlaying = true;
          updateUI();
        })
        .catch(() => {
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
      userPaused = true;
      pause();
    } else {
      userPaused = false;
      play(true);
    }
  }

  function autoStartOnUnlock() {
    if (!userPaused && !isPlaying && !isUnavailable) {
      play(false);
    }
  }

  function init() {
    getControls().forEach((btn) => {
      btn.addEventListener('click', toggle);
    });
    document.addEventListener('wedding:langchange', updateUI);
    updateUI();
  }

  return { init, start: () => play(true), stop: pause, toggle, autoStartOnUnlock };
})();
