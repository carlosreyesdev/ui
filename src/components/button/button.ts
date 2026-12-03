import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { attachFormInternals, submitOrResetForm } from '../../internal/form.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { buttonStyles } from './button.styles.js';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * Primary button component for the Carlos Reyes design system.
 *
 * @tagname cr-button
 * @slot - Main button label.
 * @slot prefix - Icon or content rendered before the label.
 * @slot suffix - Icon or content rendered after the label.
 * @csspart base - Internal `<button>` or `<a>` element.
 * @csspart label - Label wrapper element.
 * @fires cr-click - Fired on click when the button is neither disabled nor loading.
 */
@customElement('cr-button')
export class CrButton extends LitElement {
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, focusRingStyles, buttonStyles];

  private readonly internals = attachFormInternals(this);

  /** Visual style variant of the button. */
  @property({ type: String, reflect: true })
  variant: ButtonVariant = 'primary';

  /** Size of the button. */
  @property({ type: String, reflect: true })
  size: ButtonSize = 'md';

  /** Native button type when `href` is not set. */
  @property({ type: String })
  type: ButtonType = 'button';

  /** Disables user interaction. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Shows a loading indicator and prevents interaction. */
  @property({ type: Boolean, reflect: true })
  loading = false;

  /** Expands the button to 100% of the available width. */
  @property({ type: Boolean, reflect: true, attribute: 'full-width' })
  fullWidth = false;

  /** When set, renders the button as an `<a>` anchor element. */
  @property({ type: String })
  href?: string;

  /** Anchor `target` attribute when `href` is used. */
  @property({ type: String })
  target?: '_blank' | '_self' | '_parent' | '_top';

  /** Focuses the internal button or anchor element. */
  override focus(options?: FocusOptions) {
    this.renderRoot.querySelector<HTMLElement>('[part="base"]')?.focus(options);
  }

  protected formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  private handleClick(event: MouseEvent) {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    const clickEvent = new CustomEvent('cr-click', {
      bubbles: true,
      composed: true,
      cancelable: true,
    });
    this.dispatchEvent(clickEvent);

    if (!clickEvent.defaultPrevented && !this.href) {
      submitOrResetForm(this, this.internals, this.type);
    }
  }

  override render() {
    const classes = `button button--${this.variant} button--${this.size}${
      this.loading ? ' button--loading' : ''
    }`;

    const content = html`
      ${this.loading
        ? html`<span class="spinner" aria-hidden="true"></span>`
        : html`<slot name="prefix"></slot>`}
      <span part="label"><slot></slot></span>
      <slot name="suffix"></slot>
    `;

    if (this.href && !this.disabled) {
      return html`
        <a
          part="base"
          class=${classes}
          href=${this.href}
          target=${this.target ?? nothing}
          rel=${this.target === '_blank' ? 'noopener noreferrer' : nothing}
          aria-disabled=${this.loading ? 'true' : nothing}
          aria-busy=${this.loading ? 'true' : nothing}
          @click=${this.handleClick}
        >
          ${content}
        </a>
      `;
    }

    return html`
      <button
        part="base"
        class=${classes}
        type=${this.type}
        ?disabled=${this.disabled || this.loading}
        aria-busy=${this.loading ? 'true' : nothing}
        @click=${this.handleClick}
      >
        ${content}
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-button': CrButton;
  }
}
