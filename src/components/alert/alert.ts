import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { alertStyles } from './alert.styles.js';

export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';
export type AlertLive = 'auto' | 'polite' | 'assertive' | 'off';

const VARIANT_GLYPHS: Record<AlertVariant, string> = {
  info: '[i]',
  success: '[✓]',
  warning: '[!]',
  danger: '[×]',
};

/**
 * Inline status alert banner with optional title and dismiss action.
 *
 * @tagname cr-alert
 * @slot - Main alert message.
 * @csspart base - Alert container element.
 * @csspart title - Heading element when `heading` is set.
 * @csspart close - Dismiss button when `dismissible` is true.
 * @fires cr-dismiss - Fired when the user dismisses the alert.
 */
@customElement('cr-alert')
export class CrAlert extends LitElement {
  static override styles = [resetStyles, focusRingStyles, alertStyles];

  /** Semantic severity variant. */
  @property({ type: String, reflect: true })
  variant: AlertVariant = 'info';

  /** Optional heading displayed above the alert body. */
  @property({ type: String })
  heading?: string;

  /** Shows a dismiss button and hides the alert when clicked. */
  @property({ type: Boolean, reflect: true })
  dismissible = false;

  /** Controls alert visibility. */
  @property({ type: Boolean, reflect: true })
  open = true;

  /**
   * Controls the ARIA live-region role announced to assistive technologies.
   * `'auto'` uses `role="alert"` for `warning`/`danger` and `role="status"` for `info`/`success`;
   * `'off'` omits the live-region role for static notices or rapidly updating callouts.
   */
  @property({ type: String, reflect: true })
  live: AlertLive = 'auto';

  /** Accessible label for the dismiss button when `dismissible` is true. */
  @property({ type: String, attribute: 'dismiss-label' })
  dismissLabel = 'Dismiss alert';

  private handleDismiss() {
    this.open = false;
    this.dispatchEvent(
      new CustomEvent('cr-dismiss', {
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    if (!this.open) return nothing;

    let role: 'alert' | 'status' | undefined;
    if (this.live === 'assertive') {
      role = 'alert';
    } else if (this.live === 'polite') {
      role = 'status';
    } else if (this.live === 'auto') {
      role = this.variant === 'danger' || this.variant === 'warning' ? 'alert' : 'status';
    }

    return html`
      <div part="base" class="alert alert--${this.variant}" role=${role ?? nothing}>
        <span class="prefix" aria-hidden="true">${VARIANT_GLYPHS[this.variant]}</span>
        <div class="content">
          ${this.heading ? html`<div part="title" class="title">${this.heading}</div>` : nothing}
          <div class="body"><slot></slot></div>
        </div>
        ${this.dismissible
          ? html`
              <button
                part="close"
                class="close"
                type="button"
                aria-label=${this.dismissLabel}
                @click=${this.handleDismiss}
              >
                ×
              </button>
            `
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-alert': CrAlert;
  }
}
