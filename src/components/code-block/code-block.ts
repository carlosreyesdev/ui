import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { codeBlockStyles } from './code-block.styles.js';

/**
 * Editor-styled code block inspired by section 3.1 of the Carlos Reyes brand guidelines,
 * featuring zero-padded line numbers and a built-in copy button.
 *
 * @tagname cr-code-block
 * @csspart base - Outer code frame.
 * @csspart copy - Copy-to-clipboard button.
 * @fires cr-copy - Fired when the user copies the code with `{ code: string }`.
 */
@customElement('cr-code-block')
export class CrCodeBlock extends LitElement {
  static override styles = [resetStyles, focusRingStyles, codeBlockStyles];

  /** Source code string to display. */
  @property({ type: String })
  code = '';

  /** Optional filename shown in the header. */
  @property({ type: String })
  filename?: string;

  /** Optional language label shown in the header. */
  @property({ type: String })
  language?: string;

  /** Shows zero-padded editor line numbers (01, 02, ...). */
  @property({ type: Boolean, attribute: 'line-numbers' })
  lineNumbers = true;

  /** Shows a copy-to-clipboard button in the header. */
  @property({ type: Boolean })
  copyable = true;

  @state()
  private copied = false;

  private copyTimer?: ReturnType<typeof setTimeout>;

  override disconnectedCallback() {
    super.disconnectedCallback();
    if (this.copyTimer !== undefined) clearTimeout(this.copyTimer);
  }

  private async handleCopy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(this.code);
      }
    } catch {
      // Ignore clipboard permission errors in restricted contexts.
    }
    this.copied = true;
    this.dispatchEvent(
      new CustomEvent('cr-copy', {
        detail: { code: this.code },
        bubbles: true,
        composed: true,
      }),
    );
    if (this.copyTimer !== undefined) clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => {
      this.copied = false;
    }, 2000);
  }

  override render() {
    const lines = this.code.replace(/\n$/, '').split('\n');
    const showHeader = Boolean(this.filename || this.language || this.copyable);

    return html`
      <div part="base" class="frame">
        ${showHeader
          ? html`
              <div class="header">
                <div class="meta">
                  ${this.language ? html`<span class="lang">// ${this.language}</span>` : nothing}
                  ${this.filename ? html`<span>${this.filename}</span>` : nothing}
                </div>
                ${this.copyable
                  ? html`
                      <button
                        part="copy"
                        type="button"
                        class="copy-btn"
                        @click=${this.handleCopy}
                      >
                        ${this.copied ? 'Copied' : 'Copy'}
                      </button>
                    `
                  : nothing}
              </div>
            `
          : nothing}
        <div class="body">
          <pre><code>${lines.map(
            (line, index) => html`<span class="line">${this.lineNumbers
              ? html`<span class="line-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>`
              : nothing}<span class="line-code">${line || ' '}</span></span>`,
          )}</code></pre>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-code-block': CrCodeBlock;
  }
}
