import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { LitElement, css, html } from 'lit';
import { state } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../styles/shared.js';
import '../components/accordion/accordion.js';
import '../components/badge/badge.js';
import '../components/breadcrumb/breadcrumb.js';
import '../components/code/code.js';
import '../components/code-block/code-block.js';
import '../components/command/command.js';
import '../components/copy-button/copy-button.js';
import '../components/divider/divider.js';
import '../components/heading/heading.js';
import '../components/kbd/kbd.js';
import '../components/link/link.js';
import '../components/logo/logo.js';
import '../components/text/text.js';
import '../components/toast/toast.js';
import '../components/tooltip/tooltip.js';
import type { CommandItem } from '../components/command/command.js';

const dialogUsageSnippet = `import '@carlosreyesdev/ui/tokens.css';
import '@carlosreyesdev/ui/dialog';
import '@carlosreyesdev/ui/button';

const dialog = document.querySelector('cr-dialog');
dialog?.show();

dialog?.addEventListener('cr-close', () => {
  console.log('Dialog closed');
});`;

const dialogMarkupSnippet = `<cr-dialog heading="Publish v1.2.0">
  <cr-text size="sm" tone="secondary">
    This tags the current commit and updates the public manifest.
  </cr-text>
  <cr-button slot="footer" variant="ghost" size="sm">Cancel</cr-button>
  <cr-button slot="footer" variant="primary" size="sm">Publish</cr-button>
</cr-dialog>`;

const docCommands: CommandItem[] = [
  {
    id: 'jump-quickstart',
    group: 'Sections',
    label: 'Quick start',
    description: 'Import the module and open the modal imperatively',
    shortcut: 'G Q',
  },
  {
    id: 'jump-keyboard',
    group: 'Sections',
    label: 'Keyboard behavior',
    description: 'Escape dismissal and focus navigation keys',
    shortcut: 'G K',
  },
  {
    id: 'jump-faq',
    group: 'Sections',
    label: 'Common questions',
    description: 'Backdrop locking, width token, and framework events',
    shortcut: 'G F',
  },
  {
    id: 'copy-import',
    group: 'Actions',
    label: 'Copy module import',
    description: "import '@carlosreyesdev/ui/dialog';",
    shortcut: 'C I',
  },
  {
    id: 'copy-install',
    group: 'Actions',
    label: 'Copy install command',
    description: 'pnpm add @carlosreyesdev/ui',
    shortcut: 'C P',
  },
];

