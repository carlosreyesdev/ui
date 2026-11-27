import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { emptyStateStyles } from './empty-state.styles.js';

/**
 * Standardized empty state container with icon, heading, description, and CTA actions.
 *
 * @tagname cr-empty-state
 * @slot icon - Optional icon or illustration.
 * @slot - Optional supplementary body content.
 * @slot actions - Call-to-action buttons.
 * @csspart base - Outer container.
 * @csspart icon - Icon wrapper.
 * @csspart heading - Title element.
 * @csspart description - Description paragraph.
 * @csspart actions - Action buttons wrapper.
 */
@customElement('cr-empty-state')
export class CrEmptyState extends LitElement {
  static override styles = [resetStyles, emptyStateStyles];

  /** Primary empty-state title. */
  @property({ type: String })
  heading = '';

  /** Supporting explanation text. */
  @property({ type: String })
  description = '';

  /** Uses reduced padding for inline cards and tables. */
  @property({ type: Boolean, reflect: true })
  compact = false;

  @state()
  private hasIcon = false;

  @state()
  private hasActions = false;

  protected override firstUpdated() {
    this.syncSlots();
  }

  private syncSlots() {
    const iconSlot = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="icon"]');
    const actionsSlot = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="actions"]');
    this.hasIcon = (iconSlot?.assignedNodes({ flatten: true }).length ?? 0) > 0;
    this.hasActions = (actionsSlot?.assignedNodes({ flatten: true }).length ?? 0) > 0;
  }

  override render() {
    return html`
      <div part="base" class="empty ${this.compact ? 'empty--compact' : ''}">
        <div part="icon" class="icon ${this.hasIcon ? '' : 'icon--hidden'}" aria-hidden="true">
          <slot name="icon" @slotchange=${this.syncSlots}></slot>
        </div>
        ${this.heading ? html`<h3 part="heading" class="heading">${this.heading}</h3>` : nothing}
        ${this.description
          ? html`<p part="description" class="description">${this.description}</p>`
          : nothing}
        <slot></slot>
        <div part="actions" class="actions ${this.hasActions ? '' : 'actions--hidden'}">
          <slot name="actions" @slotchange=${this.syncSlots}></slot>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-empty-state': CrEmptyState;
  }
}
