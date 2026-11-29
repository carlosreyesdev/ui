import { LitElement, html } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import {
  hideTopLayer,
  positionFloating,
  showTopLayer,
  startFloatingAutoUpdate,
} from '../../internal/floating.js';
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

  @query('.trigger')
  private triggerEl?: HTMLElement;

  @query('[part="tooltip"]')
  private tooltipEl?: HTMLElement;

  private stopAutoUpdate?: () => void;

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.cleanupFloating();
  }

  protected override updated(changed: Map<string, unknown>) {
    if (changed.has('open')) {
      if (this.open) {
        this.activateFloating();
      } else {
        this.cleanupFloating();
      }
    } else if (this.open && changed.has('placement')) {
      if (this.triggerEl && this.tooltipEl) {
        positionFloating(this.triggerEl, this.tooltipEl, {
          placement: this.placement,
          align: 'center',
          offset: 6,
        });
      }
    }
  }

  private activateFloating() {
    this.cleanupFloating();
    if (!this.triggerEl || !this.tooltipEl) return;
    showTopLayer(this.tooltipEl);
    this.stopAutoUpdate = startFloatingAutoUpdate(this.triggerEl, this.tooltipEl, () => ({
      placement: this.placement,
      align: 'center',
      offset: 6,
    }));
  }

  private cleanupFloating() {
    this.stopAutoUpdate?.();
    this.stopAutoUpdate = undefined;
    hideTopLayer(this.tooltipEl);
  }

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
        popover="manual"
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
