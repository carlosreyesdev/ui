import type { Preview } from '@storybook/web-components-vite';
import { setCustomElementsManifest } from '@storybook/web-components-vite';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import customElements from '../custom-elements.json';
import { extractCemArgTypes, extractCemComponentDescription } from './cem-arg-types';
import { CrDocsContainer } from './docs-container';
import { crDarkTheme } from './theme';
import '../src/tokens/index.css';

setCustomElementsManifest(customElements);

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute({
      themes: {
        dark: 'dark',
        light: 'light',
      },
      defaultTheme: 'dark',
      attributeName: 'data-theme',
    }),
  ],
  parameters: {
    docs: {
      container: CrDocsContainer,
      theme: crDarkTheme,
      extractArgTypes: extractCemArgTypes,
      extractComponentDescription: extractCemComponentDescription,
    },
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Introduction',
          ['Getting Started', 'Frameworks & Theming'],
          'Foundations',
          'Brand',
          'Patterns',
          'Components',
          '*',
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
  },
};

export default preview;
