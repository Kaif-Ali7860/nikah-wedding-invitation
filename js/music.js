/* ==========================================================================
   MUSIC MODULE — "Jashn-e-Bahaara" Instrumental (Desktop + Android Chrome)
   File: assets/audio/Jashne Bahara Hai Instrumental.mp3
   Encoding verified: MPEG-1 Layer III (MP3), 128 kbps, 44.1 kHz, Stereo
   - Tries to autoplay immediately on page load; handles rejected play()
     silently without showing any error to the guest.
   - If autoplay is blocked, starts on the guest's first tap/click anywhere
     on the opening screen (including pulling the ribbon), calling play()
     synchronously inside the interaction handler before any delay.
   - Keeps a discreet Play/Pause fallback icon showing Pause ONLY when the
     audio is genuinely playing.
   - Remembers if the guest pauses it during the visit so later taps,
     scrolls, or language switches never restart playback.
   - Never substitutes synthesized music.
   ========================================================================== */

window.WeddingMusic = (function () {
  'use strict';

  const AUDIO_SRC = 'assets/audio/Jashne%20Bahara%20Hai%20Instrumental.mp3';
  const GENTLE_VOLUME = 0.55;
  const PAUSED_SESSION_KEY = 'wedding_music_paused';
  const UNLOCK_EVENTS = ['click', 'touchend', 'pointerup', 'keydown'];

  let audio = null;
  let isPlaying = false;
  let isUnavailable = false;
  let userPaused = false;
  let listenersArmed = false;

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
      /* ignore storage restrictions */
    }
  }

  function getButton() {
    return document.getElementById('music-floating-btn');
  }

  function updateUI() {
    const btn = getButton();
    if (!btn) return;
    const label = isPlaying ? 'Pause music' : 'Play music';
    btn.classList.toggle('is-playing', isPlaying);
    btn.setAttribute('aria-pressed', String(isPlaying));
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }

  function syncPlayingFromElement() {
    isPlaying = Boolean(audio && !audio.paused && !audio.ended);
    if (isPlaying) disarmListeners();
    updateUI();
  }

  function disarmListeners() {
    if (!listenersArmed) return;
    listenersArmed = false;
    UNLOCK_EVENTS.forEach((evt) => {
      document.removeEventListener(evt, onFirstUserGesture, true);
    });
  }

  function armListeners() {
    if (listenersArmed || isPlaying || userPaused || isUnavailable) return;
    listenersArmed = true;
    UNLOCK_EVENTS.forEach((evt) => {
      document.addEventListener(evt, onFirstUserGesture, { capture: true, passive: true });
    });
  }

  function onFirstUserGesture(e) {
    if (userPaused || isPlaying || isUnavailable) {
      disarmListeners();
      return;
    }
    // Let the explicit Play/Pause button handle its own click cleanly
    if (e.target && e.target.closest && e.target.closest('#music-floating-btn')) {
      return;
    }
    // Call audio.play() directly inside the user interaction handler (no delay)
    attemptPlay();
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

    audio.addEventListener('playing', syncPlayingFromElement);
    audio.addEventListener('play', syncPlayingFromElement);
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
      disarmListeners();
      updateUI();
    });

    return audio;
  }

  function attemptPlay() {
    if (userPaused || isUnavailable) return;
    const player = ensureAudio();
    if (!player) return;

    // Never drop a real user tap due to an earlier pending promise
    if (!player.paused && !player.ended) {
      syncPlayingFromElement();
      return;
    }

    player.muted = false;
    player.volume = GENTLE_VOLUME;

    let promise;
    try {
      promise = player.play();
    } catch (_) {
      isPlaying = false;
      updateUI();
      armListeners();
      return;
    }

    if (promise && typeof promise.then === 'function') {
      promise
        .then(() => {
          syncPlayingFromElement();
        })
        .catch(() => {
          // Silently handle blocked autoplay — keep Play icon and wait for user gesture
          isPlaying = false;
          updateUI();
          if (!userPaused && !isUnavailable) armListeners();
        });
    }
  }

  function toggle() {
    const player = ensureAudio();
    if (!player || isUnavailable) return;

    if (isPlaying) {
      persistPaused(true);
      disarmListeners();
      player.pause();
      isPlaying = false;
      updateUI();
    } else {
      persistPaused(false);
      disarmListeners();
      attemptPlay();
    }
  }

  // Called synchronously inside the ribbon/open user gesture handler
  function autoStartOnUnlock() {
    if (userPaused || isPlaying || isUnavailable) return;
    attemptPlay();
  }

  function init() {
    const btn = getButton();
    if (btn) {
      btn.addEventListener('click', toggle);
    }

    ensureAudio();
    updateUI();

    if (!userPaused) {
      // Arm strong interaction events AND try autoplay immediately on load
      armListeners();
      attemptPlay();
    }
  }

  return { init, autoStartOnUnlock };
})();
