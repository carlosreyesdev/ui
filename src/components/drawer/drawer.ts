import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { drawerStyles } from './drawer.styles.js';

export type DrawerPlacement = 'right' | 'left' | 'bottom';

/**
 * Slide-over drawer panel anchored to the edge of the viewport.
 *
 * @tagname cr-drawer
 * @slot - Main drawer body content.
 * @slot footer - Optional footer action bar.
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

  @state()
  private hasFooter = false;

  override connectedCallback() {
    super.connectedCallback();
    window.addEventListener('keydown', this.handleWindowKeydown);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this.handleWindowKeydown);
  }

  protected override updated(changed: Map<string, unknown>) {
    if (changed.has('open')) {
      if (this.open) {
        this.syncFooter();
        this.dispatchEvent(new CustomEvent('cr-open', { bubbles: true, composed: true }));
      }
    }
  }

  private syncFooter() {
    const slot = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="footer"]');
    this.hasFooter = (slot?.assignedNodes({ flatten: true }).length ?? 0) > 0;
  }

  private handleWindowKeydown = (event: KeyboardEvent) => {
    if (this.open && event.key === 'Escape') {
      this.hide();
    }
  };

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
    if (this.closeOnBackdrop && event.target === event.currentTarget) {
      this.hide();
    }
  }

  override render() {
    if (!this.open) return nothing;

    return html`
      <div class="backdrop backdrop--${this.placement}" @click=${this.handleBackdropClick}>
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
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-drawer': CrDrawer;
  }
}
