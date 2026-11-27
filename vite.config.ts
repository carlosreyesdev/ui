import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: {
        index: resolve(import.meta.dirname, 'src/index.ts'),
        'components/button': resolve(import.meta.dirname, 'src/components/button/button.ts'),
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
