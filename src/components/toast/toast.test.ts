import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './toast.js';
import type { CrToast } from './toast.js';

describe('cr-toast', () => {
  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it('auto-dismisses after duration and emits composed cr-close', async () => {
    vi.useFakeTimers();
    const el = await mount<CrToast>('<cr-toast open duration="1500" variant="success">Saved</cr-toast>');
    const handler = vi.fn();
    el.addEventListener('cr-close', handler);

    expect(el.shadowRoot!.querySelector('[role="status"]')).not.toBeNull();

    vi.advanceTimersByTime(1500);
    await el.updateComplete;

    expect(el.open).toBe(false);
    expect(handler).toHaveBeenCalledTimes(1);
    expect((handler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
  });

  it('uses assertive alert role for danger variant', async () => {
    const el = await mount<CrToast>('<cr-toast open duration="0" variant="danger">Error</cr-toast>');
    const base = el.shadowRoot!.querySelector('[part="base"]')!;
    expect(base.getAttribute('role')).toBe('alert');
    expect(base.getAttribute('aria-live')).toBe('assertive');
  });
});
