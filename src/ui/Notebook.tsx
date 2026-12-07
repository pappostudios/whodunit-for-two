import { useEffect, useState } from 'react';
import { hasFn } from '../engine/engine';
import { evalReq } from '../engine/req';
import type { Fact } from '../engine/types';
import { t } from '../i18n';
import { Rich, useGame } from './common';

type Sub = 'clues' | 'statements' | 'timeline' | 'lies' | 'notes';

export function clock(min: number) {
  const m = ((min % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60);
  return `${String(h).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

export function Notebook() {
  const { def, idx, state, update } = useGame();
  const [sub, setSub] = useState<Sub>('clues');
  const [who, setWho] = useState<string>('');
  const [notes, setNotes] = useState(state.notes);
  const has = hasFn(state);

  useEffect(() => {
    const id = window.setTimeout(() => {
      if (notes !== state.notes) update((s) => ({ ...s, notes }));
    }, 400);
    return () => clearTimeout(id);
  }, [notes, state.notes, update]);

  const facts = state.keys.map((k) => idx.facts.get(k)).filter(Boolean) as Fact[];
  const exposedClaims = new Set(
    def.contradictions
      .filter((c) => has(c.claim) && (state.noticed.includes(c.id) || (c.grants?.length ? c.grants.every(has) : false) || evalReq(c.disprovedBy, has) && state.noticed.includes(c.id)))
      .map((c) => c.claim),
  );
  const exposed = def.contradictions.filter((c) => exposedClaims.has(c.claim) && has(c.claim));
  const filtered = (list: Fact[]) => (who ? list.filter((f) => f.about?.includes(who) || f.who?.includes(who)) : list);
  const people = def.suspects.filter((s) => facts.some((f) => f.about?.includes(s.id) || f.who?.includes(s.id)));

  const subs: { id: Sub; label: string }[] = [
    { id: 'clues', label: t('nbClues') },
    { id: 'statements', label: t('nbStatements') },
    { id: 'timeline', label: t('nbTimeline') },
    { id: 'lies', label: `${t('nbLies')} (${exposed.length})` },
    { id: 'notes', label: t('nbNotes') },
  ];

  const clues = filtered(facts.filter((f) => f.kind !== 'claim'));
  const claims = filtered(facts.filter((f) => f.kind === 'claim'));
  const timed = filtered(facts.filter((f) => f.time)).sort((a, b) => a.time!.start - b.time!.start || (a.kind === 'claim' ? 1 : -1));

  return (
    <>
      <h1>{t('tabNotebook')}</h1>
      <div className="subtabs" role="tablist">
        {subs.map((s) => (
          <button key={s.id} role="tab" aria-selected={sub === s.id} className="btn small" onClick={() => setSub(s.id)} data-testid={`nb-${s.id}`}>
            {s.label}
          </button>
        ))}
      </div>
      {sub !== 'notes' && sub !== 'lies' && people.length > 0 && (
        <label className="row" style={{ marginBottom: '0.8rem', flexWrap: 'nowrap' }}>
          <span className="small-text" style={{ whiteSpace: 'nowrap' }}>👤</span>
          <select value={who} onChange={(e) => setWho(e.target.value)} aria-label={t('filterAll')}>
            <option value="">{t('filterAll')}</option>
            {people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </label>
      )}
      <div role="tabpanel">
        {sub === 'clues' && (clues.length ? (
          <ul className="fact-list">{clues.map((f) => <li key={f.id}><Rich text={f.text} /></li>)}</ul>
        ) : <p className="muted">{t('noFacts')}</p>)}
        {sub === 'statements' && (claims.length ? (
          <ul className="fact-list">
            {claims.map((f) => (
              <li key={f.id} className={`claim${exposedClaims.has(f.id) ? ' exposed' : ''}`}>
                {exposedClaims.has(f.id) && <span className="badge" style={{ background: 'var(--bad)' }}>{t('exposed')}</span>} <Rich text={f.text} className="inline-rich" />
              </li>
            ))}
          </ul>
        ) : <p className="muted">{t('noFacts')}</p>)}
        {sub === 'timeline' && (timed.length ? (
          <ol className="timeline">
            {timed.map((f) => (
              <li key={f.id} className={f.kind === 'claim' ? 'claim' : ''}>
                <time>{clock(f.time!.start)}{f.time!.end !== undefined ? `–${clock(f.time!.end)}` : ''}</time>
                {f.kind === 'claim' && <span className="badge soft">{t('claim')}</span>}{' '}
                <Rich text={f.text} className="inline-rich" />
              </li>
            ))}
          </ol>
        ) : <p className="muted">{t('timelineEmpty')}</p>)}
        {sub === 'lies' && (exposed.length ? (
          <ul className="fact-list">
            {exposed.map((c) => (
              <li key={c.id} className="exposed">
                <p className="muted small-text" style={{ margin: 0 }}>“{idx.facts.get(c.claim)?.text}”</p>
                <Rich text={c.text} />
              </li>
            ))}
          </ul>
        ) : <p className="muted">{t('noFacts')}</p>)}
        {sub === 'notes' && (
          <label>
            <span className="sr-only">{t('nbNotes')}</span>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t('notesPlaceholder')} data-testid="notes" />
          </label>
        )}
      </div>
    </>
  );
}
