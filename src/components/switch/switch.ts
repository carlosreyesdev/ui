import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { switchStyles } from './switch.styles.js';

export type SwitchSize = 'sm' | 'md';

/**
 * Accessible toggle switch implementing `role="switch"`.
 *
 * @tagname cr-switch
 * @slot - Label displayed next to the switch.
 * @csspart base - Outer wrapper container.
 * @csspart track - Toggle button track.
 * @csspart thumb - Sliding thumb indicator.
 * @csspart label - Label text container.
 * @fires cr-change - Fired when toggled with `{ checked: boolean }`.
 */
@customElement('cr-switch')
export class CrSwitch extends LitElement {
  static override styles = [resetStyles, focusRingStyles, switchStyles];

  /** Toggle state. */
  @property({ type: Boolean, reflect: true })
  checked = false;

  /** Switch size preset. */
  @property({ type: String, reflect: true })
  size: SwitchSize = 'md';

  /** Disables user interaction. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  @state()
  private hasLabel = false;

  protected override firstUpdated() {
    const slot = this.renderRoot.querySelector<HTMLSlotElement>('slot');
    if (slot) this.syncLabel(slot);
  }

  private syncLabel(slot: HTMLSlotElement) {
    this.hasLabel = slot
      .assignedNodes({ flatten: true })
      .some(
        (node) => node.nodeType === Node.ELEMENT_NODE || (node.textContent?.trim().length ?? 0) > 0,
      );
  }

  private handleSlotChange(event: Event) {
    this.syncLabel(event.target as HTMLSlotElement);
  }

  private toggle() {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.dispatchEvent(
      new CustomEvent('cr-change', {
        detail: { checked: this.checked },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`
      <span
        part="base"
        class="wrapper ${this.disabled ? 'wrapper--disabled' : ''}"
        @click=${this.toggle}
      >
        <button
          part="track"
          type="button"
          role="switch"
          class="track track--${this.size} ${this.checked ? 'track--checked' : ''}"
          aria-checked=${this.checked ? 'true' : 'false'}
          ?disabled=${this.disabled}
          @click=${(e: MouseEvent) => {
            e.stopPropagation();
            this.toggle();
          }}
        >
          <span part="thumb" class="thumb"></span>
        </button>
        <span part="label" class="label" ?hidden=${!this.hasLabel}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </span>
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-switch': CrSwitch;
  }
}
