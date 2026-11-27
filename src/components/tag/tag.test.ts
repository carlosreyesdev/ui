import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './tag.js';
import type { CrTag } from './tag.js';

describe('cr-tag', () => {
  afterEach(cleanup);

  it('dispatches cr-remove when the remove button is clicked', async () => {
    const el = await mount<CrTag>('<cr-tag removable>TypeScript</cr-tag>');
    const onRemove = vi.fn();
    el.addEventListener('cr-remove', onRemove);

    const btn = el.shadowRoot!.querySelector<HTMLButtonElement>('[part="remove"]')!;
    expect(btn).not.toBeNull();
    btn.click();

    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it('toggles selected state and emits cr-select when selectable', async () => {
    const el = await mount<CrTag>('<cr-tag selectable>Design System</cr-tag>');
    const onSelect = vi.fn();
    el.addEventListener('cr-select', onSelect);

    const base = el.shadowRoot!.querySelector<HTMLElement>('[part="base"]')!;
    expect(base.getAttribute('aria-pressed')).toBe('false');

    base.click();
    await el.updateComplete;

    expect(el.selected).toBe(true);
    expect(base.getAttribute('aria-pressed')).toBe('true');
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0][0].detail).toEqual({ selected: true });
  });

  it('does not fire events when disabled', async () => {
    const el = await mount<CrTag>('<cr-tag selectable removable disabled>Locked</cr-tag>');
    const onSelect = vi.fn();
    const onRemove = vi.fn();
    el.addEventListener('cr-select', onSelect);
    el.addEventListener('cr-remove', onRemove);

    el.shadowRoot!.querySelector<HTMLElement>('[part="base"]')!.click();
    el.shadowRoot!.querySelector<HTMLButtonElement>('[part="remove"]')!.click();

    expect(onSelect).not.toHaveBeenCalled();
    expect(onRemove).not.toHaveBeenCalled();
  });
});
