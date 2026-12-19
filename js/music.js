/* ==========================================================================
   MUSIC MODULE — Ambient Islamic-Inspired Web Audio Soundscape
   Zero External Audio Dependencies + Optional assets/audio/nasheed.mp3
   ========================================================================== */

window.WeddingMusic = (function () {
  'use strict';

  const USE_LOCAL_AUDIO = false;
  const LOCAL_AUDIO_SRC = 'assets/audio/nasheed.mp3';

  let audioCtx = null;
  let masterGain = null;
  let noteTimer = null;
  let droneNodes = [];
  let htmlAudio = null;
  let isPlaying = false;
  let userMuted = false;

  // Serene D-Hijaz inspired frequencies (D3, A3, D4, Eb4, F#4, G4, A4, Bb4, D5)
  const SCALE = [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 587.33];
  const PATTERN = [0, 4, 2, 4, 1, 2, 0, 5, 4, 2, 3, 2, 0];
  let stepIndex = 0;

  function getToggleBtn() {
    return document.getElementById('music-toggle');
  }

  function updateUI() {
    const btn = getToggleBtn();
    if (!btn) return;
    btn.classList.toggle('is-playing', isPlaying);
    btn.setAttribute('aria-pressed', String(isPlaying));
  }

  function createSynthContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
    }
    return true;
  }

  function startDrone() {
    if (!audioCtx || droneNodes.length) return;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, audioCtx.currentTime);
    filter.connect(masterGain);

    [146.83, 220.0].forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(idx === 0 ? 0.08 : 0.03, audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      droneNodes.push({ osc, gain });
    });
  }

  function stopDrone() {
    droneNodes.forEach(({ osc }) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (_) {
        /* ignore */
      }
    });
    droneNodes = [];
  }

  function playGentlePluck() {
    if (!audioCtx || !masterGain || !isPlaying) return;

    const freq = SCALE[PATTERN[stepIndex % PATTERN.length]];
    stepIndex += 1;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const harm = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    harm.type = 'triangle';
    harm.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now);
    filter.frequency.exponentialRampToValueAtTime(340, now + 2.8);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.09, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);

    const harmGain = audioCtx.createGain();
    harmGain.gain.setValueAtTime(0.025, now);

    osc.connect(filter);
    harm.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);
    env.connect(masterGain);

    osc.start(now);
    harm.start(now);
    osc.stop(now + 3.2);
    harm.stop(now + 3.2);
  }

  function startSynth() {
    if (!createSynthContext()) return;
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }

    isPlaying = true;
    startDrone();

    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(0.32, now + 1.8);

    if (noteTimer) clearInterval(noteTimer);
    playGentlePluck();
    noteTimer = setInterval(playGentlePluck, 2650);
    updateUI();
  }

  function stopSynth() {
    isPlaying = false;
    if (noteTimer) {
      clearInterval(noteTimer);
      noteTimer = null;
    }

    if (audioCtx && masterGain) {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
      setTimeout(() => {
        if (!isPlaying) stopDrone();
      }, 500);
    }
    updateUI();
  }

  function start() {
    if (isPlaying) return;

    if (USE_LOCAL_AUDIO) {
      if (!htmlAudio) {
        htmlAudio = new Audio(LOCAL_AUDIO_SRC);
        htmlAudio.loop = true;
        htmlAudio.volume = 0.45;
      }
      htmlAudio.play()
        .then(() => {
          isPlaying = true;
          updateUI();
        })
        .catch(() => {
          startSynth();
        });
      return;
    }

    startSynth();
  }

  function stop() {
    if (htmlAudio) {
      htmlAudio.pause();
    }
    stopSynth();
  }

  function toggle() {
    if (isPlaying) {
      userMuted = true;
      stop();
    } else {
      userMuted = false;
      start();
    }
  }

  function autoStartOnUnlock() {
    if (!userMuted && !isPlaying) {
      start();
    }
  }

  function init() {
    const btn = getToggleBtn();
    if (btn) {
      btn.addEventListener('click', toggle);
    }
    updateUI();
  }

  return { init, start, stop, toggle, autoStartOnUnlock };
})();
