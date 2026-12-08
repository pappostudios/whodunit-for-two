import en, { type Strings } from './en';
import he from './he';

export interface Locale {
  code: string;
  name: string;
  dir: 'ltr' | 'rtl';
  strings: Strings;
}

/** Register new languages here. Strings missing from a locale fall back to English. */
export const LOCALES: Record<string, Locale> = {
  en: { code: 'en', name: 'English', dir: 'ltr', strings: en },
  he: { code: 'he', name: 'עברית', dir: 'rtl', strings: he },
};

let current: Locale = LOCALES.en;

export function setLocale(code: string) {
  current = LOCALES[code] ?? LOCALES.en;
  if (typeof document !== 'undefined') {
    document.documentElement.lang = current.code;
    document.documentElement.dir = current.dir;
    document.title = current.strings.appName;
  }
}

export function getLocale() {
  return current;
}

export type StringKey = keyof Strings;

export function t(key: StringKey, vars?: Record<string, string | number>): string {
  let s: string = current.strings[key] ?? en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/** Display name of a d20 skill (case data keeps the English skill name as its key). */
export function skillName(skill: string): string {
  const key = `skill${skill.replace(/\s+/g, '')}` as StringKey;
  return key in en ? t(key) : skill;
}

/** Best initial language: saved choice, else the browser's language if we have it, else English. */
export function detectLocale(): string {
  const nav = typeof navigator !== 'undefined' ? navigator.languages ?? [navigator.language] : [];
  for (const l of nav) {
    const code = l.toLowerCase().split('-')[0];
    if (code === 'iw') return 'he';
    if (LOCALES[code]) return code;
  }
  return 'en';
}
