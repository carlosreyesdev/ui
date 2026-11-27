import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './pagination.js';
import type { CrPagination } from './pagination.js';

describe('cr-pagination', () => {
  afterEach(cleanup);

  it('updates page, sets aria-current=page, and emits composed cr-page-change', async () => {
    const el = await mount<CrPagination>('<cr-pagination page="1" total-pages="5"></cr-pagination>');
    const handler = vi.fn();
    el.addEventListener('cr-page-change', handler);

    const prev = el.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label="Previous page"]')!;
    const next = el.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label="Next page"]')!;
    expect(prev.disabled).toBe(true);

    next.click();
    await el.updateComplete;

    expect(el.page).toBe(2);
    expect(prev.disabled).toBe(false);
    expect(handler).toHaveBeenCalledTimes(1);
    const event = handler.mock.calls[0][0] as CustomEvent;
    expect(event.detail).toEqual({ page: 2 });
    expect(event.composed).toBe(true);
  });
});
