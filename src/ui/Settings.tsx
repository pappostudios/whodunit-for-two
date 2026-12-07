import { LOCALES, t } from '../i18n';
import { Modal, useSettings } from './common';
import { startAmbience } from '../audio/ambience';

export function SettingsModal({ onClose, theme, onRestart }: { onClose: () => void; theme: string; onRestart?: () => void }) {
  const { settings, setSettings } = useSettings();
  const sizes = ['A', 'A', 'A', 'A'];
  return (
    <Modal title={t('settings')} onClose={onClose}>
      <div className="stack">
        <div>
          <div id="ts-label" style={{ fontWeight: 600 }}>{t('textSize')}</div>
          <div className="row" role="radiogroup" aria-labelledby="ts-label">
            {sizes.map((a, i) => (
              <button
                key={i}
                className="choice"
                role="radio"
                aria-checked={settings.textSize === i}
                aria-label={`${t('textSize')} ${i + 1}`}
                style={{ fontSize: `${0.85 + i * 0.2}rem`, minWidth: 56, textAlign: 'center' }}
                onClick={() => setSettings({ textSize: i as 0 | 1 | 2 | 3 })}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
        <label className="row">
          <input type="checkbox" checked={settings.reduceMotion} onChange={(e) => setSettings({ reduceMotion: e.target.checked })} style={{ width: 24, height: 24 }} />
          {t('reduceMotion')}
        </label>
        <div>
          <label className="row">
            <input
              type="checkbox"
              checked={settings.sound}
              onChange={(e) => {
                setSettings({ sound: e.target.checked });
                if (e.target.checked) startAmbience(theme as 'fantasy', settings.volume);
              }}
              style={{ width: 24, height: 24 }}
            />
            {t('sound')}
          </label>
          <p className="muted small-text">{t('soundDesc')}</p>
          {settings.sound && (
            <label>
              {t('volume')}
              <input type="range" min={0} max={1} step={0.05} value={settings.volume} onChange={(e) => setSettings({ volume: Number(e.target.value) })} style={{ width: '100%', minHeight: 44 }} />
            </label>
          )}
        </div>
        <label>
          {t('language')}
          <select value={settings.lang} onChange={(e) => setSettings({ lang: e.target.value })}>
            {Object.values(LOCALES).map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}
          </select>
        </label>
        {onRestart && (
          <button className="btn danger" onClick={() => { if (window.confirm(t('confirmNewGame'))) onRestart(); }}>
            {t('restartCase')}
          </button>
        )}
        <button className="btn primary" onClick={onClose}>{t('close')}</button>
      </div>
    </Modal>
  );
}
