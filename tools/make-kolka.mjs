// Generates public/img/kolka-corner.webp — delicate Bengali gold kolka (paisley) corner motif.
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'public', 'img', 'kolka-corner.webp');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="420" viewBox="0 0 520 420" fill="none">
  <g stroke="#C69B3D" stroke-linecap="round" stroke-linejoin="round">
    <!-- Outer paisley silhouette -->
    <path d="M54 270 C 44 175, 112 95, 214 92 C 296 90, 344 142, 344 210 C 344 278, 286 334, 210 338 C 145 342, 96 314, 72 288 C 122 308, 178 294, 198 256 C 218 218, 196 172, 152 164 C 110 156, 78 186, 86 226 C 92 254, 120 264, 140 250" stroke-width="2.4"/>
    <!-- Inner double contour -->
    <path d="M74 258 C 68 182, 128 114, 214 112 C 282 110, 322 154, 322 210 C 322 266, 272 314, 208 318 C 160 322, 124 308, 102 292" stroke-width="1.4" stroke-opacity="0.85"/>
    <!-- Trailing tail swirl -->
    <path d="M342 214 C 388 214, 428 192, 444 162 C 458 136, 442 108, 416 112 C 394 115, 386 138, 404 152 C 418 162, 434 152, 432 138" stroke-width="2"/>
    <path d="M334 238 C 386 244, 434 234, 464 208" stroke-width="1.4" stroke-opacity="0.75"/>
    <!-- Central floral rosette inside paisley -->
    <g transform="translate(238, 212)">
      <circle cx="0" cy="0" r="10" stroke-width="1.8" fill="#C69B3D" fill-opacity="0.16"/>
      <circle cx="0" cy="0" r="3.5" fill="#C69B3D"/>
      <path d="M0 -12 C -8 -28, -4 -44, 0 -52 C 4 -44, 8 -28, 0 -12 Z" stroke-width="1.5" fill="#C69B3D" fill-opacity="0.14"/>
      <path d="M0 12 C -8 28, -4 44, 0 52 C 4 44, 8 28, 0 12 Z" stroke-width="1.5" fill="#C69B3D" fill-opacity="0.14"/>
      <path d="M12 0 C 28 -8, 44 -4, 52 0 C 44 4, 28 8, 12 0 Z" stroke-width="1.5" fill="#C69B3D" fill-opacity="0.14"/>
      <path d="M-12 0 C -28 -8, -44 -4, -52 0 C -44 4, -28 8, -12 0 Z" stroke-width="1.5" fill="#C69B3D" fill-opacity="0.14"/>
      <path d="M9 -9 C 18 -24, 30 -32, 38 -38 C 32 -30, 24 -18, 9 -9 Z" stroke-width="1.3" fill="#C69B3D" fill-opacity="0.12"/>
      <path d="M-9 -9 C -18 -24, -30 -32, -38 -38 C -32 -30, -24 -18, -9 -9 Z" stroke-width="1.3" fill="#C69B3D" fill-opacity="0.12"/>
      <path d="M9 9 C 18 24, 30 32, 38 38 C 32 30, 24 18, 9 9 Z" stroke-width="1.3" fill="#C69B3D" fill-opacity="0.12"/>
      <path d="M-9 9 C -18 24, -30 32, -38 38 C -32 30, -24 18, -9 9 Z" stroke-width="1.3" fill="#C69B3D" fill-opacity="0.12"/>
    </g>
    <!-- Delicate outer leaf petals & dots -->
    <path d="M126 112 C 122 92, 134 74, 150 76 C 148 92, 138 106, 126 112 Z" stroke-width="1.4" fill="#C69B3D" fill-opacity="0.12"/>
    <path d="M174 94 C 176 72, 192 58, 206 66 C 198 80, 186 90, 174 94 Z" stroke-width="1.4" fill="#C69B3D" fill-opacity="0.12"/>
    <path d="M228 90 C 236 68, 254 60, 266 72 C 254 84, 240 90, 228 90 Z" stroke-width="1.4" fill="#C69B3D" fill-opacity="0.12"/>
    <path d="M278 104 C 292 86, 312 84, 320 98 C 306 106, 290 108, 278 104 Z" stroke-width="1.4" fill="#C69B3D" fill-opacity="0.12"/>
    <circle cx="98" cy="138" r="2.5" fill="#C69B3D"/>
    <circle cx="364" cy="144" r="2.5" fill="#C69B3D"/>
    <circle cx="382" cy="192" r="2" fill="#C69B3D"/>
    <circle cx="348" cy="274" r="2.5" fill="#C69B3D"/>
    <circle cx="312" cy="314" r="2.2" fill="#C69B3D"/>
    <circle cx="256" cy="348" r="2.5" fill="#C69B3D"/>
    <circle cx="176" cy="350" r="2.2" fill="#C69B3D"/>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).webp({ quality: 88, alphaQuality: 90 }).toFile(OUT);
console.log('[OK]', OUT);
