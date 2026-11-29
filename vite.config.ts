import { copyFileSync, mkdirSync } from 'node:fs';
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

let isLibBuild = false;
let outDir = 'dist';

export default defineConfig({
  plugins: [
    {
      name: 'copy-optional-css',
      apply: 'build',
      configResolved(config) {
        isLibBuild = Boolean(config.build.lib);
        outDir = config.build.outDir;
      },
      closeBundle() {
        if (!isLibBuild) return;
        const targetDir = resolve(import.meta.dirname, outDir);
        mkdirSync(targetDir, { recursive: true });
        for (const file of ['base.css', 'prose.css']) {
          copyFileSync(
            resolve(import.meta.dirname, `src/styles/${file}`),
            resolve(targetDir, file),
          );
        }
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
