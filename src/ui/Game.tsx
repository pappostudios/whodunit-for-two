import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { findCase, loadCaseIn } from '../cases';
import {
  hasFn, indexCase, locationOpen, newGame, objectiveStatus, suspectVisible, type GameState, type Outcome,
} from '../engine/engine';
import type { CaseDef, ClassId, HintLevel } from '../engine/types';
import { t } from '../i18n';
import { deleteGame, loadGame, saveGame } from '../store/save';
import { GameCtx, useSettings, type GameApi } from './common';
import { Hub } from './Hub';
import { ChapterBreak, ClassPick, Intro } from './Story';
import { Epilogue } from './Epilogue';
import { SettingsModal } from './Settings';
import { startAmbience, stopAmbience } from '../audio/ambience';

interface Props {
  caseId: string;
  fresh?: { players: [string, string]; hintLevel: HintLevel; classes?: [ClassId, ClassId] | null };
  onExit: () => void;
}

export function Game({ caseId, fresh, onExit }: Props) {
  const [def, setDef] = useState<CaseDef | null>(null);
  const [error, setError] = useState(false);
  const [state, setState] = useState<GameState | null>(null);
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);
  const [showSettings, setShowSettings] = useState(false);
  const { settings } = useSettings();
  const toastId = useRef(0);

  useEffect(() => {
    const entry = findCase(caseId);
    if (!entry) { setError(true); return; }
    let alive = true;
    loadCaseIn(entry, settings.lang).then((d) => {
      if (!alive) return;
      setDef(d);
      // A language switch reloads the text only; the game state is language-free and stays as it is.
      setState((prev) => prev ?? (fresh ? null : loadGame(caseId)) ?? newGame(d, fresh?.players ?? [t('player1Default'), t('player2Default')], fresh?.hintLevel ?? 'classic', fresh?.classes ?? null));
    }).catch(() => setError(true));
    return () => { alive = false; };
  }, [caseId, fresh, settings.lang]);

  // theme + ambience
  useEffect(() => {
    if (!def) return;
    document.documentElement.dataset.theme = def.theme;
    if (settings.sound) startAmbience(def.theme, settings.volume);
    return () => { stopAmbience(); };
  }, [def, settings.sound, settings.volume]);

  // autosave
  useEffect(() => {
    if (state) saveGame(state);
  }, [state]);

  // play-time tracking: counts only while the tab is visible and someone touched it in the last 3 minutes
  useEffect(() => {
    let last = Date.now();
    const poke = () => { last = Date.now(); };
    const evs = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
    evs.forEach((e) => window.addEventListener(e, poke, { passive: true }));
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible' && Date.now() - last < 180000) {
        setState((s) => (s && !s.solved ? { ...s, playMs: s.playMs + 10000 } : s));
      }
    }, 10000);
    return () => {
      clearInterval(id);
      evs.forEach((e) => window.removeEventListener(e, poke));
    };
  }, []);

  const toast = useCallback((msg: string) => {
    const id = ++toastId.current;
    // Identical messages (e.g. several "Notebook updated") collapse into one; at most 3 on screen.
    setToasts((ts) => [...ts.filter((x) => x.msg !== msg).slice(-2), { id, msg }]);
    window.setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== id)), 3800);
  }, []);

  const update = useCallback((fn: (s: GameState) => GameState) => setState((s) => (s ? fn(s) : s)), []);

  const apply = useCallback(
    (o: Outcome) => {
      if (!def || !state) return;
      const before = hasFn(state);
      const after = hasFn(o.state);
      const idx = indexCase(def);
      let factToast = false;
      for (const k of o.newKeys) {
        const e = idx.evidence.get(k);
        if (e) toast(t('toastEvidence', { name: e.name }));
        else if (idx.facts.has(k)) factToast = true;
      }
      if (factToast) toast(t('toastFact'));
      for (const l of def.locations) if (!locationOpen(l, before) && locationOpen(l, after)) toast(t('toastPlace', { name: l.name }));
      for (const s of def.suspects) if (!suspectVisible(s, before) && suspectVisible(s, after)) toast(t('toastPerson', { name: s.name }));
      const ch = def.chapters[state.chapter - 1];
      const was = objectiveStatus(ch, state);
      const now = objectiveStatus(ch, o.state);
      now.forEach((x, i) => { if (x.done && !was[i].done) toast(t('toastObjective', { name: x.o.label })); });
      setState(o.state);
    },
    [def, state, toast],
  );

  const restart = useCallback(() => {
    if (!def || !state) return;
    deleteGame(def.id);
    setState(newGame(def, state.players, state.hintLevel, null));
    setShowSettings(false);
  }, [def, state]);

  const api: GameApi | null = useMemo(
    () => (def && state ? { def, idx: indexCase(def), state, update, apply, toast, exit: onExit, openSettings: () => setShowSettings(true) } : null),
    [def, state, update, apply, toast, onExit],
  );

  if (error) {
    return (
      <div className="screen-center">
        <div className="panel stack center">
          <p>{t('errorLoad')}</p>
          <button className="btn primary" onClick={onExit}>{t('backHome')}</button>
        </div>
      </div>
    );
  }
  if (!api || !state) return <div className="screen-center" role="status">{t('loading')}</div>;

  return (
    <GameCtx.Provider value={api}>
      {state.phase === 'classes' && <ClassPick />}
      {state.phase === 'intro' && <Intro />}
      {state.phase === 'cast' && <Intro castOnly />}
      {state.phase === 'hub' && <Hub />}
      {state.phase === 'break' && <ChapterBreak />}
      {state.phase === 'epilogue' && <Epilogue />}
      <div className="toasts" aria-live="polite" role="status">
        {toasts.map((x) => <div key={x.id} className="toast">{x.msg}</div>)}
      </div>
      {showSettings && <SettingsModal theme={api.def.theme} onClose={() => setShowSettings(false)} onRestart={restart} />}
    </GameCtx.Provider>
  );
}
