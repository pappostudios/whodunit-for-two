import AxeBuilder from '@axe-core/playwright';
import { chromium } from '@playwright/test';
const id = process.argv[2];
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
await p.goto('http://localhost:4317/'); await p.evaluate(() => localStorage.clear()); await p.reload();
await p.getByTestId(`case-${id}`).click(); await p.getByTestId('start').click();
await p.locator('[data-testid="classes-ready"], [data-testid="skip-intro"]').first().waitFor();
if (await p.getByTestId('classes-ready').count()) { await p.getByTestId('class-0-rogue').click(); await p.getByTestId('class-1-bard').click(); await p.getByTestId('classes-ready').click(); }
for (const step of ['intro', 'cast']) {
  const r = await new AxeBuilder({ page: p }).withRules(['color-contrast']).analyze();
  for (const v of r.violations) for (const n of v.nodes) console.log(step, n.target.join(' '), '|', n.any[0]?.message, '|', n.html.slice(0, 100));
  if (step === 'intro') await p.getByTestId('skip-intro').click();
}
await b.close();
