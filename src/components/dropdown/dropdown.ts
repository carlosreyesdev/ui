import { LitElement, html, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import {
  hideTopLayer,
  positionFloating,
  showTopLayer,
  startFloatingAutoUpdate,
} from '../../internal/floating.js';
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

  @query('.trigger')
  private triggerEl?: HTMLElement;

  @query('[part="menu"]')
  private menuEl?: HTMLElement;

  private stopAutoUpdate?: () => void;

  override connectedCallback() {
    super.connectedCallback();
    this.addEventListener('cr-menu-select', this.handleItemSelect as EventListener);
    if (typeof document !== 'undefined') {
      document.addEventListener('click', this.handleOutsideClick);
    }
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('cr-menu-select', this.handleItemSelect as EventListener);
    if (typeof document !== 'undefined') {
      document.removeEventListener('click', this.handleOutsideClick);
    }
    this.cleanupFloating();
  }

  protected override updated(changed: Map<string, unknown>) {
    if (changed.has('open')) {
      if (this.open) {
        this.activateFloating();
      } else {
        this.cleanupFloating();
      }
    } else if (this.open && changed.has('align')) {
      if (this.triggerEl && this.menuEl) {
        positionFloating(this.triggerEl, this.menuEl, {
          placement: 'bottom',
          align: this.align,
          offset: 4,
        });
      }
    }
  }

  private activateFloating() {
    this.cleanupFloating();
    if (!this.triggerEl || !this.menuEl) return;
    showTopLayer(this.menuEl);
    this.stopAutoUpdate = startFloatingAutoUpdate(this.triggerEl, this.menuEl, () => ({
      placement: 'bottom',
      align: this.align,
      offset: 4,
    }));
  }

  private cleanupFloating() {
    this.stopAutoUpdate?.();
    this.stopAutoUpdate = undefined;
    hideTopLayer(this.menuEl);
  }

  private focusTrigger() {
    const slot = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="trigger"]');
    const assigned = slot?.assignedElements({ flatten: true })[0];
    if (assigned instanceof HTMLElement) {
      assigned.focus();
    }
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
      this.focusTrigger();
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
              popover="manual"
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
