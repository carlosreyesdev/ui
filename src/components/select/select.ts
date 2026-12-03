import { LitElement, html, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import {
  attachFormInternals,
  checkControlValidity,
  reportControlValidity,
  setFormValue,
  syncFormValidity,
} from '../../internal/form.js';
import { resetStyles } from '../../styles/shared.js';
import { selectStyles } from './select.styles.js';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

/**
 * Accessible native-backed select control with label, hint, and validation states.
 *
 * @tagname cr-select
 * @csspart label - Label element.
 * @csspart select - Native `<select>` element.
 * @fires cr-change - Fired when selection changes with `{ value: string }`.
 */
@customElement('cr-select')
export class CrSelect extends LitElement {
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, selectStyles];

  private readonly internals = attachFormInternals(this);
  private readonly fieldId = 'cr-select';
  private initialValue?: string;

  @query('select')
  private selectEl?: HTMLSelectElement;

  /** Visible label rendered above the select. */
  @property({ type: String })
  label?: string;

  /** Currently selected option value. */
  @property({ type: String })
  value = '';

  /** Optional placeholder option rendered when no value is selected. */
  @property({ type: String })
  placeholder?: string;

  /** Native name attribute. */
  @property({ type: String })
  name?: string;

  /** Select size preset. */
  @property({ type: String, reflect: true })
  size: SelectSize = 'md';

  /** List of selectable options. */
  @property({ type: Array })
  options: SelectOption[] = [];

  /** Helper text displayed when there is no error. */
  @property({ type: String })
  hint?: string;

  /** Validation error message. */
  @property({ type: String })
  error?: string;

  /** Marks field as required. */
  @property({ type: Boolean, reflect: true })
  required = false;

  /** Disables user interaction. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Focuses the internal native `<select>` element. */
  override focus(options?: FocusOptions) {
    this.selectEl?.focus(options);
  }

  /** Validates the select against form constraints. */
  checkValidity(): boolean {
    return checkControlValidity(this.internals, {
      anchor: this.selectEl,
      customError: this.error,
      required: this.required,
      valueMissing: !this.value,
      nativeControl: this.selectEl,
    });
  }

  /** Reports constraint validation status to the user. */
  reportValidity(): boolean {
    return reportControlValidity(this.internals, {
      anchor: this.selectEl,
      customError: this.error,
      required: this.required,
      valueMissing: !this.value,
      nativeControl: this.selectEl,
    });
  }

  protected override firstUpdated() {
    this.initialValue = this.value;
    this.syncFormState();
  }

  protected override updated(changed: Map<string, unknown>) {
    if (
      changed.has('value') ||
      changed.has('disabled') ||
      changed.has('required') ||
      changed.has('error') ||
      changed.has('options')
    ) {
      this.syncFormState();
    }
  }

  protected formResetCallback() {
    this.value = this.initialValue ?? '';
    this.syncFormState();
  }

  protected formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  private syncFormState() {
    setFormValue(this.internals, this.disabled ? null : this.value);
    syncFormValidity(this.internals, {
      anchor: this.selectEl,
      customError: this.error,
      required: this.required,
      valueMissing: !this.value,
      nativeControl: this.selectEl,
    });
  }

  private handleChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.value = select.value;
    this.dispatchEvent(
      new CustomEvent('cr-change', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    const hasError = Boolean(this.error);
    const describedBy = hasError
      ? `${this.fieldId}-error`
      : this.hint
        ? `${this.fieldId}-hint`
        : undefined;

    return html`
      <div class="field">
        ${this.label
          ? html`
              <label part="label" class="label" for=${this.fieldId}>
                ${this.label}
                ${this.required ? html`<span class="required" aria-hidden="true">*</span>` : nothing}
              </label>
            `
          : nothing}

        <div class="control">
          <select
            part="select"
            id=${this.fieldId}
            class="select--${this.size} ${hasError ? 'is-error' : ''}"
            name=${this.name ?? nothing}
            ?required=${this.required}
            ?disabled=${this.disabled}
            aria-invalid=${hasError ? 'true' : 'false'}
            aria-describedby=${describedBy ?? nothing}
            @change=${this.handleChange}
          >
            ${this.placeholder
              ? html`<option value="" disabled ?selected=${!this.value}>${this.placeholder}</option>`
              : nothing}
            ${this.options.map(
              (opt) => html`
                <option
                  value=${opt.value}
                  ?disabled=${Boolean(opt.disabled)}
                  ?selected=${opt.value === this.value}
                >
                  ${opt.label}
                </option>
              `,
            )}
          </select>
          <span class="chevron" aria-hidden="true">▾</span>
        </div>

        ${hasError
          ? html`<div id="${this.fieldId}-error" class="error" role="alert">${this.error}</div>`
          : this.hint
            ? html`<div id="${this.fieldId}-hint" class="hint">${this.hint}</div>`
            : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-select': CrSelect;
  }
}
