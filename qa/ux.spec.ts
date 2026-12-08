// Throwaway UX capture: drives a full playthrough per case and screenshots the deep screens
// (evidence document + zoom, notebook subtabs, hints, checkpoint, chapter break, accusation, epilogue).
// Run: npx playwright test --config qa/ux.config.ts   → PNGs in qa/shots/<case>-<m|d>-2x-*.png
// Also logs layout problems: horizontal overflow and visible controls smaller than 44px.
import { expect, test, type Page } from '@playwright/test';
import { appendFileSync, mkdirSync } from 'node:fs';
import { CASES } from '../src/cases';
import { accuse, perform, startCase, walkthrough, watchErrors } from '../e2e/driver';

mkdirSync('qa/shots', { recursive: true });

async function audit(page: Page, tag: string) {
  const r = await page.evaluate(() => {
    const out: string[] = [];
    const de = document.documentElement;
    if (de.scrollWidth > window.innerWidth + 1) out.push(`h-overflow ${de.scrollWidth}>${window.innerWidth}`);
    const els = [...document.querySelectorAll<HTMLElement>('button, a[href], input, select, textarea, summary, [role="radio"], [role="tab"]')];
    for (const el of els) {
      const b = el.getBoundingClientRect();
      if (!b.width || !b.height || b.bottom < 0 || b.top > window.innerHeight) continue;
      if (el.closest('.sr-only, .skip-link')) continue;
      if ((el as HTMLInputElement).type === 'checkbox') continue;
      if (b.height < 43.5 || b.width < 43.5) out.push(`small ${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}" ${Math.round(b.width)}x${Math.round(b.height)}`);
      if (b.right > window.innerWidth + 1) out.push(`offscreen "${(el.textContent || '').trim().slice(0, 30)}" right=${Math.round(b.right)}`);
    }
    return out;
  });
  if (r.length) appendFileSync('qa/shots/audit.txt', `[${tag}] ${[...new Set(r)].join(' | ')}\n`);
}

for (const entry of CASES.filter((c) => !c.meta.id.startsWith('sample'))) {
  const id = entry.meta.id;
  test(`ux ${id}`, async ({ page }, info) => {
    const size = info.project.name;
    const def = await entry.load();
    const errors = watchErrors(page);
    const shot = async (n: string, fullPage = false) => {
      await page.waitForTimeout(300);
      await audit(page, `${id}-${size}-${n}`);
      await page.screenshot({ path: `qa/shots/${id}-${size}-2x-${n}.png`, fullPage });
    };
    await startCase(page, def, ['Ada', 'Bo']);
    const steps = walkthrough(def);
    let cpShots = 0;
    let hinted = false;
    for (const [i, step] of steps.entries()) {
      if (i === 3 && !hinted) {
        hinted = true;
        await page.getByTestId('tab-help').click();
        const h = page.locator('[data-testid^="hint-"]').first();
        if (await h.count()) await h.click();
        await shot('11-hints');
      }
      if (step.action.type === 'checkpoint' && cpShots < 1) {
        cpShots++;
        const cp = def.chapters[step.action.chapter - 1].checkpoint!;
        await page.getByTestId('open-checkpoint').click();
        await shot('12-checkpoint');
        const wrong = cp.options.find((o) => o.id !== cp.correct);
        if (wrong) {
          await page.getByTestId(`cp-${wrong.id}`).click();
          await page.getByTestId('cp-submit').click();
          await shot('13-checkpoint-wrong');
        }
        await page.getByTestId(`cp-${cp.correct}`).click();
        await page.getByTestId('cp-submit').click();
        await page.getByTestId('break-next').waitFor();
        await shot('14-break');
        await shot('14-break-full', true);
        await page.getByTestId('break-next').click();
        await shot('15-break-next');
        await page.getByTestId('break-begin').click();
        await expect(page.getByTestId('tab-places')).toBeVisible();
        continue;
      }
      await perform(page, def, step);
    }
    // evidence grid + a document item
    await page.getByTestId('tab-evidence').click();
    await shot('16-evidence-grid');
    let withDoc: (typeof def.evidence)[number] | undefined;
    for (const e of def.evidence) {
      if (e.document && !e.puzzle && (await page.getByTestId(`ev-${e.id}`).count())) { withDoc = e; break; }
    }
    if (withDoc) {
      await page.getByTestId(`ev-${withDoc.id}`).click();
      await shot('17-evidence-doc');
      await page.locator('.modal-body').evaluate((el) => el.scrollTo(0, el.scrollHeight));
      await shot('17b-evidence-doc-bottom');
      await page.getByTestId('read-closely').click();
      await shot('18-zoom');
      await page.getByRole('button', { name: /zoom in|\+/i }).first().click();
      await page.getByRole('button', { name: /zoom in|\+/i }).first().click();
      await shot('18b-zoom-max');
      await page.locator('.zoom-view .btn.primary').click();
      await page.keyboard.press('Escape');
    }
    // notebook subtabs
    await page.getByTestId('tab-notebook').click();
    for (const sub of ['clues', 'statements', 'timeline', 'lies', 'notes']) {
      await page.getByTestId(`nb-${sub}`).click();
      await shot(`19-nb-${sub}`);
    }
    await page.getByTestId('tab-help').click();
    await shot('20-hints-late');
    // settings
    await page.getByRole('button', { name: /settings/i }).first().click();
    await shot('21-settings');
    await page.keyboard.press('Escape');
    // accusation dialog
    await page.getByTestId('open-accuse').click();
    await shot('22-accuse');
    const sol = def.accusation.solution;
    const wrong = def.suspects.find((s) => !s.npc && s.id !== sol.culprit)!;
    await page.getByTestId(`acc-who-${wrong.id}`).click();
    await page.getByTestId(`acc-how-${sol.method}`).click();
    await page.getByTestId(`acc-why-${sol.motive}`).click();
    await page.getByTestId('acc-submit').click();
    await shot('23-accuse-confirm');
    await page.getByTestId('acc-confirm').click();
    await page.getByTestId('verdict').scrollIntoViewIfNeeded();
    await shot('24-verdict');
    await page.keyboard.press('Escape');
    await accuse(page, sol.culprit, sol.method, sol.motive);
    await expect(page.getByTestId('epilogue')).toBeVisible();
    await shot('25-epilogue');
    await shot('25-epilogue-full', true);
    expect(errors).toEqual([]);
  });
}
