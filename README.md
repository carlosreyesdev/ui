# @carlosreyesdev/ui

Framework-agnostic Web Components library built with **Lit 3**, **TypeScript**, and **CSS Design Tokens** — designed around the Carlos Reyes visual identity.

Works natively in **React 19+, Vue 3, Angular, Svelte, Astro, and Vanilla HTML/JS** with tree-shakeable per-component entry points, **SSR & Declarative Shadow DOM** support, dark/light theming, Shadow DOM encapsulation, and TypeScript / `custom-elements.json` metadata.

**Storybook:** [ui.carlosreyes.me](https://ui.carlosreyes.me)

---

## Installation

`@carlosreyesdev/ui` is published on **GitHub Packages** for personal projects.

### 1. Configure `.npmrc`

Add the registry mapping in your consumer project's `.npmrc`:

```ini
@carlosreyesdev:registry=https://npm.pkg.github.com
```

And authenticate using a GitHub Personal Access Token (classic) with the `read:packages` scope — either once in your global `~/.npmrc` (local dev) or via environment variable in CI/Vercel:

```ini
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

### 2. Install the package

```bash
pnpm add @carlosreyesdev/ui
# or
npm install @carlosreyesdev/ui
```

### Brand Fonts

The design system uses **Roboto Mono** for headings, code, numeric data, and compact metadata, paired with **Roboto** for body copy and interface controls (with system fallbacks). Load them via Google Fonts or `@fontsource`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;500;700&family=Roboto:wght@300;400;500;700&display=swap"
  rel="stylesheet"
/>
```

---

## Quick Start

Import the design tokens once in your app entry point, then import individual components (recommended) or the full bundle:

```ts
// Required for theming — zero global CSS side effects
import '@carlosreyesdev/ui/tokens.css';

// Optional base layer (box-sizing, canvas background, brand typography, focus/selection)
// Wrapped in `@layer cr-base` so host styles or Tailwind can override it cleanly
import '@carlosreyesdev/ui/base.css';

// Optional prose layer for Markdown/MDX HTML via `.cr-prose` (wrapped in `@layer cr-prose`)
import '@carlosreyesdev/ui/prose.css';

// Option A: Import individual components (tree-shakeable)
import '@carlosreyesdev/ui/button';
import '@carlosreyesdev/ui/card';
import '@carlosreyesdev/ui/logo';

// Option B: Import everything
// import '@carlosreyesdev/ui';
```

```html
<cr-card variant="outlined">
  <div slot="header">
    <cr-logo variant="horizontal" size="sm"></cr-logo>
  </div>
  <p>Reusable components across any web framework.</p>
  <div slot="footer">
    <cr-button variant="primary">Get started</cr-button>
  </div>
</cr-card>
```

---

## Framework Support

All custom events (`cr-*`) are dispatched with `{ bubbles: true, composed: true }` so they cross Shadow DOM boundaries cleanly.

| Framework | Setup Required | Event Binding Example |
| :--- | :--- | :--- |
| **Vanilla HTML / JS** | None | `el.addEventListener('cr-click', fn)` |
| **React 19+** | None (native custom elements support) | `<cr-button oncr-click={fn} />` |
| **Vue 3** | Set `isCustomElement: (tag) => tag.startsWith('cr-')` in Vite/Vue compiler options | `<cr-button @cr-click="fn" />` |
| **Angular** | Add `CUSTOM_ELEMENTS_SCHEMA` to component/module `schemas` | `<cr-button (cr-click)="fn()">` |
| **Svelte** | None | `<cr-switch on:cr-change={fn} />` |
| **Astro** | Import CSS in frontmatter and components in `<script>` | Standard DOM listeners |

### SSR & Declarative Shadow DOM

All components are safe to import in Node.js, emit deterministic Shadow DOM IDs, and serialize initial form values cleanly for **Declarative Shadow DOM (`<template shadowrootmode="open">`)**:

- **Full SSR (Declarative Shadow DOM):** Render on the server with `@lit-labs/ssr` and load `@lit-labs/ssr-client/lit-element-hydrate-support.js` on the client **before** importing any `@carlosreyesdev/ui` module.
- **Client-hydrated SSR (Astro, Next.js App Router, Nuxt, SvelteKit):** Import `@carlosreyesdev/ui/tokens.css` on the server/layout (or Astro frontmatter) and import component modules inside client boundaries (`<script>`, `'use client'`, `.client.ts`, `onMount`).

See **Introduction → Frameworks & Theming** in Storybook for copy-paste examples per framework and SSR setup.

---

## Accessibility & Ergonomics

- **WCAG 2.1 AA contrast:** All semantic foreground/background pairs — including `danger` controls and `--cr-surface-elevated` surfaces — meet ≥ 4.5:1 contrast in both dark and light themes.
- **Focus delegation:** Interactive controls enable Shadow DOM `delegatesFocus` and forward `.focus()` to their internal native control so focus restoration (e.g., closing `<cr-dialog>` or `<cr-drawer>`) lands cleanly on custom element triggers.
- **Configurable i18n labels:** Internal button labels can be localized via `close-label` (`<cr-dialog>`, `<cr-drawer>`), `dismiss-label` (`<cr-alert>`), and `clear-label` / `show-password-label` / `hide-password-label` (`<cr-input>`).
- **Restrained live regions & mobile keyboards:** `<cr-alert>` supports `live="auto" | "polite" | "assertive" | "off"`, and `<cr-input>` forwards `inputmode` (plus React 19 `inputMode`), `enterkeyhint`, and `autocomplete` to its native `<input>`.

---

## Theming & Customization

Dark mode is the default (`:root`). Activate light mode via `data-theme="light"` on `<html>` or any container:

```html
<html data-theme="dark">   <!-- default -->
<html data-theme="light">  <!-- light theme -->
```

Override semantic `--cr-*` tokens globally or per container, and style exposed `::part()` hooks directly:

```css
:root {
  --cr-radius-control: var(--cr-radius-sm);
  --cr-radius-overlay: var(--cr-radius-md);
}

cr-button::part(base) {
  letter-spacing: 0.04em;
}
```

---

## Components & API Reference

Every component is exported as its own entry point (`@carlosreyesdev/ui/<component>`) and documented via `custom-elements.json` and TypeScript `.d.ts` declarations.

Browse the interactive catalog, design tokens (`Foundations`), layout examples (`Patterns`), and per-component API tables (props, slots, events, CSS parts, and a11y checks) in **Storybook**:

```bash
pnpm dev
```

---

## AI Agent Skill

This repository includes a portable Agent Skill at `skills/carlosreyesdev-ui/` to help coding agents build and style UI consistently with `@carlosreyesdev/ui` in consumer projects:

- **`skills/carlosreyesdev-ui/SKILL.md`** — Setup, tree-shakeable imports, visual identity guidelines, component catalog (42 modules / 49 elements), Web Component gotchas, and instructions to inspect `custom-elements.json` and `dist/tokens.css` as the source of truth.
- **`skills/carlosreyesdev-ui/references/`** — Focused guides for framework integrations (`frameworks.md`), semantic tokens & Shadow DOM styling (`tokens-and-theming.md`), and multi-component recipes (`patterns.md`).

Copy or symlink `skills/carlosreyesdev-ui/` into your agent's skills directory (for example, `~/.config/opencode/skills/carlosreyesdev-ui` or `.agents/skills/carlosreyesdev-ui` inside a consumer project).

---

## Development

Requires `pnpm` (`pnpm@12.23.0` pinned in `package.json`).

```bash
pnpm install           # Install dependencies
pnpm dev               # Build CEM & start Storybook (http://localhost:6006)
pnpm test              # Run Vitest suite (components, Node SSR/DSD, and skill sync)
pnpm typecheck         # Type-check with TypeScript
pnpm build             # Build dist/, .d.ts declarations, and custom-elements.json
pnpm build-storybook   # Build static Storybook to storybook-static/
```

### Repository Structure

- `src/components/<name>/` — Lit component, styles, Vitest tests, and Storybook stories
- `src/tokens/` — CSS custom properties (colors, typography, spacing, dark/light themes)
- `src/styles/` — shared Shadow DOM styles (`shared.ts`), optional host base layer (`base.css`), and optional Markdown/MDX prose layer (`prose.css`)
- `src/docs/`, `src/foundations/`, `src/patterns/` — Storybook documentation, token specs, and showcase patterns
- `skills/carlosreyesdev-ui/` — consumer Agent Skill (`SKILL.md` + `references/`) verified against `package.json` and `src/components/` by `skills/skill.test.mjs`

---

## License

All rights reserved © [carlosreyesdev](mailto:contact@carlosreyes.me).

This repository is publicly visible for reference only. It is **not** open source, does not grant permission to copy, modify, redistribute, or use the code or brand assets, and is not accepting external contributions. See [LICENSE](./LICENSE) for details.
