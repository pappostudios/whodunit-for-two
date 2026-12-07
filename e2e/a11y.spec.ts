import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { CASES } from '../src/cases';

async function audit(page: Page, where: string) {
  await page.waitForTimeout(700); // let fade-in animations finish so contrast is measured on the final colours
  const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  const issues = res.violations.map((v) => `${where}: ${v.id} (${v.nodes.length}) ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
  return issues;
}

test('accessibility: home screen', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await audit(page, 'home')).toEqual([]);
});

for (const entry of CASES.filter((c) => !c.meta.hidden)) {
  test(`accessibility: investigation screens of ${entry.meta.id}`, async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.getByTestId(`case-${entry.meta.id}`).click();
    await page.getByTestId('start').click();
    await page.locator('[data-testid="classes-ready"], [data-testid="skip-intro"]').first().waitFor();
    const issues: string[] = [];
    if (await page.getByTestId('classes-ready').count()) {
      issues.push(...(await audit(page, 'classes')));
      await page.getByTestId('class-0-rogue').click();
      await page.getByTestId('class-1-bard').click();
      await page.getByTestId('classes-ready').click();
    }
    issues.push(...(await audit(page, 'intro')));
    await page.getByTestId('skip-intro').click();
    issues.push(...(await audit(page, 'cast')));
    await page.getByTestId('begin').click();
    for (const tab of ['places', 'evidence', 'suspects', 'notebook', 'help']) {
      await page.getByTestId(`tab-${tab}`).click();
      await page.waitForTimeout(150);
      issues.push(...(await audit(page, tab)));
    }
    await page.getByTestId('tab-places').click();
    await page.locator('[data-testid^="place-"]').first().click();
    issues.push(...(await audit(page, 'place')));
    await page.getByTestId('tab-suspects').click();
    await page.locator('[data-testid^="suspect-"]').first().click();
    issues.push(...(await audit(page, 'suspect')));
    expect(issues).toEqual([]);
  });
}
