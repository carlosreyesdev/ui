import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { logoStyles } from './logo.styles.js';

export type LogoVariant = 'horizontal' | 'vertical' | 'mark';
export type LogoTone = 'brand' | 'positive' | 'negative' | 'current';
export type LogoSize = 'sm' | 'md' | 'lg';

/**
 * Official Carlos Reyes brand mark and lockup built on the 5x6 geometric grid.
 * Respects the 30px minimum screen height and optional `h/2` safe area from the brand guidelines.
 *
 * @tagname cr-logo
 * @csspart base - Root logo container.
 * @csspart mark - SVG monogram element.
 * @csspart wordmark - Brand wordmark element.
 */
@customElement('cr-logo')
export class CrLogo extends LitElement {
  static override styles = [resetStyles, logoStyles];

  /** Lockup layout: horizontal (primary), vertical (secondary), or mark only. */
  @property({ type: String, reflect: true })
  variant: LogoVariant = 'horizontal';

  /** Official color tone: brand (#33DFBD), positive (#0A0A0A), negative (#FFFFFF), or currentColor. */
  @property({ type: String, reflect: true })
  tone: LogoTone = 'brand';

  /** Size preset (`sm` = 30px minimum, `md` = 42px, `lg` = 60px). */
  @property({ type: String, reflect: true })
  size: LogoSize = 'md';

  /** Adds the official `h / 2` safe-area padding around the lockup. */
  @property({ type: Boolean, reflect: true, attribute: 'safe-area' })
  safeArea = false;

  /** Accessible label for screen readers. */
  @property({ type: String })
  label = 'Carlos Reyes';

  private renderMark() {
    return html`
      <svg
        part="mark"
        class="mark"
        viewBox="0 0 50 60"
        fill="currentColor"
        aria-hidden="true"
      >
        <!-- Letter C (left bracket) on 5x6 grid -->
        <path d="M 0 10 H 30 V 20 H 10 V 50 H 30 V 60 H 0 Z" />
        <!-- Letter R (right brace) on 5x6 grid -->
        <path
          d="M 30 0 A 20 20 0 0 1 43.23 35 A 20 20 0 0 1 50 50 V 60 H 40 V 50 A 10 10 0 0 0 30 40 H 20 V 30 H 30 A 10 10 0 0 0 30 10 Z"
        />
      </svg>
    `;
  }

  override render() {
    const classes = `logo logo--${this.variant} logo--${this.tone} logo--${this.size}${
      this.safeArea ? ' logo--safe-area' : ''
    }`;

    return html`
      <span part="base" class=${classes} role="img" aria-label=${this.label}>
        ${this.renderMark()}
        ${this.variant === 'horizontal'
          ? html`
              <span part="wordmark" class="wordmark" aria-hidden="true">
                <span>Carlos</span>
                <span>Reyes</span>
              </span>
            `
          : this.variant === 'vertical'
            ? html`
                <span part="wordmark" class="wordmark wordmark--inline" aria-hidden="true">
                  CarlosReyes
                </span>
              `
            : nothing}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-logo': CrLogo;
  }
}
