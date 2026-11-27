import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { statStyles } from './stat.styles.js';

export type StatTrend = 'up' | 'down' | 'neutral';

/**
 * KPI / metric card displaying a monospace headline value and optional trend delta.
 *
 * @tagname cr-stat
 * @csspart base - Stat card container.
 */
@customElement('cr-stat')
export class CrStat extends LitElement {
  static override styles = [resetStyles, statStyles];

  /** Metric label. */
  @property({ type: String })
  label = '';

  /** Highlighted metric value. */
  @property({ type: String })
  value = '';

  /** Optional delta indicator (e.g. `+12.4%`). */
  @property({ type: String })
  delta?: string;

  /** Trend direction coloring for `delta`. */
  @property({ type: String, reflect: true })
  trend: StatTrend = 'neutral';

  /** Supporting description below the value. */
  @property({ type: String })
  hint?: string;

  override render() {
    return html`
      <div part="base" class="stat">
        <div class="label">${this.label}</div>
        <div class="value-row">
          <span class="value">${this.value}</span>
          ${this.delta ? html`<span class="delta delta--${this.trend}">${this.delta}</span>` : nothing}
        </div>
        ${this.hint ? html`<div class="hint">${this.hint}</div>` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-stat': CrStat;
  }
}
