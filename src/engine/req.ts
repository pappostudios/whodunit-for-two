import type { Req } from './types';

export function evalReq(req: Req | undefined, has: (k: string) => boolean): boolean {
  if (req === undefined) return true;
  if (typeof req === 'string') return has(req);
  if ('all' in req) return req.all.every((r) => evalReq(r, has));
  return req.any.some((r) => evalReq(r, has));
}

/** Every key mentioned anywhere in the expression. */
export function reqKeys(req: Req | undefined, out: Set<string> = new Set()): Set<string> {
  if (req === undefined) return out;
  if (typeof req === 'string') out.add(req);
  else if ('all' in req) req.all.forEach((r) => reqKeys(r, out));
  else req.any.forEach((r) => reqKeys(r, out));
  return out;
}

/** Keys that are needed in *every* way of satisfying the expression. */
export function mustKeys(req: Req | undefined): Set<string> {
  if (req === undefined) return new Set();
  if (typeof req === 'string') return new Set([req]);
  if ('all' in req) {
    const s = new Set<string>();
    req.all.forEach((r) => mustKeys(r).forEach((k) => s.add(k)));
    return s;
  }
  if (req.any.length === 0) return new Set();
  const sets = req.any.map(mustKeys);
  return new Set([...sets[0]].filter((k) => sets.every((s) => s.has(k))));
}

/** Hebrew final letter forms compare equal to the regular forms (ך→כ, ם→מ, ן→נ, ף→פ, ץ→צ). */
const HEBREW_FINALS: Record<string, string> = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };

/** Compares answers ignoring case, spaces, punctuation (incl. Hebrew maqaf/geresh), accents and niqqud. */
export function normalizeAnswer(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[ךםןףץ]/g, (c) => HEBREW_FINALS[c])
    .replace(/[^A-Z0-9א-ת]/g, '');
}
