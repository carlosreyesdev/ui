# Framework Integration Guide

All `<cr-*>` components dispatch `cr-*` custom events with `{ bubbles: true, composed: true }` so they cross Shadow DOM boundaries cleanly across frameworks.

## Quick Matrix

| Framework | Compiler / Setup | Event Binding | JS Property Binding (Arrays/Objects) |
| :--- | :--- | :--- | :--- |
| **Vanilla HTML / JS** | None | `el.addEventListener('cr-click', fn)` | `el.columns = [...]` |
| **React 19+** | None (native Custom Elements support) | `oncr-click={fn}` | `<cr-table columns={cols} rows={rows} />` |
| **React 18** | Use `ref` for custom events & complex props | `ref.current.addEventListener(...)` | `ref.current.columns = cols` |
| **Vue 3** | `isCustomElement: (tag) => tag.startsWith('cr-')` | `@cr-click="fn"` | `:columns.prop="cols"` (or `:columns="cols"`) |
| **Angular** | `schemas: [CUSTOM_ELEMENTS_SCHEMA]` | `(cr-click)="fn($event)"` | `[columns]="cols"` |
| **Svelte** | None | `on:cr-change={fn}` (Svelte 5: `oncr-change={fn}`) | `columns={cols}` |
| **Astro** | CSS in frontmatter, components in `<script>` | Standard DOM listeners in `<script>` | Assign on element ref in `<script>` |

---

## React 19+

React 19 natively sets matching JS properties on Custom Elements and binds custom events via `on<event-name>` (preserve exact casing, e.g. `oncr-input`, `oncr-change`, `oncr-click`).

```tsx
import '@carlosreyesdev/ui/tokens.css';
import '@carlosreyesdev/ui/button';
import '@carlosreyesdev/ui/input';
import '@carlosreyesdev/ui/table';
import type { TableColumn } from '@carlosreyesdev/ui/table';

const columns: TableColumn[] = [
  { key: 'name', label: 'Service', sortable: true },
  { key: 'status', label: 'Status' },
];

export function Example() {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <cr-input
        label="Email"
        type="email"
        inputMode="email"
        enterKeyHint="next"
        autoComplete="email"
        oncr-input={(e: CustomEvent<{ value: string }>) => {
          console.log(e.detail.value);
        }}
      />
      <cr-button variant="primary" oncr-click={() => console.log('Clicked')}>
        Save
      </cr-button>
      <cr-table columns={columns} rows={[{ name: 'API', status: 'Healthy' }]} />
    </form>
  );
}
```

### TypeScript JSX Intrinsic Elements (React)

`@carlosreyesdev/ui` augments `HTMLElementTagNameMap`, which works automatically with `document.querySelector('cr-button')`. If your React TypeScript config reports JSX errors on `<cr-*>`, add a local `src/cr-elements.d.ts`:

```ts
import type { DetailedHTMLProps, HTMLAttributes } from 'react';

type CrElementProps<T extends HTMLElement> = DetailedHTMLProps<HTMLAttributes<T>, T> &
  Partial<Omit<T, keyof HTMLElement>> &
  Record<string, unknown>;

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      [K: `cr-${string}`]: CrElementProps<HTMLElement>;
    }
  }
}
```

Or map specific tags from `HTMLElementTagNameMap` for strict prop checking on the elements you use.

---

## Vue 3 (Vite)

Configure Vue's template compiler in `vite.config.ts` so `cr-*` tags are not resolved as Vue components:

```ts
import vue from '@vitejs/plugin-vue';

export default {
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('cr-'),
        },
      },
    }),
  ],
};
```

Use `@cr-*` for events and `.prop` for complex properties (arrays/objects):

```vue
<script setup lang="ts">
import '@carlosreyesdev/ui/tokens.css';
import '@carlosreyesdev/ui/segmented-control';
import type { SegmentedOption } from '@carlosreyesdev/ui/segmented-control';

const options: SegmentedOption[] = [
  { value: '7d', label: '7d' },
  { value: '30d', label: '30d' },
];

function onRangeChange(event: CustomEvent<{ value: string }>) {
  console.log(event.detail.value);
}
</script>

<template>
  <cr-segmented-control
    label="Range"
    value="7d"
    :options.prop="options"
    @cr-change="onRangeChange"
  />
</template>
```

---

## Angular

Add `CUSTOM_ELEMENTS_SCHEMA` to your standalone component or NgModule:

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import '@carlosreyesdev/ui/button';
import '@carlosreyesdev/ui/select';
import type { SelectOption } from '@carlosreyesdev/ui/select';

