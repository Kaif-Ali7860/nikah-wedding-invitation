# Premium Islamic Nikah Invitation Website

A luxurious, interactive, responsive Islamic **Nikah** invitation website created from the **bride’s family side** (**MOHAMMAD Family, Visakhapatnam**) celebrating the Nikah of **Mohammad Farhath Naaz** (*Daughter of Mohammad Ali Pasha & Haseena Sultana*) and **Mohammad Nooruddin Shakhadari** (*Son of Mr. Saleha (Aabid) & Mrs. Safia Khanam*).

Built strictly with **pure HTML5, CSS3, and Vanilla JavaScript (ES6+)** — zero frameworks, zero npm, zero build steps.

## Colour Palette

- **Maroon:** `#70283F` — opening curtains, key headings, Nikah ceremony showcase, blessing & footer bands.
- **Garden Dusk:** `#879584` — botanical accents and family framing.
- **Coastal Linen:** `#E8DCC8` — warm linen background and card surfaces.
- **Champagne Gold:** `#C6A46A` — silk ribbon, fine borders, and ornamental vector details.
- **Deep Emerald:** `#174D3E` — high-contrast readable text and venue sanctuary.
- **Warm Ivory:** `#FFF9EF` — light inner panels and text on dark maroon/emerald bands.

## Nikah Schedule

- **Nikah Ceremony** — Sunday, 17 January 2027 · 11:00 AM IST onwards  
  Theme: Rich maroon, warm ivory, champagne gold & Islamic geometric patterns.

**Venue:**  
Maruthi Inn Function Hall,  
Near Goshala Junction, Main Road,  
Simhachalam – 530028, Visakhapatnam.

## Key Features

- **Interactive Draggable Ribbon & 3D Gatefold Doors (`js/ribbon.js`)**: Pull down the champagne-gold silk ribbon seal on rich maroon velvet doors (HTML5 Pointer Events) — or tap/click or press `Enter` — to trigger a golden particle burst and CSS 3D reveal.
- **WhatsApp Preview & Social Sharing**: Open Graph & Twitter Card (`summary_large_image`) metadata pointing to `https://iamkaif.in/` and `assets/images/wedding-share.png` (`1200×630`), a vertical Instagram Story card at `assets/images/wedding-story.png` (`1080×1920`), **Share on WhatsApp**, **Share invitation** (Web Share API with Copy Link fallback using the public URL), and **Save Instagram Story Card**.
- **Live Countdown & Calendar Invite (`js/countdown.js`)**: Live Days/Hours/Minutes/Seconds timer targeting **Sunday, 17 January 2027 at 11:00 AM IST** (`Asia/Kolkata`) formatted with `Intl.DateTimeFormat`, plus instant `.ics` calendar download (`nikah-farhath-nooruddin-2027.ics`).
- **Multilingual Experience (`js/translations.js`)**: Switch between **English (`EN`)**, **Urdu (`اردو` — full RTL layout)**, and **Telugu (`తెలుగు`)**.
- **Ambient Soundscape (`js/music.js`)**: Built-in serene Web Audio API harmonic soundscape with animated equalizer toggle (also supports placing your own `assets/audio/nasheed.mp3`).
- **Downloadable Keepsake Card & Print-to-PDF (`js/pdf.js`)**: Generates a high-resolution `1200×1680` PNG keepsake card on HTML5 `<canvas>` (zero libraries) plus a clean `@media print` layout.
- **Venue & Duas Wall (`js/script.js`)**: Copy address, lazy-loaded Google Maps embed, `IntersectionObserver` scroll reveals, desktop 3D pointer tilt, ambient gold particles, and a private `localStorage`-backed Duas & Blessings wall.

## Folder Structure

```text
islamic-wedding-invitation/
├── index.html
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── script.js
│   ├── ribbon.js
│   ├── countdown.js
│   ├── music.js
│   ├── translations.js
│   └── pdf.js
├── assets/
│   ├── images/
│   │   ├── wedding-share.png   # 1200×630 Open Graph / WhatsApp preview
│   │   └── wedding-story.png   # 1080×1920 Instagram Story card
│   ├── illustrations/
│   │   ├── crescent-stars.svg
│   │   ├── divider.svg
│   │   ├── floral-corner.svg
│   │   ├── geometric-pattern.svg
│   │   ├── geometric-pattern-dark.svg
│   │   ├── islamic-arch.svg
│   │   ├── lantern.svg
│   │   └── nikah-vector.svg
│   ├── audio/
│   │   └── README.txt
│   ├── icons/
│   │   └── favicon.svg
│   └── fonts/
│       └── README.txt
└── README.md
```

## How to Verify the WhatsApp Preview After Deployment

1. Deploy the folder so both `https://iamkaif.in/` and `https://iamkaif.in/assets/images/wedding-share.png` are publicly reachable over HTTPS (`200 OK`).
2. Paste `https://iamkaif.in/` into the **Meta Sharing Debugger** (`https://developers.facebook.com/tools/debug/`) and click **Scrape Again**.
3. Send `https://iamkaif.in/` in a WhatsApp chat with yourself (do not test with `file://` or a localhost address).
4. *Caching note:* Social platforms cache previews. If an older preview appears after redeploying, re-scrape via Meta’s debugger or test with `?v=2`.
