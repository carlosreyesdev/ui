import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { dropdownStyles, menuItemStyles } from './dropdown.styles.js';

export type MenuItemVariant = 'default' | 'danger';
export type DropdownAlign = 'start' | 'end';

/**
 * Action item rendered inside `<cr-dropdown>`.
 *
 * @tagname cr-menu-item
 * @slot - Item label.
 * @csspart base - Internal `<button>` element.
 */
@customElement('cr-menu-item')
export class CrMenuItem extends LitElement {
  static override styles = [resetStyles, menuItemStyles];

  /** Value emitted in `cr-select` when clicked. */
  @property({ type: String })
  value = '';

  /** Visual style variant. */
  @property({ type: String, reflect: true })
  variant: MenuItemVariant = 'default';

  /** Disables selecting this item. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  focusItem() {
    this.renderRoot.querySelector('button')?.focus();
  }

  private handleClick() {
    if (this.disabled) return;
    this.dispatchEvent(
      new CustomEvent('cr-menu-select', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`
      <button
        part="base"
        type="button"
        role="menuitem"
        class=${this.variant === 'danger' ? 'item--danger' : ''}
        ?disabled=${this.disabled}
        @click=${this.handleClick}
      >
        <slot></slot>
      </button>
    `;
  }
}

/**
 * Accessible dropdown menu anchored to a trigger slot.
 *
 * @tagname cr-dropdown
 * @slot trigger - Interactive trigger element.
 * @slot - `<cr-menu-item>` elements.
 * @csspart menu - Floating menu container.
 * @fires cr-select - Fired when a menu item is selected with `{ value: string }`.
 */
@customElement('cr-dropdown')
export class CrDropdown extends LitElement {
  static override styles = [resetStyles, dropdownStyles];

  /** Controls menu visibility. */
  @property({ type: Boolean, reflect: true })
  open = false;

  /** Horizontal alignment relative to the trigger. */
  @property({ type: String, reflect: true })
  align: DropdownAlign = 'start';

  override connectedCallback() {
    super.connectedCallback();
    this.addEventListener('cr-menu-select', this.handleItemSelect as EventListener);
    document.addEventListener('click', this.handleOutsideClick);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('cr-menu-select', this.handleItemSelect as EventListener);
    document.removeEventListener('click', this.handleOutsideClick);
  }

  private handleOutsideClick = (event: MouseEvent) => {
    if (this.open && !event.composedPath().includes(this)) {
      this.open = false;
    }
  };

  private handleItemSelect = (event: CustomEvent<{ value: string }>) => {
    event.stopPropagation();
    this.open = false;
    this.dispatchEvent(
      new CustomEvent('cr-select', {
        detail: { value: event.detail.value },
        bubbles: true,
        composed: true,
      }),
    );
  };

  private toggle() {
    this.open = !this.open;
  }

  private handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && this.open) {
      event.preventDefault();
      this.open = false;
      return;
    }

    if (!this.open || (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')) return;

    const items = Array.from(this.querySelectorAll<CrMenuItem>('cr-menu-item')).filter(
      (item) => !item.disabled,
    );
    if (items.length === 0) return;

    event.preventDefault();
    const activeIndex = items.findIndex((item) => item === document.activeElement);
    const delta = event.key === 'ArrowDown' ? 1 : -1;
    const nextIndex = activeIndex === -1 ? 0 : (activeIndex + delta + items.length) % items.length;
    items[nextIndex].focusItem();
  }

  override render() {
    return html`
      <div
        class="trigger"
        aria-haspopup="menu"
        aria-expanded=${this.open ? 'true' : 'false'}
        @click=${this.toggle}
        @keydown=${this.handleKeydown}
      >
        <slot name="trigger"></slot>
      </div>
      ${this.open
        ? html`
            <div
              part="menu"
              class="menu ${this.align === 'end' ? 'menu--end' : ''}"
              role="menu"
              @keydown=${this.handleKeydown}
            >
              <slot></slot>
            </div>
          `
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-dropdown': CrDropdown;
    'cr-menu-item': CrMenuItem;
  }
}
