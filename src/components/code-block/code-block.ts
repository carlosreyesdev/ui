import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { codeBlockStyles } from './code-block.styles.js';

/**
 * Editor-styled code block inspired by section 3.1 of the Carlos Reyes brand guidelines,
 * featuring zero-padded line numbers and a built-in copy button.
 *
 * Pass a `<pre><code>...</code></pre>` element (plain HTML or pre-highlighted with
 * Shiki/Prism for SSR without FOUC) in the default slot, or plain text directly.
 *
 * @tagname cr-code-block
 * @slot - Slotted `<pre><code>...</code></pre>` block (supports syntax-highlighted HTML) or plain code text.
 * @csspart base - Outer code frame.
 * @csspart copy - Copy-to-clipboard button.
 * @fires cr-copy - Fired when the user copies the code with `{ code: string }`.
 */
@customElement('cr-code-block')
export class CrCodeBlock extends LitElement {
  static override styles = [resetStyles, focusRingStyles, codeBlockStyles];

  /**
   * Source code string to display.
   *
   * @deprecated Prefer slotting `<pre><code>...</code></pre>` in the default slot for SSR and syntax-highlighting compatibility. Kept as a fallback when no slotted content is provided.
   */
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

  /**
   * Optional SSR hint for the number of slotted lines so zero-padded line numbers
   * render immediately in Declarative Shadow DOM before client hydration.
   * Superseded automatically by the actual slotted line count once hydrated.
   */
  @property({ type: Number, attribute: 'line-count' })
  lineCount?: number;

  /** Shows a copy-to-clipboard button in the header. */
  @property({ type: Boolean })
  copyable = true;

  @state()
  private copied = false;

  @state()
  private hasSyncedSlot = false;

  @state()
  private hasSlottedContent = false;

  @state()
  private hasSlottedPre = false;

  @state()
  private slottedLineCount = 0;

  private copyTimer?: ReturnType<typeof setTimeout>;
  private slotObserver?: MutationObserver;

  override connectedCallback() {
    super.connectedCallback();
    if (typeof MutationObserver !== 'undefined') {
      this.slotObserver = new MutationObserver(() => {
        this.syncSlottedContent();
      });
      this.slotObserver.observe(this, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    if (this.copyTimer !== undefined) clearTimeout(this.copyTimer);
    this.slotObserver?.disconnect();
    this.slotObserver = undefined;
  }

  protected override firstUpdated() {
    this.syncSlottedContent();
  }

  private getSlotElement(): HTMLSlotElement | null {
    return this.renderRoot.querySelector<HTMLSlotElement>('slot');
  }

  private extractSlottedInfo(): { hasContent: boolean; hasPre: boolean; text: string; lineCount: number } {
    const slot = this.getSlotElement();
    if (!slot) {
      return { hasContent: false, hasPre: false, text: '', lineCount: 0 };
    }

    const assignedElements = slot.assignedElements({ flatten: true });
    const preEl = assignedElements.find((el) => el.tagName === 'PRE');

    if (preEl) {
      const codeEl = preEl.querySelector('code') ?? preEl;
      const rawText = codeEl.textContent ?? '';
      const lineEls = codeEl.querySelectorAll('.line');

      if (!rawText.includes('\n') && lineEls.length > 1) {
        const joined = Array.from(lineEls, (el) => el.textContent ?? '').join('\n');
        return { hasContent: true, hasPre: true, text: joined, lineCount: lineEls.length };
      }

      const normalized = rawText.replace(/\n$/, '');
      const lineCount = normalized.length > 0 ? normalized.split('\n').length : 0;
      return { hasContent: true, hasPre: true, text: normalized, lineCount };
    }

    const assignedNodes = slot.assignedNodes({ flatten: true });
    const raw = assignedNodes.map((node) => node.textContent ?? '').join('');
    if (assignedElements.length === 0 && raw.trim().length === 0) {
      return { hasContent: false, hasPre: false, text: '', lineCount: 0 };
    }

    const normalized = raw.replace(/^\s*\n/, '').replace(/\n\s*$/, '');
    const lineCount = normalized.length > 0 ? normalized.split('\n').length : 0;
    return { hasContent: true, hasPre: false, text: normalized, lineCount };
  }

  private syncSlottedContent() {
    const info = this.extractSlottedInfo();
    this.hasSyncedSlot = true;
    this.hasSlottedContent = info.hasContent;
    this.hasSlottedPre = info.hasPre;
    this.slottedLineCount = info.lineCount;
  }

  private handleSlotChange() {
    this.syncSlottedContent();
  }

  private getCopyText(): string {
    const info = this.extractSlottedInfo();
    if (info.hasContent) return info.text;
    return this.code;
  }

  private async handleCopy() {
    const textToCopy = this.getCopyText();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      }
    } catch {
      // Ignore clipboard permission errors in restricted contexts.
    }
    this.copied = true;
    this.dispatchEvent(
      new CustomEvent('cr-copy', {
        detail: { code: textToCopy },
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
    const useLegacyCode = !this.hasSlottedContent && this.code.length > 0;
    const legacyLines = useLegacyCode ? this.code.replace(/\n$/, '').split('\n') : [];
    const showHeader = Boolean(this.filename || this.language || this.copyable);
    const ssrLineCount =
      typeof this.lineCount === 'number' && Number.isFinite(this.lineCount)
        ? Math.max(0, Math.floor(this.lineCount))
        : 0;
    const effectiveLineCount = this.hasSyncedSlot ? this.slottedLineCount : ssrLineCount;
    const showGutter = this.lineNumbers && (!this.hasSyncedSlot || effectiveLineCount > 0);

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
          ${useLegacyCode
            ? html`
                <slot hidden @slotchange=${this.handleSlotChange}></slot>
                <pre><code>${legacyLines.map(
                  (line, index) => html`<span class="line">${this.lineNumbers
                    ? html`<span class="line-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>`
                    : nothing}<span class="line-code">${line || ' '}</span></span>`,
                )}</code></pre>
              `
            : html`
                <div class="slotted-layout">
                  ${showGutter
                    ? html`
                        <div class="gutter" aria-hidden="true">
                          ${Array.from(
                            { length: effectiveLineCount },
                            (_, index) =>
                              html`<span class="line-num">${String(index + 1).padStart(2, '0')}</span>`,
                          )}
                        </div>
                      `
                    : nothing}
                  <div
                    class="slotted-code ${this.hasSlottedContent && !this.hasSlottedPre ? 'slotted-code--plain' : ''}"
                  >
                    <slot @slotchange=${this.handleSlotChange}></slot>
                  </div>
                </div>
              `}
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
