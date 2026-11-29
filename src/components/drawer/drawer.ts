import { LitElement, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { lockScroll, unlockScroll } from '../../internal/scroll-lock.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { drawerStyles } from './drawer.styles.js';

export type DrawerPlacement = 'right' | 'left' | 'bottom';

/**
 * Slide-over drawer panel anchored to the edge of the viewport using the native top-layer `<dialog>`.
 *
 * @tagname cr-drawer
 * @slot - Main drawer body content.
 * @slot footer - Optional footer action bar.
 * @csspart dialog - Native `<dialog>` top-layer element.
 * @csspart panel - Drawer panel container.
 * @fires cr-open - Fired when the drawer opens.
 * @fires cr-close - Fired when the drawer closes.
 */
@customElement('cr-drawer')
export class CrDrawer extends LitElement {
  static override styles = [resetStyles, focusRingStyles, drawerStyles];

  /** Controls drawer visibility. */
  @property({ type: Boolean, reflect: true })
  open = false;

  /** Title displayed in the drawer header. */
  @property({ type: String })
  heading = '';

  /** Viewport edge to anchor the drawer. */
  @property({ type: String, reflect: true })
  placement: DrawerPlacement = 'right';

  /** Closes the drawer when clicking the backdrop. */
  @property({ type: Boolean, attribute: 'close-on-backdrop' })
  closeOnBackdrop = true;

  @query('dialog')
  private dialogEl!: HTMLDialogElement;

  @state()
  private hasFooter = false;

  private previousActiveElement: HTMLElement | null = null;
  private isDialogOpen = false;

  override connectedCallback() {
    super.connectedCallback();
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this.handleWindowKeydown);
    }
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', this.handleWindowKeydown);
    }
    unlockScroll(this);
    this.isDialogOpen = false;
  }

  protected override firstUpdated() {
    this.syncFooter();
    this.syncDrawerState();
  }

  protected override updated(changed: Map<string, unknown>) {
    if (changed.has('open')) {
      this.syncDrawerState();
    }
  }

  private syncFooter() {
    const slot = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="footer"]');
    this.hasFooter = (slot?.assignedNodes({ flatten: true }).length ?? 0) > 0;
  }

  private syncDrawerState() {
    if (!this.dialogEl) return;

    if (this.open && !this.isDialogOpen) {
      this.isDialogOpen = true;
      this.previousActiveElement =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      this.syncFooter();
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

  private handleWindowKeydown = (event: KeyboardEvent) => {
    if (this.open && event.key === 'Escape') {
      this.hide();
    }
  };

  private handleCancel(event: Event) {
    event.preventDefault();
    this.hide();
  }

  /** Opens the drawer. */
  show() {
    this.open = true;
  }

  /** Closes the drawer and emits `cr-close`. */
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

  override render() {
    return html`
      <dialog
        part="dialog"
        class="dialog dialog--${this.placement}"
        aria-labelledby=${this.heading ? 'drawer-heading' : nothing}
        @click=${this.handleBackdropClick}
        @cancel=${this.handleCancel}
      >
        <aside
          part="panel"
          class="panel panel--${this.placement}"
          role="dialog"
          aria-modal="true"
          aria-labelledby=${this.heading ? 'drawer-heading' : nothing}
        >
          <div class="header">
            <h2 id="drawer-heading" class="heading">${this.heading}</h2>
            <button
              type="button"
              class="close"
              aria-label="Close drawer"
              @click=${this.hide}
            >
              ×
            </button>
          </div>
          <div class="body">
            <slot></slot>
          </div>
          <div class="footer ${this.hasFooter ? '' : 'hidden'}">
            <slot name="footer" @slotchange=${this.syncFooter}></slot>
          </div>
        </aside>
      </dialog>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-drawer': CrDrawer;
  }
}
