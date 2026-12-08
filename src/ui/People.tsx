import { useEffect, useRef, useState } from 'react';
import { Portrait } from '../art/Portrait';
import { Icon } from '../art/Icon';
import { doPresent, doTopic, hasFn, leadIndex, presentEntry, presentId, presentReaction, suspectVisible, topicOpen } from '../engine/engine';
import type { Line, Suspect } from '../engine/types';
import { t } from '../i18n';
import { reducedMotion, Rich, useGame } from './common';
import type { HubNav } from './Hub';
import { GainList } from './EvidenceTab';

export function People({ nav }: { nav: HubNav }) {
  const { def, state } = useGame();
  const has = hasFn(state);
  const s = nav.suspect ? def.suspects.find((x) => x.id === nav.suspect) : undefined;
  if (s && suspectVisible(s, has)) return <SuspectView s={s} nav={nav} />;
  const list = def.suspects.filter((x) => suspectVisible(x, has));
  return (
    <>
      <h1>{t('tabSuspects')}</h1>
      <div className="card-grid">
        {list.map((x) => {
          const fresh = x.topics.some((tp) => topicOpen(x, tp, has) && !state.done.includes(`topic:${x.id}:${tp.id}`));
          return (
            <button key={x.id} className="suspect-card" data-testid={`suspect-${x.id}`} onClick={() => nav.go('suspects', { suspect: x.id })}>
              <Portrait spec={x.portrait} size={72} label="" />
              <div>
                <h3>{x.name}</h3>
                <p><em>{x.role}</em></p>
                <p>{x.tagline}</p>
              </div>
              {fresh && state.hintLevel !== 'brainy' && <span className="badge" style={{ position: 'absolute', top: 6, insetInlineEnd: 6 }}>?</span>}
            </button>
          );
        })}
      </div>
    </>
  );
}

interface Exchange {
  q: string;
  lines: Line[];
  keys: string[];
}

export function speakerName(sp: string, s: Suspect | undefined, ctx: { players: [string, string]; chapter: number }, names: Map<string, string>): { name: string; cls: string } {
  const lead = ((ctx.chapter - 1) % 2) as 0 | 1;
  if (sp === 's' && s) return { name: s.name, cls: 'them' };
  if (sp === 'n') return { name: '', cls: 'narr' };
  if (sp === 'lead') return { name: ctx.players[lead], cls: 'us' };
  if (sp === 'partner') return { name: ctx.players[1 - lead], cls: 'us' };
  if (sp === 'p1') return { name: ctx.players[0], cls: 'us' };
  if (sp === 'p2') return { name: ctx.players[1], cls: 'us' };
  return { name: names.get(sp) ?? sp, cls: 'them' };
}

export function Dialogue({ lines, s, defaultSpeaker = 's' }: { lines: Line[]; s?: Suspect; defaultSpeaker?: string }) {
  const { def, state } = useGame();
  const names = new Map(def.suspects.map((x) => [x.id, x.name]));
  return (
    <div className="dialogue">
      {lines.map((ln, i) => {
        const [sp, text] = typeof ln === 'string' ? [defaultSpeaker, ln] : ln;
        const who = speakerName(sp, s, state, names);
        return (
          <div key={i} className={`bubble ${who.cls}`}>
            {who.name && <span className="who">{who.name}</span>}
            <Rich text={text} />
          </div>
        );
      })}
    </div>
  );
}

function SuspectView({ s, nav }: { s: Suspect; nav: HubNav }) {
  const { def, idx, state, apply } = useGame();
  const has = hasFn(state);
  const [log, setLog] = useState<Exchange[]>([]);
  const [picking, setPicking] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  // presented from the evidence tab
  useEffect(() => {
    if (nav.present) {
      const ev = idx.evidence.get(nav.present);
      if (ev) {
        const o = doPresent(def, state, s.id, ev.id);
        apply(o);
        setLog((l) => [...l, { q: `${t('presentEvidence')}: ${ev.name}`, lines: o.ok ? o.lines ?? [] : [...(o.lines ?? []), ['n', t('noReaction')] as Line], keys: o.newKeys }]);
      }
      nav.clearPresent();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nav.present]);

  useEffect(() => {
    logRef.current?.lastElementChild?.scrollIntoView?.({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
  }, [log.length]);

  const topics = s.topics.filter((tp) => topicOpen(s, tp, has));
  const held = state.keys.filter((k) => idx.evidence.has(k)).map((k) => idx.evidence.get(k)!);
  const lead = state.players[leadIndex(state)];

  return (
    <>
      <div className="row" style={{ marginBottom: '0.6rem' }}>
        <button className="btn small" onClick={() => nav.go('suspects', { suspect: null })}>{t('backArrow')} {t('back')}</button>
      </div>
      <div className="suspect-head">
        <Portrait spec={s.portrait} size={132} label={s.name} />
        <div className="info">
          <h1 style={{ marginBottom: '0.1em' }}>{s.name}</h1>
          <p className="muted"><em>{s.role}</em></p>
          <Rich text={s.bio} />
        </div>
      </div>
      <h2>{t('ask')}</h2>
      <div className="topics">
        {topics.map((tp) => {
          const done = state.done.includes(`topic:${s.id}:${tp.id}`);
          return (
            <button
              key={tp.id}
              className="btn"
              data-testid={`topic-${s.id}-${tp.id}`}
              onClick={() => {
                const o = doTopic(def, state, s.id, tp.id);
                apply(o);
                setLog((l) => [...l, { q: tp.label, lines: o.lines ?? [], keys: o.newKeys }]);
              }}
            >
              {done ? <span className="done-mark" aria-label={t('asked')}>✓</span> : <span aria-hidden="true">💬</span>}
              <Rich text={tp.label} className="inline-rich" />
            </button>
          );
        })}
      </div>
      <button className="btn" onClick={() => setPicking((p) => !p)} aria-expanded={picking} data-testid="present-open" disabled={!held.length}>
        🗂 {t('presentEvidence')}
      </button>
      {picking && (
        <div className="panel flat" style={{ marginTop: '0.6rem' }}>
          <p>{t('presentPick', { name: s.name })}</p>
          <div className="card-grid tight">
            {held.map((ev) => {
              const reacts = !!presentReaction(s, ev.id, has);
              const done = reacts && state.done.includes(presentId(s.id, ev.id, presentEntry(s, ev.id, has)));
              return (
                <button
                  key={ev.id}
                  className="ev-card"
                  data-testid={`present-${ev.id}`}
                  onClick={() => {
                    const o = doPresent(def, state, s.id, ev.id);
                    apply(o);
                    setPicking(false);
                    setLog((l) => [...l, { q: `${t('presentEvidence')}: ${ev.name}`, lines: o.ok ? o.lines ?? [] : [...(o.lines ?? []), ['n', t('noReaction')] as Line], keys: o.newKeys }]);
                  }}
                >
                  {done && reacts && <span className="badge soft">✓</span>}
                  <Icon name={ev.icon} size={40} />
                  <span className="name">{ev.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      {log.length > 0 && (
        <section aria-label={t('conversation')} style={{ marginTop: '1.2rem' }} aria-live="polite">
          <h2>{t('conversation')}</h2>
          <div className="stack" ref={logRef}>
            {log.map((ex, i) => (
              <div key={i} className="stack" style={{ gap: '0.5rem' }}>
                <div className="bubble us"><span className="who">{lead}</span><Rich text={ex.q} /></div>
                <Dialogue lines={ex.lines} s={s} />
                <GainList keys={ex.keys} />
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
