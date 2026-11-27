import { LitElement, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { dialogStyles } from './dialog.styles.js';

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

  @query('dialog')
  private dialogEl!: HTMLDialogElement;

  @state()
  private hasFooter = false;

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
    if (this.open && !this.dialogEl.open) {
      if (typeof this.dialogEl.showModal === 'function') {
        this.dialogEl.showModal();
      } else {
        this.dialogEl.setAttribute('open', '');
      }
      this.dispatchEvent(new CustomEvent('cr-open', { bubbles: true, composed: true }));
    } else if (!this.open && this.dialogEl.open) {
      if (typeof this.dialogEl.close === 'function') {
        this.dialogEl.close();
      } else {
        this.dialogEl.removeAttribute('open');
      }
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
              aria-label="Close dialog"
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

declare global {
  interface HTMLElementTagNameMap {
    'cr-dialog': CrDialog;
  }
}
