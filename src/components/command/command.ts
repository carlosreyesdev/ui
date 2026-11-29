import { LitElement, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { commandStyles } from './command.styles.js';

export interface CommandItem {
  id: string;
  label: string;
  group?: string;
  description?: string;
  shortcut?: string;
  disabled?: boolean;
}

/**
 * Keyboard-driven command palette (`⌘K` / `Ctrl+K`) with search filtering and arrow-key navigation.
 *
 * @tagname cr-command
 * @csspart dialog - Native `<dialog>` container.
 * @csspart header - Search bar header.
 * @csspart input - Search `<input>` element.
 * @csspart list - Filtered command listbox.
 * @csspart item - Individual command option.
 * @csspart empty - Empty search results message.
 * @fires cr-select - Fired when a command is executed with `{ item: CommandItem }`.
 * @fires cr-search - Fired when the query changes with `{ query: string }`.
 * @fires cr-open - Fired when the palette opens.
 * @fires cr-close - Fired when the palette closes.
 */
@customElement('cr-command')
export class CrCommand extends LitElement {
  static override styles = [resetStyles, focusRingStyles, commandStyles];

  private readonly listboxId = 'cr-command-list';

  /** Controls command palette visibility. */
  @property({ type: Boolean, reflect: true })
  open = false;

  /** Search input placeholder. */
  @property({ type: String })
  placeholder = 'Type a command or search...';

  /** Message shown when no commands match the query. */
  @property({ type: String, attribute: 'empty-text' })
  emptyText = 'No results for this search. Try another term.';

  /** List of commands to filter and display. */
  @property({ attribute: false })
  items: CommandItem[] = [];

  /** Registers a global `⌘K` / `Ctrl+K` shortcut to toggle the palette. */
  @property({ type: Boolean })
  shortcut = true;

  @state()
  private queryText = '';

  @state()
  private activeIndex = 0;

  @query('dialog')
  private dialogEl!: HTMLDialogElement;

  @query('.input')
  private inputEl!: HTMLInputElement;

  override connectedCallback() {
    super.connectedCallback();
    if (typeof document !== 'undefined') {
      document.addEventListener('keydown', this.handleGlobalKeydown);
    }
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    if (typeof document !== 'undefined') {
      document.removeEventListener('keydown', this.handleGlobalKeydown);
    }
  }

  protected override firstUpdated() {
    this.syncDialogState();
  }

  protected override updated(changed: Map<string, unknown>) {
    if (changed.has('open')) {
      this.syncDialogState();
    }
  }

  private get filteredItems(): CommandItem[] {
    const q = this.queryText.trim().toLowerCase();
    if (!q) return this.items;
    return this.items.filter((item) => {
      const haystack = `${item.label} ${item.description ?? ''} ${item.group ?? ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }

  private syncDialogState() {
    if (!this.dialogEl) return;
    if (this.open && !this.dialogEl.open) {
      this.queryText = '';
      this.activeIndex = 0;
      if (typeof this.dialogEl.showModal === 'function') {
        this.dialogEl.showModal();
      } else {
        this.dialogEl.setAttribute('open', '');
      }
      this.dispatchEvent(new CustomEvent('cr-open', { bubbles: true, composed: true }));
      queueMicrotask(() => this.inputEl?.focus());
    } else if (!this.open && this.dialogEl.open) {
      if (typeof this.dialogEl.close === 'function') {
        this.dialogEl.close();
      } else {
        this.dialogEl.removeAttribute('open');
      }
    }
  }

  /** Programmatically opens the command palette. */
  show() {
    this.open = true;
  }

  /** Programmatically closes the command palette. */
  hide() {
    if (!this.open) return;
    this.open = false;
    this.dispatchEvent(new CustomEvent('cr-close', { bubbles: true, composed: true }));
  }

  /** Toggles the command palette open/closed. */
  toggle() {
    if (this.open) {
      this.hide();
    } else {
      this.show();
    }
  }

  private handleGlobalKeydown = (event: KeyboardEvent) => {
    if (!this.shortcut) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.toggle();
    }
  };

  private handleBackdropClick(event: MouseEvent) {
    if (event.target === this.dialogEl) {
      this.hide();
    }
  }

  private handleCancel(event: Event) {
    event.preventDefault();
    this.hide();
  }

  private handleInput(event: Event) {
    this.queryText = (event.target as HTMLInputElement).value;
    this.activeIndex = 0;
    this.dispatchEvent(
      new CustomEvent('cr-search', {
        detail: { query: this.queryText },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private selectItem(item: CommandItem) {
    if (item.disabled) return;
    this.dispatchEvent(
      new CustomEvent('cr-select', {
        detail: { item },
        bubbles: true,
        composed: true,
      }),
    );
    this.hide();
  }

  private handleKeydown(event: KeyboardEvent) {
    const filtered = this.filteredItems;
    if (event.key === 'Escape') {
      event.preventDefault();
      this.hide();
      return;
    }

    if (filtered.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeIndex = (this.activeIndex + 1) % filtered.length;
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndex = (this.activeIndex - 1 + filtered.length) % filtered.length;
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = filtered[this.activeIndex];
      if (target) this.selectItem(target);
    }
  }

  override render() {
    const filtered = this.filteredItems;
    const activeItem = filtered[this.activeIndex];
    let lastGroup: string | undefined;

    return html`
      <dialog
        part="dialog"
        aria-label="Command palette"
        @click=${this.handleBackdropClick}
        @cancel=${this.handleCancel}
        @keydown=${this.handleKeydown}
      >
        <div class="container">
          <div part="header" class="header">
            <span class="prompt" aria-hidden="true">&gt;</span>
            <input
              part="input"
              class="input"
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls=${this.listboxId}
              aria-activedescendant=${activeItem ? `cr-cmd-${activeItem.id}` : nothing}
              placeholder=${this.placeholder}
              .value=${this.queryText}
              @input=${this.handleInput}
            />
            <span class="esc" aria-hidden="true">ESC</span>
          </div>

          <div part="list" id=${this.listboxId} class="list" role="listbox">
            ${filtered.length === 0
              ? html`<div part="empty" class="empty">${this.emptyText}</div>`
              : filtered.map((item, index) => {
                  const showGroup = item.group && item.group !== lastGroup;
                  if (item.group) lastGroup = item.group;
                  const isActive = index === this.activeIndex;

                  return html`
                    ${showGroup ? html`<div class="group-label">${item.group}</div>` : nothing}
                    <button
                      part="item"
                      id="cr-cmd-${item.id}"
                      type="button"
                      role="option"
                      aria-selected=${isActive ? 'true' : 'false'}
                      aria-disabled=${item.disabled ? 'true' : 'false'}
                      class="item ${isActive ? 'item--active' : ''} ${item.disabled ? 'item--disabled' : ''}"
                      @mouseenter=${() => (this.activeIndex = index)}
                      @click=${() => this.selectItem(item)}
                    >
                      <span class="item-content">
                        <span>${item.label}</span>
                        ${item.description
                          ? html`<span class="item-description">${item.description}</span>`
                          : nothing}
                      </span>
                      ${item.shortcut ? html`<span class="shortcut">${item.shortcut}</span>` : nothing}
                    </button>
                  `;
                })}
          </div>
        </div>
      </dialog>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-command': CrCommand;
  }
}
