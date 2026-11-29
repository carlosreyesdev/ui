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

  it('flips above the trigger near viewport bottom and returns focus on Escape', async () => {
    const el = await mount<CrDropdown>(`
      <cr-dropdown>
        <button slot="trigger">Menu</button>
        <cr-menu-item value="edit">Edit</cr-menu-item>
      </cr-dropdown>
    `);

    const triggerBtn = el.querySelector<HTMLButtonElement>('button[slot="trigger"]')!;
    const triggerWrapper = el.shadowRoot!.querySelector<HTMLElement>('.trigger')!;
    vi.spyOn(triggerWrapper, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(40, 720, 90, 32),
    );

    triggerWrapper.click();
    await el.updateComplete;

    const menu = el.shadowRoot!.querySelector<HTMLElement>('[part="menu"]')!;
    vi.spyOn(menu, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 180, 120));
    window.dispatchEvent(new Event('resize'));

    expect(menu.dataset.placement).toBe('top');

    menu.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await el.updateComplete;

    expect(el.open).toBe(false);
    expect(document.activeElement).toBe(triggerBtn);
  });
});
