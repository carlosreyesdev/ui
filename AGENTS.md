# AGENTS.md

Framework-agnostic Lit 3 Web Components library (`<cr-*>`) with CSS design tokens, built with Vite 8 (Rolldown), TypeScript, Vitest (`happy-dom`), and Storybook 10.

## Commands

Use `pnpm` (`pnpm@12.23.0` is pinned in `package.json`). No linter or formatter is configured in this repo.

- `pnpm typecheck` — TypeScript check (`tsc --noEmit`)
- `pnpm test` — run all Vitest suites (`vitest run`)
- `pnpm test src/components/<name>/<name>.test.ts` — run a single component test file
- `pnpm test:watch` — Vitest watch mode
- `pnpm build` — full library build: `vite build && pnpm run build:types && pnpm run build:cem`
- `pnpm dev` / `pnpm storybook` — Storybook dev server on `http://localhost:6006`
- `pnpm build-storybook` — static Storybook build to `storybook-static/`

### Build order & generated files

- Always run `pnpm build` (not `build:types` before `vite build`): `vite build` sets `emptyOutDir: true` and wipes `dist/` before `tsc -p tsconfig.build.json` emits `.d.ts` files.
- `dist/`, `storybook-static/`, and `custom-elements.json` are generated and gitignored — never hand-edit them.
- `vite.config.ts` bundles `src/tokens/index.css` (via `src/index.ts`) into `dist/tokens.css` and copies `src/styles/base.css` to `dist/base.css` via the `copy-base-css` plugin.

## Architecture & Adding Components

- `src/components/<name>/` — each component module contains `<name>.ts`, `<name>.styles.ts`, `<name>.test.ts`, and `<name>.stories.ts`.
- `src/tokens/` — CSS custom properties (`colors.css`, `typography.css`, `spacing.css`, `themes.css`, aggregated in `index.css`). Dark theme is `:root` default; light theme uses `[data-theme='light']`.
- `src/styles/shared.ts` — shared Shadow DOM `resetStyles` and `focusRingStyles` (`css` tagged templates).
- `src/styles/base.css` — optional host-app base layer wrapped in `@layer cr-base`.
- `src/test/fixture.ts` — `mount<T>(markup)` and `cleanup()` test helpers.
- `TODO.md` — tracks implemented and planned components.

Adding a new component `<name>` requires updating **three** registration points in addition to creating `src/components/<name>/*`:

1. `src/components/index.ts` — export the element class(es) and public types.
2. `vite.config.ts` — add `'<name>'` to the `components` array (produces `dist/components/<name>.js`).
3. `package.json` — add `"./<name>"` to `exports`. Note the asymmetric output paths:
   - `"types": "./dist/components/<name>/<name>.d.ts"` (mirrors `src/`)
   - `"import": "./dist/components/<name>.js"` (flattened by Vite)

## Conventions & Gotchas

- **Imports:** Package is ESM (`"type": "module"`). Relative imports in `.ts` files use `.js` extensions (e.g., `import { buttonStyles } from './button.styles.js'`).
- **Lit decorators:** `tsconfig.json` uses legacy decorators (`experimentalDecorators: true`, `useDefineForClassFields: false`) with strict unused checks (`noUnusedLocals`, `noUnusedParameters`).
- **Element & event naming:** Use `cr-*` tag names, `Cr*` class names, and `cr-*` custom events dispatched with `{ bubbles: true, composed: true }` so events cross Shadow DOM boundaries.
- **Shadow DOM styles:** Include `resetStyles` (and `focusRingStyles` for interactive elements) from `src/styles/shared.ts` in `static override styles`. Reference `--cr-*` semantic tokens with fallback values.
- **Types & CEM metadata:** Declare `HTMLElementTagNameMap` at the bottom of each component file, and document `@tagname`, `@slot`, `@csspart`, and `@fires` in JSDoc so `pnpm run build:cem` (`custom-elements-manifest.config.mjs`) generates an accurate `custom-elements.json`.
- **Testing:** Tests run in `happy-dom` (`vitest.config.ts`). Use `mount` and `afterEach(cleanup)` from `src/test/fixture.ts`, and await `el.updateComplete` after mutating properties or triggering updates.
