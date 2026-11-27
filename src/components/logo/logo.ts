import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { resetStyles } from '../../styles/shared.js';
import horizontalSvg from './assets/logo-horizontal.svg?raw';
import markSvg from './assets/logo-mark.svg?raw';
import verticalSvg from './assets/logo-vertical.svg?raw';
import { logoStyles } from './logo.styles.js';

export type LogoVariant = 'horizontal' | 'vertical' | 'mark' | 'mark-outline';
export type LogoTone = 'brand' | 'positive' | 'negative' | 'current';
export type LogoSize = 'sm' | 'md' | 'lg';

const VARIANT_SVG: Record<LogoVariant, string> = {
  horizontal: horizontalSvg,
  vertical: verticalSvg,
  mark: markSvg,
  'mark-outline': markSvg,
};

/**
 * Official Carlos Reyes brand lockups extracted directly from the Illustrator source (`logo.ai`).
 * Respects the 30px minimum screen height and optional `h/2` safe area from the brand guidelines.
 *
 * @tagname cr-logo
 * @csspart base - Root logo container.
 */
@customElement('cr-logo')
export class CrLogo extends LitElement {
  static override styles = [resetStyles, logoStyles];

  /** Lockup variant: horizontal (primary), vertical (secondary), mark (iso), or mark-outline. */
  @property({ type: String, reflect: true })
  variant: LogoVariant = 'horizontal';

  /** Official color tone: brand (#33DFBD), positive (#0A0A0A), negative (#FFFFFF), or currentColor. */
  @property({ type: String, reflect: true })
  tone: LogoTone = 'brand';

  /** Size preset (`sm` = 30px minimum, `md` = 48px, `lg` = 72px). */
  @property({ type: String, reflect: true })
  size: LogoSize = 'md';

  /** Adds the official `h / 2` safe-area padding around the lockup. */
  @property({ type: Boolean, reflect: true, attribute: 'safe-area' })
  safeArea = false;

  /** Accessible label for screen readers. */
  @property({ type: String })
  label = 'Carlos Reyes';

  override render() {
    const classes = `logo logo--${this.variant} logo--${this.tone} logo--${this.size}${
      this.safeArea ? ' logo--safe-area' : ''
    }`;

    return html`
      <span part="base" class=${classes} role="img" aria-label=${this.label}>
        <span class="svg-wrap">${unsafeHTML(VARIANT_SVG[this.variant])}</span>
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-logo': CrLogo;
  }
}
