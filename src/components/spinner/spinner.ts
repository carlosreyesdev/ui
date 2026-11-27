import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { spinnerStyles } from './spinner.styles.js';

export type SpinnerSize = 'sm' | 'md' | 'lg';
export type SpinnerTone = 'accent' | 'current';

/**
 * Minimal circular loading indicator.
 *
 * @tagname cr-spinner
 * @csspart base - Spinner circle element.
 */
@customElement('cr-spinner')
export class CrSpinner extends LitElement {
  static override styles = [resetStyles, spinnerStyles];

  /** Size preset. */
  @property({ type: String, reflect: true })
  size: SpinnerSize = 'md';

  /** Color tone. */
  @property({ type: String, reflect: true })
  tone: SpinnerTone = 'accent';

  /** Accessible label announced by screen readers. */
  @property({ type: String })
  label = 'Loading';

  override render() {
    return html`
      <span
        part="base"
        class="spinner spinner--${this.size} ${this.tone === 'current' ? 'spinner--current' : ''}"
        role="status"
        aria-label=${this.label}
      ></span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-spinner': CrSpinner;
  }
}
