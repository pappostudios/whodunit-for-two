import { useCallback, useEffect, useMemo, useState } from 'react';
import { getLocale, setLocale, t } from '../i18n';
import { loadSettings, saveSettings, type Settings } from '../store/settings';
import type { ClassId, HintLevel } from '../engine/types';
import { SettingsCtx } from './common';
import { Home } from './Home';
import { Game } from './Game';
import { setVolume, stopAmbience } from '../audio/ambience';

export type Route =
  | { screen: 'home' }
  | { screen: 'game'; caseId: string; fresh?: { players: [string, string]; hintLevel: HintLevel; classes?: [ClassId, ClassId] | null } };

export function App() {
  const [settings, setS] = useState<Settings>(() => loadSettings());
  const [route, setRoute] = useState<Route>({ screen: 'home' });
  // Set the language before rendering, so the first paint is already in the right language and direction.
  if (getLocale().code !== settings.lang) setLocale(settings.lang);

  const setSettings = useCallback((p: Partial<Settings>) => {
    setS((prev) => {
      const next = { ...prev, ...p };
      saveSettings(next);
      return next;
    });
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.dataset.text = String(settings.textSize);
    html.dataset.motion = settings.reduceMotion ? 'reduce' : 'full';
  }, [settings.textSize, settings.reduceMotion]);

  useEffect(() => {
    if (!settings.sound) stopAmbience();
    else setVolume(settings.volume);
  }, [settings.sound, settings.volume]);

  useEffect(() => {
    if (route.screen === 'home') document.documentElement.dataset.theme = 'home';
  }, [route]);

  const api = useMemo(() => ({ settings, setSettings }), [settings, setSettings]);

  return (
    <SettingsCtx.Provider value={api}>
      <a className="skip-link btn" href="#main">{t('skipToContent')}</a>
      {route.screen === 'home' ? (
        <Home onPlay={(r) => setRoute(r)} />
      ) : (
        <Game key={route.caseId + (route.fresh ? ':new' : '')} caseId={route.caseId} fresh={route.fresh} onExit={() => setRoute({ screen: 'home' })} />
      )}
    </SettingsCtx.Provider>
  );
}
