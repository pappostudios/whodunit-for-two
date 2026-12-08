import { expect, type Page } from '@playwright/test';
import { simulate, indexCase, type ActionInfo } from '../src/engine/engine';
import type { CaseDef } from '../src/engine/types';

/** Collects console errors and page errors. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(String(e)));
  return errors;
}

export async function startCase(page: Page, def: CaseDef, names: [string, string] = ['Robin', 'Sam'], lang = 'en') {
  await page.goto('/?dev=1');
  await page.evaluate((l) => { localStorage.clear(); localStorage.setItem('cc.settings.v1', JSON.stringify({ lang: l })); }, lang);
  await page.goto('/?dev=1');
  await page.getByTestId(`case-${def.id}`).click();
  await page.getByTestId('p1').fill(names[0]);
  await page.getByTestId('p2').fill(names[1]);
  await page.getByTestId('level-classic').click();
  await page.getByTestId('start').click();
  if (def.partyClasses) {
    await page.getByTestId('class-0-rogue').click();
    await page.getByTestId('class-1-cleric').click();
    await page.getByTestId('classes-ready').click();
  }
  await page.getByTestId('skip-intro').click();
  await page.getByTestId('begin').click();
  await expect(page.getByTestId('tab-places')).toBeVisible();
}

async function closeModal(page: Page) {
  await page.keyboard.press('Escape');
  await expect(page.locator('.modal')).toHaveCount(0);
}

async function breakThrough(page: Page) {
  if (await page.getByTestId('break-next').isVisible().catch(() => false)) {
    await page.getByTestId('break-next').click();
    await page.getByTestId('break-begin').click();
    await expect(page.getByTestId('tab-places')).toBeVisible();
  }
}

export async function perform(page: Page, def: CaseDef, info: ActionInfo) {
  const idx = indexCase(def);
  const a = info.action;
  switch (a.type) {
    case 'spot':
      await page.getByTestId('tab-places').click();
      await page.getByTestId(`place-${a.loc}`).click();
      await page.getByTestId(`spot-${a.spot}`).click();
      break;
    case 'topic':
      await page.getByTestId('tab-suspects').click();
      await page.getByTestId(`suspect-${a.suspect}`).click();
      await page.getByTestId(`topic-${a.suspect}-${a.topic}`).click();
      break;
    case 'present':
      await page.getByTestId('tab-suspects').click();
      await page.getByTestId(`suspect-${a.suspect}`).click();
      await page.getByTestId('present-open').click();
      await page.getByTestId(`present-${a.evidence}`).click();
      break;
    case 'combo': {
      const c = idx.combos.get(a.combo)!;
      await page.getByTestId('tab-evidence').click();
      await page.getByTestId(`ev-${c.a}`).click();
      await page.getByTestId('combine').click();
      await page.getByTestId(`combine-${c.b}`).click();
      await closeModal(page);
      break;
    }
    case 'puzzle': {
      const p = idx.puzzles.get(a.puzzle)!;
      await page.getByTestId('tab-evidence').click();
      await page.getByTestId(`ev-${idx.puzzleHolder.get(p.id)}`).click();
      await page.getByTestId('code-input').fill(p.answers[p.answers.length - 1]);
      await page.getByTestId('code-submit').click();
      await closeModal(page);
      break;
    }
    case 'checkpoint': {
      const cp = def.chapters[a.chapter - 1].checkpoint!;
      await page.getByTestId('open-checkpoint').click();
      const wrong = cp.options.find((o) => o.id !== cp.correct);
      if (wrong) {
        await page.getByTestId(`cp-${wrong.id}`).click();
        await page.getByTestId('cp-submit').click();
        await expect(page.locator('.modal .verdict')).toBeVisible();
      }
      await page.getByTestId(`cp-${cp.correct}`).click();
      await page.getByTestId('cp-submit').click();
      break;
    }
  }
  await breakThrough(page);
}

export function walkthrough(def: CaseDef) {
  return simulate(def).taken;
}

export async function accuse(page: Page, who: string, how: string, why: string) {
  await page.getByTestId('open-accuse').click();
  await page.getByTestId(`acc-who-${who}`).click();
  await page.getByTestId(`acc-how-${how}`).click();
  await page.getByTestId(`acc-why-${why}`).click();
  await page.getByTestId('acc-submit').click();
  await page.getByTestId('acc-confirm').click();
}
