// Renders the PWA icons (PNG) from an in-house SVG using Playwright's Chromium.
// Usage: npm run icons
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'public/icons');
mkdirSync(out, { recursive: true });

const mark = (pad) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <radialGradient id="bg" cx="50%" cy="40%" r="70%">
      <stop offset="0" stop-color="#3a2c3d"/><stop offset="1" stop-color="#1a1410"/>
    </radialGradient>
  </defs>
  <rect width="512" height="512" rx="${pad ? 0 : 108}" fill="url(#bg)"/>
  <g transform="translate(256 256) scale(${pad ? 0.62 : 0.8}) translate(-256 -256)">
    <circle cx="214" cy="214" r="124" fill="none" stroke="#f2b45a" stroke-width="34"/>
    <circle cx="214" cy="214" r="98" fill="#f2b45a" opacity="0.08"/>
    <path d="M305 305 L432 432" stroke="#f2b45a" stroke-width="50" stroke-linecap="round"/>
    <path d="M214 284 C 130 220 144 150 186 150 C 206 150 214 170 214 176 C 214 170 222 150 242 150 C 284 150 298 220 214 284z" fill="#e58fa8"/>
  </g>
</svg>`;

const jobs = [
  { file: 'icon-192.png', size: 192, svg: mark(false) },
  { file: 'icon-512.png', size: 512, svg: mark(false) },
  { file: 'icon-maskable-512.png', size: 512, svg: mark(true) },
  { file: 'apple-touch-icon.png', size: 180, svg: mark(true) },
];

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const j of jobs) {
  await page.setViewportSize({ width: j.size, height: j.size });
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${j.svg.replace('width="512" height="512"', `width="${j.size}" height="${j.size}"`)}</body></html>`,
  );
  await page.locator('svg').screenshot({ path: resolve(out, j.file), omitBackground: true });
  console.log('wrote', 'public/icons/' + j.file);
}
await browser.close();