class ShowcaseDeveloperDocs extends LitElement {
  static override styles = [
    resetStyles,
    focusRingStyles,
    css`
      :host {
        display: block;
        max-width: 1020px;
        color: var(--cr-text);
      }

      .shell {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-8, 2rem);
      }

      .topbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-4, 1rem);
        padding-bottom: var(--cr-space-4, 1rem);
        border-bottom: 1px solid var(--cr-border);
      }

      .topbar-left {
        display: flex;
        align-items: center;
        gap: var(--cr-space-4, 1rem);
        flex-wrap: wrap;
      }

      .search-trigger {
        appearance: none;
        display: inline-flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-6, 1.5rem);
        min-width: 240px;
        padding: var(--cr-space-2, 0.5rem) var(--cr-space-3, 0.75rem);
        background-color: var(--cr-surface);
        border: 1px solid var(--cr-border-strong);
        border-radius: var(--cr-radius-control, 0px);
        color: var(--cr-text-muted);
        font-family: var(--cr-font-sans);
        font-size: var(--cr-text-sm);
        cursor: pointer;
        transition:
          border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
          color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
      }

      .search-trigger:hover {
        border-color: var(--cr-accent);
        color: var(--cr-text);
      }

      .kbd-group {
        display: inline-flex;
        align-items: center;
        gap: var(--cr-space-1, 0.25rem);
      }

      .layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 236px;
        gap: var(--cr-space-10, 2.5rem);
        align-items: start;
      }

      .article {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-8, 2rem);
        max-width: 68ch;
      }

      .hero {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-3, 0.75rem);
      }

      .meta-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--cr-space-2, 0.5rem);
        padding-top: var(--cr-space-1, 0.25rem);
      }

      .doc-section {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-4, 1rem);
        scroll-margin-top: var(--cr-space-6, 1.5rem);
      }

      .key-list {
        border-top: 1px solid var(--cr-border);
      }

      .key-row {
        display: grid;
        grid-template-columns: 150px minmax(0, 1fr);
        gap: var(--cr-space-4, 1rem);
        align-items: center;
        padding: var(--cr-space-3, 0.75rem) 0;
        border-bottom: 1px solid var(--cr-border);
      }

      .rail {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-6, 1.5rem);
        padding-left: var(--cr-space-6, 1.5rem);
        border-left: 1px solid var(--cr-border);
      }

      .rail-block {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-2, 0.5rem);
      }

      .import-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-2, 0.5rem);
        padding: var(--cr-space-2, 0.5rem);
        background-color: var(--cr-surface);
        border: 1px solid var(--cr-border);
      }

      .toc-list {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-2, 0.5rem);
        list-style: none;
        padding: 0;
        margin: 0;
      }

      .toc-btn {
        appearance: none;
        background: transparent;
        border: none;
        padding: 0;
        color: var(--cr-text-muted);
        font-family: var(--cr-font-sans);
        font-size: var(--cr-text-sm);
        text-align: left;
        cursor: pointer;
        transition: color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
      }

      .toc-btn:hover,
      .toc-btn--active {
        color: var(--cr-accent-text);
      }

      .toast-anchor {
        position: fixed;
        right: var(--cr-space-5, 1.25rem);
        bottom: var(--cr-space-5, 1.25rem);
        z-index: var(--cr-z-toast, 600);
      }

      @media (max-width: 820px) {
        .layout {
          grid-template-columns: 1fr;
          gap: var(--cr-space-8, 2rem);
        }

        .rail {
          padding-left: 0;
          padding-top: var(--cr-space-6, 1.5rem);
          border-left: none;
          border-top: 1px solid var(--cr-border);
        }

        .key-row {
          grid-template-columns: 120px minmax(0, 1fr);
        }
      }
    `,
  ];

  @state() private commandOpen = false;
  @state() private activeSection = 'quick-start';
  @state() private toastOpen = false;
  @state() private toastMessage = '';

  private showFeedback(message: string) {
    this.toastOpen = false;
    queueMicrotask(() => {
      this.toastMessage = message;
      this.toastOpen = true;
    });
  }

  private scrollToSection(id: string) {
    this.activeSection = id;
    const target = this.renderRoot.querySelector(`#${id}`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private async copyText(text: string, label: string) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Clipboard may be blocked inside embedded iframes.
    }
    this.showFeedback(label);
  }

  private handleCommandSelect(event: CustomEvent<{ item: CommandItem }>) {
    const id = event.detail.item.id;
    if (id === 'jump-quickstart') {
      this.scrollToSection('quick-start');
      this.showFeedback('Jumped to Quick start.');
    } else if (id === 'jump-keyboard') {
      this.scrollToSection('keyboard-behavior');
      this.showFeedback('Jumped to Keyboard behavior.');
    } else if (id === 'jump-faq') {
      this.scrollToSection('common-questions');
      this.showFeedback('Jumped to Common questions.');
    } else if (id === 'copy-import') {
      void this.copyText("import '@carlosreyesdev/ui/dialog';", 'Module import copied.');
    } else if (id === 'copy-install') {
      void this.copyText('pnpm add @carlosreyesdev/ui', 'Install command copied.');
    }
  }

