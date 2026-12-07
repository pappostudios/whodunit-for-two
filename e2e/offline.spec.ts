import { expect, test } from '@playwright/test';
import { CASES } from '../src/cases';

test('PWA: works offline after the first visit', async ({ page, context }) => {
  const errors: string[] = [];
  await page.goto('/');
  // Wait until the service worker controls the page and has precached everything.
  await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise<void>((resolve) => {
        navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), { once: true });
        reg.active?.postMessage({ type: 'SKIP_WAITING' });
        setTimeout(resolve, 5000);
      });
    }
  });
  await page.reload();
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);

  await context.setOffline(true);
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  // Every visible case (lazy-loaded chunk) must open offline.
  for (const entry of CASES.filter((c) => !c.meta.hidden)) {
    await page.getByTestId(`case-${entry.meta.id}`).click();
    await page.getByTestId('start').click();
    await expect(page.locator('[data-testid="classes-ready"], [data-testid="skip-intro"]').first()).toBeVisible();
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  }
  await context.setOffline(false);
  expect(errors).toEqual([]);
});
