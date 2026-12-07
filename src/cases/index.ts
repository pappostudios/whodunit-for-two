import type { CaseDef, CaseMeta } from '../engine/types';
import { meta as sampleMeta } from './sample/meta';
import { meta as lanternMeta } from './fantasy/meta';
import { meta as meridianMeta } from './noir/meta';
import { meta as halcyonMeta } from './scifi/meta';

export interface CaseEntry {
  meta: CaseMeta;
  load: () => Promise<CaseDef>;
}

/** Registry of all cases. Add new cases here (see CASE_FORMAT.md). */
export const CASES: CaseEntry[] = [
  { meta: lanternMeta, load: () => import('./fantasy/case').then((m) => m.default) },
  { meta: meridianMeta, load: () => import('./noir/case').then((m) => m.default) },
  { meta: halcyonMeta, load: () => import('./scifi/case').then((m) => m.default) },
  { meta: sampleMeta, load: () => import('./sample/case').then((m) => m.default) },
];

export function findCase(id: string) {
  return CASES.find((c) => c.meta.id === id);
}
