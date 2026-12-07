// UX screenshots of key screens for a case at phone and laptop sizes.
// Usage: node qa/shots.mjs <caseId> [baseUrl]   (serve dist first, e.g. npx vite preview --port 4318)
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const caseId = process.argv[2] || 'lantern-night';
const base = process.argv[3] || 'http://localhost:4318/';
const sizes = [
  { name: 'm', width: 390, height: 844, mobile: true },
  { name: 'd', width: 1280, height: 800, mobile: false },
];
mkdirSync('qa/shots', { recursive: true });
const b = await chromium.launch();
for (const s of sizes) {
  const ctx = await b.newContext({ viewport: { width: s.width, height: s.height }, isMobile: s.mobile, hasTouch: s.mobile, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  p.on('pageerror', (e) => errs.push(String(e)));
  const shot = async (n) => { await p.waitForTimeout(350); await p.screenshot({ path: `qa/shots/${caseId}-${s.name}-${n}.png` }); };
  await p.goto(base);
  await p.evaluate(() => localStorage.clear());
  await p.reload();
  await shot('01-home');
  await p.getByTestId(`case-${caseId}`).click();
  await p.getByTestId('p1').fill('Ada'); await p.getByTestId('p2').fill('Bo');
  await shot('02-home-selected');
  await p.getByTestId('start').click();
  await p.locator('[data-testid="classes-ready"], [data-testid="skip-intro"]').first().waitFor();
  if (await p.getByTestId('classes-ready').count()) {
    await shot('03-classes');
    await p.getByTestId('class-0-rogue').click(); await p.getByTestId('class-1-bard').click();
    await p.getByTestId('classes-ready').click();
  }
  await shot('04-intro');
  await p.getByTestId('skip-intro').click();
  await shot('05-cast');
  await p.getByTestId('begin').click();
  await shot('06-hub');
  for (const tab of ['places', 'evidence', 'suspects', 'notebook', 'help']) {
    const t = p.getByTestId(`tab-${tab}`);
    if (await t.count()) { await t.first().click(); await shot(`07-${tab}`); }
  }
  await p.getByTestId('tab-places').first().click().catch(() => {});
  const place = p.locator('[data-testid^="place-"]').first();
  if (await place.count()) { await place.click(); await shot('08-place'); }
  const spot = p.locator('[data-testid^="spot-"]').first();
  if (await spot.count()) { await spot.click(); await shot('09-spot'); await p.keyboard.press('Escape'); }
  await p.getByTestId('tab-suspects').first().click().catch(() => {});
  const sus = p.locator('[data-testid^="suspect-"]').nth(1);
  if (await sus.count()) { await sus.click(); await shot('10-suspect'); }
  console.log(s.name, 'console errors:', errs.length ? errs : 'none');
  await ctx.close();
}
await b.close();
