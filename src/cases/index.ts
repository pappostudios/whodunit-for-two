import type { CaseDef, CaseMeta } from '../engine/types';
import { applyTranslation, type CaseTranslation } from '../i18n/caseText';
import { meta as sampleMeta } from './sample/meta';
import { meta as lanternMeta } from './fantasy/meta';
import { meta as meridianMeta } from './noir/meta';
import { meta as halcyonMeta } from './scifi/meta';
import lanternHeMeta from './fantasy/he/meta.json' with { type: 'json' };
import meridianHeMeta from './noir/he/meta.json' with { type: 'json' };
import halcyonHeMeta from './scifi/he/meta.json' with { type: 'json' };

/** Translated home-card text (small, loaded eagerly). */
export type MetaText = Pick<CaseMeta, 'title' | 'tagline' | 'blurb'>;

export interface CaseTranslationEntry {
  meta: MetaText;
  load: () => Promise<CaseTranslation>;
}

export interface CaseEntry {
  meta: CaseMeta;
  /** The case as authored (in `meta.lang`). */
  load: () => Promise<CaseDef>;
  /** Other languages, keyed by locale code. See CASE_FORMAT.md, "Translations". */
  translations?: Record<string, CaseTranslationEntry>;
}

/** Registry of all cases. Add new cases here (see CASE_FORMAT.md). */
export const CASES: CaseEntry[] = [
  {
    meta: lanternMeta,
    load: () => import('./fantasy/case').then((m) => m.default),
    translations: { he: { meta: lanternHeMeta, load: () => import('./fantasy/he').then((m) => m.default) } },
  },
  {
    meta: meridianMeta,
    load: () => import('./noir/case').then((m) => m.default),
    translations: { he: { meta: meridianHeMeta, load: () => import('./noir/he').then((m) => m.default) } },
  },
  {
    meta: halcyonMeta,
    load: () => import('./scifi/case').then((m) => m.default),
    translations: { he: { meta: halcyonHeMeta, load: () => import('./scifi/he').then((m) => m.default) } },
  },
  { meta: sampleMeta, load: () => import('./sample/case').then((m) => m.default) },
];

export function findCase(id: string) {
  return CASES.find((c) => c.meta.id === id);
}

/** Whether a case can be played in a language. */
export function hasLang(entry: CaseEntry, lang: string) {
  return entry.meta.lang === lang || !!entry.translations?.[lang];
}

/** Home-card metadata in the requested language (falls back to the original). */
export function metaIn(entry: CaseEntry, lang: string): CaseMeta {
  const tr = entry.meta.lang === lang ? undefined : entry.translations?.[lang];
  return tr ? { ...entry.meta, ...tr.meta, lang } : entry.meta;
}

/** Loads a case in the requested language (falls back to the original). */
export async function loadCaseIn(entry: CaseEntry, lang: string): Promise<CaseDef> {
  const def = await entry.load();
  const tr = entry.meta.lang === lang ? undefined : entry.translations?.[lang];
  if (!tr) return def;
  return applyTranslation(def, await tr.load(), { ...tr.meta, lang });
}
