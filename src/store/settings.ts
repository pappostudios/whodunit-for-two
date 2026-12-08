import { detectLocale } from '../i18n';

export interface Settings {
  textSize: 0 | 1 | 2 | 3;
  reduceMotion: boolean;
  sound: boolean;
  volume: number;
  lang: string;
  players: [string, string];
  hintLevel: 'cozy' | 'classic' | 'brainy';
}

const KEY = 'cc.settings.v1';

export function defaultSettings(): Settings {
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  return { textSize: 1, reduceMotion: !!reduce, sound: false, volume: 0.5, lang: detectLocale(), players: ['', ''], hintLevel: 'classic' };
}

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...defaultSettings(), ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return defaultSettings();
}

export function saveSettings(s: Settings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}
