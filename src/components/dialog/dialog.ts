import { LitElement, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { lockScroll, unlockScroll } from '../../internal/scroll-lock.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { dialogStyles } from './dialog.styles.js';

export type ConfirmVariant = 'primary' | 'danger';

export interface ConfirmOptions {
  /** Dialog header title. Defaults to `'Confirm action'`. */
  heading?: string;
  /** Descriptive confirmation message shown in the dialog body. */
  message: string;
  /** Label for the confirm action button. Defaults to `'Confirm'`. */
  confirmLabel?: string;
  /** Label for the cancel action button. Defaults to `'Cancel'`. */
  cancelLabel?: string;
  /** Visual tone for the confirm button. Defaults to `'primary'`. */
  variant?: ConfirmVariant;
  /** Closes and resolves `false` when clicking the backdrop. Defaults to `true`. */
  closeOnBackdrop?: boolean;
  /** Accessible label for the close button. Defaults to `'Close dialog'`. */
  closeLabel?: string;
}

/**
 * Accessible modal dialog built on the native `<dialog>` element.
 *
 * @tagname cr-dialog
 * @slot - Main dialog body content.
 * @slot footer - Optional action buttons rendered in the footer.
 * @csspart dialog - Native `<dialog>` element.
 * @csspart header - Header bar container.
 * @csspart body - Scrollable body container.
 * @csspart footer - Footer bar container.
 * @fires cr-open - Fired when the dialog opens.
 * @fires cr-close - Fired when the dialog closes.
 */
@customElement('cr-dialog')
export class CrDialog extends LitElement {
  static override styles = [resetStyles, focusRingStyles, dialogStyles];

  /** Controls modal visibility. */
  @property({ type: Boolean, reflect: true })
  open = false;

  /** Title displayed in the dialog header. */
  @property({ type: String })
  heading = '';

  /** Closes the dialog when clicking on the backdrop. */
  @property({ type: Boolean, attribute: 'close-on-backdrop' })
  closeOnBackdrop = true;

  /** Accessible label for the close button. */
  @property({ type: String, attribute: 'close-label' })
  closeLabel = 'Close dialog';

  @query('dialog')
  private dialogEl!: HTMLDialogElement;

  @state()
  private hasFooter = false;

  private previousActiveElement: HTMLElement | null = null;
  private isDialogOpen = false;

  override disconnectedCallback() {
    super.disconnectedCallback();
    unlockScroll(this);
    this.isDialogOpen = false;
  }

  protected override firstUpdated() {
    this.syncFooter();
    this.syncDialogState();
  }

  protected override updated(changed: Map<string, unknown>) {
    if (changed.has('open')) {
      this.syncDialogState();
    }
  }

  private syncFooter() {
    const slot = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="footer"]');
    this.hasFooter = (slot?.assignedNodes({ flatten: true }).length ?? 0) > 0;
  }

  private syncDialogState() {
    if (!this.dialogEl) return;
    if (this.open && !this.isDialogOpen) {
      this.isDialogOpen = true;
      this.previousActiveElement =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      lockScroll(this);
      if (!this.dialogEl.open) {
        if (typeof this.dialogEl.showModal === 'function') {
          this.dialogEl.showModal();
        } else {
          this.dialogEl.setAttribute('open', '');
        }
      }
      this.dispatchEvent(new CustomEvent('cr-open', { bubbles: true, composed: true }));
    } else if (!this.open && this.isDialogOpen) {
      this.isDialogOpen = false;
      unlockScroll(this);
      if (this.dialogEl.open) {
        if (typeof this.dialogEl.close === 'function') {
          this.dialogEl.close();
        } else {
          this.dialogEl.removeAttribute('open');
        }
      }
      if (this.previousActiveElement?.isConnected) {
        this.previousActiveElement.focus();
      }
      this.previousActiveElement = null;
    }
  }

  /** Programmatically opens the dialog. */
  show() {
    this.open = true;
  }

  /** Programmatically closes the dialog. */
  hide() {
    if (!this.open) return;
    this.open = false;
    this.dispatchEvent(new CustomEvent('cr-close', { bubbles: true, composed: true }));
  }

  private handleBackdropClick(event: MouseEvent) {
    if (this.closeOnBackdrop && event.target === this.dialogEl) {
      this.hide();
    }
  }

  private handleCancel(event: Event) {
    event.preventDefault();
    this.hide();
  }

  override render() {
    return html`
      <dialog
        part="dialog"
        aria-labelledby=${this.heading ? 'dialog-heading' : nothing}
        @click=${this.handleBackdropClick}
        @cancel=${this.handleCancel}
      >
        <div class="container">
          <div part="header" class="header">
            <h2 id="dialog-heading" class="heading">${this.heading}</h2>
            <button
              type="button"
              class="close"
              aria-label=${this.closeLabel}
              @click=${this.hide}
            >
              ×
            </button>
          </div>
          <div part="body" class="body">
            <slot></slot>
          </div>
          <div part="footer" class="footer ${this.hasFooter ? '' : 'hidden'}">
            <slot name="footer" @slotchange=${this.syncFooter}></slot>
          </div>
        </div>
      </dialog>
    `;
  }
}

/**
 * Opens an imperative confirmation dialog backed by `<cr-dialog>` and resolves
 * to `true` when confirmed or `false` when cancelled/dismissed.
 */
export function confirm(options: ConfirmOptions): Promise<boolean> {
  if (typeof document === 'undefined') return Promise.resolve(false);

  return new Promise<boolean>((resolve) => {
    const dialog = document.createElement('cr-dialog');
    dialog.heading = options.heading ?? 'Confirm action';
    dialog.closeOnBackdrop = options.closeOnBackdrop ?? true;
    if (options.closeLabel) dialog.closeLabel = options.closeLabel;

    const messageEl = document.createElement('p');
    messageEl.setAttribute('data-cr-confirm-message', '');
    messageEl.textContent = options.message;

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.slot = 'footer';
    cancelBtn.setAttribute('data-cr-confirm-action', 'cancel');
    cancelBtn.textContent = options.cancelLabel ?? 'Cancel';

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.slot = 'footer';
    confirmBtn.setAttribute('data-cr-confirm-action', 'confirm');
    confirmBtn.setAttribute('data-variant', options.variant ?? 'primary');
    confirmBtn.textContent = options.confirmLabel ?? 'Confirm';

    dialog.append(messageEl, cancelBtn, confirmBtn);

    let settled = false;
    const finish = (result: boolean) => {
      if (settled) return;
      settled = true;
      dialog.open = false;
      dialog.remove();
      resolve(result);
    };

    cancelBtn.addEventListener('click', () => finish(false));
    confirmBtn.addEventListener('click', () => finish(true));
    dialog.addEventListener('cr-close', () => finish(false));

    const container = document.body ?? document.documentElement;
    container?.appendChild(dialog);
    dialog.open = true;

    void dialog.updateComplete.then(() => {
      if (!settled) confirmBtn.focus();
    });
  });
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-dialog': CrDialog;
  }
}
