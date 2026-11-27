import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { dividerStyles } from './divider.styles.js';

export type DividerOrientation = 'horizontal' | 'vertical';

/**
 * Hairline divider for separating content sections horizontally or vertically.
 *
 * @tagname cr-divider
 * @slot - Optional centered label for horizontal dividers.
 * @csspart base - Divider root element.
 */
@customElement('cr-divider')
export class CrDivider extends LitElement {
  static override styles = [resetStyles, dividerStyles];

  /** Direction of the divider line. */
  @property({ type: String, reflect: true })
  orientation: DividerOrientation = 'horizontal';

  @state()
  private hasLabel = false;

  private handleSlotChange(event: Event) {
    const slot = event.target as HTMLSlotElement;
    this.hasLabel = slot.assignedNodes({ flatten: true }).some(
      (node) => node.nodeType === Node.ELEMENT_NODE || (node.textContent?.trim().length ?? 0) > 0,
    );
  }

  override render() {
    if (this.orientation === 'vertical') {
      return html`
        <div part="base" class="divider--vertical" role="separator" aria-orientation="vertical"></div>
      `;
    }

    return html`
      <div part="base" class="divider" role="separator" aria-orientation="horizontal">
        <span class="line"></span>
        <slot @slotchange=${this.handleSlotChange}></slot>
        ${this.hasLabel ? html`<span class="line"></span>` : ''}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-divider': CrDivider;
  }
}
