import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { segmentedControlStyles } from './segmented-control.styles.js';

export type SegmentedControlSize = 'sm' | 'md';

export interface SegmentedOption {
  value: string;
  label: string;
  disabled?: boolean;
}

/**
 * Compact geometric option switcher (e.g., `List | Board`, `7d | 30d | 90d`)
 * implementing WAI-ARIA `radiogroup` keyboard navigation.
 *
 * @tagname cr-segmented-control
 * @csspart base - Outer group container.
 * @csspart option - Individual segment button.
 * @fires cr-change - Fired when the active segment changes with `{ value: string }`.
 */
@customElement('cr-segmented-control')
export class CrSegmentedControl extends LitElement {
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, focusRingStyles, segmentedControlStyles];

  /** Available segment options. */
  @property({ attribute: false })
  options: SegmentedOption[] = [];

  /** Currently selected option value. */
  @property({ type: String, reflect: true })
  value = '';

  /** Size preset. */
  @property({ type: String, reflect: true })
  size: SegmentedControlSize = 'md';

  /** Stretches segments evenly to fill container width. */
  @property({ type: Boolean, reflect: true, attribute: 'full-width' })
  fullWidth = false;

  /** Disables all segments. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Accessible label for the control group. */
  @property({ type: String })
  label = 'Options';

  /** Focuses the active (or first enabled) segment button. */
  override focus(options?: FocusOptions) {
    const target =
      this.renderRoot.querySelector<HTMLButtonElement>('button[role="radio"][tabindex="0"]:not(:disabled)') ??
      this.renderRoot.querySelector<HTMLButtonElement>('button[role="radio"]:not(:disabled)');
    target?.focus(options);
  }

  private selectValue(nextValue: string) {
    if (this.disabled || nextValue === this.value) return;
    this.value = nextValue;
    this.dispatchEvent(
      new CustomEvent('cr-change', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleKeydown(event: KeyboardEvent) {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(event.key) || this.disabled) return;

    const enabled = this.options.filter((opt) => !opt.disabled);
    if (enabled.length === 0) return;

    event.preventDefault();
    const currentIndex = Math.max(
      0,
      enabled.findIndex((opt) => opt.value === this.value),
    );

    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % enabled.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + enabled.length) % enabled.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = enabled.length - 1;

    const next = enabled[nextIndex];
    this.selectValue(next.value);

    const buttons = Array.from(
      this.renderRoot.querySelectorAll<HTMLButtonElement>('button[role="radio"]'),
    );
    const targetButton = buttons.find((btn) => btn.dataset.value === next.value);
    targetButton?.focus();
  }

  override render() {
    const enabled = this.options.filter((opt) => !opt.disabled && !this.disabled);
    const hasMatch = enabled.some((opt) => opt.value === this.value);

    return html`
      <div
        part="base"
        class="group ${this.fullWidth ? 'group--full' : ''}"
        role="radiogroup"
        aria-label=${this.label}
        aria-disabled=${this.disabled ? 'true' : 'false'}
        @keydown=${this.handleKeydown}
      >
        ${this.options.map((opt) => {
          const isActive = opt.value === this.value;
          const isDisabled = this.disabled || Boolean(opt.disabled);
          const tabIndex = isActive || (!hasMatch && opt === enabled[0]) ? 0 : -1;

          return html`
            <button
              part="option"
              type="button"
              role="radio"
              data-value=${opt.value}
              class="option option--${this.size} ${isActive ? 'option--active' : ''}"
              aria-checked=${isActive ? 'true' : 'false'}
              tabindex=${isDisabled ? -1 : tabIndex}
              ?disabled=${isDisabled}
              @click=${() => this.selectValue(opt.value)}
            >
              ${opt.label}
            </button>
          `;
        })}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-segmented-control': CrSegmentedControl;
  }
}
