import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '../art/Icon';
import {
  abilityReady, doCombine, doPuzzle, hasFn, puzzleOpen, suspectVisible, spendAbility,
} from '../engine/engine';
import type { DocumentSpec, Evidence } from '../engine/types';
import { evalReq } from '../engine/req';
import { t } from '../i18n';
import { Modal, Rich, useGame } from './common';
import type { HubNav } from './Hub';
import { Portrait } from '../art/Portrait';

export function GainList({ keys }: { keys: string[] }) {
  const { idx } = useGame();
  const items = keys.map((k) => idx.evidence.get(k)).filter(Boolean) as Evidence[];
  const facts = keys.filter((k) => idx.facts.has(k)).length;
  if (!items.length && !facts) return null;
  return (
    <div className="gain">
      {items.map((e) => (
        <span key={e.id} className="badge">+ {e.name}</span>
      ))}
      {facts > 0 && <span className="badge soft">✎ {t('toastFact')}</span>}
    </div>
  );
}

export function DocView({ doc }: { doc: DocumentSpec }) {
  const [zoom, setZoom] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const close = () => { setZoom(null); window.setTimeout(() => opener.current?.focus(), 0); };
  return (
    <>
      <div className={`doc style-${doc.style}`}>
        {doc.title && <h4>{doc.title}</h4>}
        <Rich text={doc.body} />
        {doc.signature && <div className="sig">{doc.signature}</div>}
      </div>
      <button className="btn small" ref={opener} onClick={() => setZoom(1.25)} data-testid="read-closely">🔎 {t('readClosely')}</button>
      {zoom !== null && createPortal(
        <div
          className="zoom-view"
          role="dialog"
          aria-modal="true"
          aria-label={doc.title ?? t('readClosely')}
          onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } }}
        >
          <div className="bar">
            <button className="btn small zoom-step" onClick={() => setZoom(Math.max(0.8, zoom - 0.25))} aria-label={t('zoomOut')}>−</button>
            <span className="zoom-level" aria-live="polite">{Math.round(zoom * 100)}%</span>
            <button className="btn small zoom-step" onClick={() => setZoom(Math.min(2.5, zoom + 0.25))} aria-label={t('zoomIn')}>+</button>
            <button className="btn small primary" autoFocus onClick={close}>{t('close')}</button>
          </div>
          <div className="scroller">
            <div className={`doc style-${doc.style}`} style={{ fontSize: `${zoom}rem` }}>
              {doc.title && <h4>{doc.title}</h4>}
              <Rich text={doc.body} />
              {doc.signature && <div className="sig">{doc.signature}</div>}
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}

export function EvidenceTab({ nav }: { nav: HubNav }) {
  const { def, state } = useGame();
  const has = hasFn(state);
  const [open, setOpen] = useState<string | null>(null);
  const held = state.keys.map((k) => def.evidence.find((e) => e.id === k)).filter(Boolean) as Evidence[];
  const markers = state.hintLevel !== 'brainy';
  return (
    <>
      <h1>{t('tabEvidence')} <span className="muted small-text">({held.length})</span></h1>
      {held.length === 0 && <p className="muted">{t('noEvidence')}</p>}
      <div className="card-grid tight">
        {held.map((e) => {
          const locked = e.puzzle && !state.done.includes(`puzzle:${e.puzzle}`);
          return (
            <button key={e.id} className="ev-card" data-testid={`ev-${e.id}`} onClick={() => setOpen(e.id)}>
              {markers && !state.seen.includes(e.id) && <span className="badge">{t('newBadge')}</span>}
              {!markers || state.seen.includes(e.id) ? (e.bonus ? <span className="badge soft">★</span> : null) : null}
              <Icon name={e.icon} />
              <span className="name">{e.name}{locked ? ' 🔒' : ''}</span>
              <span className="short">{!locked && e.revealed?.short ? e.revealed.short : e.short}</span>
            </button>
          );
        })}
      </div>
      {open && has(open) && <EvidenceDetail key={open} id={open} onClose={() => setOpen(null)} nav={nav} />}
    </>
  );
}

