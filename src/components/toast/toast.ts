import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { toastStyles } from './toast.styles.js';

export type ToastVariant = 'info' | 'success' | 'warning' | 'danger';

/**
 * Ephemeral notification toast with optional auto-dismiss timer and ARIA live region semantics.
 *
 * @tagname cr-toast
 * @slot - Notification message content.
 * @csspart base - Toast container element.
 * @csspart close - Dismiss button when `dismissible` is true.
 * @fires cr-close - Fired when the toast closes (manually or via timeout).
 */
@customElement('cr-toast')
export class CrToast extends LitElement {
  static override styles = [resetStyles, focusRingStyles, toastStyles];

  /** Semantic severity variant. */
  @property({ type: String, reflect: true })
  variant: ToastVariant = 'info';

  /** Controls toast visibility. */
  @property({ type: Boolean, reflect: true })
  open = false;

  /** Auto-dismiss delay in milliseconds. Set to `0` to disable auto-dismiss. */
  @property({ type: Number })
  duration = 4000;

  /** Shows a manual close button. */
  @property({ type: Boolean, reflect: true })
  dismissible = true;

  private timer?: ReturnType<typeof setTimeout>;

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.clearTimer();
  }

  protected override updated(changed: Map<string, unknown>) {
    if (changed.has('open') || changed.has('duration')) {
      this.clearTimer();
      if (this.open && this.duration > 0) {
        this.timer = setTimeout(() => this.hide(), this.duration);
      }
    }
  }

  private clearTimer() {
    if (this.timer !== undefined) {
      clearTimeout(this.timer);
      this.timer = undefined;
    }
  }

  /** Programmatically shows the toast. */
  show() {
    this.open = true;
  }

  /** Programmatically closes the toast and emits `cr-close`. */
  hide() {
    this.clearTimer();
    if (!this.open) return;
    this.open = false;
    this.dispatchEvent(new CustomEvent('cr-close', { bubbles: true, composed: true }));
  }

  override render() {
    if (!this.open) return nothing;

    const isAssertive = this.variant === 'danger' || this.variant === 'warning';

    return html`
      <div
        part="base"
        class="toast toast--${this.variant}"
        role=${isAssertive ? 'alert' : 'status'}
        aria-live=${isAssertive ? 'assertive' : 'polite'}
      >
        <div class="message"><slot></slot></div>
        ${this.dismissible
          ? html`
              <button
                part="close"
                type="button"
                class="close"
                aria-label="Close notification"
                @click=${this.hide}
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
    'cr-toast': CrToast;
  }
}
