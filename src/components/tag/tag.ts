import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { tagStyles } from './tag.styles.js';

export type TagVariant = 'default' | 'mint' | 'violet' | 'outline' | 'warning' | 'danger';
export type TagSize = 'sm' | 'md';

/**
 * Removable or selectable chip for active filters, categories, and attachments.
 *
 * @tagname cr-tag
 * @slot - Tag label content.
 * @slot prefix - Optional leading icon or indicator.
 * @csspart base - Root tag container.
 * @csspart remove - Dismiss button when `removable` is enabled.
 * @fires cr-remove - Fired when the remove button is clicked.
 * @fires cr-select - Fired when a selectable tag is toggled with `{ selected: boolean }`.
 */
@customElement('cr-tag')
export class CrTag extends LitElement {
  static override styles = [resetStyles, focusRingStyles, tagStyles];

  /** Visual style variant. */
  @property({ type: String, reflect: true })
  variant: TagVariant = 'default';

  /** Size preset. */
  @property({ type: String, reflect: true })
  size: TagSize = 'md';

  /** Displays a remove action button. */
  @property({ type: Boolean, reflect: true })
  removable = false;

  /** Enables interactive toggle selection. */
  @property({ type: Boolean, reflect: true })
  selectable = false;

  /** Selected state when `selectable` is enabled. */
  @property({ type: Boolean, reflect: true })
  selected = false;

  /** Disables interaction on the tag and its remove button. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Accessible label for the remove button. */
  @property({ type: String, attribute: 'remove-label' })
  removeLabel = 'Remove';

  private handleToggle() {
    if (!this.selectable || this.disabled) return;
    this.selected = !this.selected;
    this.dispatchEvent(
      new CustomEvent('cr-select', {
        detail: { selected: this.selected },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleKeydown(event: KeyboardEvent) {
    if (!this.selectable || this.disabled) return;
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      this.handleToggle();
    }
  }

  private handleRemove(event: MouseEvent) {
    event.stopPropagation();
    if (this.disabled) return;
    this.dispatchEvent(
      new CustomEvent('cr-remove', {
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    const classes = [
      'tag',
      `tag--${this.variant}`,
      `tag--${this.size}`,
      this.selectable ? 'tag--selectable' : '',
      this.selectable && this.selected ? 'tag--selected' : '',
      this.disabled ? 'tag--disabled' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <span
        part="base"
        class=${classes}
        role=${this.selectable ? 'button' : nothing}
        tabindex=${this.selectable && !this.disabled ? 0 : nothing}
        aria-pressed=${this.selectable ? (this.selected ? 'true' : 'false') : nothing}
        aria-disabled=${this.disabled ? 'true' : nothing}
        @click=${this.handleToggle}
        @keydown=${this.handleKeydown}
      >
        <slot name="prefix"></slot>
        <slot></slot>
        ${this.removable
          ? html`
              <button
                part="remove"
                type="button"
                class="remove-btn"
                aria-label=${this.removeLabel}
                ?disabled=${this.disabled}
                @click=${this.handleRemove}
              >
                ×
              </button>
            `
          : nothing}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-tag': CrTag;
  }
}
