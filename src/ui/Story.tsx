import { useEffect, useRef, useState } from 'react';
import { beginNextChapter } from '../engine/engine';
import type { ClassId } from '../engine/types';
import { t, type StringKey } from '../i18n';
import { Portrait } from '../art/Portrait';
import { Ornament, Rich, useGame } from './common';

export const CLASSES: ClassId[] = ['rogue', 'cleric', 'bard', 'wizard', 'ranger'];

const CLASS_GLYPH: Record<ClassId, string> = { rogue: '🗝', cleric: '✦', bard: '♪', wizard: '✧', ranger: '➶' };

export function ClassPick() {
  const { state, update } = useGame();
  const [picks, setPicks] = useState<[ClassId | null, ClassId | null]>([null, null]);
  const same = picks[0] && picks[0] === picks[1];
  return (
    <main id="main" className="story">
      <h1 className="center">{t('pickClasses')}</h1>
      <p className="center muted">{t('pickClassesSub')}</p>
      <Ornament />
      {[0, 1].map((pi) => (
        <section key={pi} aria-labelledby={`pick-${pi}`} style={{ marginBottom: '1.4rem' }}>
          <h2 id={`pick-${pi}`}>{t('pickFor', { name: state.players[pi] })}</h2>
          <div className="choice-grid" role="radiogroup" aria-labelledby={`pick-${pi}`}>
            {CLASSES.map((c) => (
              <button
                key={c}
                className="choice class-card"
                role="radio"
                aria-checked={picks[pi] === c}
                data-testid={`class-${pi}-${c}`}
                onClick={() => setPicks((p) => (pi === 0 ? [c, p[1]] : [p[0], c]))}
              >
                <strong><span aria-hidden="true">{CLASS_GLYPH[c]} </span>{t(c)}</strong>
                <span className="ab">{t(`${c}Ability` as StringKey)}</span>
                <span>{t(`${c}Desc` as StringKey)}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
      {same && <p className="bad-text center" role="alert">{t('sameClass')}</p>}
      <div className="row center">
        <button
          className="btn primary big"
          disabled={!picks[0] || !picks[1] || !!same}
          data-testid="classes-ready"
          onClick={() => update((s) => ({ ...s, classes: [picks[0]!, picks[1]!], phase: 'intro' }))}
        >
          {t('ready')}
        </button>
      </div>
    </main>
  );
}

function useFocusHeading(dep: unknown) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus();
    window.scrollTo?.(0, 0);
  }, [dep]);
  return ref;
}

export function Intro({ castOnly }: { castOnly?: boolean }) {
  const { def, update } = useGame();
  const [i, setI] = useState(0);
  const h = useFocusHeading(`${castOnly}-${i}`);
  if (!castOnly) {
    const last = i >= def.intro.length - 1;
    return (
      <main id="main" className="story">
        <div className="row end">
          <button className="btn ghost" onClick={() => update((s) => ({ ...s, phase: 'cast' }))} data-testid="skip-intro">
            {t('skipIntro')}
          </button>
        </div>
        <h1 ref={h} tabIndex={-1} className="center">{def.title}</h1>
        <Ornament />
        <div className="beat" key={i}>
          <Rich text={def.intro[i]} />
        </div>
        <div className="row center" style={{ marginTop: '1.5rem' }}>
          <span className="muted small-text" aria-live="polite">{i + 1} / {def.intro.length}</span>
          <button
            className="btn primary"
            data-testid="intro-next"
            onClick={() => (last ? update((s) => ({ ...s, phase: 'cast' })) : setI(i + 1))}
          >
            {t('next')}
          </button>
        </div>
      </main>
    );
  }
  const ch1 = def.chapters[0];
  return (
    <main id="main" className="story" style={{ maxWidth: 1000 }}>
      <h1 ref={h} tabIndex={-1} className="center">{t('theCast')}</h1>
      <Ornament />
      <div className="panel" style={{ marginBottom: '1rem' }}>
        <h2>{t('theVictim')}: {def.victim.name}</h2>
        <Rich text={def.victim.description} />
      </div>
      <div className="card-grid">
        {def.suspects.filter((s) => !s.requires).map((s) => (
          <div key={s.id} className="suspect-card" style={{ cursor: 'default' }}>
            <Portrait spec={s.portrait} size={84} label={s.name} />
            <div>
              <h3>{s.name}</h3>
              <p><em>{s.role}</em></p>
              <p>{s.tagline}</p>
            </div>
          </div>
        ))}
      </div>
      <Ornament />
      <section className="beat">
        <h2 className="center">{t('chapter', { n: 1 })}: {ch1.title}</h2>
        <Rich text={ch1.intro} />
      </section>
      <div className="row center">
        <button className="btn primary big" data-testid="begin" onClick={() => update((s) => ({ ...s, phase: 'hub' }))}>
          {t('beginInvestigation')}
        </button>
      </div>
    </main>
  );
}

export function ChapterBreak() {
  const { def, state, update } = useGame();
  const [step, setStep] = useState(0);
  const done = def.chapters[state.chapter - 1];
  const next = def.chapters[Math.min(state.chapter, 2)];
  const h = useFocusHeading(step);
  return (
    <main id="main" className="story">
      {step === 0 ? (
        <>
          <h1 ref={h} tabIndex={-1} className="center">{t('chapterComplete', { n: done.n })}</h1>
          <Ornament />
          {done.checkpoint && <div className="panel flat verdict good" style={{ marginBottom: '1rem' }}><Rich text={done.checkpoint.success} /></div>}
          <div className="beat"><Rich text={done.outro ?? ''} /></div>
          {done.talk.length > 0 && (
            <div className="talk-card">
              <h3>{t('talkItOver')}</h3>
              {done.talk.map((p, i) => <Rich key={i} text={p} />)}
            </div>
          )}
          <div className="row center">
            <button className="btn primary big" data-testid="break-next" onClick={() => setStep(1)}>{t('onwards')}</button>
          </div>
        </>
      ) : (
        <>
          <h1 ref={h} tabIndex={-1} className="center">{t('chapter', { n: next.n })}: {next.title}</h1>
          <Ornament />
          <div className="beat"><Rich text={next.intro} /></div>
          <p className="center muted">{t('leads', { name: state.players[(next.n - 1) % 2] })} — {t('leadTip')}</p>
          <div className="row center">
            <button className="btn primary big" data-testid="break-begin" onClick={() => update(beginNextChapter)}>
              {t('beginInvestigation')}
            </button>
          </div>
        </>
      )}
    </main>
  );
}
