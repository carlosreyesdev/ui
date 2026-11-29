import { addons } from 'storybook/manager-api';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { crDarkTheme, getStorybookTheme, resolveThemeName, type CrThemeName } from './theme';

addons.setConfig({
  theme: crDarkTheme,
});

addons.register('cr-theme-sync', (api) => {
  let current: CrThemeName = 'dark';

  const applyTheme = (rawTheme: unknown) => {
    const next = resolveThemeName(rawTheme);
    if (next === current) return;
    current = next;
    api.setOptions({ theme: getStorybookTheme(next) });
  };

  const handleGlobals = (payload: { globals?: Record<string, unknown> }) => {
    if (payload?.globals && 'theme' in payload.globals) {
      applyTheme(payload.globals.theme);
    }
  };

  api.on(GLOBALS_UPDATED, handleGlobals);
  api.on(SET_GLOBALS, handleGlobals);
});