  override render() {
    return html`
      <div class="shell">
        <header class="topbar">
          <div class="topbar-left">
            <cr-logo variant="mark" tone="current" size="sm"></cr-logo>
            <cr-breadcrumb label="Documentation trail">
              <cr-breadcrumb-item href="#docs" @click=${(e: Event) => e.preventDefault()}>
                Docs
              </cr-breadcrumb-item>
              <cr-breadcrumb-item href="#components" @click=${(e: Event) => e.preventDefault()}>
                Components
              </cr-breadcrumb-item>
              <cr-breadcrumb-item current>Dialog</cr-breadcrumb-item>
            </cr-breadcrumb>
          </div>

          <button
            type="button"
            class="search-trigger"
            @click=${() => {
              this.commandOpen = true;
            }}
          >
            <span>Search docs</span>
            <span class="kbd-group">
              <cr-kbd>⌘</cr-kbd>
              <cr-kbd>K</cr-kbd>
            </span>
          </button>
        </header>

        <div class="layout">
          <article class="article">
            <header class="hero">
              <cr-heading level="1" size="4xl">Dialog</cr-heading>
              <cr-text size="base" tone="secondary" measure="base">
                Modal container built on the native <cr-code>&lt;dialog&gt;</cr-code> element. Opening it with
                <cr-code variant="violet">show()</cr-code> promotes the frame to the browser top layer with backdrop
                handling and <cr-kbd>Esc</cr-kbd> dismissal.
              </cr-text>
              <div class="meta-row">
                <cr-badge variant="mint" size="sm">Stable</cr-badge>
                <cr-tooltip content="Tree-shakeable ES module with Shadow DOM styles">
                  <cr-badge variant="outline" size="sm">1.9 KB gzip</cr-badge>
                </cr-tooltip>
                <cr-tooltip content="Follows WAI-ARIA modal dialog focus and keyboard rules">
                  <cr-badge variant="default" size="sm">WAI-ARIA</cr-badge>
                </cr-tooltip>
              </div>
            </header>

            <section id="quick-start" class="doc-section">
              <cr-heading level="2" size="xl">Quick start</cr-heading>
              <cr-text size="sm" tone="secondary" measure="base">
                Import the standalone entry point once, then toggle visibility through the
                <cr-code>open</cr-code> property or the imperative <cr-code>show()</cr-code> and
                <cr-code>hide()</cr-code> methods. Place action buttons in
                <cr-code variant="violet">slot="footer"</cr-code>.
              </cr-text>
              <cr-code-block
                language="html"
                filename="publish-dialog.html"
                .code=${dialogMarkupSnippet}
              ></cr-code-block>
              <cr-code-block
                language="ts"
                filename="publish-dialog.ts"
                .code=${dialogUsageSnippet}
              ></cr-code-block>
            </section>

            <section id="keyboard-behavior" class="doc-section">
              <cr-heading level="2" size="xl">Keyboard behavior</cr-heading>
              <cr-text size="sm" tone="secondary" measure="base">
                Native top-layer modals keep background controls inert while open. These shortcuts work without extra
                listeners.
              </cr-text>
              <div class="key-list">
                <div class="key-row">
                  <span class="kbd-group"><cr-kbd>Esc</cr-kbd></span>
                  <cr-text size="sm" tone="secondary">
                    Closes the modal and dispatches <cr-code>cr-close</cr-code>.
                  </cr-text>
                </div>
                <div class="key-row">
                  <span class="kbd-group"><cr-kbd>Tab</cr-kbd></span>
                  <cr-text size="sm" tone="secondary">
                    Moves focus forward through interactive controls inside the dialog.
                  </cr-text>
                </div>
                <div class="key-row">
                  <span class="kbd-group">
                    <cr-kbd>Shift</cr-kbd>
                    <cr-kbd>Tab</cr-kbd>
                  </span>
                  <cr-text size="sm" tone="secondary">
                    Moves focus backward without leaking into underlying page content.
                  </cr-text>
                </div>
                <div class="key-row">
                  <span class="kbd-group">
                    <cr-kbd>⌘</cr-kbd>
                    <cr-kbd>K</cr-kbd>
                  </span>
                  <cr-text size="sm" tone="secondary">
                    Opens the command palette in this documentation view.
                  </cr-text>
                </div>
              </div>
            </section>

            <section id="common-questions" class="doc-section">
              <cr-heading level="2" size="xl">Common questions</cr-heading>
              <cr-accordion>
                <cr-accordion-item heading="How do I prevent backdrop clicks from closing the modal?" open>
                  <cr-text size="sm" tone="secondary" measure="base">
                    Set <cr-code>close-on-backdrop="false"</cr-code> on <cr-code>&lt;cr-dialog&gt;</cr-code> for
                    destructive confirmations where an accidental click outside should keep the dialog visible.
                  </cr-text>
                </cr-accordion-item>
                <cr-accordion-item heading="How do I change the maximum width of a dialog?">
                  <cr-text size="sm" tone="secondary" measure="base">
                    Override the <cr-code variant="violet">--cr-dialog-width</cr-code> CSS custom property on the
                    element or a parent container. It defaults to <cr-code>520px</cr-code> and clamps safely at
                    <cr-code>92vw</cr-code> on narrow screens.
                  </cr-text>
                </cr-accordion-item>
                <cr-accordion-item heading="Do custom events work inside React 19 and Vue 3?">
                  <cr-text size="sm" tone="secondary" measure="base">
                    Yes. Both <cr-code>cr-open</cr-code> and <cr-code>cr-close</cr-code> are dispatched with
                    <cr-code>bubbles: true</cr-code> and <cr-code>composed: true</cr-code>, so they cross Shadow DOM
                    boundaries into framework event handlers cleanly.
                  </cr-text>
                </cr-accordion-item>
              </cr-accordion>
            </section>
          </article>

          <aside class="rail" aria-label="Page details">
            <div class="rail-block">
              <cr-text as="span" size="xs" mono tone="muted">Module entry</cr-text>
              <div class="import-row">
                <cr-code variant="default">@carlosreyesdev/ui/dialog</cr-code>
                <cr-tooltip content="Copy import statement" placement="left">
                  <cr-copy-button
                    size="sm"
                    variant="ghost"
                    icon-only
                    label="Copy import statement"
                    value="import '@carlosreyesdev/ui/dialog';"
                    @cr-copy=${() => this.showFeedback('Module import copied.')}
                  ></cr-copy-button>
                </cr-tooltip>
              </div>
            </div>

            <cr-divider></cr-divider>

            <nav class="rail-block" aria-label="On this page">
              <cr-text as="span" size="xs" mono tone="muted">On this page</cr-text>
              <ul class="toc-list">
                <li>
                  <button
                    type="button"
                    class="toc-btn ${this.activeSection === 'quick-start' ? 'toc-btn--active' : ''}"
                    @click=${() => this.scrollToSection('quick-start')}
                  >
                    Quick start
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    class="toc-btn ${this.activeSection === 'keyboard-behavior' ? 'toc-btn--active' : ''}"
                    @click=${() => this.scrollToSection('keyboard-behavior')}
                  >
                    Keyboard behavior
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    class="toc-btn ${this.activeSection === 'common-questions' ? 'toc-btn--active' : ''}"
                    @click=${() => this.scrollToSection('common-questions')}
                  >
                    Common questions
                  </button>
                </li>
              </ul>
            </nav>

            <cr-divider></cr-divider>

            <div class="rail-block">
              <cr-text as="span" size="xs" mono tone="muted">References</cr-text>
              <cr-link
                href="https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/"
                variant="accent"
                external
              >
                WAI-ARIA Dialog Pattern
              </cr-link>
              <cr-link
                href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog"
                variant="default"
                external
              >
                MDN dialog element
              </cr-link>
            </div>
          </aside>
        </div>

        <cr-command
          .open=${this.commandOpen}
          .items=${docCommands}
          placeholder="Search sections or run an action..."
          @cr-select=${this.handleCommandSelect}
          @cr-close=${() => {
            this.commandOpen = false;
          }}
        ></cr-command>

        <div class="toast-anchor">
          <cr-toast
            .open=${this.toastOpen}
            variant="info"
            duration="3000"
            @cr-close=${() => {
              this.toastOpen = false;
            }}
          >
            ${this.toastMessage}
          </cr-toast>
        </div>
      </div>
    `;
  }
}

if (!customElements.get('cr-showcase-developer-docs')) {
  customElements.define('cr-showcase-developer-docs', ShowcaseDeveloperDocs);
}

const meta: Meta = {
  title: 'Patterns/Developer Docs',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const DeveloperDocs: Story = {
  render: () => html`<cr-showcase-developer-docs></cr-showcase-developer-docs>`,
};
