import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './dropdown.js';
import type { CrDropdown, CrMenuItem } from './dropdown.js';

describe('cr-dropdown', () => {
  afterEach(cleanup);

  it('opens on trigger click, emits composed cr-select, and closes', async () => {
    const el = await mount<CrDropdown>(`
      <cr-dropdown>
        <button slot="trigger">Menu</button>
        <cr-menu-item value="edit">Edit</cr-menu-item>
        <cr-menu-item value="delete" variant="danger">Delete</cr-menu-item>
      </cr-dropdown>
    `);

    const handler = vi.fn();
    el.addEventListener('cr-select', handler);

    el.shadowRoot!.querySelector<HTMLElement>('.trigger')!.click();
    await el.updateComplete;
    expect(el.open).toBe(true);

    const item = el.querySelector<CrMenuItem>('cr-menu-item[value="delete"]')!;
    item.shadowRoot!.querySelector('button')!.click();
    await el.updateComplete;

    expect(el.open).toBe(false);
    expect(handler).toHaveBeenCalledTimes(1);
    const event = handler.mock.calls[0][0] as CustomEvent;
    expect(event.detail).toEqual({ value: 'delete' });
    expect(event.composed).toBe(true);
  });
});
