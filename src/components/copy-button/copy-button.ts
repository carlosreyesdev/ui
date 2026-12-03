import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { copyButtonStyles } from './copy-button.styles.js';

export type CopyButtonVariant = 'outline' | 'secondary' | 'ghost';
export type CopyButtonSize = 'sm' | 'md';

/**
 * Reusable copy-to-clipboard button with timed copied feedback state.
 *
 * @tagname cr-copy-button
 * @csspart base - Internal `<button>` element.
 * @csspart icon - Copy / check icon wrapper.
 * @csspart label - Text label when not in `icon-only` mode.
 * @fires cr-copy - Fired after copying with `{ value: string }`.
 */
@customElement('cr-copy-button')
export class CrCopyButton extends LitElement {
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, focusRingStyles, copyButtonStyles];

  /** Text value written to the clipboard when clicked. */
  @property({ type: String })
  value = '';

  /** Idle button label (and `aria-label` in `icon-only` mode). */
  @property({ type: String })
  label = 'Copy';

  /** Feedback label shown briefly after copying. */
  @property({ type: String, attribute: 'copied-label' })
  copiedLabel = 'Copied';

  /** Duration in milliseconds to display the copied feedback state. */
  @property({ type: Number, attribute: 'feedback-duration' })
  feedbackDuration = 2000;

  /** Visual style variant. */
  @property({ type: String, reflect: true })
  variant: CopyButtonVariant = 'outline';

  /** Size preset. */
  @property({ type: String, reflect: true })
  size: CopyButtonSize = 'md';

  /** Renders as a square icon-only button. */
  @property({ type: Boolean, reflect: true, attribute: 'icon-only' })
  iconOnly = false;

  /** Disables copying. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  @state()
  private copied = false;

  private timer?: ReturnType<typeof setTimeout>;

  /** Focuses the internal copy button element. */
  override focus(options?: FocusOptions) {
    this.renderRoot.querySelector<HTMLElement>('[part="base"]')?.focus(options);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    if (this.timer !== undefined) clearTimeout(this.timer);
  }

  private async handleCopy() {
    if (this.disabled) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(this.value);
      }
    } catch {
      // Ignore clipboard permission errors in restricted contexts.
    }

    this.copied = true;
    this.dispatchEvent(
      new CustomEvent('cr-copy', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );

    if (this.timer !== undefined) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.copied = false;
    }, this.feedbackDuration);
  }

  private renderIcon() {
    if (this.copied) {
      return html`
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 8.5L6.5 12L13 4.5" stroke-linecap="square" />
        </svg>
      `;
    }
    return html`
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
        <rect x="5" y="5" width="8" height="9" rx="1" />
        <path d="M3 11V3h8" />
      </svg>
    `;
  }

  override render() {
    const activeLabel = this.copied ? this.copiedLabel : this.label;
    const classes = [
      `btn--${this.variant}`,
      `btn--${this.size}`,
      this.iconOnly ? 'btn--icon-only' : '',
      this.copied ? 'btn--copied' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <button
        part="base"
        type="button"
        class=${classes}
        aria-label=${activeLabel}
        aria-live="polite"
        ?disabled=${this.disabled}
        @click=${this.handleCopy}
      >
        <span part="icon" class="icon" aria-hidden="true">${this.renderIcon()}</span>
        ${!this.iconOnly ? html`<span part="label">${activeLabel}</span>` : nothing}
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-copy-button': CrCopyButton;
  }
}
