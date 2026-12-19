/* ==========================================================================
   MUSIC MODULE — Autoplay "Jashn-e-Bahaara" Instrumental (No Toggle UI)
   Uses authorized project audio: assets/audio/Jashne Bahara Hai Instrumental.mp3
   - Attempts autoplay immediately when the website opens.
   - If the browser blocks unmuted autoplay before interaction, unlocks on
     the guest's very first tap, click, ribbon pull, or key press.
   - Never substitutes synthesized music.
   ========================================================================== */

window.WeddingMusic = (function () {
  'use strict';

  const AUDIO_SRC = 'assets/audio/Jashne%20Bahara%20Hai%20Instrumental.mp3';
  const GENTLE_VOLUME = 0.28;
  const GESTURE_EVENTS = ['pointerdown', 'touchstart', 'click', 'keydown'];

  let audio = null;
  let isPlaying = false;
  let isUnavailable = false;
  let gestureArmed = false;

  function disarmGestureListeners() {
    if (!gestureArmed) return;
    gestureArmed = false;
    GESTURE_EVENTS.forEach((evt) => {
      document.removeEventListener(evt, onFirstGesture, true);
    });
  }

  function onFirstGesture() {
    if (isPlaying || isUnavailable) {
      disarmGestureListeners();
      return;
    }
    disarmGestureListeners();
    attemptPlay();
  }

  function armGestureListeners() {
    if (gestureArmed || isPlaying || isUnavailable) return;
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
    });

    audio.addEventListener('pause', () => {
      isPlaying = false;
    });

    audio.addEventListener('ended', () => {
      isPlaying = false;
    });

    audio.addEventListener('error', () => {
      isPlaying = false;
      isUnavailable = true;
      disarmGestureListeners();
    });

    return audio;
  }

  function attemptPlay() {
    if (isPlaying || isUnavailable) return;
    const player = ensureAudio();
    if (!player) return;

    let promise;
    try {
      promise = player.play();
    } catch (_) {
      armGestureListeners();
      return;
    }

    if (promise && typeof promise.then === 'function') {
      promise
        .then(() => {
          isPlaying = !player.paused && !player.ended;
          if (isPlaying) disarmGestureListeners();
        })
        .catch(() => {
          isPlaying = false;
          if (!isUnavailable) armGestureListeners();
        });
    }
  }

  function autoStartOnUnlock() {
    if (isPlaying || isUnavailable) return;
    disarmGestureListeners();
    attemptPlay();
  }

  function init() {
    ensureAudio();
    attemptPlay();
  }

  return { init, autoStartOnUnlock };
})();
