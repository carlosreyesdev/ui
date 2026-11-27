import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { cardStyles } from './card.styles.js';

export type CardVariant = 'default' | 'outlined' | 'elevated';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

/**
 * Geometric surface container with optional header and footer slots.
 *
 * @tagname cr-card
 * @slot - Main body content.
 * @slot header - Optional header section separated by a hairline border.
 * @slot footer - Optional footer section separated by a hairline border.
 * @csspart base - Outer card container.
 * @csspart header - Header section wrapper.
 * @csspart body - Body section wrapper.
 * @csspart footer - Footer section wrapper.
 */
@customElement('cr-card')
export class CrCard extends LitElement {
  static override styles = [resetStyles, cardStyles];

  /** Visual surface style. */
  @property({ type: String, reflect: true })
  variant: CardVariant = 'default';

  /** Internal padding preset. */
  @property({ type: String, reflect: true })
  padding: CardPadding = 'md';

  /** Highlights the card border on hover for clickable cards. */
  @property({ type: Boolean, reflect: true })
  interactive = false;

  @state()
  private hasHeader = false;

  @state()
  private hasFooter = false;

  protected override firstUpdated() {
    this.syncSlots();
  }

  private syncSlots() {
    const headerSlot = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="header"]');
    const footerSlot = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="footer"]');
    this.hasHeader = (headerSlot?.assignedNodes({ flatten: true }).length ?? 0) > 0;
    this.hasFooter = (footerSlot?.assignedNodes({ flatten: true }).length ?? 0) > 0;
  }

  private handleSlotChange(slotName: 'header' | 'footer', event: Event) {
    const slot = event.target as HTMLSlotElement;
    const hasContent = slot.assignedNodes({ flatten: true }).length > 0;
    if (slotName === 'header') this.hasHeader = hasContent;
    else this.hasFooter = hasContent;
  }

  override render() {
    const classes = `card card--${this.variant} card--padding-${this.padding}${
      this.interactive ? ' card--interactive' : ''
    }`;

    return html`
      <div part="base" class=${classes}>
        <div part="header" class="header ${this.hasHeader ? '' : 'hidden'}">
          <slot
            name="header"
            @slotchange=${(e: Event) => this.handleSlotChange('header', e)}
          ></slot>
        </div>
        <div part="body" class="body">
          <slot></slot>
        </div>
        <div part="footer" class="footer ${this.hasFooter ? '' : 'hidden'}">
          <slot
            name="footer"
            @slotchange=${(e: Event) => this.handleSlotChange('footer', e)}
          ></slot>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-card': CrCard;
  }
}
