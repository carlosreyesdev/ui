import { create } from 'storybook/theming';
import type { ThemeVars } from 'storybook/theming';

export type CrThemeName = 'dark' | 'light';

const fontBase = "'Roboto', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const fontCode = "'Roboto Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export const crDarkTheme: ThemeVars = create({
  base: 'dark',
  brandTitle: '@carlosreyesdev/ui',

  colorPrimary: '#33dfbd',
  colorSecondary: '#0c7863',

  appBg: '#0a0a0a',
  appContentBg: '#121212',
  appHoverBg: '#2b2b2b',
  appPreviewBg: '#0a0a0a',
  appBorderColor: '#2b2b2b',
  appBorderRadius: 0,

  fontBase,
  fontCode,

  textColor: '#ffffff',
  textInverseColor: '#0a0a0a',
  textMutedColor: '#8c98a4',

  barTextColor: '#dbe1e6',
  barHoverColor: '#33dfbd',
  barSelectedColor: '#33dfbd',
  barBg: '#121212',

  buttonBg: '#1b1b1b',
  buttonBorder: '#464d54',
  booleanBg: '#2b2b2b',
  booleanSelectedBg: '#0c7863',

  inputBg: '#0a0a0a',
  inputBorder: '#464d54',
  inputTextColor: '#ffffff',
  inputBorderRadius: 0,
});

export const crLightTheme: ThemeVars = create({
  base: 'light',
  brandTitle: '@carlosreyesdev/ui',

  colorPrimary: '#0c7863',
  colorSecondary: '#0c7863',

  appBg: '#f6f8f9',
  appContentBg: '#ffffff',
  appHoverBg: '#eef1f4',
  appPreviewBg: '#ffffff',
  appBorderColor: '#dbe1e6',
  appBorderRadius: 0,

  fontBase,
  fontCode,

  textColor: '#0a0a0a',
  textInverseColor: '#ffffff',
  textMutedColor: '#636e79',

  barTextColor: '#2b2b2b',
  barHoverColor: '#0c7863',
  barSelectedColor: '#0c7863',
  barBg: '#f6f8f9',

  buttonBg: '#ffffff',
  buttonBorder: '#0a0a0a',
  booleanBg: '#dbe1e6',
  booleanSelectedBg: '#33dfbd',

  inputBg: '#ffffff',
  inputBorder: '#0a0a0a',
  inputTextColor: '#0a0a0a',
  inputBorderRadius: 0,
});

export function resolveThemeName(value: unknown): CrThemeName {
  return value === 'light' ? 'light' : 'dark';
}

export function getStorybookTheme(value: unknown): ThemeVars {
  return resolveThemeName(value) === 'light' ? crLightTheme : crDarkTheme;
}
