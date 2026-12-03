import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { attachFormInternals, submitOrResetForm } from '../../internal/form.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import type { ButtonSize, ButtonType, ButtonVariant } from '../button/button.js';
import { iconButtonStyles } from './icon-button.styles.js';

/**
 * Square icon-only button with required accessible label.
 *
 * @tagname cr-icon-button
 * @slot - SVG icon or glyph to render inside the button.
 * @csspart base - Internal `<button>` element.
 * @fires cr-click - Fired on click when not disabled.
 */
@customElement('cr-icon-button')
export class CrIconButton extends LitElement {
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, focusRingStyles, iconButtonStyles];

  private readonly internals = attachFormInternals(this);

  /** Accessible name applied to `aria-label` and `title`. */
  @property({ type: String })
  label = '';

  /** Visual style variant. */
  @property({ type: String, reflect: true })
  variant: ButtonVariant = 'outline';

  /** Square button size. */
  @property({ type: String, reflect: true })
  size: ButtonSize = 'md';

  /** Native button type. */
  @property({ type: String })
  type: ButtonType = 'button';

  /** Disables user interaction. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Focuses the internal icon button element. */
  override focus(options?: FocusOptions) {
    this.renderRoot.querySelector<HTMLElement>('[part="base"]')?.focus(options);
  }

  protected formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  private handleClick(event: MouseEvent) {
    if (this.disabled) {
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

    if (!clickEvent.defaultPrevented) {
      submitOrResetForm(this, this.internals, this.type);
    }
  }

  override render() {
    return html`
      <button
        part="base"
        class="icon-btn icon-btn--${this.variant} icon-btn--${this.size}"
        type=${this.type}
        aria-label=${this.label}
        title=${this.label}
        ?disabled=${this.disabled}
        @click=${this.handleClick}
      >
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-icon-button': CrIconButton;
  }
}
