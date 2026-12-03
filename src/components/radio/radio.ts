import { LitElement, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import {
  attachFormInternals,
  checkControlValidity,
  reportControlValidity,
  setFormValue,
  syncFormValidity,
} from '../../internal/form.js';
import { resetStyles } from '../../styles/shared.js';
import { radioGroupStyles, radioStyles } from './radio.styles.js';

export type RadioOrientation = 'vertical' | 'horizontal';

/**
 * Single radio option intended for use inside `<cr-radio-group>`.
 *
 * @tagname cr-radio
 * @slot - Option label text.
 * @csspart base - Radio root container.
 * @csspart control - Circular radio indicator.
 * @csspart label - Option label text container.
 */
@customElement('cr-radio')
export class CrRadio extends LitElement {
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, radioStyles];

  /** Option value reported when selected. */
  @property({ type: String, reflect: true })
  value = '';

  /** Selected state managed by `<cr-radio-group>`. */
  @property({ type: Boolean, reflect: true })
  checked = false;

  /** Disables this option. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Roving tabindex controlled by the parent group. */
  @property({ type: Number })
  tabIndexValue = -1;

  @state()
  private hasLabel = true;

  protected override firstUpdated() {
    const slot = this.renderRoot.querySelector<HTMLSlotElement>('slot');
    if (slot) this.syncLabel(slot);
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

  /** Focuses the internal radio control. */
  override focus(options?: FocusOptions) {
    this.renderRoot.querySelector<HTMLElement>('[role="radio"]')?.focus(options);
  }

  focusControl() {
    this.focus();
  }

  private select() {
    if (this.disabled) return;
    this.dispatchEvent(
      new CustomEvent('cr-radio-select', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleKeydown(event: KeyboardEvent) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      this.select();
    }
  }

  override render() {
    return html`
      <div
        part="base"
        class="radio ${this.disabled ? 'radio--disabled' : ''}"
        role="radio"
        aria-checked=${this.checked ? 'true' : 'false'}
        aria-disabled=${this.disabled ? 'true' : 'false'}
        tabindex=${this.disabled ? -1 : this.tabIndexValue}
        @click=${this.select}
        @keydown=${this.handleKeydown}
      >
        <span part="control" class="control ${this.checked ? 'control--checked' : ''}">
          <span class="dot" aria-hidden="true"></span>
        </span>
        <span part="label" class="label" ?hidden=${!this.hasLabel}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </span>
      </div>
    `;
  }
}

/**
 * Accessible radio group coordinating single selection and arrow-key navigation.
 *
 * @tagname cr-radio-group
 * @slot - `<cr-radio>` option elements.
 * @fires cr-change - Fired when the selected value changes with `{ value: string }`.
 */
@customElement('cr-radio-group')
export class CrRadioGroup extends LitElement {
  static formAssociated = true;
  static override styles = [resetStyles, radioGroupStyles];

  private readonly internals = attachFormInternals(this);
  private initialValue = '';

  @query('fieldset')
  private fieldsetEl?: HTMLFieldSetElement;

  /** Group legend label. */
  @property({ type: String })
  label?: string;

  /** Native form field name. */
  @property({ type: String })
  name?: string;

  /** Currently selected radio value. */
  @property({ type: String, reflect: true })
  value = '';

  /** Layout direction of radio options. */
  @property({ type: String, reflect: true })
  orientation: RadioOrientation = 'vertical';

  /** Marks selection as required for form validation. */
  @property({ type: Boolean, reflect: true })
  required = false;

  /** Disables all radios in the group. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Validates the radio group against form constraints. */
  checkValidity(): boolean {
    return checkControlValidity(this.internals, {
      anchor: this.fieldsetEl,
      required: this.required,
      valueMissing: !this.value,
    });
  }

  /** Reports constraint validation status to the user. */
  reportValidity(): boolean {
    return reportControlValidity(this.internals, {
      anchor: this.fieldsetEl,
      required: this.required,
      valueMissing: !this.value,
    });
  }

  private getRadios(): CrRadio[] {
    return Array.from(this.querySelectorAll('cr-radio'));
  }

  protected override firstUpdated() {
    this.initialValue = this.value;
  }

  protected override updated() {
    this.syncRadios();
    this.syncFormState();
  }

  protected formResetCallback() {
    this.value = this.initialValue;
    this.syncRadios();
    this.syncFormState();
  }

  protected formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  private syncFormState() {
    setFormValue(this.internals, !this.disabled && this.value ? this.value : null);
    syncFormValidity(this.internals, {
      anchor: this.fieldsetEl,
      required: this.required,
      valueMissing: !this.value,
    });
  }

  private syncRadios() {
    const radios = this.getRadios();
    const enabled = radios.filter((r) => !r.disabled && !this.disabled);
    const hasMatch = enabled.some((r) => r.value === this.value);

    radios.forEach((radio) => {
      if (this.disabled) radio.disabled = true;
      const isChecked = radio.value === this.value;
      radio.checked = isChecked;
      radio.tabIndexValue = isChecked || (!hasMatch && radio === enabled[0]) ? 0 : -1;
    });
  }

  override connectedCallback() {
    super.connectedCallback();
    this.addEventListener('cr-radio-select', this.handleSelect as EventListener);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('cr-radio-select', this.handleSelect as EventListener);
  }

  private handleSelect = (event: CustomEvent<{ value: string }>) => {
    event.stopPropagation();
    if (this.disabled || event.detail.value === this.value) return;
    this.value = event.detail.value;
    this.syncRadios();
    this.dispatchEvent(
      new CustomEvent('cr-change', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  };

  private handleKeydown(event: KeyboardEvent) {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'];
    if (!keys.includes(event.key)) return;

    const enabled = this.getRadios().filter((r) => !r.disabled);
    if (enabled.length === 0) return;

    event.preventDefault();
    const currentIndex = Math.max(
      0,
      enabled.findIndex((r) => r.value === this.value),
    );
    const delta = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
    const next = enabled[(currentIndex + delta + enabled.length) % enabled.length];

    this.value = next.value;
    this.syncRadios();
    next.focusControl();
    this.dispatchEvent(
      new CustomEvent('cr-change', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`
      <fieldset
        role="radiogroup"
        aria-disabled=${this.disabled ? 'true' : 'false'}
        @keydown=${this.handleKeydown}
      >
        ${this.label ? html`<legend>${this.label}</legend>` : nothing}
        <div class="items ${this.orientation === 'horizontal' ? 'items--horizontal' : ''}">
          <slot @slotchange=${this.syncRadios}></slot>
        </div>
      </fieldset>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-radio': CrRadio;
    'cr-radio-group': CrRadioGroup;
  }
}
