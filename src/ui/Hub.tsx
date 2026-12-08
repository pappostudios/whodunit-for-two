import { useEffect, useRef, useState } from 'react';
import {
  abilityReady, accusationOpen, checkpointKey, doCheckpoint, hasFn, leadIndex, objectiveStatus,
} from '../engine/engine';
import { t } from '../i18n';
import { Modal, Rich, TabIcons, useGame } from './common';
import { Places } from './Places';
import { EvidenceTab } from './EvidenceTab';
import { People } from './People';
import { Notebook } from './Notebook';
import { Help } from './Help';
import { Accuse } from './Accuse';

export type Tab = 'places' | 'evidence' | 'suspects' | 'notebook' | 'help';

export interface HubNav {
  tab: Tab;
  go: (tab: Tab, sub?: { place?: string | null; suspect?: string | null; present?: string | null }) => void;
  place: string | null;
  suspect: string | null;
  present: string | null;
  clearPresent: () => void;
}

export function Hub() {
  const { def, state, update, exit, openSettings } = useGame();
  const [tab, setTab] = useState<Tab>('places');
  const [place, setPlace] = useState<string | null>(null);
  const [suspect, setSuspect] = useState<string | null>(null);
  const [present, setPresent] = useState<string | null>(null);
  const [showCheckpoint, setShowCheckpoint] = useState(false);
  const [showAccuse, setShowAccuse] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const has = hasFn(state);
  const ch = def.chapters[state.chapter - 1];
  const status = objectiveStatus(ch, state);
  const nextObjective = status.find((x) => !x.done);
  const powersReady = ([0, 1] as const).filter((p) => abilityReady(state, p)).length;
  const [objOpen, setObjOpen] = useState(() =>
    typeof window === 'undefined' || !window.matchMedia ? true : window.matchMedia('(min-width: 700px)').matches,
  );
  const allDone = status.every((s) => s.done);
  const needCheckpoint = allDone && !!ch.checkpoint && state.chapter < 3 && !has(checkpointKey(ch.n));
  const unseen = def.evidence.some((e) => has(e.id) && !state.seen.includes(e.id));
  const markers = state.hintLevel !== 'brainy';

  const nav: HubNav = {
    tab,
    place,
    suspect,
    present,
    clearPresent: () => setPresent(null),
    go: (next, sub) => {
      setTab(next);
      if (sub && 'place' in sub) setPlace(sub.place ?? null);
      if (sub && 'suspect' in sub) setSuspect(sub.suspect ?? null);
      if (sub && 'present' in sub) setPresent(sub.present ?? null);
      if (!sub) { setPlace(null); setSuspect(null); }
    },
  };

  useEffect(() => {
    mainRef.current?.scrollTo?.(0, 0);
    window.scrollTo?.(0, 0);
  }, [tab, place, suspect]);

  const tabs: { id: Tab; label: string; icon: JSX.Element; dot?: boolean }[] = [
    { id: 'places', label: t('tabPlaces'), icon: TabIcons.places },
    { id: 'evidence', label: t('tabEvidence'), icon: TabIcons.evidence, dot: markers && unseen },
    { id: 'suspects', label: t('tabSuspects'), icon: TabIcons.suspects },
    { id: 'notebook', label: t('tabNotebook'), icon: TabIcons.notebook },
    { id: 'help', label: t('tabHelp'), icon: TabIcons.help },
  ];

  return (
    <div className="game">
      <header className="topbar">
        <div className="title">
          <strong>{def.title}</strong>
          <span>{t('chapter', { n: state.chapter })}: {ch.title}</span>
        </div>
        <span className="lead-chip" title={t('leadTip')}>🔎 {t('leads', { name: state.players[leadIndex(state)] })}</span>
        {def.partyClasses && powersReady > 0 && (
          <button className="lead-chip powers-chip" data-testid="powers" onClick={() => nav.go('help')} aria-label={t('powersReady', { n: String(powersReady) })} title={t('powersReady', { n: String(powersReady) })}>
            ✨ {powersReady}
          </button>
        )}
        <button className="btn ghost icon-btn" aria-label={t('settings')} onClick={openSettings}>{TabIcons.gear}</button>
        <button className="btn ghost icon-btn" aria-label={t('saveQuit')} data-testid="exit" onClick={exit}>{TabIcons.home}</button>
      </header>

      <nav className="tabbar" aria-label="Investigation">
        {tabs.map((x) => (
          <button
            key={x.id}
            aria-current={tab === x.id ? 'page' : undefined}
            data-testid={`tab-${x.id}`}
            onClick={() => nav.go(x.id)}
          >
            {x.icon}
            <span>{x.label}</span>
            {x.dot && <span className="dot" aria-label={t('newBadge')} />}
          </button>
        ))}
      </nav>

      <div className="content">
      <section className="objectives" aria-label={t('objectives')}>
        <details open={objOpen} onToggle={(e) => setObjOpen((e.currentTarget as HTMLDetailsElement).open)}>
          <summary>
            {t('objectives')} <span className="muted small-text">({status.filter((s) => s.done).length}/{status.length})</span>
            {!objOpen && nextObjective && (
              <span className="obj-next"> · <Rich text={nextObjective.o.label} className="inline-rich" /></span>
            )}
          </summary>
          <ul>
            {status.map(({ o, done }) => (
              <li key={o.id} className={done ? 'done' : ''}>
                <Rich text={o.label} className="inline-rich" />
              </li>
            ))}
          </ul>
        </details>
        {needCheckpoint && (
          <div className="cta">
            <button className="btn primary" data-testid="open-checkpoint" onClick={() => setShowCheckpoint(true)}>{t('caseConference')}</button>
          </div>
        )}
        {accusationOpen(state) && (
          <div className="cta">
            <button className="btn primary" data-testid="open-accuse" onClick={() => (state.solved ? update((s) => ({ ...s, phase: 'epilogue' })) : setShowAccuse(true))}>{state.solved ? t('epilogue') : t('accuse')}</button>
          </div>
        )}
      </section>


      <main id="main" className="main" ref={mainRef} tabIndex={-1}>
        {tab === 'places' && <Places nav={nav} />}
        {tab === 'evidence' && <EvidenceTab nav={nav} />}
        {tab === 'suspects' && <People nav={nav} />}
        {tab === 'notebook' && <Notebook />}
        {tab === 'help' && <Help nav={nav} />}
      </main>
      </div>

      {showCheckpoint && ch.checkpoint && <Checkpoint onClose={() => setShowCheckpoint(false)} />}
      {showAccuse && !state.solved && <Accuse onClose={() => setShowAccuse(false)} />}
    </div>
  );
}

