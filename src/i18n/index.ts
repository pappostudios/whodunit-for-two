import en, { type Strings } from './en';

export interface Locale {
  code: string;
  name: string;
  dir: 'ltr' | 'rtl';
  strings: Strings;
}

/** Register new languages here. Strings missing from a locale fall back to English. */
export const LOCALES: Record<string, Locale> = {
  en: { code: 'en', name: 'English', dir: 'ltr', strings: en },
};

let current: Locale = LOCALES.en;

export function setLocale(code: string) {
  current = LOCALES[code] ?? LOCALES.en;
  if (typeof document !== 'undefined') {
    document.documentElement.lang = current.code;
    document.documentElement.dir = current.dir;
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