function EvidenceDetail({ id, onClose, nav }: { id: string; onClose: () => void; nav: HubNav }) {
  const { def, idx, state, update, apply } = useGame();
  const e = idx.evidence.get(id)!;
  const has = hasFn(state);
  const [mode, setMode] = useState<'view' | 'combine' | 'show'>('view');
  const [combo, setCombo] = useState<{ title: string; text: string; keys: string[] } | null>(null);
  const [answer, setAnswer] = useState('');
  const [lockMsg, setLockMsg] = useState<{ ok: boolean; text: string; keys?: string[] } | null>(null);

  useEffect(() => {
    if (!state.seen.includes(id)) update((s) => (s.seen.includes(id) ? s : { ...s, seen: [...s.seen, id] }));
  }, [id, state.seen, update]);

  const puzzle = e.puzzle ? idx.puzzles.get(e.puzzle) : undefined;
  const solved = puzzle ? state.done.includes(`puzzle:${puzzle.id}`) : false;
  const showRevealed = puzzle && solved && e.revealed;
  const description = showRevealed ? e.revealed!.description : e.description;
  const doc = showRevealed ? e.revealed!.document ?? e.document : e.document;
  const rogueIdx = state.classes?.indexOf('rogue') ?? -1;
  const others = state.keys.filter((k) => k !== id && idx.evidence.has(k)).map((k) => idx.evidence.get(k)!);
  // Cozy/Classic nudge: this item links with something already in the bag.
  const linkable = state.hintLevel !== 'brainy' && def.combos.some((c) => {
    const other = c.a === id ? c.b : c.b === id ? c.a : null;
    return !!other && has(other) && evalReq(c.requires, has) && !state.done.includes(`combo:${c.id}`);
  });

  const tryCode = (byAbility = false) => {
    if (!puzzle) return;
    const o = doPuzzle(def, state, puzzle.id, answer, byAbility);
    if (o.ok && byAbility) {
      apply({ ...o, state: spendAbility(o.state, rogueIdx as 0 | 1) });
    } else apply(o);
    setLockMsg({ ok: !!o.ok, text: o.text ?? '', keys: o.newKeys });
  };

  return (
    <Modal title={e.name} onClose={onClose}>
      <div className="ev-detail-head">
        <Icon name={e.icon} size={72} />
        <div>
          <p style={{ margin: 0 }}><em>{showRevealed && e.revealed?.short ? e.revealed.short : e.short}</em></p>
          {e.optional && <span className="badge soft">{t('optionalItem')}</span>}
        </div>
      </div>
      {mode === 'view' && (
        <>
          <div style={{ marginTop: '0.8rem' }}><Rich text={description} /></div>
          {doc && <DocView doc={doc} />}
          {puzzle && !solved && puzzleOpen(idx, puzzle, has) && (
            <div className="lock-box">
              <h3>🔒 {puzzle.title}</h3>
              <Rich text={puzzle.prompt} />
              <form
                className="row"
                onSubmit={(ev) => { ev.preventDefault(); tryCode(); }}
              >
                <label className="sr-only" htmlFor="code-in">{t('enterCode')}</label>
                <input
                  id="code-in"
                  type="text"
                  inputMode={puzzle.input === 'numeric' ? 'numeric' : 'text'}
                  autoComplete="off"
                  maxLength={puzzle.length ? puzzle.length + 4 : 40}
                  value={answer}
                  placeholder={t('enterCode')}
                  onChange={(ev) => setAnswer(ev.target.value)}
                  style={{ flex: 1, minWidth: '8rem' }}
                  data-testid="code-input"
                />
                <button className="btn primary" type="submit" data-testid="code-submit">{t('tryCode')}</button>
              </form>
              {rogueIdx >= 0 && abilityReady(state, rogueIdx as 0 | 1) && (
                <button className="btn small" style={{ marginTop: '0.5rem' }} onClick={() => tryCode(true)}>
                  🗝 {t('useRogue', { name: state.players[rogueIdx] })}
                </button>
              )}
            </div>
          )}
          {lockMsg && (
            <div className={`panel flat verdict${lockMsg.ok ? ' good' : ''}`} role="alert" style={{ marginTop: '0.6rem' }}>
              <Rich text={lockMsg.text} />
              {lockMsg.keys && <GainList keys={lockMsg.keys} />}
            </div>
          )}
          {combo && (
            <div className={`panel flat verdict${combo.keys.length ? ' good' : ''}`} role="alert" style={{ marginTop: '0.6rem' }}>
              <h3>{combo.title}</h3>
              <Rich text={combo.text} />
              <GainList keys={combo.keys} />
            </div>
          )}
          {linkable && <p className="muted small-text" data-testid="link-hint">🔗 {t('linkHint')}</p>}
          <div className="row" style={{ marginTop: '1rem' }}>
            <button className="btn" onClick={() => { setMode('combine'); setCombo(null); }} disabled={!others.length} data-testid="combine">
              ⚭ {t('combineWith')}
            </button>
            <button className="btn" onClick={() => setMode('show')} data-testid="show-to">🗣 {t('showTo')}</button>
          </div>
        </>
      )}
      {mode === 'combine' && (
        <>
          <p>{t('combinePick', { name: e.name })}</p>
          <div className="card-grid tight">
            {others.map((o) => (
              <button
                key={o.id}
                className="ev-card"
                data-testid={`combine-${o.id}`}
                onClick={() => {
                  const r = doCombine(def, state, id, o.id);
                  if (r.ok) {
                    apply(r);
                    const c = def.combos.find((x) => (x.a === id && x.b === o.id) || (x.b === id && x.a === o.id));
                    setCombo({ title: c?.title ?? t('combineTitle'), text: r.text ?? '', keys: r.newKeys });
                  } else {
                    setCombo({ title: `${e.name} + ${o.name}`, text: t('combineNothing'), keys: [] });
                  }
                  setMode('view');
                }}
              >
                <Icon name={o.icon} size={40} />
                <span className="name">{o.name}</span>
              </button>
            ))}
          </div>
          <button className="btn" style={{ marginTop: '0.8rem' }} onClick={() => setMode('view')}>{t('cancel')}</button>
        </>
      )}
      {mode === 'show' && (
        <>
          <div className="stack">
            {def.suspects.filter((s) => suspectVisible(s, has)).map((s) => (
              <button
                key={s.id}
                className="suspect-card"
                data-testid={`showto-${s.id}`}
                onClick={() => { onClose(); nav.go('suspects', { suspect: s.id, present: id }); }}
              >
                <Portrait spec={s.portrait} size={48} label="" />
                <div><h3>{s.name}</h3><p>{s.role}</p></div>
              </button>
            ))}
          </div>
          <button className="btn" style={{ marginTop: '0.8rem' }} onClick={() => setMode('view')}>{t('cancel')}</button>
        </>
      )}
    </Modal>
  );
}
