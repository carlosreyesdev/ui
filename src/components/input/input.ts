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
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { inputStyles } from './input.styles.js';

export type InputSize = 'sm' | 'md' | 'lg';
export type InputType = 'text' | 'email' | 'password' | 'search' | 'number' | 'url' | 'tel';
export type InputInputMode = 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search';
export type InputEnterKeyHint = 'enter' | 'done' | 'go' | 'next' | 'previous' | 'search' | 'send';

/**
 * Accessible text input with optional label, hint, error message, clear action, and password toggle.
 *
 * @tagname cr-input
 * @slot prefix - Leading icon or inline decoration.
 * @slot suffix - Trailing icon or inline decoration.
 * @csspart label - Label element.
 * @csspart control - Input border wrapper.
 * @csspart input - Native `<input>` element.
 * @fires cr-input - Fired on every keystroke with `{ value: string }`.
 * @fires cr-change - Fired when the committed value changes with `{ value: string }`.
 * @fires cr-clear - Fired when the clear button resets the input.
 */
@customElement('cr-input')
export class CrInput extends LitElement {
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, focusRingStyles, inputStyles];

  private readonly internals = attachFormInternals(this);
  private readonly inputId = 'cr-input';
  private initialValue?: string;

  @query('input')
  private inputEl?: HTMLInputElement;

  /** Visible label rendered above the input. */
  @property({ type: String })
  label?: string;

  /** Current input value. */
  @property({ type: String })
  value = '';

  /** Native input type. */
  @property({ type: String })
  type: InputType = 'text';

  /** Placeholder text. */
  @property({ type: String })
  placeholder = '';

  /** Native name attribute. */
  @property({ type: String })
  name?: string;

  /** Input size preset. */
  @property({ type: String, reflect: true })
  size: InputSize = 'md';

  /** Helper text displayed below the input when there is no error. */
  @property({ type: String })
  hint?: string;

  /** Validation error message; marks the input as invalid. */
  @property({ type: String })
  error?: string;

  /** Marks the field as required. */
  @property({ type: Boolean, reflect: true })
  required = false;

  /** Disables user interaction. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Prevents editing while keeping the value selectable. */
  @property({ type: Boolean, reflect: true })
  readonly = false;

  /** Displays a clear button when the input has a value. */
  @property({ type: Boolean, reflect: true })
  clearable = false;

  /** Virtual keyboard hint forwarded to the native `<input inputmode="...">`. */
  @property({
    type: String,
    attribute: 'inputmode',
    reflect: true,
    converter: {
      fromAttribute: (value) => (value ?? '') as InputInputMode | '',
      toAttribute: (value) => (value ? String(value) : null),
    },
  })
  override inputMode: InputInputMode | '' = '';

  /** Virtual keyboard action key label forwarded to the native `<input enterkeyhint="...">`. */
  @property({
    type: String,
    attribute: 'enterkeyhint',
    reflect: true,
    converter: {
      fromAttribute: (value) => (value ?? '') as InputEnterKeyHint | '',
      toAttribute: (value) => (value ? String(value) : null),
    },
  })
  override enterKeyHint: InputEnterKeyHint | '' = '';

  /** Browser autofill hint forwarded to the native `<input autocomplete="...">`. */
  @property({ type: String })
  autocomplete?: string;

  /** Accessible label for the clear button when `clearable` is true. */
  @property({ type: String, attribute: 'clear-label' })
  clearLabel = 'Clear input';

  /** Accessible label for the password visibility toggle when the password is hidden. */
  @property({ type: String, attribute: 'show-password-label' })
  showPasswordLabel = 'Show password';

  /** Accessible label for the password visibility toggle when the password is visible. */
  @property({ type: String, attribute: 'hide-password-label' })
  hidePasswordLabel = 'Hide password';

  @state()
  private showPassword = false;

  /** Focuses the internal native `<input>` element. */
  override focus(options?: FocusOptions) {
    this.inputEl?.focus(options);
  }

  /** Validates the control against form constraints. */
  checkValidity(): boolean {
    return checkControlValidity(this.internals, {
      anchor: this.inputEl,
      customError: this.error,
      required: this.required,
      valueMissing: !this.value,
      nativeControl: this.inputEl,
    });
  }

  /** Reports constraint validation status to the user. */
  reportValidity(): boolean {
    return reportControlValidity(this.internals, {
      anchor: this.inputEl,
      customError: this.error,
      required: this.required,
      valueMissing: !this.value,
      nativeControl: this.inputEl,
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
      changed.has('type')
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
      anchor: this.inputEl,
      customError: this.error,
      required: this.required,
      valueMissing: !this.value,
      nativeControl: this.inputEl,
    });
  }

  private handleInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.dispatchEvent(
      new CustomEvent('cr-input', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.dispatchEvent(
      new CustomEvent('cr-change', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleClear() {
    this.value = '';
    this.dispatchEvent(
      new CustomEvent('cr-clear', {
        bubbles: true,
        composed: true,
      }),
    );
    this.dispatchEvent(
      new CustomEvent('cr-input', {
        detail: { value: '' },
        bubbles: true,
        composed: true,
      }),
    );
    this.renderRoot.querySelector('input')?.focus();
  }

  override render() {
    const hasError = Boolean(this.error);
    const describedById = hasError
      ? `${this.inputId}-error`
      : this.hint
        ? `${this.inputId}-hint`
        : undefined;
    const resolvedType = this.type === 'password' && this.showPassword ? 'text' : this.type;

    return html`
      <div class="field">
        ${this.label
          ? html`
              <label part="label" class="label" for=${this.inputId}>
                ${this.label}
                ${this.required ? html`<span class="required" aria-hidden="true">*</span>` : nothing}
              </label>
            `
          : nothing}

        <div
          part="control"
          class="control control--${this.size} ${hasError ? 'control--error' : ''} ${this.disabled ? 'control--disabled' : ''}"
        >
          <slot name="prefix"></slot>
          <input
            part="input"
            id=${this.inputId}
            type=${resolvedType}
            name=${this.name ?? nothing}
            inputmode=${this.inputMode || nothing}
            enterkeyhint=${this.enterKeyHint || nothing}
            autocomplete=${this.autocomplete || nothing}
            value=${this.value}
            .value=${live(this.value)}
            placeholder=${this.placeholder}
            ?required=${this.required}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            aria-invalid=${hasError ? 'true' : 'false'}
            aria-describedby=${describedById ?? nothing}
            @input=${this.handleInput}
            @change=${this.handleChange}
          />
          ${this.clearable && this.value && !this.disabled && !this.readonly
            ? html`
                <button
                  type="button"
                  class="action-btn"
                  aria-label=${this.clearLabel}
                  @click=${this.handleClear}
                >
                  ×
                </button>
              `
            : nothing}
          ${this.type === 'password' && !this.disabled
            ? html`
                <button
                  type="button"
                  class="action-btn"
                  aria-label=${this.showPassword ? this.hidePasswordLabel : this.showPasswordLabel}
                  @click=${() => {
                    this.showPassword = !this.showPassword;
                  }}
                >
                  ${this.showPassword ? 'hide' : 'show'}
                </button>
              `
            : nothing}
          <slot name="suffix"></slot>
        </div>

        ${hasError
          ? html`<div id="${this.inputId}-error" class="error" role="alert">${this.error}</div>`
          : this.hint
            ? html`<div id="${this.inputId}-hint" class="hint">${this.hint}</div>`
            : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-input': CrInput;
  }
}
