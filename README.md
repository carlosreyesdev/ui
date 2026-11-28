# carlosreyesdev-ui

Framework-agnostic Web Components library built with **Lit 3**, **TypeScript**, and **CSS Design Tokens** — designed around the Carlos Reyes visual identity.

Works natively in **React, Vue, Angular, Svelte, Astro, and Vanilla HTML/JS** with zero framework lock-in, tree-shakeable per-component entry points, dark/light theming, and WCAG AA/AAA contrast compliance.

---

## Features

- **Standard Web Components:** Encapsulated Shadow DOM custom elements (`<cr-*>`) powered by Lit 3.
- **Framework Agnostic:** Drop into any web stack with consistent APIs and `composed: true` custom events.
- **Tree-Shakeable:** Import the entire library or individual components (`carlosreyesdev-ui/button`, `carlosreyesdev-ui/logo`, etc.).
- **Dark-First Design Tokens:** Standalone CSS custom properties (`carlosreyesdev-ui/tokens.css`) with built-in `dark` (default) and `light` themes.
- **Accessible by Default:** Semantic ARIA roles, keyboard navigation (roving `tabindex`, Escape handling, focus rings), and verified contrast ratios.
- **IDE Autocomplete:** Ships with TypeScript `.d.ts` declarations and a `custom-elements.json` manifest.

---

## Installation

```bash
pnpm add carlosreyesdev-ui
# or
npm install carlosreyesdev-ui
```

### Brand Fonts

The design system follows the official Carlos Reyes brand guidelines: **Roboto Mono** for headings, code, numeric data, and compact metadata, paired with **Roboto** for body prose and interface actions (with system fallbacks). Include them via Google Fonts or `@fontsource`:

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

Import the design tokens once in your app entry point, then import either the full library or only the components you need:

```ts
// Tokens (required for theming — zero global CSS side effects)
import 'carlosreyesdev-ui/tokens.css';

// Optional base layer (box-sizing, canvas background, brand typography, focus/selection)
// Wrapped in `@layer cr-base` so host styles or Tailwind can override it cleanly
import 'carlosreyesdev-ui/base.css';

// Option A: Import individual components (recommended for optimal bundle size)
import 'carlosreyesdev-ui/button';
import 'carlosreyesdev-ui/card';
import 'carlosreyesdev-ui/logo';

// Option B: Import everything
// import 'carlosreyesdev-ui';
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

## Framework Guides

### Vanilla HTML / JS

```html
<script type="module">
  import 'carlosreyesdev-ui/tokens.css';
  import 'carlosreyesdev-ui/button';

  document.querySelector('cr-button').addEventListener('cr-click', () => {
    console.log('Clicked!');
  });
</script>

<cr-button variant="primary">Run action</cr-button>
```

### React (19+)

React 19 natively supports Custom Elements, properties, and custom events:

```tsx
import 'carlosreyesdev-ui/tokens.css';
import 'carlosreyesdev-ui/button';
import 'carlosreyesdev-ui/input';

export function ContactForm() {
  return (
    <form>
      <cr-input
        label="Email"
        type="email"
        placeholder="contact@carlosreyes.me"
        oncr-input={(e: CustomEvent<{ value: string }>) => console.log(e.detail.value)}
      />
      <cr-button variant="primary" oncr-click={() => console.log('Submit')}>
        Send
      </cr-button>
    </form>
  );
}
```

### Vue 3

Tell Vue's compiler to treat `cr-*` tags as native custom elements in `vite.config.ts`:

```ts
vue({
  template: {
    compilerOptions: {
      isCustomElement: (tag) => tag.startsWith('cr-'),
    },
  },
});
```

```vue
<script setup lang="ts">
import 'carlosreyesdev-ui/tokens.css';
import 'carlosreyesdev-ui/button';
</script>

<template>
  <cr-button variant="primary" @cr-click="handleClick">Continue</cr-button>
</template>
```

### Angular

Add `CUSTOM_ELEMENTS_SCHEMA` to your standalone component or module:

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import 'carlosreyesdev-ui/button';

@Component({
  selector: 'app-demo',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<cr-button variant="primary" (cr-click)="onClick()">Save</cr-button>`,
})
export class DemoComponent {
  onClick() {
    console.log('Saved');
  }
}
```

### Svelte

Svelte supports Web Components natively with no extra configuration:

```svelte
<script lang="ts">
  import 'carlosreyesdev-ui/tokens.css';
  import 'carlosreyesdev-ui/switch';
