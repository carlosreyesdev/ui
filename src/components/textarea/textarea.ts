import { LitElement, html, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import {
  attachFormInternals,
  checkControlValidity,
  reportControlValidity,
  setFormValue,
  syncFormValidity,
} from '../../internal/form.js';
import { resetStyles } from '../../styles/shared.js';
import { textareaStyles } from './textarea.styles.js';

export type TextareaResize = 'vertical' | 'none' | 'both';

/**
 * Multi-line text input with optional label, character counter, hint, and validation error.
 *
 * @tagname cr-textarea
 * @csspart label - Label element.
 * @csspart textarea - Native `<textarea>` element.
 * @fires cr-input - Fired on input with `{ value: string }`.
 * @fires cr-change - Fired on commit with `{ value: string }`.
 */
@customElement('cr-textarea')
export class CrTextarea extends LitElement {
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, textareaStyles];

  private readonly internals = attachFormInternals(this);
  private readonly fieldId = 'cr-textarea';
  private initialValue?: string;

  @query('textarea')
  private textareaEl?: HTMLTextAreaElement;

  /** Visible label rendered above the textarea. */
  @property({ type: String })
  label?: string;

  /** Current value. */
  @property({ type: String })
  value = '';

  /** Placeholder text. */
  @property({ type: String })
  placeholder = '';

  /** Native name attribute. */
  @property({ type: String })
  name?: string;

  /** Visible text rows. */
  @property({ type: Number })
  rows = 4;

  /** Optional maximum character length; displays a live counter when set. */
  @property({ type: Number })
  maxlength?: number;

  /** Resize behavior. */
  @property({ type: String })
  resize: TextareaResize = 'vertical';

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

  /** Prevents editing while keeping text selectable. */
  @property({ type: Boolean, reflect: true })
  readonly = false;

  /** Focuses the internal native `<textarea>` element. */
  override focus(options?: FocusOptions) {
    this.textareaEl?.focus(options);
  }

  /** Validates the textarea against form constraints. */
  checkValidity(): boolean {
    return checkControlValidity(this.internals, {
      anchor: this.textareaEl,
      customError: this.error,
      required: this.required,
      valueMissing: !this.value,
      nativeControl: this.textareaEl,
    });
  }

  /** Reports constraint validation status to the user. */
  reportValidity(): boolean {
    return reportControlValidity(this.internals, {
      anchor: this.textareaEl,
      customError: this.error,
      required: this.required,
      valueMissing: !this.value,
      nativeControl: this.textareaEl,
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
      changed.has('maxlength')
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
      anchor: this.textareaEl,
      customError: this.error,
      required: this.required,
      valueMissing: !this.value,
      nativeControl: this.textareaEl,
    });
  }

  private handleInput(event: Event) {
    const target = event.target as HTMLTextAreaElement;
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
    const target = event.target as HTMLTextAreaElement;
    this.value = target.value;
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
        ${this.label || this.maxlength !== undefined
          ? html`
              <div class="label-row">
                ${this.label
                  ? html`
                      <label part="label" class="label" for=${this.fieldId}>
                        ${this.label}
                        ${this.required ? html`<span class="required" aria-hidden="true">*</span>` : nothing}
                      </label>
                    `
                  : html`<span></span>`}
                ${this.maxlength !== undefined
                  ? html`<span class="counter">${this.value.length}/${this.maxlength}</span>`
                  : nothing}
              </div>
            `
          : nothing}

        <textarea
          part="textarea"
          id=${this.fieldId}
          class="resize-${this.resize} ${hasError ? 'is-error' : ''}"
          name=${this.name ?? nothing}
          rows=${this.rows}
          maxlength=${this.maxlength ?? nothing}
          placeholder=${this.placeholder}
          .value=${live(this.value)}
          ?required=${this.required}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          aria-invalid=${hasError ? 'true' : 'false'}
          aria-describedby=${describedBy ?? nothing}
          @input=${this.handleInput}
          @change=${this.handleChange}
        ></textarea>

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
    'cr-textarea': CrTextarea;
  }
}
