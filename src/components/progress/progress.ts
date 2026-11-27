import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { progressStyles } from './progress.styles.js';

/**
 * Geometric progress bar supporting determinate and indeterminate states.
 *
 * @tagname cr-progress
 * @csspart track - Progress bar track.
 * @csspart bar - Filled indicator bar.
 */
@customElement('cr-progress')
export class CrProgress extends LitElement {
  static override styles = [resetStyles, progressStyles];

  /** Current value between `0` and `max`. */
  @property({ type: Number })
  value = 0;

  /** Maximum value. */
  @property({ type: Number })
  max = 100;

  /** Optional visible and accessible label. */
  @property({ type: String })
  label?: string;

  /** Displays the computed percentage beside the label. */
  @property({ type: Boolean, attribute: 'show-value' })
  showValue = false;

  /** Animates continuously without a known completion percentage. */
  @property({ type: Boolean, reflect: true })
  indeterminate = false;

  override render() {
    const safeMax = this.max > 0 ? this.max : 100;
    const clamped = Math.min(Math.max(this.value, 0), safeMax);
    const percent = Math.round((clamped / safeMax) * 100);

    return html`
      ${this.label || (this.showValue && !this.indeterminate)
        ? html`
            <div class="header">
              <span class="label">${this.label ?? ''}</span>
              ${this.showValue && !this.indeterminate
                ? html`<span class="value">${percent}%</span>`
                : nothing}
            </div>
          `
        : nothing}
      <div
        part="track"
        class="track"
        role="progressbar"
        aria-label=${this.label ?? 'Progress'}
        aria-valuemin="0"
        aria-valuemax=${safeMax}
        aria-valuenow=${this.indeterminate ? nothing : clamped}
      >
        <div
          part="bar"
          class="bar ${this.indeterminate ? 'bar--indeterminate' : ''}"
          style=${this.indeterminate ? '' : `width: ${percent}%`}
        ></div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-progress': CrProgress;
  }
}
