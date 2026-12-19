/* ==========================================================================
   MUSIC MODULE — Autoplay "Jashn-e-Bahaara" Instrumental (Android & Desktop)
   Uses authorized project audio: assets/audio/Jashne Bahara Hai Instrumental.mp3
   - Binds to the real DOM <audio id="bg-music"> element for reliable mobile
     Chrome & Safari unlocking.
   - Uses true user-activation events (touchend, pointerup, click, keydown) —
     NOT pointerdown/touchstart, which Android Chrome often rejects.
   - Keeps gesture listeners armed until playback ACTUALLY starts, without
     overlapping in-flight play() calls.
   - Also starts smoothly from the ribbon opening interaction.
   - Never substitutes synthesized music.
   ========================================================================== */

window.WeddingMusic = (function () {
  'use strict';

  const FALLBACK_SRC = 'assets/audio/Jashne%20Bahara%20Hai%20Instrumental.mp3';
  const MOBILE_AUDIBLE_VOLUME = 0.55;
  const UNLOCK_EVENTS = ['touchend', 'pointerup', 'click', 'keydown'];

  let audio = null;
  let isPlaying = false;
  let isUnavailable = false;
  let playInFlight = false;
  let listenersArmed = false;

  function disarmListeners() {
    if (!listenersArmed) return;
    listenersArmed = false;
    UNLOCK_EVENTS.forEach((evt) => {
      document.removeEventListener(evt, onUserGesture, true);
    });
  }

  function armListeners() {
    if (listenersArmed || isPlaying || isUnavailable) return;
    listenersArmed = true;
    UNLOCK_EVENTS.forEach((evt) => {
      document.addEventListener(evt, onUserGesture, { capture: true, passive: true });
    });
  }

  function onUserGesture() {
    if (isPlaying || isUnavailable) {
      disarmListeners();
      return;
    }
    attemptPlay();
  }

  function ensureAudio() {
    if (audio || isUnavailable) return audio;

    audio = document.getElementById('bg-music');
    if (!audio) {
      audio = new Audio(FALLBACK_SRC);
      audio.preload = 'auto';
      audio.setAttribute('playsinline', '');
      document.body.appendChild(audio);
    }

    audio.loop = true;
    audio.muted = false;
    audio.volume = MOBILE_AUDIBLE_VOLUME;

    audio.addEventListener('playing', () => {
      isPlaying = !audio.paused && !audio.ended;
      playInFlight = false;
      if (isPlaying) disarmListeners();
    });

    audio.addEventListener('pause', () => {
      isPlaying = false;
    });

    audio.addEventListener('ended', () => {
      isPlaying = false;
    });

    audio.addEventListener('error', () => {
      isPlaying = false;
      playInFlight = false;
      isUnavailable = true;
      disarmListeners();
    });

    return audio;
  }

  function attemptPlay() {
    if (isPlaying || isUnavailable || playInFlight) return;
    const player = ensureAudio();
    if (!player) return;

    player.muted = false;
    player.volume = MOBILE_AUDIBLE_VOLUME;

    let promise;
    try {
      playInFlight = true;
      promise = player.play();
    } catch (_) {
      playInFlight = false;
      armListeners();
      return;
    }

    if (promise && typeof promise.then === 'function') {
      promise
        .then(() => {
          playInFlight = false;
          isPlaying = !player.paused && !player.ended;
          if (isPlaying) disarmListeners();
          else armListeners();
        })
        .catch(() => {
          playInFlight = false;
          isPlaying = false;
          // Keep strong user-activation listeners armed for the next real tap/click
          if (!isUnavailable) armListeners();
        });
    } else {
      playInFlight = false;
    }
  }

  function autoStartOnUnlock() {
    if (isPlaying || isUnavailable) return;
    attemptPlay();
  }

  function init() {
    ensureAudio();
    // Arm real activation events immediately so the very first tap/pull on Android Chrome works
    armListeners();
    // Attempt immediate load autoplay for desktop/browsers that permit it
    attemptPlay();
  }

  return { init, autoStartOnUnlock };
})();
