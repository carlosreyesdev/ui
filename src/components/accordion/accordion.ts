import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { accordionItemStyles, accordionStyles } from './accordion.styles.js';

let nextAccordionId = 0;

/**
 * Individual collapsible item used inside `<cr-accordion>`.
 *
 * @tagname cr-accordion-item
 * @slot - Collapsible body content.
 * @csspart trigger - Header toggle button.
 * @csspart panel - Collapsible content region.
 * @fires cr-toggle - Fired when toggled with `{ open: boolean }`.
 */
@customElement('cr-accordion-item')
export class CrAccordionItem extends LitElement {
  static override styles = [resetStyles, focusRingStyles, accordionItemStyles];

  private readonly itemId = `cr-acc-${++nextAccordionId}`;

  /** Section heading displayed inside the toggle trigger. */
  @property({ type: String })
  heading = '';

  /** Controls whether the item panel is expanded. */
  @property({ type: Boolean, reflect: true })
  open = false;

  /** Disables toggling this item. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  private toggle() {
    if (this.disabled) return;
    this.open = !this.open;
    this.dispatchEvent(
      new CustomEvent('cr-toggle', {
        detail: { open: this.open, item: this },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`
      <button
        part="trigger"
        type="button"
        class="trigger"
        id="${this.itemId}-trigger"
        aria-expanded=${this.open ? 'true' : 'false'}
        aria-controls="${this.itemId}-panel"
        ?disabled=${this.disabled}
        @click=${this.toggle}
      >
        <span>${this.heading}</span>
        <span class="icon" aria-hidden="true">${this.open ? '−' : '+'}</span>
      </button>
      <div
        part="panel"
        class="panel"
        id="${this.itemId}-panel"
        role="region"
        aria-labelledby="${this.itemId}-trigger"
        ?hidden=${!this.open}
      >
        <slot></slot>
      </div>
    `;
  }
}

/**
 * Accordion container coordinating collapsible `<cr-accordion-item>` sections.
 *
 * @tagname cr-accordion
 * @slot - `<cr-accordion-item>` elements.
 */
@customElement('cr-accordion')
export class CrAccordion extends LitElement {
  static override styles = [resetStyles, accordionStyles];

  /** Allows multiple items to remain open at the same time. */
  @property({ type: Boolean, reflect: true })
  multiple = false;

  override connectedCallback() {
    super.connectedCallback();
    this.addEventListener('cr-toggle', this.handleItemToggle as EventListener);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('cr-toggle', this.handleItemToggle as EventListener);
  }

  private handleItemToggle = (event: CustomEvent<{ open: boolean; item: CrAccordionItem }>) => {
    if (this.multiple || !event.detail.open) return;
    const items = Array.from(this.querySelectorAll('cr-accordion-item'));
    items.forEach((item) => {
      if (item !== event.detail.item) {
        item.open = false;
      }
    });
  };

  override render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-accordion': CrAccordion;
    'cr-accordion-item': CrAccordionItem;
  }
}
