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

  it('links button[role="switch"] to slotted label via aria-labelledby and falls back to label prop', async () => {
    const withLabel = await mount<CrSwitch>('<cr-switch>Dark mode</cr-switch>');
    const track = withLabel.shadowRoot!.querySelector<HTMLButtonElement>('[role="switch"]')!;
    const labelEl = withLabel.shadowRoot!.querySelector('[part="label"]')!;
    expect(labelEl.hasAttribute('hidden')).toBe(false);
    expect(labelEl.id).toBe('switch-label');
    expect(track.getAttribute('aria-labelledby')).toBe('switch-label');
    expect(track.hasAttribute('aria-label')).toBe(false);

    const propOnly = await mount<CrSwitch>('<cr-switch label="Toggle telemetry"></cr-switch>');
    const propTrack = propOnly.shadowRoot!.querySelector<HTMLButtonElement>('[role="switch"]')!;
    expect(propOnly.shadowRoot!.querySelector('[part="label"]')!.hasAttribute('hidden')).toBe(
      true,
    );
    expect(propTrack.hasAttribute('aria-labelledby')).toBe(false);
    expect(propTrack.getAttribute('aria-label')).toBe('Toggle telemetry');
  });

  it('delegates focus to the internal switch button', async () => {
    const el = await mount<CrSwitch>('<cr-switch>Notifications</cr-switch>');
    const track = el.shadowRoot!.querySelector<HTMLButtonElement>('[role="switch"]')!;

    el.focus();
    expect(document.activeElement).toBe(el);
    expect(el.shadowRoot!.activeElement).toBe(track);
  });
});
