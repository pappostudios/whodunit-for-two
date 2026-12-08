import { expect, test } from '@playwright/test';
import { CASES, loadCaseIn } from '../src/cases';
import { accuse, perform, startCase, walkthrough, watchErrors } from './driver';

/* Test names deliberately mention only case ids: no culprits, methods or motives. */
for (const entry of CASES) {
  const id = entry.meta.id;

  test.describe(`case ${id}`, () => {
    test('full playthrough: wrong accusation gets feedback, correct one reaches the epilogue', async ({ page }) => {
      const def = await entry.load();
      const errors = watchErrors(page);
      await startCase(page, def);
      for (const info of walkthrough(def)) await perform(page, def, info);
      await expect(page.getByTestId('open-accuse')).toBeVisible();

      const sol = def.accusation.solution;
      const wrong = def.suspects.find((s) => !s.npc && s.id !== sol.culprit)!;
      await accuse(page, wrong.id, sol.method, sol.motive);
      await expect(page.getByTestId('verdict')).toBeVisible();
      await page.keyboard.press('Escape');

      await accuse(page, sol.culprit, sol.method, sol.motive);
      await expect(page.getByTestId('epilogue')).toBeVisible();
      await expect(page.getByTestId('rank')).toContainText('Robin');
      expect(errors).toEqual([]);
    });

    test('save and resume keeps progress', async ({ page }) => {
      const def = await entry.load();
      const errors = watchErrors(page);
      await startCase(page, def);
      const steps = walkthrough(def).slice(0, 4);
      for (const info of steps) await perform(page, def, info);
      await page.getByTestId('tab-evidence').click();
      const before = await page.locator('.ev-card').count();
      expect(before).toBeGreaterThan(0);
      await page.reload();
      await page.getByTestId(`continue-${def.id}`).click();
      await page.getByTestId('tab-evidence').click();
      await expect(page.locator('.ev-card')).toHaveCount(before);
      expect(errors).toEqual([]);
    });
  });
}

/* Every translation is played end to end as well, right-to-left where the language needs it. */
for (const entry of CASES) {
  for (const lang of Object.keys(entry.translations ?? {})) {
    test(`case ${entry.meta.id} in ${lang}: full playthrough`, async ({ page }) => {
      const def = await loadCaseIn(entry, lang);
      const errors = watchErrors(page);
      await startCase(page, def, ['נועה', 'איתי'], lang);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      if (lang === 'he') await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
      await expect(page.locator('.objectives')).toContainText(def.chapters[0].objectives[0].label.replace(/[*_]/g, '').slice(0, 12));
      for (const info of walkthrough(def)) await perform(page, def, info);
      const sol = def.accusation.solution;
      await accuse(page, sol.culprit, sol.method, sol.motive);
      await expect(page.getByTestId('epilogue')).toBeVisible();
      await expect(page.getByTestId('rank')).toContainText('נועה');
      expect(errors).toEqual([]);
    });
  }
}
