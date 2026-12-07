import { useEffect, useRef } from 'react';
import { computeScore, hasFn, keyLabel } from '../engine/engine';
import { t, type StringKey } from '../i18n';
import { formatDuration } from '../store/save';
import { Ornament, Rich, useGame } from './common';

function RankSeal({ n }: { n: number }) {
  return (
    <svg className="seal" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="4" />
      <circle cx="60" cy="60" r="44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
      {Array.from({ length: n + 1 }, (_, i) => {
        const a = (-90 + (i - n / 2) * 26) * (Math.PI / 180);
        const x = 60 + Math.cos(a) * 30;
        const y = 66 + Math.sin(a) * 30;
        return <path key={i} transform={`translate(${x - 8} ${y - 8})`} d="M8 0l2.4 5 5.6.8-4 3.9 1 5.5L8 12.6 3 15.2l1-5.5-4-3.9L5.6 5z" fill="currentColor" />;
      })}
      <path d="M38 74 q22 18 44 0" stroke="currentColor" strokeWidth="3" fill="none" />
      <path d="M48 56 a6 6 0 1 1 12 0 a6 6 0 1 1 12 0 c0 8 -12 14 -12 14 s-12 -6 -12 -14z" fill="var(--accent-2)" />
    </svg>
  );
}

export function Epilogue() {
  const { def, idx, state, update, exit } = useGame();
  const has = hasFn(state);
  const sc = computeScore(def, state);
  const h = useRef<HTMLHeadingElement>(null);
  useEffect(() => { h.current?.focus(); window.scrollTo?.(0, 0); }, []);
  return (
    <main id="main" className="story" data-testid="epilogue">
      <h1 ref={h} tabIndex={-1} className="center">{def.epilogue.title}</h1>
      <Ornament />
      <div className="panel flat verdict good" style={{ marginBottom: '1.2rem' }}>
        <h3>{def.authority}</h3>
        <Rich text={def.accusation.success} />
      </div>
      <h2>{t('reconstruction')}</h2>
      {def.epilogue.segments.map((seg, i) => (
        <section key={i} className="beat" style={{ marginBottom: '1.2rem' }}>
          <Rich text={seg.text} />
          <div>
            {seg.clues.map((k) => {
              const found = has(k);
              const l = keyLabel(idx, k);
              const label = l.kind === 'evidence' ? l.label : l.label.length > 70 ? `${l.label.slice(0, 68)}…` : l.label;
              return (
                <span key={k} className={`clue-chip ${found ? 'found' : 'missed'}`} title={found ? t('foundIt') : t('missedIt')}>
                  {found ? '✓' : '✗'} <span className="sr-only">{found ? t('foundIt') : t('missedIt')}:</span> {label}
                </span>
              );
            })}
          </div>
        </section>
      ))}
      <Rich text={def.epilogue.closing} className="beat" />
      <Ornament />
      <h2>{t('stats')}</h2>
      <div className="stat-grid">
        <div className="stat"><b>{formatDuration(state.playMs)}</b>{t('statTime')}</div>
        <div className="stat"><b>{sc.found}/{sc.total}</b>{t('statEvidence')}</div>
        <div className="stat"><b>{state.hintCost}</b>{t('statHints')}</div>
        <div className="stat"><b>{state.wrongAccusations}</b>{t('statWrong')}</div>
        <div className="stat"><b>{sc.score}</b>{t('statScore')}</div>
      </div>
      <div className="rank">
        <RankSeal n={sc.rankIndex} />
        <p className="muted">{t('rankTitle')}</p>
        <h2 data-testid="rank">{state.players[0]} &amp; {state.players[1]}: {t(sc.rank as StringKey)}</h2>
      </div>
      <div className="row center">
        <button className="btn" onClick={() => update((s) => ({ ...s, phase: 'hub' }))}>{t('reviewCase')}</button>
        <button className="btn primary" onClick={exit} data-testid="epilogue-home">{t('backHome')}</button>
      </div>
    </main>
  );
}
