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
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { sliderStyles } from './slider.styles.js';

/**
 * Geometric range slider input with live monospace value readout.
 *
 * @tagname cr-slider
 * @csspart base - Outer field container.
 * @csspart label - Label element.
 * @csspart value - Live value readout.
 * @csspart input - Native `<input type="range">` element.
 * @csspart hint - Optional hint text.
 * @fires cr-input - Fired continuously while dragging with `{ value: number }`.
 * @fires cr-change - Fired when the slider value is committed with `{ value: number }`.
 */
@customElement('cr-slider')
export class CrSlider extends LitElement {
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, focusRingStyles, sliderStyles];

  private readonly internals = attachFormInternals(this);
  private readonly inputId = 'cr-slider';
  private initialValue = 50;

  @query('input[type="range"]')
  private inputEl?: HTMLInputElement;

  /** Visible label for the slider. */
  @property({ type: String })
  label?: string;

  /** Supporting helper text below the slider. */
  @property({ type: String })
  hint?: string;

  /** Minimum value. */
  @property({ type: Number })
  min = 0;

  /** Maximum value. */
  @property({ type: Number })
  max = 100;

  /** Increment step. */
  @property({ type: Number })
  step = 1;

  /** Current numeric value. */
  @property({ type: Number })
  value = 50;

  /** Disables interaction. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Displays the live value readout next to the label. */
  @property({ type: Boolean, attribute: 'show-value' })
  showValue = true;

  /** Optional unit suffix appended to the value readout (e.g. `%`, `px`). */
  @property({ type: String })
  unit = '';

  /** Optional form field name. */
  @property({ type: String })
  name?: string;

  /** Focuses the internal native range input. */
  override focus(options?: FocusOptions) {
    this.inputEl?.focus(options);
  }

  /** Validates the slider against form constraints. */
  checkValidity(): boolean {
    return checkControlValidity(this.internals, {
      anchor: this.inputEl,
      nativeControl: this.inputEl,
    });
  }

  /** Reports constraint validation status to the user. */
  reportValidity(): boolean {
    return reportControlValidity(this.internals, {
      anchor: this.inputEl,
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
      changed.has('min') ||
      changed.has('max') ||
      changed.has('step')
    ) {
      this.syncFormState();
    }
  }

  protected formResetCallback() {
    this.value = this.initialValue;
    this.syncFormState();
  }

  protected formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  private syncFormState() {
    setFormValue(this.internals, this.disabled ? null : String(this.value));
    syncFormValidity(this.internals, {
      anchor: this.inputEl,
      nativeControl: this.inputEl,
    });
  }

  private get progressPercent(): number {
    if (this.max <= this.min) return 0;
    const clamped = Math.min(Math.max(this.value, this.min), this.max);
    return ((clamped - this.min) / (this.max - this.min)) * 100;
  }

  private handleInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value = Number(target.value);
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
    this.value = Number(target.value);
    this.dispatchEvent(
      new CustomEvent('cr-change', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    const showHeader = Boolean(this.label || this.showValue);

    return html`
      <div part="base" class="field">
        ${showHeader
          ? html`
              <div class="header">
                ${this.label
                  ? html`<label part="label" class="label" for=${this.inputId}>${this.label}</label>`
                  : html`<span></span>`}
                ${this.showValue
                  ? html`<output part="value" class="value" for=${this.inputId}
                      >${this.value}${this.unit}</output
                    >`
                  : nothing}
              </div>
            `
          : nothing}
        <div class="range-wrapper">
          <input
            part="input"
            id=${this.inputId}
            type="range"
            name=${this.name ?? nothing}
            min=${this.min}
            max=${this.max}
            step=${this.step}
            value=${String(this.value)}
            .value=${live(String(this.value))}
            ?disabled=${this.disabled}
            aria-label=${this.label ? nothing : 'Slider'}
            style="--cr-slider-progress: ${this.progressPercent}%"
            @input=${this.handleInput}
            @change=${this.handleChange}
          />
        </div>
        ${this.hint ? html`<span part="hint" class="hint">${this.hint}</span>` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-slider': CrSlider;
  }
}
