import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const components = [
  'accordion',
  'alert',
  'avatar',
  'badge',
  'breadcrumb',
  'button',
  'card',
  'checkbox',
  'code',
  'code-block',
  'command',
  'copy-button',
  'dialog',
  'divider',
  'drawer',
  'dropdown',
  'empty-state',
  'file-upload',
  'heading',
  'icon-button',
  'input',
  'kbd',
  'link',
  'logo',
  'pagination',
  'popover',
  'progress',
  'radio',
  'segmented-control',
  'select',
  'skeleton',
  'slider',
  'spinner',
  'stat',
  'switch',
  'table',
  'tabs',
  'tag',
  'text',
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
  plugins: [
    {
      name: 'copy-base-css',
      closeBundle() {
        copyFileSync(
          resolve(import.meta.dirname, 'src/styles/base.css'),
          resolve(import.meta.dirname, 'dist/base.css'),
        );
      },
    },
  ],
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
