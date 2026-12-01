// Generates public/og-banner.jpg (1200x630, baseline JPEG: WhatsApp can skip progressive ones) for WhatsApp / Open Graph link previews.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const IMG = path.join(ROOT, 'public', 'img');
const OUT = path.join(ROOT, 'public', 'og-banner.jpg');

const W = 1200;
const H = 630;

// Left portrait card dimensions
const CARD_X = 52;
const CARD_Y = 48;
const CARD_W = 440;
const CARD_H = 534;

// 1. Background: deep maroon radial gradient + subtle gold frame + right-side copy
const bgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="bg" cx="62%" cy="45%" r="72%">
      <stop offset="0%" stop-color="#8F141C"/>
      <stop offset="55%" stop-color="#5B0C12"/>
      <stop offset="100%" stop-color="#350508"/>
    </radialGradient>
    <linearGradient id="goldLine" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#B88A2C" stop-opacity="0"/>
      <stop offset="50%" stop-color="#F6DE9C" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#B88A2C" stop-opacity="0"/>
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#1A0204" flood-opacity="0.6"/>
    </filter>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>

  <!-- Outer & inner gold invitation border -->
  <rect x="20" y="20" width="${W - 40}" height="${H - 40}" rx="12" fill="none" stroke="#D9B970" stroke-opacity="0.45" stroke-width="1.5"/>
  <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="8" fill="none" stroke="#F6DE9C" stroke-opacity="0.22" stroke-width="1"/>

  <!-- Portrait backing frame -->
  <rect x="${CARD_X - 6}" y="${CARD_Y - 6}" width="${CARD_W + 12}" height="${CARD_H + 12}" rx="18" fill="#2A0406" stroke="#E9C982" stroke-width="2" filter="url(#shadow)"/>

  <!-- Right column typography -->
  <g transform="translate(840, 0)" text-anchor="middle">
    <text x="0" y="106" font-family="Nirmala UI, Segoe UI, sans-serif" font-size="20" fill="#E9C982" letter-spacing="1.5">॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥</text>

    <text x="0" y="176" font-family="Nirmala UI, Segoe UI, sans-serif" font-size="52" font-weight="700" fill="#F6DE9C">শুভ বউভাত</text>

    <rect x="-150" y="202" width="300" height="1.5" fill="url(#goldLine)"/>
    <polygon points="0,196 7,203 0,210 -7,203" fill="#F6DE9C"/>

    <text x="0" y="274" font-family="Georgia, Times New Roman, serif" font-size="56" font-style="italic" font-weight="700" fill="#FFF8E7">Aditya &amp; Bimurta</text>

    <text x="0" y="324" font-family="Georgia, Times New Roman, serif" font-size="19" font-weight="600" letter-spacing="5" fill="#E9C982">WEDDING RECEPTION</text>

    <rect x="-110" y="348" width="220" height="1" fill="url(#goldLine)"/>

    <text x="0" y="402" font-family="Georgia, Times New Roman, serif" font-size="26" font-weight="600" fill="#FFF1D6">Thursday, 28 January 2027</text>
    <text x="0" y="438" font-family="Nirmala UI, Segoe UI, sans-serif" font-size="22" fill="#F2D58F">১৩ই মাঘ ১৪৩৩  •  7:00 PM onwards</text>

    <text x="0" y="496" font-family="Georgia, Times New Roman, serif" font-size="24" font-weight="600" fill="#FFF8E7">“Alo Tourism” - KMDA Park</text>
    <text x="0" y="528" font-family="Georgia, Times New Roman, serif" font-size="21" fill="#E9C982">Chandannagar, Hooghly</text>

    <text x="0" y="576" font-family="Georgia, Times New Roman, serif" font-size="16" font-style="italic" fill="#D9B970">Sri Tapan Kumar Pal &amp; Smt. Anita Pal</text>
  </g>
</svg>`;

// 2. Rounded portrait from gaatchhora.webp
const portraitMask = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD_W}" height="${CARD_H}">
    <rect x="0" y="0" width="${CARD_W}" height="${CARD_H}" rx="13" fill="#fff"/>
  </svg>`,
);

const portrait = await sharp(path.join(IMG, 'gaatchhora.webp'))
  .resize(CARD_W, CARD_H, { fit: 'cover', position: 'top' })
  .composite([{ input: portraitMask, blend: 'dest-in' }])
  .png()
  .toBuffer();

// 3. Faint gold alpona watermark behind right column
const alpona = await sharp(path.join(IMG, 'alpona-light.webp'))
  .resize(520, 520, { fit: 'contain' })
  .ensureAlpha()
  .linear([1, 1, 1, 0.08], [0, 0, 0, 0])
  .png()
  .toBuffer();

await sharp(Buffer.from(bgSvg))
  .composite([
    { input: alpona, left: 580, top: 55 },
    { input: portrait, left: CARD_X, top: CARD_Y },
  ])
  .jpeg({ quality: 84, progressive: false })
  .toFile(OUT);

const kb = Math.round(fs.statSync(OUT).size / 1024);
console.log(`[OK] ${OUT} (${W}x${H}, ${kb} KB)`);
