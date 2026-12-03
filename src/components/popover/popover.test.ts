import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import '../button/button.js';
import './popover.js';
import type { CrButton } from '../button/button.js';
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

  it('syncs aria-haspopup and aria-expanded onto the slotted trigger rather than the wrapper div', async () => {
    const el = await mount<CrPopover>(`
      <cr-popover>
        <button slot="trigger">Info</button>
        <p>Details</p>
      </cr-popover>
    `);

    const wrapper = el.shadowRoot!.querySelector<HTMLElement>('[part="trigger"]')!;
    const triggerBtn = el.querySelector<HTMLButtonElement>('button[slot="trigger"]')!;

    expect(wrapper.hasAttribute('aria-haspopup')).toBe(false);
    expect(wrapper.hasAttribute('aria-expanded')).toBe(false);
    expect(triggerBtn.getAttribute('aria-haspopup')).toBe('dialog');
    expect(triggerBtn.getAttribute('aria-expanded')).toBe('false');

    el.show();
    await el.updateComplete;
    expect(triggerBtn.getAttribute('aria-expanded')).toBe('true');

    el.hide();
    await el.updateComplete;
    expect(triggerBtn.getAttribute('aria-expanded')).toBe('false');

    // Respects existing aria-haspopup on newly slotted trigger
    const replacement = document.createElement('button');
    replacement.slot = 'trigger';
    replacement.setAttribute('aria-haspopup', 'listbox');
    replacement.textContent = 'Custom';
    triggerBtn.replaceWith(replacement);
    el.shadowRoot!.querySelector('slot[name="trigger"]')!.dispatchEvent(new Event('slotchange'));
    await el.updateComplete;
    expect(replacement.getAttribute('aria-haspopup')).toBe('listbox');
    expect(replacement.getAttribute('aria-expanded')).toBe('false');
  });

  it('syncs ARIA trigger attributes onto the inner native button of a slotted cr-button', async () => {
    const el = await mount<CrPopover>(`
      <cr-popover>
        <cr-button slot="trigger">Filter</cr-button>
        <p>Options</p>
      </cr-popover>
    `);
    const crBtn = el.querySelector<CrButton>('cr-button[slot="trigger"]')!;
    await crBtn.updateComplete;
    await el.updateComplete;

    const nativeBtn = crBtn.shadowRoot!.querySelector('button')!;
    expect(crBtn.hasAttribute('aria-expanded')).toBe(false);
    expect(nativeBtn.getAttribute('aria-haspopup')).toBe('dialog');
    expect(nativeBtn.getAttribute('aria-expanded')).toBe('false');

    el.show();
    await el.updateComplete;
    expect(nativeBtn.getAttribute('aria-expanded')).toBe('true');
  });
});