</script>

<cr-switch on:cr-change={(e) => console.log(e.detail.checked)}>
  Enable notifications
</cr-switch>
```

### Astro

```astro
---
import 'carlosreyesdev-ui/tokens.css';
---

<cr-card variant="outlined">
  <span slot="header">Astro + Web Components</span>
  <cr-button variant="primary">Launch</cr-button>
</cr-card>

<script>
  import 'carlosreyesdev-ui/card';
  import 'carlosreyesdev-ui/button';
</script>
```

---

## Theming & Design Tokens

The library ships with **Dark mode as the default** (`#0A0A0A` canvas + `#33DFBD` mint accent) and a **Light mode** activated via `data-theme="light"` on `<html>` or any container:

```html
<!-- Dark (default) -->
<html data-theme="dark">

<!-- Light -->
<html data-theme="light">
```

### Brand Palette

| Role | Token | Hex | Contrast Note |
| :--- | :--- | :--- | :--- |
| Primary 01 (Black) | `--cr-brand-black` | `#0A0A0A` | Canvas & text on mint |
| Primary 02 (Mint) | `--cr-brand-mint` | `#33DFBD` | 12.6:1 AAA against `#0A0A0A` |
| Secondary 01 (Violet) | `--cr-brand-violet` | `#7F65EF` | Supporting accents |
| Secondary 02 (Ice) | `--cr-brand-ice` | `#DBE1E6` | Secondary copy & light borders |
| Secondary 03 (Charcoal) | `--cr-brand-charcoal` | `#2B2B2B` | Elevated dark surfaces & borders |

### Customizing Components

Because CSS Custom Properties pierce the Shadow DOM, you can override tokens globally or per container, and target exposed `::part()` hooks for fine-grained styling:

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

## Components

42 tree-shakeable component modules (48 custom elements):

