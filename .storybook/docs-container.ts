import { createElement, useEffect, useState, type ReactNode } from 'react';
import { DocsContainer, type DocsContainerProps } from '@storybook/addon-docs/blocks';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { getStorybookTheme, resolveThemeName, type CrThemeName } from './theme';

type DocsContainerWithChildren = DocsContainerProps & { children?: ReactNode };

function getInitialTheme(context: DocsContainerProps['context']): CrThemeName {
  const storeGlobals = (
    context as { store?: { userGlobals?: { globals?: Record<string, unknown> } } }
  )?.store?.userGlobals?.globals;

  if (storeGlobals && 'theme' in storeGlobals) {
    return resolveThemeName(storeGlobals.theme);
  }

  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') {
      return attr;
    }
  }

  return 'dark';
}

export function CrDocsContainer({ children, context, ...props }: DocsContainerWithChildren) {
  const [themeName, setThemeName] = useState<CrThemeName>(() => getInitialTheme(context));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeName);
  }, [themeName]);

  useEffect(() => {
    const channel = context?.channel;
    if (!channel) return;

    const handleGlobals = (payload: { globals?: Record<string, unknown> }) => {
      if (payload?.globals && 'theme' in payload.globals) {
        setThemeName(resolveThemeName(payload.globals.theme));
      }
    };

    channel.on(GLOBALS_UPDATED, handleGlobals);
    channel.on(SET_GLOBALS, handleGlobals);

    return () => {
      channel.off(GLOBALS_UPDATED, handleGlobals);
      channel.off(SET_GLOBALS, handleGlobals);
    };
  }, [context?.channel]);

  return createElement(
    DocsContainer,
    {
      ...props,
      context,
      theme: getStorybookTheme(themeName),
    },
    children,
  );
}
