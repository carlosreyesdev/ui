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

  it('flips placement when overflowing the viewport bottom and returns focus to trigger on Escape', async () => {
    const el = await mount<CrPopover>(`
      <cr-popover placement="bottom" align="start">
        <button slot="trigger">Open</button>
        <p>Content</p>
      </cr-popover>
    `);

    const triggerSlotBtn = el.querySelector<HTMLButtonElement>('button[slot="trigger"]')!;
    const triggerWrapper = el.shadowRoot!.querySelector<HTMLElement>('[part="trigger"]')!;
    vi.spyOn(triggerWrapper, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(900, 720, 80, 32),
    );

    el.show();
    await el.updateComplete;

    const panel = el.shadowRoot!.querySelector<HTMLElement>('[part="panel"]')!;
    vi.spyOn(panel, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 240, 140));
    window.dispatchEvent(new Event('resize'));

    expect(panel.dataset.placement).toBe('top');
    expect(Number.parseInt(panel.style.left, 10)).toBeLessThanOrEqual(1024 - 240 - 8);

    panel.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await el.updateComplete;

    expect(el.open).toBe(false);
    expect(document.activeElement).toBe(triggerSlotBtn);
  });
});
