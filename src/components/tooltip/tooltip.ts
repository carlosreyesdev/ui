import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { tooltipStyles } from './tooltip.styles.js';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

let nextTooltipId = 0;

/**
 * Accessible hover and focus tooltip anchored to its slotted trigger element.
 *
 * @tagname cr-tooltip
 * @slot - Trigger element.
 * @csspart tooltip - Floating tooltip bubble.
 */
@customElement('cr-tooltip')
export class CrTooltip extends LitElement {
  static override styles = [resetStyles, tooltipStyles];

  private readonly tooltipId = `cr-tooltip-${++nextTooltipId}`;

  /** Tooltip text content. */
  @property({ type: String })
  content = '';

  /** Position relative to the trigger. */
  @property({ type: String, reflect: true })
  placement: TooltipPlacement = 'top';

  /** Disables displaying the tooltip. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  @state()
  private open = false;

  private show() {
    if (this.disabled || !this.content) return;
    this.open = true;
  }

  private hide() {
    this.open = false;
  }

  private handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      this.hide();
    }
  }

  override render() {
    return html`
      <span
        class="trigger"
        aria-describedby=${this.open ? this.tooltipId : ''}
        @mouseenter=${this.show}
        @mouseleave=${this.hide}
        @focusin=${this.show}
        @focusout=${this.hide}
        @keydown=${this.handleKeydown}
      >
        <slot></slot>
      </span>
      <span
        part="tooltip"
        id=${this.tooltipId}
        role="tooltip"
        aria-hidden=${this.open ? 'false' : 'true'}
        class="tooltip tooltip--${this.placement} ${this.open ? 'tooltip--open' : ''}"
      >
        ${this.content}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-tooltip': CrTooltip;
  }
}
