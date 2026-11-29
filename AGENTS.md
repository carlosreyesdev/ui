# AGENTS.md

Framework-agnostic Lit 3 Web Components library (`<cr-*>`) with CSS design tokens, built with Vite 8 (Rolldown), TypeScript, Vitest (`happy-dom`), and Storybook 10.

## Commands

Use `pnpm` (`pnpm@12.23.0` is pinned in `package.json`). No linter or formatter is configured in this repo.

- `pnpm typecheck` — TypeScript check (`tsc --noEmit`)
- `pnpm test` — run all Vitest suites (`vitest run`)
- `pnpm test src/components/<name>/<name>.test.ts` — run a single component test file
- `pnpm test:watch` — Vitest watch mode
- `pnpm build` — full library build: `vite build && pnpm run build:types && pnpm run build:cem`
- `pnpm run build:cem` — regenerate `custom-elements.json`
- `pnpm dev` / `pnpm storybook` — runs `build:cem` then starts Storybook on `http://localhost:6006`
- `pnpm build-storybook` — runs `build:cem` then builds static Storybook to `storybook-static/`

### Build order & generated files

- Always run `pnpm build` (not `build:types` before `vite build`): `vite build` sets `emptyOutDir: true` and wipes `dist/` before `tsc -p tsconfig.build.json` emits `.d.ts` files.
- `dist/`, `storybook-static/`, and `custom-elements.json` are generated and gitignored — never hand-edit them.
- `.storybook/preview.ts` and `.storybook/cem-arg-types.ts` statically import `custom-elements.json`. Run `pnpm run build:cem` before invoking Storybook directly or after editing component props/JSDoc while Storybook is running.
- `vite.config.ts` bundles `src/tokens/index.css` (via `src/index.ts`) into `dist/tokens.css`, copies `src/styles/base.css` and `src/styles/prose.css` to `dist/base.css` and `dist/prose.css` via `copy-optional-css`, and externalizes `lit`.

## Architecture & Adding Components

- `src/components/<name>/` — each component module contains `<name>.ts`, `<name>.styles.ts`, `<name>.test.ts`, and `<name>.stories.ts`.
- `src/tokens/` — CSS custom properties (`colors.css`, `typography.css`, `spacing.css`, `themes.css`, aggregated in `index.css`). Dark theme is `:root` default; light theme uses `[data-theme='light']`.
- `src/styles/shared.ts` — shared Shadow DOM `resetStyles` (includes `prefers-reduced-motion`) and `focusRingStyles` (`css` tagged templates).
- `src/styles/base.css` — optional host-app base layer wrapped in `@layer cr-base`.
- `src/styles/prose.css` — optional Markdown/MDX prose layer wrapped in `@layer cr-prose` (`.cr-prose`, opt-out `.not-cr-prose`), using `--cr-*` tokens without clobbering embedded `<cr-*>` components.
- `src/foundations/` and `src/patterns/` — Storybook-only token documentation and system showcase stories.
- `src/test/fixture.ts` — `mount<T>(markup)` and `cleanup()` test helpers.
- `src/test/ssr.test.ts` — Node-environment (`// @vitest-environment node`) SSR & Declarative Shadow DOM test suite using `@lit-labs/ssr`.
- `TODO.md` — tracks implemented and planned components.

Adding a new component `<name>` requires updating **four** places in addition to creating `src/components/<name>/*`:

1. `src/components/index.ts` — export the element class(es) and public types.
2. `vite.config.ts` — add `'<name>'` to the `components` array (produces `dist/components/<name>.js`).
3. `package.json` — add `"./<name>"` to `exports`. Note the asymmetric output paths:
   - `"types": "./dist/components/<name>/<name>.d.ts"` (mirrors `src/`)
   - `"import": "./dist/components/<name>.js"` (flattened by Vite)
4. `src/test/ssr.test.ts` — add a render case so SSR & Declarative Shadow DOM determinism stays covered.

## Conventions & Gotchas

- **Imports:** Package is ESM (`"type": "module"`). Relative imports in `.ts` files use `.js` extensions (e.g., `import { buttonStyles } from './button.styles.js'`).
- **Lit decorators:** `tsconfig.json` uses legacy decorators (`experimentalDecorators: true`, `useDefineForClassFields: false`) with strict unused checks (`noUnusedLocals`, `noUnusedParameters`).
- **Element & event naming:** Use `cr-*` tag names, `Cr*` class names, and `cr-*` custom events dispatched with `{ bubbles: true, composed: true }` so events cross Shadow DOM boundaries.
- **Shadow DOM styles & tokens:** Include `resetStyles` (and `focusRingStyles` for interactive elements) from `src/styles/shared.ts` in `static override styles`. Reference semantic `--cr-*` tokens with fallback values so both dark and light themes maintain WCAG AA contrast. Use sharp `0px` geometry via `--cr-radius-control` / `--cr-radius-overlay` for rectangular surfaces (reserve `--cr-radius-full` for circular affordances), `--cr-font-display` / `--cr-font-label` (`Roboto Mono`) for headings, code, and compact metadata, and `--cr-font-sans` (`Roboto`) for body prose and controls.
- **CEM & Storybook autodocs:** Declare `HTMLElementTagNameMap` at the bottom of each component file and document `@tagname`, `@slot`, `@csspart`, and `@fires` in JSDoc. Mark internal fields/methods `private` or `protected` so `strip-private-members` omits them from `custom-elements.json`. Give exported string-literal union aliases component-prefixed names (e.g., `ButtonVariant`, not `Variant`): `resolve-union-types` in `custom-elements-manifest.config.mjs` expands them via a global name map across all components so `.storybook/cem-arg-types.ts` auto-generates controls. In `*.stories.ts`, set `component: 'cr-<name>'` and `tags: ['autodocs']`, and only define `argTypes` for story-only args (like slot text), not CEM-derived props.
- **SSR & Declarative Shadow DOM:** Keep `constructor`, `willUpdate`, and `render` free of browser-only DOM APIs. Guard global `document`/`window` listeners in `connectedCallback`/`disconnectedCallback` with `typeof document !== 'undefined'` / `typeof window !== 'undefined'` (avoid `lit`'s `isServer` for runtime guards because Vitest's `happy-dom` runs under Node's `node` export condition). Never use module-level incrementing ID counters (use deterministic Shadow DOM-scoped IDs instead so SSR and client hydration match), serialize initial native form attributes (`value`, `?checked`) alongside `live(...)`, and avoid hiding primary slotted labels until `firstUpdated`.
- **Testing:** Component tests run in `happy-dom` (`vitest.config.ts`); `src/test/ssr.test.ts` runs in `node` via `@vitest-environment node`. Use `mount` and `afterEach(cleanup)` from `src/test/fixture.ts`, and await `el.updateComplete` after mutating properties or triggering updates.