function Checkpoint({ onClose }: { onClose: () => void }) {
  const { def, state, apply } = useGame();
  const cp = def.chapters[state.chapter - 1].checkpoint!;
  const [pick, setPick] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  return (
    <Modal title={t('checkpointTitle')} onClose={onClose}>
      <p className="muted">{t('checkpointSub')}</p>
      <fieldset>
        <legend><Rich text={cp.question} /></legend>
        <div className="stack" role="radiogroup">
          {cp.options.map((o) => (
            <button
              key={o.id}
              className="choice"
              role="radio"
              aria-checked={pick === o.id}
              data-testid={`cp-${o.id}`}
              onClick={() => { setPick(o.id); setFeedback(null); }}
            >
              <Rich text={o.label} className="inline-rich" />
            </button>
          ))}
        </div>
      </fieldset>
      {feedback && (
        <div className={`panel flat verdict${feedback.ok ? ' good' : ''}`} role="alert">
          <Rich text={feedback.text} />
        </div>
      )}
      <div className="row end" style={{ marginTop: '0.8rem' }}>
        <button
          className="btn primary"
          disabled={!pick}
          data-testid="cp-submit"
          onClick={() => {
            const r = doCheckpoint(def, state, pick!);
            if (r.ok) {
              apply(r);
              onClose();
            } else {
              apply(r);
              setFeedback({ ok: false, text: r.text ?? '' });
            }
          }}
        >
          {t('submit')}
        </button>
      </div>
    </Modal>
  );
}
