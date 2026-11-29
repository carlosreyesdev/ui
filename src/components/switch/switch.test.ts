import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './switch.js';
import type { CrSwitch } from './switch.js';

describe('cr-switch', () => {
  afterEach(cleanup);

  it('exposes role=switch, updates aria-checked, and emits composed cr-change', async () => {
    const el = await mount<CrSwitch>('<cr-switch>Dark mode</cr-switch>');
    const track = el.shadowRoot!.querySelector<HTMLButtonElement>('[role="switch"]')!;
    const handler = vi.fn();
    el.addEventListener('cr-change', handler);

    expect(track.getAttribute('aria-checked')).toBe('false');

    track.click();
    await el.updateComplete;

    expect(el.checked).toBe(true);
    expect(track.getAttribute('aria-checked')).toBe('true');
    expect(handler).toHaveBeenCalledTimes(1);
    const event = handler.mock.calls[0][0] as CustomEvent;
    expect(event.detail).toEqual({ checked: true });
    expect(event.composed).toBe(true);
  });

  it('does not toggle or emit when disabled', async () => {
    const el = await mount<CrSwitch>('<cr-switch disabled>Locked</cr-switch>');
    const handler = vi.fn();
    el.addEventListener('cr-change', handler);

    el.shadowRoot!.querySelector<HTMLButtonElement>('[role="switch"]')!.click();
    await el.updateComplete;

    expect(el.checked).toBe(false);
    expect(handler).not.toHaveBeenCalled();
  });

  it('shows the label part only when slot content is provided', async () => {
    const withLabel = await mount<CrSwitch>('<cr-switch>Dark mode</cr-switch>');
    expect(withLabel.shadowRoot!.querySelector('[part="label"]')!.hasAttribute('hidden')).toBe(
      false,
    );

    const empty = await mount<CrSwitch>('<cr-switch aria-label="Toggle"></cr-switch>');
    expect(empty.shadowRoot!.querySelector('[part="label"]')!.hasAttribute('hidden')).toBe(true);
  });
});
