/* ==========================================================================
   PDF & KEEPSAKE CARD MODULE
   Pure Vanilla JS — Zero External Libraries
   Generates a high-resolution 1200x1680 PNG keepsake card via HTML5 Canvas
   AND triggers print-optimized Save as PDF via window.print()
   ========================================================================== */

window.WeddingCard = (function () {
  'use strict';

  function drawEightPointStar(ctx, cx, cy, outerR, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 2; i += 1) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 4);
      ctx.strokeRect(-outerR, -outerR, outerR * 2, outerR * 2);
      ctx.restore();
    }
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, outerR * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawDivider(ctx, cx, y, halfWidth) {
    const grad = ctx.createLinearGradient(cx - halfWidth, y, cx + halfWidth, y);
    grad.addColorStop(0, 'rgba(198, 164, 106, 0)');
    grad.addColorStop(0.35, '#C6A46A');
    grad.addColorStop(0.65, '#C6A46A');
    grad.addColorStop(1, 'rgba(198, 164, 106, 0)');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - halfWidth, y);
    ctx.lineTo(cx - 34, y);
    ctx.moveTo(cx + 34, y);
    ctx.lineTo(cx + halfWidth, y);
    ctx.stroke();

    drawEightPointStar(ctx, cx, y, 10, '#C6A46A');
  }

  function drawCrescent(ctx, cx, cy, r) {
    ctx.save();
    ctx.fillStyle = '#70283F';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFF9EF';
    ctx.beginPath();
    ctx.arc(cx + r * 0.34, cy - r * 0.14, r * 0.84, 0, Math.PI * 2);
    ctx.fill();

    // Small star beside crescent
    ctx.fillStyle = '#C6A46A';
    ctx.translate(cx + r * 0.65, cy - r * 0.38);
    ctx.beginPath();
    for (let i = 0; i < 8; i += 1) {
      const ang = (Math.PI * i) / 4;
      const rad = i % 2 === 0 ? 10 : 4;
      if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPointedArch(ctx, x, y, w, h, strokeColor, lineWidth) {
    const cx = x + w / 2;
    const springY = y + h * 0.24;
    ctx.save();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, springY);
    ctx.quadraticCurveTo(x, y + h * 0.08, cx - w * 0.12, y + h * 0.045);
    ctx.quadraticCurveTo(cx - w * 0.02, y + h * 0.02, cx, y);
    ctx.quadraticCurveTo(cx + w * 0.02, y + h * 0.02, cx + w * 0.12, y + h * 0.045);
    ctx.quadraticCurveTo(x + w, y + h * 0.08, x + w, springY);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  async function renderAndDownloadPng() {
    const canvas = document.getElementById('keepsake-canvas');
    if (!canvas) return;

    // Wait for Google Fonts to be ready if supported
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch (_) {
        /* fallback gracefully */
      }
    }

    const W = 1200;
    const H = 1680;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const cx = W / 2;

    // Outer Rich Maroon Frame
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#84314B');
    bgGrad.addColorStop(0.5, '#70283F');
    bgGrad.addColorStop(1, '#4A1727');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle geometric lattice in maroon margin
    ctx.strokeStyle = 'rgba(198, 164, 106, 0.2)';
    ctx.lineWidth = 1;
    for (let gx = 40; gx < W; gx += 80) {
      for (let gy = 40; gy < H; gy += 80) {
        ctx.strokeRect(gx - 18, gy - 18, 36, 36);
      }
    }

    // Coastal Linen & Warm Ivory Inner Card
    const pad = 64;
    const cardGrad = ctx.createLinearGradient(0, pad, 0, H - pad);
    cardGrad.addColorStop(0, '#FFF9EF');
    cardGrad.addColorStop(0.65, '#F0E5D3');
    cardGrad.addColorStop(1, '#E8DCC8');
    ctx.fillStyle = cardGrad;
    ctx.fillRect(pad, pad, W - pad * 2, H - pad * 2);

    // Double gold border frame
    ctx.strokeStyle = '#C6A46A';
    ctx.lineWidth = 4;
    ctx.strokeRect(pad + 18, pad + 18, W - (pad + 18) * 2, H - (pad + 18) * 2);

    drawPointedArch(ctx, pad + 54, pad + 52, W - (pad + 54) * 2, H - (pad + 52) * 2, '#C6A46A', 2.4);
    drawPointedArch(ctx, pad + 72, pad + 76, W - (pad + 72) * 2, H - (pad + 72) * 2, 'rgba(112, 40, 63, 0.35)', 1.2);

    // Crescent Crest
    drawCrescent(ctx, cx, 232, 34);

    // Arabic Bismillah
    ctx.textAlign = 'center';
    ctx.fillStyle = '#70283F';
    ctx.font = '400 54px "Amiri", "Scheherazade New", serif';
    ctx.fillText('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', cx, 348);

    ctx.fillStyle = '#3F4A43';
    ctx.font = 'italic 24px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('In the name of Allah, the Most Gracious, the Most Merciful', cx, 402);

    drawDivider(ctx, cx, 452, 290);

    // Host Lead (Bride's Family Perspective)
    ctx.fillStyle = '#174D3E';
    ctx.font = '600 22px "Cinzel", Georgia, serif';
    ctx.fillText('THE MOHAMMAD FAMILY · VISAKHAPATNAM', cx, 520);

    ctx.fillStyle = '#1F2622';
    ctx.font = '400 28px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('cordially invites you and your family to celebrate the wedding of', cx, 570);

    // Bride
    ctx.fillStyle = '#174D3E';
    ctx.font = '600 18px "Cinzel", Georgia, serif';
    ctx.fillText('BRIDE', cx, 646);

    ctx.fillStyle = '#70283F';
    ctx.font = '700 44px "Cinzel", "Cormorant Garamond", Georgia, serif';
    ctx.fillText('MOHAMMAD FARHATH NAAZ', cx, 704);

    ctx.fillStyle = '#546058';
    ctx.font = 'italic 23px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Daughter of Mohammad Ali Pasha & Haseena Sultana', cx, 748);

    // Ampersand
    ctx.fillStyle = '#174D3E';
    ctx.font = 'italic 68px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('&', cx, 822);

    // Groom
    ctx.fillStyle = '#174D3E';
    ctx.font = '600 18px "Cinzel", Georgia, serif';
    ctx.fillText('GROOM', cx, 878);

    ctx.fillStyle = '#70283F';
    ctx.font = '700 44px "Cinzel", "Cormorant Garamond", Georgia, serif';
    ctx.fillText('MOHAMMAD NOORUDDIN', cx, 934);
    ctx.fillText('SHAKHADARI', cx, 984);

    ctx.fillStyle = '#546058';
    ctx.font = 'italic 23px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Son of Mr. Saleha (Aabid) & Mrs. Safia Khanam', cx, 1026);

    drawDivider(ctx, cx, 1074, 300);

    // Solo Nikah Ceremony Details
    ctx.fillStyle = '#70283F';
    ctx.font = '700 28px "Cinzel", Georgia, serif';
    ctx.fillText('NIKAH CEREMONY', cx, 1152);

    ctx.fillStyle = '#1F2622';
    ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Sunday, 17 January 2027', cx, 1204);

    ctx.fillStyle = '#174D3E';
    ctx.font = '600 28px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('11:00 AM IST onwards', cx, 1244);

    ctx.fillStyle = '#546058';
    ctx.font = 'italic 23px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('InshaAllah, followed by your heartfelt duas', cx, 1292);

    drawDivider(ctx, cx, 1352, 240);

    // Venue
    ctx.fillStyle = '#174D3E';
    ctx.font = '700 28px "Cinzel", Georgia, serif';
    ctx.fillText('MARUTHI INN FUNCTION HALL', cx, 1424);

    ctx.fillStyle = '#3F4A43';
    ctx.font = '400 25px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Near Goshala Junction, Main Road, Simhachalam – 530028', cx, 1466);

    ctx.fillStyle = '#70283F';
    ctx.font = '600 20px "Cinzel", Georgia, serif';
    ctx.fillText('IAMKAIF.IN', cx, 1532);

    // Download PNG
    const link = document.createElement('a');
    link.download = 'wedding-invitation-farhath-nooruddin.png';
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();

    if (window.WeddingUI && window.WeddingUI.showToast) {
      const msg = window.WeddingTranslations
        ? window.WeddingTranslations.get('toastCardSaved')
        : 'Keepsake PNG card downloaded';
      window.WeddingUI.showToast(msg);
    }
  }

  function printPdf() {
    // Ensure curtain is out of the way when printing from header shortcut
    if (window.WeddingRibbon && document.body.classList.contains('curtain-locked')) {
      window.WeddingRibbon.openInvitation();
    }
    window.print();
  }

  function init() {
    const pngBtn = document.getElementById('download-png-btn');
    const pdfBtn = document.getElementById('print-pdf-btn');
    const headerCardBtn = document.getElementById('header-card-btn');

    if (pngBtn) pngBtn.addEventListener('click', renderAndDownloadPng);
    if (pdfBtn) pdfBtn.addEventListener('click', printPdf);
    if (headerCardBtn) {
      headerCardBtn.addEventListener('click', () => {
        const target = document.getElementById('keepsake');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }

  return { init, renderAndDownloadPng, printPdf };
})();
