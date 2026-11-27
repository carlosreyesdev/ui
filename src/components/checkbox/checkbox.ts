import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { checkboxStyles } from './checkbox.styles.js';

/**
 * Geometric checkbox input supporting checked and indeterminate states.
 *
 * @tagname cr-checkbox
 * @slot - Label displayed next to the checkbox.
 * @csspart base - Outer `<label>` wrapper.
 * @csspart box - Visual checkbox square.
 * @fires cr-change - Fired when the checked state toggles with `{ checked: boolean }`.
 */
@customElement('cr-checkbox')
export class CrCheckbox extends LitElement {
  static override styles = [resetStyles, checkboxStyles];

  /** Checked state. */
  @property({ type: Boolean, reflect: true })
  checked = false;

  /** Visual indeterminate state (partially selected). */
  @property({ type: Boolean, reflect: true })
  indeterminate = false;

  /** Disables user interaction. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Marks the checkbox as invalid. */
  @property({ type: Boolean, reflect: true })
  invalid = false;

  /** Native name attribute. */
  @property({ type: String })
  name?: string;

  /** Native value attribute. */
  @property({ type: String })
  value = 'on';

  private handleChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.checked = input.checked;
    this.indeterminate = false;
    this.dispatchEvent(
      new CustomEvent('cr-change', {
        detail: { checked: this.checked },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    const isActive = this.checked || this.indeterminate;

    return html`
      <label part="base" class="wrapper ${this.disabled ? 'wrapper--disabled' : ''}">
        <input
          class="native"
          type="checkbox"
          name=${this.name ?? nothing}
          value=${this.value}
          .checked=${this.checked}
          .indeterminate=${this.indeterminate}
          ?disabled=${this.disabled}
          aria-invalid=${this.invalid ? 'true' : 'false'}
          @change=${this.handleChange}
        />
        <span
          part="box"
          class="box ${isActive ? 'box--checked' : ''} ${this.invalid ? 'box--invalid' : ''}"
          aria-hidden="true"
        >
          ${this.indeterminate
            ? html`
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6H9.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
                </svg>
              `
            : this.checked
              ? html`
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2.5 6.2L5 8.7L9.5 3.5"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="square"
                    />
                  </svg>
                `
              : nothing}
        </span>
        <slot></slot>
      </label>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-checkbox': CrCheckbox;
  }
}
