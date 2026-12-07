import type { CaseDef, CaseMeta } from '../engine/types';
import { meta as sampleMeta } from './sample/meta';

export interface CaseEntry {
  meta: CaseMeta;
  load: () => Promise<CaseDef>;
}

/** Registry of all cases. Add new cases here (see CASE_FORMAT.md). */
export const CASES: CaseEntry[] = [
  { meta: sampleMeta, load: () => import('./sample/case').then((m) => m.default) },
];

export function findCase(id: string) {
  return CASES.find((c) => c.meta.id === id);
}
