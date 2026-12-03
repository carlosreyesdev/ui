import { LitElement, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import {
  attachFormInternals,
  checkControlValidity,
  reportControlValidity,
  setFormValue,
  syncFormValidity,
} from '../../internal/form.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { switchStyles } from './switch.styles.js';

export type SwitchSize = 'sm' | 'md';

/**
 * Accessible toggle switch implementing `role="switch"`.
 *
 * @tagname cr-switch
 * @slot - Label displayed next to the switch.
 * @csspart base - Outer wrapper container.
 * @csspart track - Toggle button track.
 * @csspart thumb - Sliding thumb indicator.
 * @csspart label - Label text container.
 * @fires cr-change - Fired when toggled with `{ checked: boolean }`.
 */
@customElement('cr-switch')
export class CrSwitch extends LitElement {
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, focusRingStyles, switchStyles];

  private readonly internals = attachFormInternals(this);
  private initialChecked = false;

  @query('button[role="switch"]')
  private trackEl?: HTMLButtonElement;

  /** Toggle state. */
  @property({ type: Boolean, reflect: true })
  checked = false;

  /** Switch size preset. */
  @property({ type: String, reflect: true })
  size: SwitchSize = 'md';

  /** Disables user interaction. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Marks the switch as required for form validation. */
  @property({ type: Boolean, reflect: true })
  required = false;

  /** Native form field name. */
  @property({ type: String })
  name?: string;

  /** Form value submitted when checked. */
  @property({ type: String })
  value = 'on';

  /** Accessible label used when no slotted label content is provided. */
  @property({ type: String })
  label?: string;

  @state()
  private hasLabel = true;

  /** Focuses the internal switch control. */
  override focus(options?: FocusOptions) {
    this.trackEl?.focus(options);
  }

  /** Validates the switch against form constraints. */
  checkValidity(): boolean {
    return checkControlValidity(this.internals, {
      anchor: this.trackEl,
      required: this.required,
      valueMissing: !this.checked,
    });
  }

  /** Reports constraint validation status to the user. */
  reportValidity(): boolean {
    return reportControlValidity(this.internals, {
      anchor: this.trackEl,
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
    this.syncFormState();
  }

  protected formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  private syncFormState() {
    setFormValue(this.internals, !this.disabled && this.checked ? this.value : null);
    syncFormValidity(this.internals, {
      anchor: this.trackEl,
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

  private toggle() {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.dispatchEvent(
      new CustomEvent('cr-change', {
        detail: { checked: this.checked },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`
      <span
        part="base"
        class="wrapper ${this.disabled ? 'wrapper--disabled' : ''}"
        @click=${this.toggle}
      >
        <button
          part="track"
          type="button"
          role="switch"
          class="track track--${this.size} ${this.checked ? 'track--checked' : ''}"
          aria-checked=${this.checked ? 'true' : 'false'}
          aria-labelledby=${this.hasLabel ? 'switch-label' : nothing}
          aria-label=${!this.hasLabel && this.label ? this.label : nothing}
          ?disabled=${this.disabled}
          @click=${(e: MouseEvent) => {
            e.stopPropagation();
            this.toggle();
          }}
        >
          <span part="thumb" class="thumb"></span>
        </button>
        <span id="switch-label" part="label" class="label" ?hidden=${!this.hasLabel}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </span>
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-switch': CrSwitch;
  }
}
