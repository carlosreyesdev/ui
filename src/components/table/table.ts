import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { tableStyles } from './table.styles.js';

export type SortDirection = 'asc' | 'desc';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  /** Optional custom cell renderer returning text or a Lit template result. */
  render?: (value: unknown, row: Record<string, unknown>, rowIndex: number) => unknown;
}

/**
 * Minimal hairline-bordered data table with optional column sorting and density presets.
 *
 * @tagname cr-table
 * @slot empty - Custom empty state rendered when `rows` is empty.
 * @csspart wrapper - Scrollable table frame.
 * @csspart table - Native `<table>` element.
 * @fires cr-sort - Fired when a sortable column header is clicked with `{ key: string, direction: SortDirection }`.
 */
@customElement('cr-table')
export class CrTable extends LitElement {
  static override styles = [resetStyles, focusRingStyles, tableStyles];

  /** Column definitions. */
  @property({ type: Array })
  columns: TableColumn[] = [];

  /** Row records keyed by column `key`. */
  @property({ type: Array })
  rows: Record<string, unknown>[] = [];

  /** Currently sorted column key. */
  @property({ type: String, attribute: 'sort-key' })
  sortKey?: string;

  /** Current sort direction. */
  @property({ type: String, attribute: 'sort-direction' })
  sortDirection: SortDirection = 'asc';

  /** Disables client-side row sorting so the host can sort externally on `cr-sort` (e.g. server-side). */
  @property({ type: Boolean, attribute: 'manual-sort' })
  manualSort = false;

  /** Applies subtle alternating row shading. */
  @property({ type: Boolean, reflect: true })
  striped = false;

  /** Highlights rows on hover. */
  @property({ type: Boolean, reflect: true })
  hoverable = true;

  /** Reduces cell padding for dense tables. */
  @property({ type: Boolean, reflect: true })
  compact = false;

  /** Message shown when `rows` is empty and no `empty` slot is provided. */
  @property({ type: String, attribute: 'empty-text' })
  emptyText = 'No items yet.';

  private handleSort(key: string) {
    const nextDirection: SortDirection =
      this.sortKey === key && this.sortDirection === 'asc' ? 'desc' : 'asc';
    this.sortKey = key;
    this.sortDirection = nextDirection;
    this.dispatchEvent(
      new CustomEvent('cr-sort', {
        detail: { key, direction: nextDirection },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private getSortedRows(): Record<string, unknown>[] {
    if (this.manualSort || !this.sortKey) return this.rows;
    const key = this.sortKey;
    const factor = this.sortDirection === 'asc' ? 1 : -1;
    return [...this.rows].sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      if (av === bv) return 0;
      if (av === undefined || av === null) return 1;
      if (bv === undefined || bv === null) return -1;
      if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * factor;
      return String(av).localeCompare(String(bv)) * factor;
    });
  }

  override render() {
    const sortedRows = this.getSortedRows();
    const classes = `${this.striped ? 'table--striped' : ''} ${this.hoverable ? 'table--hoverable' : ''} ${this.compact ? 'table--compact' : ''}`;

    return html`
      <div part="wrapper" class="wrapper">
        <table part="table" class=${classes}>
          <thead>
            <tr>
              ${this.columns.map((col) => {
                const isSorted = this.sortKey === col.key;
                const alignClass = col.align && col.align !== 'left' ? `align-${col.align}` : '';
                const ariaSort = isSorted
                  ? this.sortDirection === 'asc'
                    ? 'ascending'
                    : 'descending'
                  : 'none';

                return html`
                  <th
                    class=${alignClass}
                    scope="col"
                    aria-sort=${col.sortable ? ariaSort : nothing}
                  >
                    ${col.sortable
                      ? html`
                          <button
                            type="button"
                            class="sort-btn"
                            @click=${() => this.handleSort(col.key)}
                          >
                            <span>${col.label}</span>
                            ${isSorted
                              ? html`<span class="sort-indicator" aria-hidden="true">
                                  ${this.sortDirection === 'asc' ? '↑' : '↓'}
                                </span>`
                              : nothing}
                          </button>
                        `
                      : col.label}
                  </th>
                `;
              })}
            </tr>
          </thead>
          <tbody>
            ${sortedRows.length === 0
              ? html`
                  <tr>
                    <td class="empty" colspan=${Math.max(1, this.columns.length)}>
                      <slot name="empty">${this.emptyText}</slot>
                    </td>
                  </tr>
                `
              : sortedRows.map(
                  (row, rowIndex) => html`
                    <tr>
                      ${this.columns.map((col) => {
                        const alignClass =
                          col.align && col.align !== 'left' ? `align-${col.align}` : '';
                        const content = col.render
                          ? col.render(row[col.key], row, rowIndex)
                          : (row[col.key] ?? '');
                        return html`<td class=${alignClass}>${content}</td>`;
                      })}
                    </tr>
                  `,
                )}
          </tbody>
        </table>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-table': CrTable;
  }
}
