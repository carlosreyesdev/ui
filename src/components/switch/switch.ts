import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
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
        <slot></slot>
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-switch': CrSwitch;
  }
}
