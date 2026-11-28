import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './table.js';
import type { CrTable } from './table.js';

describe('cr-table', () => {
  afterEach(cleanup);

  it('sorts rows on sortable header click and emits composed cr-sort', async () => {
    const el = await mount<CrTable>('<cr-table></cr-table>');
    el.columns = [
      { key: 'name', label: 'Name', sortable: true },
      { key: 'size', label: 'Size', sortable: true },
    ];
    el.rows = [
      { name: 'Beta', size: 20 },
      { name: 'Alpha', size: 10 },
    ];
    await el.updateComplete;

    const handler = vi.fn();
    el.addEventListener('cr-sort', handler);

    const sortBtns = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.sort-btn');
    sortBtns[0].click();
    await el.updateComplete;

    const firstCell = el.shadowRoot!.querySelector('tbody tr td')!;
    expect(firstCell.textContent).toBe('Alpha');
    expect((handler.mock.calls[0][0] as CustomEvent).detail).toEqual({
      key: 'name',
      direction: 'asc',
    });
    expect((handler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
  });

  it('renders empty state when rows array is empty', async () => {
    const el = await mount<CrTable>('<cr-table empty-text="Nothing here"></cr-table>');
    el.columns = [{ key: 'name', label: 'Name' }];
    el.rows = [];
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.empty')!.textContent?.trim()).toBe('Nothing here');
  });

  it('renders custom empty slot content when rows array is empty', async () => {
    const el = await mount<CrTable>(
      '<cr-table><span slot="empty">Create your first deployment</span></cr-table>',
    );
    el.columns = [{ key: 'name', label: 'Name' }];
    el.rows = [];
    await el.updateComplete;

    const slot = el.shadowRoot!.querySelector<HTMLSlotElement>('slot[name="empty"]');
    expect(slot).not.toBeNull();
    expect(slot!.assignedElements()[0]?.textContent).toBe('Create your first deployment');
  });
});
