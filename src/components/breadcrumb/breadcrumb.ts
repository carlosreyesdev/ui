import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { breadcrumbItemStyles, breadcrumbStyles } from './breadcrumb.styles.js';

/**
 * Single trail item inside `<cr-breadcrumb>`.
 *
 * @tagname cr-breadcrumb-item
 * @slot - Breadcrumb label.
 * @csspart link - Anchor or text node for the item.
 * @csspart separator - Separator glyph rendered after non-terminal items.
 */
@customElement('cr-breadcrumb-item')
export class CrBreadcrumbItem extends LitElement {
  static override styles = [resetStyles, focusRingStyles, breadcrumbItemStyles];

  /** Destination URL. Omit for the current page item. */
  @property({ type: String })
  href?: string;

  /** Link target attribute. */
  @property({ type: String })
  target?: string;

  /** Marks this item as the current page (`aria-current="page"`). */
  @property({ type: Boolean, reflect: true })
  current = false;

  /** Separator character synced from parent `<cr-breadcrumb>`. */
  @property({ type: String })
  separator = '/';

  /** Managed by `<cr-breadcrumb>` to suppress trailing separator on the last item. */
  @property({ type: Boolean, attribute: false })
  isLast = false;

  override render() {
    const isLink = Boolean(this.href) && !this.current;
    const rel = this.target === '_blank' ? 'noopener noreferrer' : nothing;

    return html`
      ${isLink
        ? html`
            <a part="link" class="link" href=${this.href!} target=${this.target ?? nothing} rel=${rel}>
              <slot></slot>
            </a>
          `
        : html`
            <span
              part="link"
              class=${this.current ? 'current' : 'link'}
              aria-current=${this.current ? 'page' : nothing}
            >
              <slot></slot>
            </span>
          `}
      ${!this.isLast
        ? html`<span part="separator" class="separator" aria-hidden="true">${this.separator}</span>`
        : nothing}
    `;
  }
}

/**
 * Accessible hierarchical navigation trail.
 *
 * @tagname cr-breadcrumb
 * @slot - `<cr-breadcrumb-item>` elements.
 * @csspart nav - Root `<nav>` landmark.
 * @csspart list - Ordered list container.
 */
@customElement('cr-breadcrumb')
export class CrBreadcrumb extends LitElement {
  static override styles = [resetStyles, breadcrumbStyles];

  /** Accessible label for the breadcrumb navigation landmark. */
  @property({ type: String })
  label = 'Breadcrumb';

  /** Separator character displayed between items. */
  @property({ type: String })
  separator = '/';

  protected override updated() {
    this.syncItems();
  }

  private syncItems() {
    const items = Array.from(this.querySelectorAll<CrBreadcrumbItem>('cr-breadcrumb-item'));
    const hasExplicitCurrent = items.some((item) => item.hasAttribute('current'));

    items.forEach((item, index) => {
      const last = index === items.length - 1;
      item.separator = this.separator;
      item.isLast = last;
      if (!hasExplicitCurrent) {
        item.current = last;
      }
    });
  }

  override render() {
    return html`
      <nav part="nav" aria-label=${this.label}>
        <ol part="list">
          <slot @slotchange=${this.syncItems}></slot>
        </ol>
      </nav>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-breadcrumb': CrBreadcrumb;
    'cr-breadcrumb-item': CrBreadcrumbItem;
  }
}
