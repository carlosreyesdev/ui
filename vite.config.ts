import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const components = [
  'alert',
  'badge',
  'button',
  'card',
  'checkbox',
  'dialog',
  'divider',
  'icon-button',
  'input',
  'link',
  'radio',
  'select',
  'switch',
  'tabs',
  'textarea',
  'toast',
  'tooltip',
];

const componentEntries = Object.fromEntries(
  components.map((name) => [
    `components/${name}`,
    resolve(import.meta.dirname, `src/components/${name}/${name}.ts`),
  ]),
);

export default defineConfig({
  build: {
    lib: {
      entry: {
        index: resolve(import.meta.dirname, 'src/index.ts'),
        ...componentEntries,
      },
      formats: ['es'],
      cssFileName: 'tokens',
    },
    rolldownOptions: {
      external: [/^lit(\/.*)?$/],
    },
    sourcemap: true,
    emptyOutDir: true,
  },
});
