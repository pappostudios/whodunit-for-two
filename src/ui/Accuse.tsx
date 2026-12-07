import { useState } from 'react';
import { Portrait } from '../art/Portrait';
import { doAccuse, objectiveStatus } from '../engine/engine';
import { t } from '../i18n';
import { Modal, Rich, useGame } from './common';

export function Accuse({ onClose }: { onClose: () => void }) {
  const { def, state, update } = useGame();
  const [who, setWho] = useState<string | null>(null);
  const [how, setHow] = useState<string | null>(null);
  const [why, setWhy] = useState<string | null>(null);
  const [verdict, setVerdict] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const thin = objectiveStatus(def.chapters[2], state).some((x) => !x.done);
  const suspects = def.suspects.filter((s) => !s.npc && !s.requires || (!s.npc && state.keys.length > 0 && s.requires && true));

  const submit = () => {
    const r = doAccuse(def, state, who!, how!, why!);
    if (r.correct) {
      update(() => r.state);
      return;
    }
    update(() => r.state);
    setVerdict(r.feedback);
    setConfirming(false);
  };

  return (
    <Modal title={t('accuseTitle')} onClose={onClose} wide>
      <p className="muted">{t('accuseSub')}</p>
      {thin && <p className="bad-text small-text">{t('accuseThin')}</p>}
      <fieldset>
        <legend>{t('who')}</legend>
        <div className="accuse-grid" role="radiogroup" aria-label={t('who')}>
          {suspects.map((s) => (
            <button key={s.id} className="choice" role="radio" aria-checked={who === s.id} onClick={() => { setWho(s.id); setVerdict(null); }} data-testid={`acc-who-${s.id}`}>
              <Portrait spec={s.portrait} size={64} label="" />
              <strong>{s.name}</strong>
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{t('how')}</legend>
        <div className="stack" role="radiogroup" aria-label={t('how')}>
          {def.accusation.methods.map((m) => (
            <button key={m.id} className="choice" role="radio" aria-checked={how === m.id} onClick={() => { setHow(m.id); setVerdict(null); }} data-testid={`acc-how-${m.id}`}>
              <Rich text={m.label} className="inline-rich" />
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{t('why')}</legend>
        <div className="stack" role="radiogroup" aria-label={t('why')}>
          {def.accusation.motives.map((m) => (
            <button key={m.id} className="choice" role="radio" aria-checked={why === m.id} onClick={() => { setWhy(m.id); setVerdict(null); }} data-testid={`acc-why-${m.id}`}>
              <Rich text={m.label} className="inline-rich" />
            </button>
          ))}
        </div>
      </fieldset>
      {verdict && (
        <div className="panel flat verdict" role="alert" data-testid="verdict">
          <h3>{def.authority}</h3>
          <Rich text={verdict} />
          <button className="btn small" onClick={onClose}>{t('tryAgain')}</button>
        </div>
      )}
      <div className="row end" style={{ marginTop: '1rem' }}>
        {!confirming ? (
          <button className="btn primary big" disabled={!who || !how || !why} onClick={() => setConfirming(true)} data-testid="acc-submit">
            {t('accuseBtn')}
          </button>
        ) : (
          <div className="stack" style={{ alignItems: 'flex-end' }}>
            <p style={{ margin: 0 }}><strong>{t('accuseConfirm')}</strong></p>
            <div className="row">
              <button className="btn" onClick={() => setConfirming(false)}>{t('cancel')}</button>
              <button className="btn primary big" onClick={submit} data-testid="acc-confirm" autoFocus>{t('yes')}!</button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
