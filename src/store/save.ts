import type { GameState } from '../engine/engine';
import { t } from '../i18n';

const PREFIX = 'cc.save.v1.';

export function loadGame(caseId: string): GameState | null {
  try {
    const raw = localStorage.getItem(PREFIX + caseId);
    if (!raw) return null;
    const s = JSON.parse(raw) as GameState;
    return s.v === 1 ? s : null;
  } catch {
    return null;
  }
}

export function saveGame(s: GameState) {
  try {
    localStorage.setItem(PREFIX + s.caseId, JSON.stringify({ ...s, updatedAt: Date.now() }));
  } catch {
    /* storage full or unavailable: the game keeps running in memory */
  }
}

export function deleteGame(caseId: string) {
  try {
    localStorage.removeItem(PREFIX + caseId);
  } catch {
    /* ignore */
  }
}

export function listSaves(): GameState[] {
  const out: GameState[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(PREFIX)) {
        const s = loadGame(k.slice(PREFIX.length));
        if (s) out.push(s);
      }
    }
  } catch {
    /* ignore */
  }
  return out.sort((a, b) => b.updatedAt - a.updatedAt);
}

export function formatDuration(ms: number) {
  const m = Math.floor(ms / 60000);
  const h = Math.floor(m / 60);
  return h ? t('durationHM', { h, m: m % 60 }) : t('durationM', { m });
}
