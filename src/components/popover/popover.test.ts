import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './popover.js';
import type { CrPopover } from './popover.js';

describe('cr-popover', () => {
  afterEach(cleanup);

  it('toggles open state on trigger click and emits cr-open / cr-close', async () => {
    const el = await mount<CrPopover>(`
      <cr-popover>
        <button slot="trigger">Info</button>
        <p>Rich popover body</p>
      </cr-popover>
    `);

    const onOpen = vi.fn();
    const onClose = vi.fn();
    el.addEventListener('cr-open', onOpen);
    el.addEventListener('cr-close', onClose);

    expect(el.shadowRoot!.querySelector('[part="panel"]')).toBeNull();

    el.shadowRoot!.querySelector<HTMLElement>('[part="trigger"]')!.click();
    await el.updateComplete;

    expect(el.open).toBe(true);
    expect(el.shadowRoot!.querySelector('[part="panel"]')).not.toBeNull();
    expect(onOpen).toHaveBeenCalledTimes(1);

    el.shadowRoot!.querySelector<HTMLElement>('[part="panel"]')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
    await el.updateComplete;

    expect(el.open).toBe(false);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes when clicking outside', async () => {
    const el = await mount<CrPopover>(`
      <cr-popover open>
        <button slot="trigger">Open</button>
        <p>Content</p>
      </cr-popover>
    `);

    document.body.click();
    await el.updateComplete;

    expect(el.open).toBe(false);
  });
});
