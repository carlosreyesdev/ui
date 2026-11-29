import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { toastStyles, toasterStyles } from './toast.styles.js';

export type ToastVariant = 'info' | 'success' | 'warning' | 'danger';
export type ToasterPlacement = 'bottom-right' | 'top-right' | 'bottom-center' | 'top-center';

export interface ToastOptions {
  /** Semantic severity variant. Defaults to `'info'`. */
  variant?: ToastVariant;
  /** Auto-dismiss delay in milliseconds. Set to `0` to disable auto-dismiss. Defaults to `4000`. */
  duration?: number;
  /** Shows a manual close button. Defaults to `true`. */
  dismissible?: boolean;
}

export interface ToastNotifyOptions extends ToastOptions {
  /** Notification message text. */
  message: string;
}

interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
  duration: number;
  dismissible: boolean;
}

let nextToastId = 0;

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

/**
 * Fixed viewport container that positions and stacks multiple `<cr-toast>` notifications with FIFO eviction.
 *
 * @tagname cr-toaster
 * @csspart base - Fixed viewport container holding stacked toasts.
 */
@customElement('cr-toaster')
export class CrToaster extends LitElement {
  static override styles = [resetStyles, toasterStyles];

  /** Viewport corner or edge where toasts are anchored. */
  @property({ type: String, reflect: true })
  placement: ToasterPlacement = 'bottom-right';

  /** Maximum number of visible toasts before evicting the oldest (FIFO). */
  @property({ type: Number, reflect: true })
  max = 3;

  @state()
  private items: ToastItem[] = [];

  protected override willUpdate(changed: Map<string, unknown>) {
    if (changed.has('max')) {
      const limit = this.getMaxLimit();
      if (limit !== null && this.items.length > limit) {
        this.items = this.items.slice(this.items.length - limit);
      }
    }
  }

  private getMaxLimit(): number | null {
    if (!Number.isFinite(this.max) || this.max <= 0) return null;
    return Math.floor(this.max);
  }

  /** Enqueues and displays a toast notification, evicting the oldest if `max` is exceeded. Returns the toast ID. */
  notify(options: ToastNotifyOptions): string {
    const id = `cr-toast-${++nextToastId}`;
    const item: ToastItem = {
      id,
      message: options.message,
      variant: options.variant ?? 'info',
      duration: options.duration ?? 4000,
      dismissible: options.dismissible ?? true,
    };

    const next = [...this.items, item];
    const limit = this.getMaxLimit();
    this.items = limit !== null && next.length > limit ? next.slice(next.length - limit) : next;
    return id;
  }

  /** Dismisses a specific toast by ID. */
  dismiss(id: string) {
    this.items = this.items.filter((item) => item.id !== id);
  }

  /** Removes all active toasts from the stack. */
  clear() {
    this.items = [];
  }

  override render() {
    return html`
      <div
        part="base"
        class="toaster toaster--${this.placement}"
        role="region"
        aria-label="Notifications"
      >
        ${repeat(
          this.items,
          (item) => item.id,
          (item) => html`
            <cr-toast
              open
              variant=${item.variant}
              .duration=${item.duration}
              .dismissible=${item.dismissible}
              @cr-close=${() => this.dismiss(item.id)}
            >
              ${item.message}
            </cr-toast>
          `,
        )}
      </div>
    `;
  }
}

/**
 * Imperatively dispatches a toast notification to the mounted `<cr-toaster>`,
 * creating and appending a default `<cr-toaster>` to `document.body` if none exists.
 */
export function toast(message: string, options: ToastOptions = {}): string {
  if (typeof document === 'undefined') return '';
  let toaster = document.querySelector<CrToaster>('cr-toaster');
  if (!toaster) {
    toaster = document.createElement('cr-toaster');
    const container = document.body ?? document.documentElement;
    container?.appendChild(toaster);
  }
  return toaster.notify({ ...options, message });
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-toast': CrToast;
    'cr-toaster': CrToaster;
  }
}
