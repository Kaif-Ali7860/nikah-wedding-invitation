/* ==========================================================================
   RIBBON MODULE — Interactive Draggable Gold Silk Ribbon & 3D Gatefold
   Uses HTML5 Pointer Events + CSS 3D Perspective Transforms
   ========================================================================== */

window.WeddingRibbon = (function () {
  'use strict';

  const RING_CIRCUMFERENCE = 2 * Math.PI * 61; // matches r="61" in index.html
  const UNLOCK_THRESHOLD = 110; // px drag distance to untie ribbon

  let curtainEl = null;
  let sealEl = null;
  let progressCircle = null;
  let burstLayer = null;

  let isDragging = false;
  let isUnlocked = false;
  let startX = 0;
  let startY = 0;
  let totalDragDist = 0;
  let pointerId = null;

  function setProgress(ratio) {
    const clamped = Math.max(0, Math.min(1, ratio));
    if (curtainEl) {
      curtainEl.style.setProperty('--pull-ratio', clamped.toFixed(3));
    }
    if (progressCircle) {
      const offset = RING_CIRCUMFERENCE * (1 - clamped);
      progressCircle.style.strokeDashoffset = String(offset);
    }
  }

  function spawnGoldBurst() {
    if (!burstLayer) return;
    burstLayer.innerHTML = '';

    const count = 34;
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'burst-particle';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const dist = 110 + Math.random() * 240;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist;
      const size = 4 + Math.random() * 8;
      const dur = 0.85 + Math.random() * 0.55;

      dot.style.setProperty('--tx', `${tx.toFixed(1)}px`);
      dot.style.setProperty('--ty', `${ty.toFixed(1)}px`);
      dot.style.setProperty('--sz', `${size.toFixed(1)}px`);
      dot.style.setProperty('--dur', `${dur.toFixed(2)}s`);
      burstLayer.appendChild(dot);
    }

    setTimeout(() => {
      if (burstLayer) burstLayer.innerHTML = '';
    }, 1550);
  }

  function openInvitation() {
    if (isUnlocked || !curtainEl) return;
    isUnlocked = true;

    // Start music synchronously inside this user gesture handler — BEFORE any animation delay
    if (window.WeddingMusic && window.WeddingMusic.autoStartOnUnlock) {
      window.WeddingMusic.autoStartOnUnlock();
    }

    setProgress(1);
    spawnGoldBurst();
    curtainEl.classList.add('is-opening');

    // Reveal header & unlock page scrolling smoothly mid-swing
    setTimeout(() => {
      document.body.classList.remove('curtain-locked');
      document.dispatchEvent(new CustomEvent('wedding:opened'));
    }, 450);

    setTimeout(() => {
      curtainEl.classList.add('is-dismissed');
      curtainEl.setAttribute('aria-hidden', 'true');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 1480);
  }

  function replay() {
    if (!curtainEl || !sealEl) return;
    isUnlocked = false;
    isDragging = false;
    totalDragDist = 0;

    setProgress(0);
    sealEl.style.transform = '';
    curtainEl.classList.remove('is-opening', 'is-dismissed');
    curtainEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('curtain-locked');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function onPointerDown(e) {
    if (isUnlocked) return;
    isDragging = true;
    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    totalDragDist = 0;

    sealEl.style.transition = 'none';
    try {
      sealEl.setPointerCapture(e.pointerId);
    } catch (_) {
      /* ignore if unsupported */
    }
  }

  function onPointerMove(e) {
    if (!isDragging || isUnlocked || e.pointerId !== pointerId) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    // Allow generous downward or sideways pull
    const effective = Math.max(0, Math.hypot(dx * 0.85, dy));
    totalDragDist = Math.max(totalDragDist, Math.hypot(dx, dy));

    const clampedDx = Math.max(-75, Math.min(75, dx * 0.45));
    const clampedDy = Math.max(-24, Math.min(130, dy * 0.85));
    sealEl.style.transform = `translate3d(${clampedDx}px, ${clampedDy}px, 0) scale(${1 + Math.min(0.1, effective / 900)})`;

    const ratio = effective / UNLOCK_THRESHOLD;
    setProgress(ratio);

    if (ratio >= 1) {
      isDragging = false;
      openInvitation();
    }
  }

  function onPointerUp(e) {
    if (!isDragging || e.pointerId !== pointerId) return;
    isDragging = false;

    try {
      sealEl.releasePointerCapture(e.pointerId);
    } catch (_) {
      /* ignore */
    }

    if (isUnlocked) return;

    // A quick tap/click (< 12px movement) also gracefully opens the invitation
    if (totalDragDist < 12) {
      openInvitation();
      return;
    }

    // Spring back gently if not pulled far enough
    sealEl.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
    sealEl.style.transform = '';
    setProgress(0);
  }

  function init() {
    curtainEl = document.getElementById('invitation-curtain');
    sealEl = document.getElementById('ribbon-seal');
    progressCircle = document.getElementById('seal-progress-circle');
    burstLayer = document.getElementById('curtain-burst');

    if (!curtainEl || !sealEl) return;

    if (progressCircle) {
      progressCircle.style.strokeDasharray = String(RING_CIRCUMFERENCE);
      progressCircle.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    }

    sealEl.addEventListener('pointerdown', onPointerDown);
    sealEl.addEventListener('pointermove', onPointerMove);
    sealEl.addEventListener('pointerup', onPointerUp);
    sealEl.addEventListener('pointercancel', onPointerUp);

    sealEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openInvitation();
      }
    });

    const skipBtn = document.getElementById('skip-curtain-btn');
    if (skipBtn) {
      skipBtn.addEventListener('click', openInvitation);
    }

    const replayBtn = document.getElementById('replay-ribbon-btn');
    if (replayBtn) {
      replayBtn.addEventListener('click', replay);
    }
  }

  return { init, openInvitation, replay };
})();
