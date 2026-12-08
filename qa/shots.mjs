// UX screenshots of key screens for a case at phone and laptop sizes.
// Usage: node qa/shots.mjs <caseId> [baseUrl]   (serve dist first, e.g. npx vite preview --port 4318)
// Set SHOT_LANG=he to shoot the Hebrew version (files get a -he suffix).
// Also prints layout problems per screen: horizontal overflow and visible controls under 44px.
// Deep screens (checkpoint, chapter break, accusation, epilogue) come from a full playthrough:
//   npx playwright test --config qa/ux.config.ts
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const caseId = process.argv[2] || 'lantern-night';
const lang = process.env.SHOT_LANG || '';
const tag = lang ? `-${lang}` : '';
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
  const audit = async (n) => {
    const r = await p.evaluate(() => {
      const out = [];
      if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push(`h-overflow ${document.documentElement.scrollWidth}`);
      for (const el of document.querySelectorAll('button, a[href], input, select, textarea, summary, [role="radio"], [role="tab"]')) {
        const b = el.getBoundingClientRect();
        if (!b.width || !b.height || b.bottom < 0 || b.top > window.innerHeight || el.closest('.sr-only, .skip-link') || el.type === 'checkbox') continue;
        if (b.height < 43.5 || b.width < 43.5) out.push(`small "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24)}" ${Math.round(b.width)}x${Math.round(b.height)}`);
      }
      return [...new Set(out)];
    });
    if (r.length) console.log(`  [${s.name} ${n}]`, r.join(' | '));
  };
  const shot = async (n) => { await p.waitForTimeout(350); await audit(n); await p.screenshot({ path: `qa/shots/${caseId}${tag}-${s.name}-${n}.png` }); };
  await p.goto(base);
  await p.evaluate((l) => { localStorage.clear(); if (l) localStorage.setItem('cc.settings.v1', JSON.stringify({ lang: l })); }, lang);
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
  if (await sus.count()) {
    await sus.click(); await shot('10-suspect');
    const topic = p.locator('[data-testid^="topic-"]').first();
    if (await topic.count()) { await topic.click(); await p.waitForTimeout(400); await shot('10b-conversation'); }
  }
  // evidence opened (document view + zoom)
  await p.getByTestId('tab-evidence').first().click();
  const ev = p.locator('.ev-card').first();
  if (await ev.count()) {
    await ev.click(); await shot('11-evidence-open');
    if (await p.getByTestId('read-closely').count()) {
      await p.getByTestId('read-closely').click(); await shot('11b-evidence-zoom');
      await p.keyboard.press('Escape');
    }
    await p.keyboard.press('Escape');
  }
  // notebook subtabs
  await p.getByTestId('tab-notebook').first().click();
  for (const sub of ['clues', 'statements', 'timeline', 'lies', 'notes']) {
    await p.getByTestId(`nb-${sub}`).click(); await shot(`12-nb-${sub}`);
  }
  // hints: take one nudge
  await p.getByTestId('tab-help').first().click();
  const hint = p.locator('[data-testid^="hint-"]').first();
  if (await hint.count()) { await hint.click(); await shot('13-hint-taken'); }
  // settings dialog
  await p.locator('.topbar .icon-btn').first().click(); await shot('14-settings');
  await p.keyboard.press('Escape');
  console.log(s.name, 'console errors:', errs.length ? errs : 'none');
  await ctx.close();
}
await b.close();
