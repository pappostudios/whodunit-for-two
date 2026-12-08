/**
 * Case translations.
 *
 * A case is authored once (structure + English text). A translation is a flat JSON object that maps a
 * stable *path* to translated text, e.g.
 *
 *   "evidence[ledger].name": "…",
 *   "suspects[tamsin].topics[t-bell].lines[2]": "…",
 *   "accusation.wrongCulprit.roderick": "…"
 *
 * Arrays of objects with an `id` are addressed by id, other arrays by index. Only player-visible text is
 * translatable: ids, requirements, grants, logic and author-only fields (truth, red herrings, logic) are never
 * touched, so a translated case has exactly the same structure and the validator's guarantees still hold.
 *
 * Optional special key `$answers`: extra accepted answers per puzzle id (added to the original answers).
 */
import type { CaseDef, CaseMeta } from '../engine/types';

export interface CaseTranslation {
  strings: Record<string, string>;
  answers?: Record<string, string[]>;
}

/** Keys whose string value (or string[] value) is player-visible text. */
const TEXT_KEYS = new Set([
  'name', 'short', 'description', 'title', 'body', 'signature', 'text', 'label', 'lockedText', 'tagline', 'bio',
  'role', 'prompt', 'success', 'failure', 'hints', 'intro', 'outro', 'talk', 'question', 'closing', 'blurb',
  'authority', 'shrug', 'silver',
]);
/** Keys whose value is a Line[] (string or [speaker, text]). */
const LINE_KEYS = new Set(['lines']);
/** Keys whose value is a record of text (keyed by ids). */
const RECORD_KEYS = new Set(['wrong', 'wrongCulprit', 'wrongMethod', 'wrongMotive']);
/** Subtrees that are never shown to players (or are pure logic). */
const SKIP_KEYS = new Set([
  'id', 'logic', 'redHerrings', 'truth', 'flags', 'solution', 'portrait', 'requires', 'grants', 'grantsOnSuccess',
  'startKeys', 'answers', 'lang', 'theme', 'scene', 'icon', 'style', 'kind', 'about', 'who', 'place', 'time',
  'skill', 'disprovedBy', 'clues', 'correct', 'claim', 'a', 'b', 'puzzle', 'input', 'length',
]);
/** Meta fields live in meta.ts so the home screen can show them without loading the case. */
const META_KEYS = new Set(['title', 'tagline', 'blurb']);

type Visit = (path: string, get: () => string, set: (v: string) => void) => void;

function seg(arr: unknown[], i: number): string {
  const item = arr[i] as { id?: unknown } | undefined;
  return item && typeof item === 'object' && !Array.isArray(item) && typeof item.id === 'string' ? `[${item.id}]` : `[${i}]`;
}

function walk(node: unknown, path: string, visit: Visit, top: boolean) {
  if (Array.isArray(node)) {
    node.forEach((child, i) => walk(child, path + seg(node, i), visit, false));
    return;
  }
  if (!node || typeof node !== 'object') return;
  const obj = node as Record<string, unknown>;
  for (const key of Object.keys(obj)) {
    const value = obj[key];
    const p = path ? `${path}.${key}` : key;
    if (top && META_KEYS.has(key)) continue;
    if (SKIP_KEYS.has(key)) continue;
    // Present reactions name an evidence id in `evidence`; at top level `evidence` is the evidence list.
    if (key === 'evidence' && typeof value === 'string') continue;
    if (TEXT_KEYS.has(key) && typeof value === 'string') {
      visit(p, () => obj[key] as string, (v) => { obj[key] = v; });
    } else if (TEXT_KEYS.has(key) && Array.isArray(value) && value.every((x) => typeof x === 'string')) {
      value.forEach((_, i) => visit(`${p}[${i}]`, () => value[i] as string, (v) => { value[i] = v; }));
    } else if (LINE_KEYS.has(key) && Array.isArray(value)) {
      value.forEach((line, i) => {
        if (typeof line === 'string') visit(`${p}[${i}]`, () => value[i] as string, (v) => { value[i] = v; });
        else if (Array.isArray(line)) visit(`${p}[${i}]`, () => line[1] as string, (v) => { line[1] = v; });
      });
    } else if (RECORD_KEYS.has(key) && value && typeof value === 'object') {
      const rec = value as Record<string, string>;
      for (const k of Object.keys(rec)) visit(`${p}.${k}`, () => rec[k], (v) => { rec[k] = v; });
    } else if (value && typeof value === 'object') {
      walk(value, p, visit, false);
    }
  }
}

/** All translatable strings of a case, path -> English text. */
export function extractStrings(def: CaseDef): Record<string, string> {
  const out: Record<string, string> = {};
  walk(def, '', (path, get) => {
    if (path in out) throw new Error(`Duplicate translation path ${path}`);
    out[path] = get();
  }, true);
  return out;
}

/** Returns a translated deep copy. Missing paths keep the original text. */
export function applyTranslation(def: CaseDef, tr: CaseTranslation, meta?: Partial<CaseMeta>): CaseDef {
  const copy = structuredClone(def);
  walk(copy, '', (path, _get, set) => {
    const v = tr.strings[path];
    if (typeof v === 'string' && v.length) set(v);
  }, true);
  for (const [pid, extra] of Object.entries(tr.answers ?? {})) {
    const p = copy.puzzles.find((x) => x.id === pid);
    if (p) p.answers = [...p.answers, ...extra];
  }
  if (meta) Object.assign(copy, meta);
  return copy;
}

/** Placeholders like {p1} / {lead} that must survive translation. */
export function placeholders(s: string): string[] {
  return (s.match(/\{[a-z0-9]+\}/gi) ?? []).sort();
}

export interface TranslationReport {
  missing: string[];
  extra: string[];
  placeholderMismatch: string[];
  untranslated: string[];
  badAnswers: string[];
}

/** Coverage and sanity check of a translation against its case. */
export function checkTranslation(def: CaseDef, tr: CaseTranslation): TranslationReport {
  const src = extractStrings(def);
  const r: TranslationReport = { missing: [], extra: [], placeholderMismatch: [], untranslated: [], badAnswers: [] };
  for (const [path, en] of Object.entries(src)) {
    const v = tr.strings[path];
    if (typeof v !== 'string' || !v.trim()) { r.missing.push(path); continue; }
    if (placeholders(en).join() !== placeholders(v).join()) r.placeholderMismatch.push(path);
    if (v === en && /[a-z]{4,}\s+[a-z]{3,}/i.test(en)) r.untranslated.push(path);
  }
  for (const path of Object.keys(tr.strings)) if (!(path in src)) r.extra.push(path);
  for (const pid of Object.keys(tr.answers ?? {})) if (!def.puzzles.some((p) => p.id === pid)) r.badAnswers.push(pid);
  return r;
}
