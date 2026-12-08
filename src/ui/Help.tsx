import { useState } from 'react';
import {
  abilityReady, arcaneSight, currentHintTargets, detectLies, hasFn, hintTierCost, suspectVisible, takeHint, track, spendAbility,
  type ActionInfo,
} from '../engine/engine';
import type { ClassId } from '../engine/types';
import { t, type StringKey } from '../i18n';
import { Rich, useGame } from './common';
import type { HubNav } from './Hub';
import { Dialogue } from './People';
import { Portrait } from '../art/Portrait';

export function Help({ nav }: { nav: HubNav }) {
  const { def, state, update } = useGame();
  const targets = currentHintTargets(def, state);
  return (
    <>
      <h1>{t('hintsTitle')}</h1>
      {state.freeHints > 0 && <p className="ok-text">{t('freeHints', { n: state.freeHints })}</p>}
      <div className="stack">
        {targets.map((tg) => {
          const tier = state.hints[tg.id] ?? 0;
          const label = tg.kind === 'accusation' ? t('hintAccuse') : tg.label;
          return (
            <section key={tg.id} className="panel" aria-label={label}>
              <h2 style={{ fontSize: '1.1rem' }}><Rich text={label} className="inline-rich" /></h2>
              <ol className="stack" style={{ paddingInlineStart: '1.2rem', margin: '0.4rem 0' }}>
                {tg.hints.slice(0, tier).map((h, i) => (
                  <li key={i}><strong>{t((['hintTier1', 'hintTier2', 'hintTier3'] as const)[i])}:</strong> <Rich text={h} className="inline-rich" /></li>
                ))}
              </ol>
              {tier < 3 && (
                <button className="btn" data-testid={`hint-${tg.id}`} onClick={() => update((s) => takeHint(s, tg.id))}>
                  💡 {t((['hintTier1', 'hintTier2', 'hintTier3'] as const)[tier])}{' '}
                  <span className="muted small-text">
                    ({state.freeHints > 0 || hintTierCost(state.hintLevel, tier + 1) === 0 ? t('hintFree') : t('hintCost', { n: hintTierCost(state.hintLevel, tier + 1) })})
                  </span>
                </button>
              )}
            </section>
          );
        })}
      </div>
      {def.partyClasses && state.classes && <Abilities nav={nav} />}
    </>
  );
}

function describeAction(a: ActionInfo, g: ReturnType<typeof useGame>): string {
  const { idx } = g;
  const x = a.action;
  switch (x.type) {
    case 'spot': {
      const loc = idx.locations.get(x.loc)!;
      return `${loc.name} — ${loc.spots.find((s) => s.id === x.spot)?.label}`;
    }
    case 'topic': {
      const s = idx.suspects.get(x.suspect)!;
      return `${s.name} — “${s.topics.find((tp) => tp.id === x.topic)?.label}”`;
    }
    case 'present':
      return `${idx.suspects.get(x.suspect)!.name} ${t('backArrow')} ${idx.evidence.get(x.evidence)!.name}`;
    case 'combo': {
      const c = idx.combos.get(x.combo)!;
      return `${idx.evidence.get(c.a)!.name} + ${idx.evidence.get(c.b)!.name}`;
    }
    case 'puzzle':
      return `🔒 ${idx.evidence.get(idx.puzzleHolder.get(x.puzzle) ?? '')?.name ?? ''}`;
    default:
      return '';
  }
}

function Abilities({ nav }: { nav: HubNav }) {
  const g = useGame();
  const { def, idx, state, update } = g;
  const [result, setResult] = useState<JSX.Element | null>(null);
  const [bardFor, setBardFor] = useState<0 | 1 | null>(null);
  const has = hasFn(state);

  const use = (pi: 0 | 1, cls: ClassId) => {
    setBardFor(null);
    if (cls === 'cleric') {
      const r = detectLies(def, state);
      if (!r) return setResult(<p>{t('noLies')}</p>);
      const claim = idx.facts.get(r.c.claim)!;
      if (r.full) {
        update((s) => {
          const keys = (r.c.grants ?? []).filter((k) => !s.keys.includes(k));
          return { ...spendAbility(s, pi), noticed: [...s.noticed, r.c.id], keys: [...s.keys, ...keys] };
        });
        setResult(<div><strong>{t('lieFound')}</strong><p className="muted"><Rich text={claim.text} className="inline-rich" /></p><Rich text={r.c.text} /></div>);
      } else {
        update((s) => spendAbility(s, pi));
        setResult(<Rich text={t('partialLie', { claim: claim.text })} />);
      }
    } else if (cls === 'wizard') {
      const locs = arcaneSight(def, state);
      if (!locs.length) return setResult(<p>{t('sightNone')}</p>);
      update((s) => spendAbility(s, pi));
      setResult(
        <div>
          <p>{t('sightResult')}</p>
          <div className="row">{locs.map((l) => <button key={l.id} className="btn small" onClick={() => nav.go('places', { place: l.id })}>{l.name}</button>)}</div>
        </div>,
      );
    } else if (cls === 'ranger') {
      const a = track(def, state);
      if (!a) return setResult(<p>{t('trackNone')}</p>);
      update((s) => spendAbility(s, pi));
      setResult(<p>{t('trackResult', { target: describeAction(a, g) })}</p>);
    } else if (cls === 'bard') {
      setBardFor(pi);
      setResult(null);
    } else if (cls === 'rogue') {
      setResult(<p>{t('rogueDesc')} — {t('tabEvidence')} 🔒</p>);
    }
  };

  return (
    <section className="panel" style={{ marginTop: '1.4rem' }} aria-labelledby="ab-h">
      <h2 id="ab-h">{t('abilities')}</h2>
      <div className="stack">
        {state.classes!.map((cls, i) => {
          const pi = i as 0 | 1;
          const ready = abilityReady(state, pi);
          return (
            <div key={i} className="row" style={{ justifyContent: 'space-between' }}>
              <div>
                <strong>{state.players[pi]}</strong> — {t(cls)}: <em>{t(`${cls}Ability` as StringKey)}</em>
                <div className="muted small-text">{t(`${cls}Desc` as StringKey)}</div>
              </div>
              <button className="btn small primary" disabled={!ready || cls === 'rogue'} onClick={() => use(pi, cls)} data-testid={`ability-${cls}`}>
                {ready ? t('useAbility') : t('abilityUsed')}
              </button>
            </div>
          );
        })}
      </div>
      {bardFor !== null && (
        <div style={{ marginTop: '0.8rem' }}>
          <p>{t('bardPick')}</p>
          <div className="card-grid tight">
            {def.suspects.filter((s) => suspectVisible(s, has) && s.silver?.[state.chapter - 1]).map((s) => (
              <button
                key={s.id}
                className="ev-card"
                onClick={() => {
                  update((st) => spendAbility(st, bardFor));
                  setBardFor(null);
                  setResult(<Dialogue lines={[s.silver![state.chapter - 1]]} s={s} />);
                }}
              >
                <Portrait spec={s.portrait} size={56} label="" />
                <span className="name">{s.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {result && <div className="panel flat finding" style={{ marginTop: '0.8rem' }} aria-live="polite">{result}</div>}
    </section>
  );
}
