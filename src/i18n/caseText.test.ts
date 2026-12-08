import { describe, expect, it } from 'vitest';
import { CASES } from '../cases';
import { validateCase } from '../engine/validate';
import { applyTranslation, checkTranslation, extractStrings, placeholders } from './caseText';
import en from './en';
import he from './he';

describe('case translations', () => {
  it('extracts only player-visible text and never ids or logic', async () => {
    for (const entry of CASES) {
      const def = await entry.load();
      const paths = Object.keys(extractStrings(def));
      expect(paths.length).toBeGreaterThan(50);
      expect(paths.some((p) => /(^|\.)(id|requires|grants|logic|truth|redHerrings|solution|answers)(\.|\[|$)/.test(p))).toBe(false);
      expect(paths.some((p) => p === 'title' || p === 'tagline' || p === 'blurb')).toBe(false);
    }
  });

  it('applying a translation changes every text but keeps the structure valid', async () => {
    for (const entry of CASES) {
      const def = await entry.load();
      const src = extractStrings(def);
      const strings = Object.fromEntries(Object.entries(src).map(([p, s]) => [p, `§${s}`]));
      const out = applyTranslation(def, { strings, answers: { [def.puzzles[0]?.id ?? 'x']: ['EXTRA'] } });
      const after = extractStrings(out);
      expect(Object.keys(after)).toEqual(Object.keys(src));
      expect(Object.values(after).every((s) => s.startsWith('§'))).toBe(true);
      expect(validateCase(out).errors).toEqual([]);
      if (def.puzzles[0]) expect(out.puzzles[0].answers).toContain('EXTRA');
      // the original is untouched
      expect(extractStrings(def)).toEqual(src);
    }
  });

  it('flags missing, unknown and placeholder-breaking translations', async () => {
    const def = await CASES[0].load();
    const src = extractStrings(def);
    const [first, ...rest] = Object.keys(src);
    const strings: Record<string, string> = Object.fromEntries(rest.map((p) => [p, 'x']));
    strings['nope.path'] = 'x';
    const withPh = rest.find((p) => placeholders(src[p]).length);
    const r = checkTranslation(def, { strings });
    expect(r.missing).toEqual([first]);
    expect(r.extra).toEqual(['nope.path']);
    if (withPh) expect(r.placeholderMismatch).toContain(withPh);
  });
});

describe('UI strings', () => {
  it('Hebrew keeps every placeholder of the English strings', () => {
    for (const key of Object.keys(en) as (keyof typeof en)[]) {
      expect(placeholders(he[key]), key).toEqual(placeholders(en[key]));
    }
  });
});
