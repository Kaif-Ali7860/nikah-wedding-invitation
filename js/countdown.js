/* ==========================================================================
   COUNTDOWN & CALENDAR (.ICS) MODULE — NIKAH CEREMONY ONLY
   Uses Intl.DateTimeFormat and JavaScript Date (Asia/Kolkata +05:30)
   Pure Vanilla JS (ES6+)
   ========================================================================== */

window.WeddingCountdown = (function () {
  'use strict';

  const VENUE_FULL = 'Maruthi Inn Function Hall, Near Goshala Junction, Main Road, Simhachalam – 530028, Visakhapatnam';

  const NIKAH = {
    id: 'nikah',
    titleKey: 'nikahTitle',
    titleFallback: 'Nikah Ceremony',
    isoStart: '2027-01-17T11:00:00+05:30',
    isoEnd: '2027-01-17T15:00:00+05:30',
    icsStart: '20270117T053000Z',
    icsEnd: '20270117T093000Z',
    description: 'Nikah Ceremony of Mohammad Farhath Naaz (Daughter of Mohammad Ali Pasha & Haseena Sultana) & Mohammad Nooruddin Shakhadari (Son of Mr. Saleha (Aabid) & Mrs. Safia Khanam) — Hosted by the MOHAMMAD Family, Visakhapatnam.'
  };

  let timerId = null;
  let lastValues = { d: '', h: '', m: '', s: '' };

  function pad(num) {
    return String(Math.max(0, Math.floor(num))).padStart(2, '0');
  }

  function animateDigit(el, nextValue, cacheKey) {
    if (!el || lastValues[cacheKey] === nextValue) return;
    el.textContent = nextValue;
    el.classList.remove('is-ticking');
    void el.offsetWidth;
    el.classList.add('is-ticking');
    lastValues[cacheKey] = nextValue;
  }

  function formatEventDate(isoString) {
    const locale = window.WeddingTranslations ? window.WeddingTranslations.getLocale() : 'en-IN';
    const dt = new Date(isoString);
    try {
      const dateFmt = new Intl.DateTimeFormat(locale, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Kolkata'
      });
      const timeFmt = new Intl.DateTimeFormat(locale, {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kolkata'
      });
      return `${dateFmt.format(dt)} · ${timeFmt.format(dt)} IST`;
    } catch (_) {
      return dt.toLocaleString();
    }
  }

  function renderHeader() {
    const titleEl = document.getElementById('countdown-target-label');
    const dateEl = document.getElementById('countdown-formatted-date');
    if (titleEl) {
      titleEl.textContent = window.WeddingTranslations
        ? window.WeddingTranslations.get(NIKAH.titleKey)
        : NIKAH.titleFallback;
    }
    if (dateEl) {
      dateEl.textContent = formatEventDate(NIKAH.isoStart);
    }
  }

  function tick() {
    const target = new Date(NIKAH.isoStart).getTime();
    const end = new Date(NIKAH.isoEnd).getTime();
    const now = Date.now();

    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minEl = document.getElementById('cd-minutes');
    const secEl = document.getElementById('cd-seconds');
    const msgEl = document.getElementById('countdown-status-msg');

    let diff = target - now;

    if (diff <= 0) {
      animateDigit(daysEl, '00', 'd');
      animateDigit(hoursEl, '00', 'h');
      animateDigit(minEl, '00', 'm');
      animateDigit(secEl, '00', 's');

      if (msgEl) {
        msgEl.hidden = false;
        const t = window.WeddingTranslations ? window.WeddingTranslations.get : (k) => k;
        msgEl.textContent = now <= end ? t('countdownStarted') : t('countdownPassed');
      }
      return;
    }

    if (msgEl) msgEl.hidden = true;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * 1000 * 60 * 60 * 24;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * 1000 * 60 * 60;
    const minutes = Math.floor(diff / (1000 * 60));
    diff -= minutes * 1000 * 60;
    const seconds = Math.floor(diff / 1000);

    animateDigit(daysEl, String(days).padStart(2, '0'), 'd');
    animateDigit(hoursEl, pad(hours), 'h');
    animateDigit(minEl, pad(minutes), 'm');
    animateDigit(secEl, pad(seconds), 's');
  }

  function escapeIcs(str) {
    return String(str).replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
  }

  function buildNikahIcs() {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//MOHAMMAD Family//Nikah Invitation 2027//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:nikah-fn-ns-2027@mohammadfamily',
      `DTSTAMP:${stamp}`,
      `DTSTART:${NIKAH.icsStart}`,
      `DTEND:${NIKAH.icsEnd}`,
      `SUMMARY:${escapeIcs('Nikah Ceremony — Farhath Naaz & Nooruddin Shakhadari')}`,
      `LOCATION:${escapeIcs(VENUE_FULL)}`,
      `DESCRIPTION:${escapeIcs(NIKAH.description)}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
  }

  function downloadNikahIcs() {
    const blob = new Blob([buildNikahIcs()], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nikah-farhath-nooruddin-2027.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    if (window.WeddingUI && window.WeddingUI.showToast) {
      const msg = window.WeddingTranslations
        ? window.WeddingTranslations.get('toastCalendarSaved')
        : 'Calendar invite downloaded';
      window.WeddingUI.showToast(msg);
    }
  }

  function init() {
    document.querySelectorAll('[data-add-ics]').forEach((btn) => {
      btn.addEventListener('click', downloadNikahIcs);
    });

    const mainCalBtn = document.getElementById('download-all-ics');
    if (mainCalBtn) {
      mainCalBtn.addEventListener('click', downloadNikahIcs);
    }

    document.addEventListener('wedding:langchange', renderHeader);

    renderHeader();
    tick();
    if (timerId) clearInterval(timerId);
    timerId = setInterval(tick, 1000);
  }

  return { init, downloadNikahIcs };
})();
