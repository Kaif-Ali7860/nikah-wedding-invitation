/* ==========================================================================
   MAIN ORCHESTRATION SCRIPT
   Scroll Reveals, Ambient Particles, 3D Tilt, Venue Map, Share & Duas Wall
   Pure Vanilla JS (ES6+)
   ========================================================================== */

window.WeddingUI = (function () {
  'use strict';

  const PUBLIC_INVITE_URL = 'https://iamkaif.in/';
  const SHARE_TITLE = 'Mohammad Farhath Naaz & Mohammad Nooruddin Shakhadari | Nikah Invitation';
  const SHARE_TEXT = 'The Mohammad family of Visakhapatnam invites you to celebrate the Nikah of Mohammad Farhath Naaz (Daughter of Mohammad Ali Pasha & Haseena Sultana) & Mohammad Nooruddin Shakhadari (Son of Mr. Saleha (Aabid) & Mrs. Safia Khanam) on Sunday, 17 January 2027 at 11:00 AM IST at Maruthi Inn Function Hall, Simhachalam, Visakhapatnam – 530028.';
  const VENUE_COPY_TEXT = 'Maruthi Inn Function Hall, Near Goshala Junction, Main Road, Simhachalam – 530028, Visakhapatnam, Andhra Pradesh';
  const STORAGE_DUAS_KEY = 'wedding_duas_ns_fn_2027';

  const DEFAULT_DUAS = [
    {
      name: 'Traditional Islamic Dua',
      message: 'Barakallahu lakuma wa baraka ‘alaykuma wa jama‘a baynakuma fi khayr — May Allah bless you both and unite you in goodness.',
      time: 'Blessing'
    },
    {
      name: 'With Warm Prayers',
      message: 'May Almighty Allah grant the bride and groom a lifetime of serenity, mutual respect, abundant barakah, and eternal companionship. Ameen.',
      time: 'Blessing'
    }
  ];

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3000);
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* ---------------------------------------------------------
     1. Scroll Reveal with Intersection Observer API
     --------------------------------------------------------- */
  function initScrollReveals() {
    const items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));

    // Reveal hero elements & trigger the sequential couple name shimmer ONCE on open
    let namesAnimated = false;
    function revealCoupleNamesOnce() {
      if (namesAnimated) return;
      namesAnimated = true;
      const block = document.getElementById('couple-names-block');
      if (block) block.classList.add('is-revealed');
    }

    // Wait until the 3D gatefold doors visibly clear before starting the sequential reveal
    document.addEventListener('wedding:opened', () => {
      document.querySelectorAll('#hero .reveal-item').forEach((el) => {
        el.classList.add('is-visible');
      });
      setTimeout(revealCoupleNamesOnce, 620);
    });

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealCoupleNamesOnce();
    }
  }

  /* ---------------------------------------------------------
     2. Active Nav Scroll Spy
     --------------------------------------------------------- */
  function initScrollSpy() {
    const navLinks = document.querySelectorAll('.header-nav .nav-link');
    const sections = ['blessing', 'countdown', 'events', 'venue', 'duas']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!navLinks.length || !sections.length || !('IntersectionObserver' in window)) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((sec) => spy.observe(sec));
  }

  /* ---------------------------------------------------------
     3. Subtle Ambient Golden Dust Particles
     --------------------------------------------------------- */
  function initParticles() {
    const canvas = document.getElementById('ambient-particles');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dots = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createDots() {
      const count = Math.min(48, Math.max(24, Math.floor(window.innerWidth / 28)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.8 + Math.random() * 3.4,
        vy: -(0.22 + Math.random() * 0.38),
        vx: (Math.random() - 0.5) * 0.14,
        alpha: 0.35 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        sway: 0.25 + Math.random() * 0.45
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      dots.forEach((d) => {
        d.phase += 0.018;
        d.x += d.vx + Math.sin(d.phase) * d.sway * 0.35;
        d.y += d.vy;

        if (d.y < -16) {
          d.y = height + 16;
          d.x = Math.random() * width;
        }
        if (d.x < -16) d.x = width + 16;
        if (d.x > width + 16) d.x = -16;

        const twinkle = d.alpha * (0.62 + 0.38 * Math.sin(d.phase));
        const glow = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 2.2);
        glow.addColorStop(0, `rgba(244, 224, 168, ${Math.min(0.9, twinkle * 1.15).toFixed(3)})`);
        glow.addColorStop(0.45, `rgba(198, 164, 106, ${twinkle.toFixed(3)})`);
        glow.addColorStop(1, 'rgba(198, 164, 106, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }

    resize();
    createDots();
    window.addEventListener('resize', () => {
      resize();
      createDots();
    }, { passive: true });
    draw();
  }

  /* ---------------------------------------------------------
     4. Subtle 3D Tilt on Event Cards (Desktop Pointer Only)
     --------------------------------------------------------- */
  function initTiltCards() {
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        if (window.innerWidth <= 1024) return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `rotateX(${(-py * 3.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------
     5. Venue Actions: Copy Address, Share & Lazy Google Map
     --------------------------------------------------------- */
  function copyText(text, toastKey) {
    const done = () => {
      const msg = window.WeddingTranslations ? window.WeddingTranslations.get(toastKey) : 'Copied!';
      showToast(msg);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      cb();
    } catch (_) {
      /* ignore */
    }
    ta.remove();
  }

  function initVenueActions() {
    const copyBtn = document.getElementById('copy-address-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => copyText(VENUE_COPY_TEXT, 'toastAddressCopied'));
    }

    document.querySelectorAll('[data-share-invite]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const shareData = {
          title: SHARE_TITLE,
          text: SHARE_TEXT,
          url: PUBLIC_INVITE_URL
        };

        if (navigator.share) {
          try {
            await navigator.share(shareData);
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') return;
          }
        }
        copyText(PUBLIC_INVITE_URL, 'toastLinkCopied');
      });
    });

    const storyBtn = document.getElementById('save-story-btn');
    if (storyBtn) {
      storyBtn.addEventListener('click', () => {
        const msg = window.WeddingTranslations
          ? window.WeddingTranslations.get('toastStorySaved')
          : 'Instagram Story card saved';
        showToast(msg);
      });
    }

    const loadMapBtn = document.getElementById('load-map-btn');
    const mapContainer = document.getElementById('map-container');
    if (loadMapBtn && mapContainer) {
      loadMapBtn.addEventListener('click', () => {
        const iframe = document.createElement('iframe');
        iframe.className = 'map-iframe';
        iframe.loading = 'lazy';
        iframe.referrerPolicy = 'no-referrer-when-downgrade';
        iframe.title = 'Maruthi Inn Function Hall Location Map';
        iframe.src = 'https://www.google.com/maps?q=Maruthi+Inn+Function+Hall+Near+Goshala+Junction+Simhachalam+530028&output=embed';
        mapContainer.innerHTML = '';
        mapContainer.appendChild(iframe);
      });
    }
  }

  /* ---------------------------------------------------------
     6. Duas & Blessings Wall (localStorage backed)
     --------------------------------------------------------- */
  function readUserDuas() {
    try {
      const raw = localStorage.getItem(STORAGE_DUAS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveUserDuas(entries) {
    try {
      localStorage.setItem(STORAGE_DUAS_KEY, JSON.stringify(entries.slice(0, 20)));
    } catch (_) {
      /* ignore */
    }
  }

  function renderDuas() {
    const listEl = document.getElementById('duas-list');
    if (!listEl) return;

    const all = [...readUserDuas(), ...DEFAULT_DUAS];
    listEl.innerHTML = all
      .map(
        (entry) => `
        <article class="dua-card">
          <p class="dua-card-message">“${escapeHtml(entry.message)}”</p>
          <p class="dua-card-author">
            ${escapeHtml(entry.name)}
            <span class="dua-card-time">· ${escapeHtml(entry.time)}</span>
          </p>
        </article>`
      )
      .join('');
  }

  function initDuasWall() {
    const form = document.getElementById('dua-form');
    const nameInput = document.getElementById('guest-name');
    const msgInput = document.getElementById('guest-message');

    document.querySelectorAll('.dua-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (msgInput) {
          msgInput.value = chip.getAttribute('data-dua-preset') || '';
          msgInput.focus();
        }
      });
    });

    if (form && nameInput && msgInput) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = nameInput.value.trim();
        const message = msgInput.value.trim();
        if (!name || !message) {
          (name ? msgInput : nameInput).focus();
          return;
        }

        const timeLabel = new Intl.DateTimeFormat(
          window.WeddingTranslations ? window.WeddingTranslations.getLocale() : 'en-IN',
          { day: 'numeric', month: 'short' }
        ).format(new Date());

        const existing = readUserDuas();
        existing.unshift({ name, message, time: timeLabel });
        saveUserDuas(existing);

        form.reset();
        renderDuas();

        const msg = window.WeddingTranslations
          ? window.WeddingTranslations.get('toastDuaAdded')
          : 'Your blessing has been added';
        showToast(msg);
      });
    }

    renderDuas();
  }

  /* ---------------------------------------------------------
     Initialize All Modules
     --------------------------------------------------------- */
  function init() {
    if (window.WeddingTranslations) window.WeddingTranslations.init();
    if (window.WeddingMusic) window.WeddingMusic.init();
    if (window.WeddingCountdown) window.WeddingCountdown.init();
    if (window.WeddingRibbon) window.WeddingRibbon.init();
    if (window.WeddingCard) window.WeddingCard.init();

    initScrollReveals();
    initScrollSpy();
    initParticles();
    initTiltCards();
    initVenueActions();
    initDuasWall();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return { showToast };
})();
