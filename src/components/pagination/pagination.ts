import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { paginationStyles } from './pagination.styles.js';

/**
 * Numeric pagination control with automatic ellipsis truncation.
 *
 * @tagname cr-pagination
 * @csspart nav - `<nav>` root container.
 * @fires cr-page-change - Fired when the user selects another page with `{ page: number }`.
 */
@customElement('cr-pagination')
export class CrPagination extends LitElement {
  static override styles = [resetStyles, focusRingStyles, paginationStyles];

  /** Active 1-based page number. */
  @property({ type: Number })
  page = 1;

  /** Total number of pages. */
  @property({ type: Number, attribute: 'total-pages' })
  totalPages = 1;

  /** Number of sibling pages displayed on each side of the active page. */
  @property({ type: Number, attribute: 'sibling-count' })
  siblingCount = 1;

  private goTo(target: number) {
    const clamped = Math.min(Math.max(1, target), Math.max(1, this.totalPages));
    if (clamped === this.page) return;
    this.page = clamped;
    this.dispatchEvent(
      new CustomEvent('cr-page-change', {
        detail: { page: this.page },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private getItems(): Array<number | 'ellipsis'> {
    const total = Math.max(1, this.totalPages);
    const current = Math.min(Math.max(1, this.page), total);
    const items: Array<number | 'ellipsis'> = [];

    const start = Math.max(2, current - this.siblingCount);
    const end = Math.min(total - 1, current + this.siblingCount);

    items.push(1);
    if (start > 2) items.push('ellipsis');
    for (let i = start; i <= end; i++) items.push(i);
    if (end < total - 1) items.push('ellipsis');
    if (total > 1) items.push(total);

    return items;
  }

  override render() {
    const total = Math.max(1, this.totalPages);
    const current = Math.min(Math.max(1, this.page), total);
    const items = this.getItems();

    return html`
      <nav part="nav" aria-label="Pagination">
        <button
          type="button"
          aria-label="Previous page"
          ?disabled=${current <= 1}
          @click=${() => this.goTo(current - 1)}
        >
          ←
        </button>

        ${items.map((item) =>
          item === 'ellipsis'
            ? html`<span class="ellipsis" aria-hidden="true">…</span>`
            : html`
                <button
                  type="button"
                  aria-current=${item === current ? 'page' : 'false'}
                  @click=${() => this.goTo(item)}
                >
                  ${item}
                </button>
              `,
        )}

        <button
          type="button"
          aria-label="Next page"
          ?disabled=${current >= total}
          @click=${() => this.goTo(current + 1)}
        >
          →
        </button>
      </nav>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-pagination': CrPagination;
  }
}
