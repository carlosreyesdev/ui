import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './checkbox.js';
import type { CrCheckbox } from './checkbox.js';

describe('cr-checkbox', () => {
  afterEach(cleanup);

  it('toggles checked, clears indeterminate, and emits composed cr-change', async () => {
    const el = await mount<CrCheckbox>('<cr-checkbox indeterminate>Select all</cr-checkbox>');
    const handler = vi.fn();
    el.addEventListener('cr-change', handler);

    const native = el.shadowRoot!.querySelector('input')!;
    native.checked = true;
    native.dispatchEvent(new Event('change', { bubbles: true }));
    await el.updateComplete;

    expect(el.checked).toBe(true);
    expect(el.indeterminate).toBe(false);
    expect(handler).toHaveBeenCalledTimes(1);
    const event = handler.mock.calls[0][0] as CustomEvent;
    expect(event.detail).toEqual({ checked: true });
    expect(event.composed).toBe(true);
  });

  it('sets aria-invalid when invalid is true', async () => {
    const el = await mount<CrCheckbox>('<cr-checkbox invalid>Accept</cr-checkbox>');
    expect(el.shadowRoot!.querySelector('input')!.getAttribute('aria-invalid')).toBe('true');
  });

  it('shows the label part only when slot content is provided', async () => {
    const withLabel = await mount<CrCheckbox>('<cr-checkbox>Accept terms</cr-checkbox>');
    expect(withLabel.shadowRoot!.querySelector('[part="label"]')!.hasAttribute('hidden')).toBe(
      false,
    );

    const empty = await mount<CrCheckbox>('<cr-checkbox aria-label="Select row"></cr-checkbox>');
    expect(empty.shadowRoot!.querySelector('[part="label"]')!.hasAttribute('hidden')).toBe(true);
  });

  it('delegates focus to the internal checkbox input', async () => {
    const el = await mount<CrCheckbox>('<cr-checkbox>Accept</cr-checkbox>');
    el.focus();
    expect(document.activeElement).toBe(el);
    expect(el.shadowRoot!.activeElement).toBe(el.shadowRoot!.querySelector('input'));
  });
});
