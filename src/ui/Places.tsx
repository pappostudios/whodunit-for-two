import { useEffect, useRef, useState } from 'react';
import { Scene } from '../art/Scene';
import { doSpot, hasFn, locationOpen, spotOpen, type GameState } from '../engine/engine';
import { evalReq } from '../engine/req';
import type { ClassId, Location, Spot } from '../engine/types';
import { skillName, t } from '../i18n';
import { D20, reducedMotion, Rich, useGame } from './common';
import type { HubNav } from './Hub';
import { diceSound } from '../audio/ambience';
import { GainList } from './EvidenceTab';

const AFFINITY: Record<string, ClassId> = {
  Perception: 'ranger', Survival: 'ranger', Investigation: 'wizard', Arcana: 'wizard', Insight: 'cleric',
  Religion: 'cleric', Medicine: 'cleric', 'Sleight of Hand': 'rogue', Stealth: 'rogue', Persuasion: 'bard',
  Performance: 'bard', History: 'bard',
};

function locationExhausted(loc: Location, state: GameState) {
  const has = hasFn(state);
  return loc.spots.every((s) => !evalReq(s.requires, has) || state.done.includes(`spot:${s.id}`)) &&
    loc.spots.every((s) => evalReq(s.requires, has));
}

export function Places({ nav }: { nav: HubNav }) {
  const { def, state } = useGame();
  const has = hasFn(state);
  const loc = nav.place ? def.locations.find((l) => l.id === nav.place) : undefined;
  if (loc && locationOpen(loc, has)) return <PlaceView loc={loc} nav={nav} />;
  const markers = state.hintLevel !== 'brainy';
  const visible = def.locations.filter((l) => locationOpen(l, has) || l.lockedText);
  return (
    <>
      <h1>{t('tabPlaces')}</h1>
      <div className="card-grid">
        {visible.map((l) => {
          const open = locationOpen(l, has);
          const exhausted = open && markers && locationExhausted(l, state);
          return (
            <button
              key={l.id}
              className={`place-card${open ? '' : ' locked'}`}
              disabled={!open}
              data-testid={`place-${l.id}`}
              onClick={() => nav.go('places', { place: l.id })}
            >
              <Scene kind={l.scene} label="" />
              <div className="body">
                <h3>
                  {open ? l.name : t('locked')}
                  {exhausted && <span className="badge soft">✓ {t('searched')}</span>}
                </h3>
                <div className="muted small-text">{open ? l.short : l.lockedText}</div>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}

function PlaceView({ loc, nav }: { loc: Location; nav: HubNav }) {
  const { def, state, apply } = useGame();
  const has = hasFn(state);
  const [result, setResult] = useState<{ spot: Spot; keys: string[] } | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  useEffect(() => setResult(null), [loc.id]);
  // On small screens the finding renders below the spot list: bring it into view.
  useEffect(() => {
    const el = resultRef.current;
    if (!result || !el?.scrollIntoView) return;
    const r = el.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight - 70) el.scrollIntoView({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' });
  }, [result]);
  const spots = loc.spots.filter((s) => spotOpen(loc, s, has));

  return (
    <>
      <div className="row" style={{ marginBottom: '0.6rem' }}>
        <button className="btn small" onClick={() => nav.go('places', { place: null })}>{t('backArrow')} {t('back')}</button>
      </div>
      <div className="scene-banner"><Scene kind={loc.scene} label={loc.name} /></div>
      <h1>{loc.name}</h1>
      <Rich text={loc.description} />
      <h2 className="sr-only">{t('search')}</h2>
      <div className="spot-list">
        {spots.map((s) => {
          const done = state.done.includes(`spot:${s.id}`);
          return (
            <button
              key={s.id}
              className="btn"
              data-testid={`spot-${s.id}`}
              aria-pressed={result?.spot.id === s.id}
              onClick={() => {
                const o = doSpot(def, state, loc.id, s.id);
                apply(o);
                setResult({ spot: s, keys: o.newKeys });
              }}
            >
              {done ? <span className="done-mark" aria-label={t('searchedSpot')}>✓</span> : <span aria-hidden="true">🔍</span>}
              {s.label}
            </button>
          );
        })}
      </div>
      {result && (
        <div className="panel finding" aria-live="polite" key={result.spot.id} ref={resultRef}>
          <h3>{result.spot.label}</h3>
          <Rich text={result.spot.text} />
          <GainList keys={result.keys} />
          {result.spot.check && def.partyClasses && <SkillCheck spot={result.spot} />}
        </div>
      )}
    </>
  );
}

function SkillCheck({ spot }: { spot: Spot }) {
  const { state, update } = useGame();
  const check = spot.check!;
  const prior = state.rolls[spot.id];
  const [rolling, setRolling] = useState(false);
  const bonusClass = state.classes?.find((c) => AFFINITY[check.skill] === c);
  const bonus = bonusClass ? 3 : 0;
  const roll = () => {
    const n = 1 + Math.floor(Math.random() * 20);
    diceSound();
    setRolling(true);
    window.setTimeout(() => setRolling(false), 700);
    update((s) => {
      if (s.rolls[spot.id] !== undefined) return s;
      const ok = n + bonus >= check.dc;
      const keys = ok ? (check.grantsOnSuccess ?? []).filter((k) => !s.keys.includes(k)) : [];
      return {
        ...s,
        rolls: { ...s.rolls, [spot.id]: n },
        keys: [...s.keys, ...keys],
        freeHints: s.freeHints + (ok ? 1 : 0),
      };
    });
  };
  const success = prior !== undefined && prior + bonus >= check.dc;
  return (
    <div className="lock-box" style={{ marginTop: '1rem' }}>
      {prior === undefined ? (
        <button className="btn primary" onClick={roll} data-testid={`roll-${spot.id}`}>
          <D20 /> {t('roll', { skill: skillName(check.skill), dc: check.dc })}
          {bonusClass && <span className="small-text"> (+3 {t(bonusClass)})</span>}
        </button>
      ) : (
        <div className="row" aria-live="polite" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
          <D20 value={prior} rolling={rolling} />
          <div>
            <strong>{t('rolled', { n: prior + (bonus ? ` + ${bonus}` : '') })} — {success ? t('rollSuccess') : t('rollFail')}</strong>
            <Rich text={success ? check.success : check.failure} />
            {success && <p className="ok-text small-text">{t('freeHintEarned')}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
