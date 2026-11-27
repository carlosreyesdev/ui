import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const components = [
  'accordion',
  'alert',
  'avatar',
  'badge',
  'button',
  'card',
  'checkbox',
  'code',
  'code-block',
  'dialog',
  'divider',
  'drawer',
  'dropdown',
  'icon-button',
  'input',
  'kbd',
  'link',
  'logo',
  'pagination',
  'progress',
  'radio',
  'select',
  'skeleton',
  'spinner',
  'stat',
  'switch',
  'table',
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
