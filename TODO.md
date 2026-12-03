# Component Roadmap & TODO

Tracking implemented and planned components, foundations, and styling primitives for `@carlosreyesdev/ui`.

## Foundations & Styles

- [x] Design Tokens (`@carlosreyesdev/ui/tokens.css` — colors, typography, spacing, dark/light themes)
- [x] Optional Base Layer (`@carlosreyesdev/ui/base.css` — `@layer cr-base`)
- [x] Optional Prose Layer (`@carlosreyesdev/ui/prose.css` — `@layer cr-prose`, `.cr-prose` for Markdown/MDX)
- [x] Storybook Foundations (Colors, Typography, Spacing, Prose)
- [x] Custom Elements Manifest (`custom-elements.json`)

## Brand

- [x] `<cr-logo>` — Official brand lockups (`horizontal`, `vertical`, `mark`, `mark-outline`, `safe-area`)

## Components — Implemented (42 modules / 49 elements)

### Actions & Navigation
- [x] `<cr-button>` — Primary, secondary, outline, ghost, danger, loading, and link modes
- [x] `<cr-icon-button>` — Square accessible icon button
- [x] `<cr-copy-button>` — Reusable copy-to-clipboard button with copied feedback state
- [x] `<cr-link>` — Brand link with underline and external indicator options
- [x] `<cr-dropdown>` + `<cr-menu-item>` — Accessible menu dropdown with keyboard navigation
- [x] `<cr-breadcrumb>` + `<cr-breadcrumb-item>` — Hierarchical navigation trail
- [x] `<cr-pagination>` — Ellipsis-aware pagination bar
- [x] `<cr-segmented-control>` — Compact geometric option switcher (`List | Board`, `7d | 30d | 90d`)
- [x] `<cr-command>` — Keyboard-driven command palette (`⌘K`)

### Forms & Inputs
- [x] `<cr-input>` — Text input with label, hint, error, clearable, mobile keyboard hints (`inputmode`, `enterkeyhint`, `autocomplete`), i18n labels, and prefix/suffix slots
- [x] `<cr-textarea>` — Multiline textarea with character counter and resize controls
- [x] `<cr-select>` — Native select styled with brand tokens
- [x] `<cr-checkbox>` — Geometric checkbox with `checked`, `indeterminate`, and `invalid` states
- [x] `<cr-radio-group>` + `<cr-radio>` — Accessible radio group with roving tabindex and arrow keys
- [x] `<cr-switch>` — Accessible toggle switch (`role="switch"`, `aria-labelledby` / `label` prop, focus delegation)
- [x] `<cr-slider>` — Range slider input (`min`, `max`, `step`, value readout)
- [x] `<cr-file-upload>` — Drag-and-drop file upload dropzone

### Layout, Structure & Typography
- [x] `<cr-card>` — Surface container with `header` and `footer` slots and `interactive` mode
- [x] `<cr-divider>` — Horizontal (with optional label) and vertical divider
- [x] `<cr-accordion>` + `<cr-accordion-item>` — Single or multi-expand disclosure panels
- [x] `<cr-tabs>` + `<cr-tab>` + `<cr-tab-panel>` — WAI-ARIA tabs with keyboard navigation
- [x] `<cr-empty-state>` — Standardized empty state container (icon, title, description, CTA)
- [x] `<cr-heading>` — Semantic `<h1>`–`<h6>` typography primitive (`Roboto` type scale and tones)
- [x] `<cr-text>` — Body/supporting copy typography primitive (`Roboto` / `Roboto Mono` scales and tones)

### Data Display & Code
- [x] `<cr-avatar>` — Image/initials avatar with status indicator
- [x] `<cr-badge>` — Status pill (`default`, `mint`, `violet`, `outline`, `warning`, `danger`, `dot`)
- [x] `<cr-tag>` — Removable / selectable chip for active filters, categories, and attachments (`cr-remove`, `cr-select`)
- [x] `<cr-stat>` — Metric/KPI card with trend delta (`up`, `down`, `neutral`)
- [x] `<cr-table>` — Sortable data table (`striped`, `hoverable`, `compact`)
- [x] `<cr-code>` — Inline monospace code snippet (`accent`, `default`, `violet`)
- [x] `<cr-code-block>` — Editor-styled code block with slotted `<pre><code>` (SSR & syntax highlighting), line numbers, and copy button
- [x] `<cr-kbd>` — Keyboard shortcut keycap

### Feedback & Overlays
- [x] `<cr-alert>` — Status banner (`info`, `success`, `warning`, `danger`, `dismissible`, `live`, `dismiss-label`)
- [x] `<cr-toast>` + `<cr-toaster>` — Auto-dismissible status notification, fixed viewport stack (`placement`, `max`), and imperative `toast()` helper
- [x] `<cr-dialog>` — Modal dialog with backdrop and Escape handling
- [x] `<cr-drawer>` — Slide-over side panel (`left`, `right`, `bottom`)
- [x] `<cr-popover>` — Interactive floating popover for rich content, filters, and mini-profiles
- [x] `<cr-tooltip>` — Hover/focus floating tooltip
- [x] `<cr-progress>` — Determinate and indeterminate progress bar
- [x] `<cr-spinner>` — Accessible loading spinner
- [x] `<cr-skeleton>` — Animated loading placeholder (`text`, `rect`, `circle`)