@Component({
  selector: 'app-settings',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <cr-select
      label="Region"
      [options]="regions"
      (cr-change)="onRegionChange($event)"
    ></cr-select>
    <cr-button variant="primary" (cr-click)="save()">Save</cr-button>
  `,
})
export class SettingsComponent {
  regions: SelectOption[] = [
    { label: 'EU West', value: 'eu-west' },
    { label: 'US East', value: 'us-east' },
  ];

  onRegionChange(event: Event) {
    const detail = (event as CustomEvent<{ value: string }>).detail;
    console.log(detail.value);
  }

  save() {}
}
```

---

## Svelte

Svelte supports custom elements natively with no extra config:

```svelte
<script lang="ts">
  import '@carlosreyesdev/ui/tokens.css';
  import '@carlosreyesdev/ui/switch';

  let enabled = false;
</script>

<!-- Svelte 4 -->
<cr-switch
  checked={enabled}
  on:cr-change={(e: CustomEvent<{ checked: boolean }>) => (enabled = e.detail.checked)}
>
  Enable notifications
</cr-switch>

<!-- Svelte 5 runes mode also supports `oncr-change={...}` -->
```

---

## Astro

Import CSS in the frontmatter so Astro bundles it into `<head>`, and import component modules inside a client `<script>`:

```astro
---
import '@carlosreyesdev/ui/tokens.css';
import '@carlosreyesdev/ui/base.css';
---

<cr-card variant="outlined">
  <span slot="header">Deployment</span>
  <cr-text tone="secondary">Ready to ship.</cr-text>
  <div slot="footer">
    <cr-button id="launch-btn" variant="primary">Launch</cr-button>
  </div>
</cr-card>

<script>
  import '@carlosreyesdev/ui/card';
  import '@carlosreyesdev/ui/text';
  import '@carlosreyesdev/ui/button';

  document.getElementById('launch-btn')?.addEventListener('cr-click', () => {
    console.log('Launched');
  });
</script>
```

---

## Vanilla HTML / JS

```html
<script type="module">
  import '@carlosreyesdev/ui/tokens.css';
  import '@carlosreyesdev/ui/command';

  const palette = document.querySelector('cr-command');
  palette.items = [
    { id: 'docs', label: 'Open documentation', group: 'Navigation', shortcut: 'G D' },
    { id: 'theme', label: 'Toggle theme', group: 'Preferences' },
  ];
  palette.addEventListener('cr-select', (e) => {
    console.log('Selected:', e.detail.item.id);
  });
</script>

<cr-command></cr-command>
```

Note: Because `cr-command` defines `items` with `attribute: false` (same for `cr-segmented-control.options` and `cr-file-upload.files`), always assign them via JS property, never via an HTML attribute string.

---

## SSR & Declarative Shadow DOM

All `<cr-*>` components can be imported safely in Node.js (via Lit 3's DOM shim), use deterministic Shadow DOM IDs to avoid hydration mismatches, and serialize initial form values cleanly (`value` on `<cr-input>`/`<cr-slider>`, `checked` on `<cr-checkbox>`). Imperative helpers (`confirm()`, `toast()`) safely no-op on the server.

### Full SSR with `@lit-labs/ssr` (Declarative Shadow DOM)

Use `@lit-labs/ssr` to emit `<template shadowrootmode="open">` from the server so components paint styled before JavaScript executes:

```ts
// Server
import { render } from '@lit-labs/ssr';
import { collectResult } from '@lit-labs/ssr/lib/render-result.js';
import { html } from 'lit';
import '@carlosreyesdev/ui/button';
import '@carlosreyesdev/ui/input';

const htmlString = await collectResult(
  render(html`
    <cr-input label="Email" value="contact@carlosreyes.me"></cr-input>
    <cr-button variant="primary">Subscribe</cr-button>
  `),
);
```

On the client, load `@lit-labs/ssr-client/lit-element-hydrate-support.js` **before** importing `lit` or any `@carlosreyesdev/ui` module so Lit hydrates existing Declarative Shadow Roots in place:

```ts
// Client entry point (load hydrate support first)
import '@lit-labs/ssr-client/lit-element-hydrate-support.js';
import '@carlosreyesdev/ui/input';
import '@carlosreyesdev/ui/button';
```

### Client-Hydrated SSR (Astro, Next.js App Router, Nuxt, SvelteKit)

Frameworks that do not run Lit's server renderer send `<cr-*>` tags as light HTML and upgrade them in the browser:

1. Import `@carlosreyesdev/ui/tokens.css` (and optional `@carlosreyesdev/ui/base.css` / `@carlosreyesdev/ui/prose.css`) in the server layout/root (or Astro frontmatter) so theme tokens and Markdown prose styles apply immediately.
2. Import component modules in client-only boundaries (`<script>` in Astro, `'use client'` / `useEffect` in Next.js, `.client.ts` plugin in Nuxt, `onMount` in SvelteKit).
3. Optionally avoid Flash of Undefined Custom Elements (FOUC) in global CSS:

```css
/* Optional: hide undefined custom elements until upgraded */
:not(:defined) {
  visibility: hidden;
}
```
