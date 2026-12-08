import { useMemo, useState } from 'react';
import { CASES, hasLang, metaIn } from '../cases';
import { CaseArt } from '../art/CaseArt';
import { LOCALES, t } from '../i18n';
import { deleteGame, formatDuration, listSaves } from '../store/save';
import type { HintLevel } from '../engine/types';
import { Logo, Ornament, TabIcons, useSettings } from './common';
import { SettingsModal } from './Settings';
import type { Route } from './App';

export function Home({ onPlay }: { onPlay: (r: Route) => void }) {
  const { settings, setSettings } = useSettings();
  const showHidden = typeof location !== 'undefined' && location.search.includes('dev=1');
  const lang = settings.lang;
  const cases = CASES
    .filter((c) => (showHidden || !c.meta.hidden) && hasLang(c, lang))
    .map((c) => ({ ...c, meta: metaIn(c, lang) }));
  const otherLang = Object.keys(LOCALES).find((l) => l !== lang) ?? 'en';
  const [p1, setP1] = useState(settings.players[0]);
  const [p2, setP2] = useState(settings.players[1]);
  const [level, setLevel] = useState<HintLevel>(settings.hintLevel);
  const [showSettings, setShowSettings] = useState(false);
  const [saves, setSaves] = useState(() => listSaves());
  const saveMap = useMemo(() => new Map(saves.map((s) => [s.caseId, s])), [saves]);
  const [selected, setSelected] = useState(() => cases.find((c) => c.meta.id === saves[0]?.caseId)?.meta.id ?? cases[0]?.meta.id ?? '');

  const start = () => {
    const players: [string, string] = [p1.trim() || t('player1Default'), p2.trim() || t('player2Default')];
    const existing = saveMap.get(selected);
    if (existing && !existing.solved && !window.confirm(t('confirmNewGame'))) return;
    deleteGame(selected);
    setSettings({ players: [p1.trim(), p2.trim()], hintLevel: level });
    onPlay({ screen: 'game', caseId: selected, fresh: { players, hintLevel: level } });
  };

  const levels: { id: HintLevel; name: string; desc: string }[] = [
    { id: 'cozy', name: t('cozy'), desc: t('cozyDesc') },
    { id: 'classic', name: t('classic'), desc: t('classicDesc') },
    { id: 'brainy', name: t('brainy'), desc: t('brainyDesc') },
  ];
  const inProgress = saves.filter((s) => CASES.some((c) => c.meta.id === s.caseId));

  return (
    <main id="main" className="page">
      <div className="row end">
        <button
          className="btn ghost small lang-toggle"
          data-testid="lang-toggle"
          lang={otherLang}
          title={t('switchLanguageLabel')}
          onClick={() => setSettings({ lang: otherLang })}
        >
          {t('switchLanguage')}
        </button>
        <button className="btn ghost icon-btn" aria-label={t('settings')} onClick={() => setShowSettings(true)}>
          {TabIcons.gear}
        </button>
      </div>
      <header className="home-hero">
        <Logo />
        <h1>{t('appName')}</h1>
        <p className="muted">{t('appTagline')}</p>
        <Ornament />
      </header>

      {inProgress.length > 0 && (
        <section aria-labelledby="saves-h" className="stack" style={{ marginBottom: '1.5rem' }}>
          <h2 id="saves-h">{t('savedGames')}</h2>
          {inProgress.map((s) => {
            const meta = metaIn(CASES.find((c) => c.meta.id === s.caseId)!, lang);
            return (
              <div key={s.caseId} className="panel flat row" style={{ justifyContent: 'space-between' }}>
                <div>
                  <strong>{meta.title}</strong> {s.solved && <span className="badge ok">{t('solvedBadge')}</span>}
                  <div className="muted small-text">
                    {s.players.join(' & ')} · {t('savedAt', { n: s.chapter, time: formatDuration(s.playMs) })}
                  </div>
                </div>
                <div className="row">
                  <button className="btn primary" data-testid={`continue-${s.caseId}`} onClick={() => onPlay({ screen: 'game', caseId: s.caseId })}>
                    {t('continueCase')}
                  </button>
                  <button
                    className="btn small danger"
                    onClick={() => {
                      if (window.confirm(t('confirmNewGame'))) {
                        deleteGame(s.caseId);
                        setSaves(listSaves());
                      }
                    }}
                  >
                    {t('newGame')}
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      )}

      <section aria-labelledby="cases-h">
        <h2 id="cases-h">{t('chooseCase')}</h2>
        <div className="card-grid case-grid" role="group" aria-labelledby="cases-h">
          {cases.map(({ meta }) => (
            <button
              key={meta.id}
              className="case-card"
              aria-pressed={selected === meta.id}
              data-testid={`case-${meta.id}`}
              onClick={() => setSelected(meta.id)}
            >
              <CaseArt theme={meta.theme} label="" />
              <div className="body">
                <h3>{meta.title}</h3>
                <div className="meta">
                  <span>{t('minutes', { n: meta.duration })}</span>
                  <span aria-label={`${t('difficulty')}: ${t(`diff${meta.difficulty}` as 'diff1')}`}>
                    {'●'.repeat(meta.difficulty)}{'○'.repeat(3 - meta.difficulty)} {t(`diff${meta.difficulty}` as 'diff1')}
                  </span>
                </div>
                <p style={{ fontStyle: 'italic', margin: '0.3rem 0' }}>{meta.tagline}</p>
                <p className="muted small-text" style={{ margin: 0 }}>{meta.blurb}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="names-h" style={{ marginTop: '1.6rem' }}>
        <h2 id="names-h">{t('yourNames')}</h2>
        <div className="names">
          <label>
            {t('player1')}
            <input type="text" value={p1} maxLength={20} placeholder={t('player1Default')} onChange={(e) => setP1(e.target.value)} data-testid="p1" autoComplete="off" />
          </label>
          <label>
            {t('player2')}
            <input type="text" value={p2} maxLength={20} placeholder={t('player2Default')} onChange={(e) => setP2(e.target.value)} data-testid="p2" autoComplete="off" />
          </label>
        </div>
      </section>

      <section aria-labelledby="level-h" style={{ marginTop: '1.4rem' }}>
        <h2 id="level-h">{t('hintLevel')}</h2>
        <div className="choice-grid" role="radiogroup" aria-labelledby="level-h">
          {levels.map((l) => (
            <button key={l.id} className="choice" role="radio" aria-checked={level === l.id} onClick={() => setLevel(l.id)} data-testid={`level-${l.id}`}>
              <strong>{l.name}</strong>
              <span>{l.desc}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="row center" style={{ marginTop: '1.8rem' }}>
        <button className="btn primary big" onClick={start} disabled={!selected} data-testid="start">
          {t('startCase')}
        </button>
      </div>

      <details className="panel flat" style={{ marginTop: '2rem' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 700, minHeight: 44, display: 'flex', alignItems: 'center' }}>{t('howToPlay')}</summary>
        <p>{t('howToPlayBody')}</p>
        <p className="muted small-text">{t('installHint')}</p>
      </details>

      {showSettings && <SettingsModal theme="home" onClose={() => setShowSettings(false)} />}
    </main>
  );
}
