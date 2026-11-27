import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { codeStyles } from './code.styles.js';

export type CodeVariant = 'accent' | 'default' | 'violet';

/**
 * Inline monospace code snippet styled with the brand palette.
 *
 * @tagname cr-code
 * @slot - Inline code text.
 * @csspart base - Native `<code>` element.
 */
@customElement('cr-code')
export class CrCode extends LitElement {
  static override styles = [resetStyles, codeStyles];

  /** Color tone for the inline code text. */
  @property({ type: String, reflect: true })
  variant: CodeVariant = 'accent';

  override render() {
    return html`<code part="base" class="code--${this.variant}"><slot></slot></code>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-code': CrCode;
  }
}