| Entry Point | Custom Element(s) | Description |
| :--- | :--- | :--- |
| `carlosreyesdev-ui/accordion` | `<cr-accordion>`, `<cr-accordion-item>` | Collapsible accordion sections (single or multiple open) |
| `carlosreyesdev-ui/alert` | `<cr-alert>` | Inline status banner (`info`, `success`, `warning`, `danger`, dismissible) |
| `carlosreyesdev-ui/avatar` | `<cr-avatar>` | User avatar with automatic initials fallback and status dot |
| `carlosreyesdev-ui/badge` | `<cr-badge>` | Compact status/metadata badge with optional indicator dot |
| `carlosreyesdev-ui/breadcrumb` | `<cr-breadcrumb>`, `<cr-breadcrumb-item>` | Hierarchical navigation trail with `aria-current="page"` and custom separators |
| `carlosreyesdev-ui/button` | `<cr-button>` | Primary action button (`primary`, `secondary`, `outline`, `ghost`, `danger`, `loading`, `href`) |
| `carlosreyesdev-ui/card` | `<cr-card>` | Surface container with optional `header` and `footer` slots |
| `carlosreyesdev-ui/checkbox` | `<cr-checkbox>` | Geometric checkbox with `checked`, `indeterminate`, and `invalid` states |
| `carlosreyesdev-ui/code` | `<cr-code>` | Inline monospace code snippet (`accent`, `default`, `violet`) |
| `carlosreyesdev-ui/code-block` | `<cr-code-block>` | Editor-styled code block with zero-padded line numbers and copy button |
| `carlosreyesdev-ui/command` | `<cr-command>` | Keyboard-driven command palette (`⌘K` / `Ctrl+K`) with search and arrow navigation |
| `carlosreyesdev-ui/copy-button` | `<cr-copy-button>` | Reusable copy-to-clipboard button with timed copied feedback state |
| `carlosreyesdev-ui/dialog` | `<cr-dialog>` | Native `<dialog>` modal with backdrop click and `Escape` handling |
| `carlosreyesdev-ui/divider` | `<cr-divider>` | Horizontal or vertical hairline separator with optional label |
| `carlosreyesdev-ui/drawer` | `<cr-drawer>` | Slide-over viewport drawer (`right`, `left`, `bottom`) with `Escape` and backdrop dismissal |
| `carlosreyesdev-ui/dropdown` | `<cr-dropdown>`, `<cr-menu-item>` | Accessible dropdown menu with keyboard navigation and danger items |
| `carlosreyesdev-ui/empty-state` | `<cr-empty-state>` | Standardized empty state container with `icon`, heading, description, and `actions` |
| `carlosreyesdev-ui/file-upload` | `<cr-file-upload>` | Drag-and-drop file upload dropzone with file list and max-size validation |
| `carlosreyesdev-ui/heading` | `<cr-heading>` | Semantic `<h1>`–`<h6>` heading primitive in the `Roboto` type scale |
| `carlosreyesdev-ui/icon-button` | `<cr-icon-button>` | Square icon-only button with required `label` (`aria-label`) |
| `carlosreyesdev-ui/input` | `<cr-input>` | Text input with label, hint, error, clearable action, and password toggle |
| `carlosreyesdev-ui/kbd` | `<cr-kbd>` | Monospace keyboard shortcut indicator |
| `carlosreyesdev-ui/link` | `<cr-link>` | High-contrast link with safe external-link handling |
| `carlosreyesdev-ui/logo` | `<cr-logo>` | Official CR brand vectors (`horizontal`, `vertical`, `mark`, `mark-outline`, `safe-area`) |
| `carlosreyesdev-ui/pagination` | `<cr-pagination>` | Numeric pagination with automatic ellipsis truncation and `aria-current="page"` |
| `carlosreyesdev-ui/popover` | `<cr-popover>` | Interactive floating popover for rich content, filters, and mini-profiles |
| `carlosreyesdev-ui/progress` | `<cr-progress>` | Determinate and indeterminate geometric progress bar |
| `carlosreyesdev-ui/radio` | `<cr-radio-group>`, `<cr-radio>` | Accessible radio group with roving `tabindex` and arrow-key navigation |
| `carlosreyesdev-ui/segmented-control` | `<cr-segmented-control>` | Compact geometric option switcher (`radiogroup`) with arrow-key navigation |
| `carlosreyesdev-ui/select` | `<cr-select>` | Accessible native-backed select control with label, hint, and error |
| `carlosreyesdev-ui/skeleton` | `<cr-skeleton>` | Pulsing loading placeholder (`text`, `rect`, `circle`) |
| `carlosreyesdev-ui/slider` | `<cr-slider>` | Geometric range slider (`min`, `max`, `step`) with live monospace value readout |
| `carlosreyesdev-ui/spinner` | `<cr-spinner>` | Accessible circular loading spinner |
| `carlosreyesdev-ui/stat` | `<cr-stat>` | KPI / metric card with monospace value and trend delta |
| `carlosreyesdev-ui/switch` | `<cr-switch>` | Accessible toggle implementing `role="switch"` |
| `carlosreyesdev-ui/table` | `<cr-table>` | Minimal hairline data table with optional column sorting and density presets |
| `carlosreyesdev-ui/tabs` | `<cr-tabs>`, `<cr-tab>`, `<cr-tab-panel>` | ARIA tabs with keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`) |
| `carlosreyesdev-ui/tag` | `<cr-tag>` | Removable or selectable chip for active filters, categories, and attachments |
| `carlosreyesdev-ui/text` | `<cr-text>` | Body and supporting copy typography primitive (`Roboto` / `Roboto Mono`, scales, tones) |
| `carlosreyesdev-ui/textarea` | `<cr-textarea>` | Multi-line text input with live character counter and validation states |
| `carlosreyesdev-ui/toast` | `<cr-toast>` | Ephemeral notification with auto-dismiss and `aria-live` semantics |
| `carlosreyesdev-ui/tooltip` | `<cr-tooltip>` | Hover/focus tooltip with `aria-describedby` and `Escape` dismissal |

---

## Development

```bash
# Install dependencies
pnpm install

# Launch Storybook (http://localhost:6006)
pnpm dev

# Run Vitest contract & accessibility tests
pnpm test

# Type-check with TypeScript
pnpm typecheck

# Build library (dist/, .d.ts, custom-elements.json)
pnpm build

# Build static Storybook documentation
pnpm build-storybook
```

---

## License

ISC © [carlosreyesdev](mailto:contact@carlosreyes.me)
