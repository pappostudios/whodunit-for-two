import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import type { CaseIndex, GameState, Outcome } from '../engine/engine';
import { fmt } from '../engine/engine';
import type { CaseDef } from '../engine/types';
import type { Settings } from '../store/settings';
import { t } from '../i18n';

/* ---------------- contexts ---------------- */

export interface SettingsApi {
  settings: Settings;
  setSettings: (s: Partial<Settings>) => void;
}
export const SettingsCtx = createContext<SettingsApi | null>(null);
export function useSettings() {
  const c = useContext(SettingsCtx);
  if (!c) throw new Error('SettingsCtx missing');
  return c;
}

export interface GameApi {
  def: CaseDef;
  idx: CaseIndex;
  state: GameState;
  update: (fn: (s: GameState) => GameState) => void;
  apply: (o: Outcome) => void;
  toast: (msg: string) => void;
  exit: () => void;
  openSettings: () => void;
}
export const GameCtx = createContext<GameApi | null>(null);
export function useGame() {
  const c = useContext(GameCtx);
  if (!c) throw new Error('GameCtx missing');
  return c;
}

/* ---------------- rich text ---------------- */

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('**')) out.push(<strong key={`${keyBase}-${i++}`}>{tok.slice(2, -2)}</strong>);
    else out.push(<em key={`${keyBase}-${i++}`}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Paragraphs split on blank lines; single newlines become <br>; *em* and **strong**. */
export function Rich({ text, className }: { text: string; className?: string }) {
  const g = useContext(GameCtx);
  const s = g ? fmt(text, g.state) : text;
  return (
    <div className={className}>
      {s.split(/\n{2,}/).map((para, i) => (
        <p key={i}>
          {para.split('\n').map((ln, j, arr) => (
            <span key={j}>
              {inline(ln, `${i}-${j}`)}
              {j < arr.length - 1 && <br />}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

export function useFmt() {
  const g = useContext(GameCtx);
  return (s: string) => (g ? fmt(s, g.state) : s);
}

/* ---------------- modal ---------------- */

export function Modal({
  title, onClose, children, wide, labelledBy,
}: { title: ReactNode; onClose: () => void; children: ReactNode; wide?: boolean; labelledBy?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const prev = useRef<Element | null>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    prev.current = document.activeElement;
    const el = ref.current;
    const first = el?.querySelector<HTMLElement>('[data-autofocus]') ?? el?.querySelector<HTMLElement>('button, [href], input, textarea, select');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closeRef.current();
      }
      if (e.key === 'Tab' && el) {
        const f = [...el.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input, textarea, select, [tabindex="0"]')];
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      (prev.current as HTMLElement | null)?.focus?.();
    };
  }, []);
  const id = labelledBy ?? 'modal-title';
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby={id} ref={ref} style={wide ? { width: 'min(100%, 900px)' } : undefined}>
        <div className="modal-head">
          <h2 id={id}>{title}</h2>
          <button className="btn ghost icon-btn" onClick={onClose} aria-label={t('close')}>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

/** True when the player (settings) or the OS asked for less motion. */
export function reducedMotion() {
  if (typeof document === 'undefined') return true;
  if (document.documentElement.dataset.motion === 'reduce') return true;
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/* ---------------- small svgs ---------------- */

export function Ornament() {
  return (
    <svg className="ornament" viewBox="0 0 180 20" aria-hidden="true">
      <path d="M0 10 H70 M110 10 H180" stroke="currentColor" strokeWidth="1.5" />
      <path d="M90 2 L98 10 L90 18 L82 10z" fill="currentColor" />
      <circle cx="74" cy="10" r="2.5" fill="currentColor" />
      <circle cx="106" cy="10" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className ?? 'logo-mark'} viewBox="0 0 72 72" aria-hidden="true">
      <circle cx="30" cy="30" r="18" fill="none" stroke="var(--accent)" strokeWidth="5" />
      <path d="M43 43 L62 62" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" />
      <path d="M30 40 C 18 30 20 20 26 20 C 29 20 30 23 30 24 C 30 23 31 20 34 20 C 40 20 42 30 30 40z" fill="var(--accent-2)" />
    </svg>
  );
}

export function D20({ value, rolling }: { value?: number; rolling?: boolean }) {
  return (
    <span className={`d20${rolling ? ' rolling' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 64 64">
        <path d="M32 3 L58 18 L58 46 L32 61 L6 46 L6 18z" fill="var(--panel-2)" stroke="currentColor" strokeWidth="2.5" />
        <path d="M32 3 L19 26 L45 26z M19 26 L6 46 M45 26 L58 46 M19 26 L32 50 L45 26 M32 50 L32 61 M32 50 L6 46 M32 50 L58 46" fill="none" stroke="currentColor" strokeWidth="1.3" opacity=".6" />
      </svg>
      <b>{value ?? 20}</b>
    </span>
  );
}

export const TabIcons = {
  places: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
  ),
  evidence: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="M15 15l6 6" /></svg>
  ),
  suspects: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6" /><circle cx="17" cy="9" r="2.5" /><path d="M16 14c3 0 5 1.6 5.5 5" /></svg>
  ),
  notebook: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z" /><path d="M9 3v18M12 8h4M12 12h4" /></svg>
  ),
  help: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></svg>
  ),
  gear: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></svg>
  ),
  home: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9H3z" /><path d="M9 20v-6h6v6" /></svg>
  ),
};
