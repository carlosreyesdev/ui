import { LitElement, html, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import {
  hideTopLayer,
  positionFloating,
  showTopLayer,
  startFloatingAutoUpdate,
} from '../../internal/floating.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { popoverStyles } from './popover.styles.js';

export type PopoverPlacement = 'top' | 'bottom' | 'left' | 'right';
export type PopoverAlign = 'start' | 'center' | 'end';

/**
 * Interactive floating popover for rich content, filter panels, and mini-profiles.
 *
 * @tagname cr-popover
 * @slot trigger - Interactive trigger element.
 * @slot - Rich popover content.
 * @csspart trigger - Trigger wrapper.
 * @csspart panel - Floating popover panel.
 * @fires cr-open - Fired when the popover opens.
 * @fires cr-close - Fired when the popover closes.
 */
@customElement('cr-popover')
export class CrPopover extends LitElement {
  static override styles = [resetStyles, focusRingStyles, popoverStyles];

  /** Controls popover visibility. */
  @property({ type: Boolean, reflect: true })
  open = false;

  /** Side relative to the trigger. */
  @property({ type: String, reflect: true })
  placement: PopoverPlacement = 'bottom';

  /** Alignment along the trigger axis (for `top` / `bottom`). */
  @property({ type: String, reflect: true })
  align: PopoverAlign = 'start';

  /** Closes the popover when clicking outside of it. */
  @property({ type: Boolean, attribute: 'close-on-outside' })
  closeOnOutside = true;

  /** Disables opening the popover. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Optional accessible label for the popover dialog region. */
  @property({ type: String })
  label = 'Popover';

  @query('[part="trigger"]')
  private triggerEl?: HTMLElement;

  @query('[part="panel"]')
  private panelEl?: HTMLElement;

  private stopAutoUpdate?: () => void;
  private syncedTrigger: HTMLElement | null = null;

  override connectedCallback() {
    super.connectedCallback();
    if (typeof document !== 'undefined') {
      document.addEventListener('click', this.handleOutsideClick);
    }
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    if (typeof document !== 'undefined') {
      document.removeEventListener('click', this.handleOutsideClick);
    }
    this.cleanupFloating();
  }

  protected override firstUpdated() {
    this.syncTriggerAria();
  }

  protected override updated(changed: Map<string, unknown>) {
    if (changed.has('open')) {
      this.syncTriggerAria();
      if (this.open) {
        this.activateFloating();
      } else {
        this.cleanupFloating();
      }
    } else if (this.open && (changed.has('placement') || changed.has('align'))) {
      if (this.triggerEl && this.panelEl) {
        positionFloating(this.triggerEl, this.panelEl, {
          placement: this.placement,
          align: this.align,
          offset: 8,
        });
      }
    }
  }

  private activateFloating() {
    this.cleanupFloating();
    if (!this.triggerEl || !this.panelEl) return;
    showTopLayer(this.panelEl);
    this.stopAutoUpdate = startFloatingAutoUpdate(this.triggerEl, this.panelEl, () => ({
      placement: this.placement,
      align: this.align,
      offset: 8,
    }));
  }

  private cleanupFloating() {
    this.stopAutoUpdate?.();
    this.stopAutoUpdate = undefined;
    hideTopLayer(this.panelEl);
  }

  private getAssignedTrigger(): HTMLElement | null {
    const slot = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="trigger"]');
    const assigned = slot?.assignedElements({ flatten: true })[0];
    return assigned instanceof HTMLElement ? assigned : null;
  }

  private resolveTriggerAriaTarget(assigned: HTMLElement): HTMLElement | null {
    if (assigned.shadowRoot) {
      const inner = assigned.shadowRoot.querySelector<HTMLElement>(
        'button, a[href], [role="button"], [role="combobox"], [role="menuitem"]',
      );
      if (inner) return inner;
      if ('updateComplete' in assigned && assigned.updateComplete instanceof Promise) {
        void assigned.updateComplete.then(() => this.syncTriggerAria());
        return null;
      }
    }
    return assigned;
  }

  private syncTriggerAria() {
    const assigned = this.getAssignedTrigger();
    const target = assigned ? this.resolveTriggerAriaTarget(assigned) : null;
    if (this.syncedTrigger && this.syncedTrigger !== target) {
      this.syncedTrigger.removeAttribute('aria-expanded');
    }
    this.syncedTrigger = target;
    if (!target || !assigned) return;
    if (!target.hasAttribute('aria-haspopup') && !assigned.hasAttribute('aria-haspopup')) {
      target.setAttribute('aria-haspopup', 'dialog');
    }
    target.setAttribute('aria-expanded', this.open ? 'true' : 'false');
  }

  private handleTriggerSlotChange() {
    this.syncTriggerAria();
  }

  private focusTrigger() {
    this.getAssignedTrigger()?.focus();
  }

  /** Programmatically opens the popover. */
  show() {
    if (this.disabled || this.open) return;
    this.open = true;
    this.dispatchEvent(new CustomEvent('cr-open', { bubbles: true, composed: true }));
  }

  /** Programmatically closes the popover. */
  hide() {
    if (!this.open) return;
    this.open = false;
    this.dispatchEvent(new CustomEvent('cr-close', { bubbles: true, composed: true }));
  }

  /** Toggles the popover open/closed. */
  toggle() {
    if (this.open) {
      this.hide();
    } else {
      this.show();
    }
  }

  private handleOutsideClick = (event: MouseEvent) => {
    if (this.open && this.closeOnOutside && !event.composedPath().includes(this)) {
      this.hide();
    }
  };

  private handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && this.open) {
      event.preventDefault();
      this.hide();
      this.focusTrigger();
    }
  }

  override render() {
    return html`
      <div
        part="trigger"
        class="trigger"
        @click=${this.toggle}
        @keydown=${this.handleKeydown}
      >
        <slot name="trigger" @slotchange=${this.handleTriggerSlotChange}></slot>
      </div>
      ${this.open
        ? html`
            <div
              part="panel"
              popover="manual"
              class="panel panel--${this.placement} panel--${this.align}"
              role="dialog"
              aria-label=${this.label}
              @keydown=${this.handleKeydown}
            >
              <slot></slot>
            </div>
          `
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-popover': CrPopover;
  }
}
