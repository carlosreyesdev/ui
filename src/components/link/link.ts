import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { linkStyles } from './link.styles.js';

export type LinkVariant = 'accent' | 'default' | 'muted';
export type LinkUnderline = 'hover' | 'always' | 'none';

/**
 * Accessible anchor link with high-contrast variants and external-link handling.
 *
 * @tagname cr-link
 * @slot - Link text content.
 * @csspart base - Internal `<a>` element.
 */
@customElement('cr-link')
export class CrLink extends LitElement {
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, focusRingStyles, linkStyles];

  /** Destination URL. */
  @property({ type: String })
  href = '#';

  /** Visual color variant. */
  @property({ type: String, reflect: true })
  variant: LinkVariant = 'accent';

  /** Underline display behavior. */
  @property({ type: String, reflect: true })
  underline: LinkUnderline = 'hover';

  /** Opens the link in a new tab with safe `rel` attributes and an external indicator. */
  @property({ type: Boolean, reflect: true })
  external = false;

  /** Focuses the internal anchor element. */
  override focus(options?: FocusOptions) {
    this.renderRoot.querySelector<HTMLElement>('[part="base"]')?.focus(options);
  }

  override render() {
    return html`
      <a
        part="base"
        class="link link--${this.variant} link--underline-${this.underline}"
        href=${this.href}
        target=${this.external ? '_blank' : nothing}
        rel=${this.external ? 'noopener noreferrer' : nothing}
      >
        <slot></slot>
        ${this.external ? html`<span class="external-icon" aria-hidden="true">↗</span>` : nothing}
      </a>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-link': CrLink;
  }
}
