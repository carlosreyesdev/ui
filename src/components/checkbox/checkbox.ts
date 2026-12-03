import { LitElement, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import {
  attachFormInternals,
  checkControlValidity,
  reportControlValidity,
  setFormValue,
  syncFormValidity,
} from '../../internal/form.js';
import { resetStyles } from '../../styles/shared.js';
import { checkboxStyles } from './checkbox.styles.js';

/**
 * Geometric checkbox input supporting checked and indeterminate states.
 *
 * @tagname cr-checkbox
 * @slot - Label displayed next to the checkbox.
 * @csspart base - Outer `<label>` wrapper.
 * @csspart box - Visual checkbox square.
 * @csspart label - Label text container.
 * @fires cr-change - Fired when the checked state toggles with `{ checked: boolean }`.
 */
@customElement('cr-checkbox')
export class CrCheckbox extends LitElement {
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, checkboxStyles];

  private readonly internals = attachFormInternals(this);
  private initialChecked = false;

  @query('input[type="checkbox"]')
  private inputEl?: HTMLInputElement;

  /** Checked state. */
  @property({ type: Boolean, reflect: true })
  checked = false;

  /** Visual indeterminate state (partially selected). */
  @property({ type: Boolean, reflect: true })
  indeterminate = false;

  /** Disables user interaction. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Marks the checkbox as invalid. */
  @property({ type: Boolean, reflect: true })
  invalid = false;

  /** Native name attribute. */
  @property({ type: String })
  name?: string;

  /** Marks the checkbox as required for form validation. */
  @property({ type: Boolean, reflect: true })
  required = false;

  /** Native value attribute. */
  @property({ type: String })
  value = 'on';

  @state()
  private hasLabel = true;

  /** Focuses the internal native checkbox input. */
  override focus(options?: FocusOptions) {
    this.inputEl?.focus(options);
  }

  /** Validates the checkbox against form constraints. */
  checkValidity(): boolean {
    return checkControlValidity(this.internals, {
      anchor: this.inputEl,
      required: this.required,
      valueMissing: !this.checked,
    });
  }

  /** Reports constraint validation status to the user. */
  reportValidity(): boolean {
    return reportControlValidity(this.internals, {
      anchor: this.inputEl,
      required: this.required,
      valueMissing: !this.checked,
    });
  }

  protected override firstUpdated() {
    this.initialChecked = this.checked;
    const slot = this.renderRoot.querySelector<HTMLSlotElement>('slot');
    if (slot) this.syncLabel(slot);
    this.syncFormState();
  }

  protected override updated(changed: Map<string, unknown>) {
    if (
      changed.has('checked') ||
      changed.has('value') ||
      changed.has('disabled') ||
      changed.has('required')
    ) {
      this.syncFormState();
    }
  }

  protected formResetCallback() {
    this.checked = this.initialChecked;
    this.indeterminate = false;
    this.syncFormState();
  }

  protected formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  private syncFormState() {
    setFormValue(this.internals, !this.disabled && this.checked ? this.value : null);
    syncFormValidity(this.internals, {
      anchor: this.inputEl,
      required: this.required,
      valueMissing: !this.checked,
    });
  }

  private syncLabel(slot: HTMLSlotElement) {
    this.hasLabel = slot
      .assignedNodes({ flatten: true })
      .some(
        (node) => node.nodeType === Node.ELEMENT_NODE || (node.textContent?.trim().length ?? 0) > 0,
      );
  }

  private handleSlotChange(event: Event) {
    this.syncLabel(event.target as HTMLSlotElement);
  }

  private handleChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.checked = input.checked;
    this.indeterminate = false;
    this.dispatchEvent(
      new CustomEvent('cr-change', {
        detail: { checked: this.checked },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    const isActive = this.checked || this.indeterminate;

    return html`
      <label part="base" class="wrapper ${this.disabled ? 'wrapper--disabled' : ''}">
        <input
          class="native"
          type="checkbox"
          name=${this.name ?? nothing}
          value=${this.value}
          ?checked=${this.checked}
          .checked=${live(this.checked)}
          .indeterminate=${this.indeterminate}
          ?disabled=${this.disabled}
          aria-invalid=${this.invalid ? 'true' : 'false'}
          @change=${this.handleChange}
        />
        <span
          part="box"
          class="box ${isActive ? 'box--checked' : ''} ${this.invalid ? 'box--invalid' : ''}"
          aria-hidden="true"
        >
          ${this.indeterminate
            ? html`
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6H9.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
                </svg>
              `
            : this.checked
              ? html`
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2.5 6.2L5 8.7L9.5 3.5"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="square"
                    />
                  </svg>
                `
              : nothing}
        </span>
        <span part="label" class="label" ?hidden=${!this.hasLabel}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </span>
      </label>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-checkbox': CrCheckbox;
  }
}
