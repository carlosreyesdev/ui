import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './drawer.js';
import type { CrDrawer } from './drawer.js';

describe('cr-drawer', () => {
  afterEach(cleanup);

  it('opens and closes on Escape key and emits composed cr-open and cr-close', async () => {
    const el = await mount<CrDrawer>('<cr-drawer heading="Filters">Content</cr-drawer>');
    const openHandler = vi.fn();
    const closeHandler = vi.fn();
    el.addEventListener('cr-open', openHandler);
    el.addEventListener('cr-close', closeHandler);

    el.show();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[role="dialog"]')).not.toBeNull();
    expect(openHandler).toHaveBeenCalledTimes(1);

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(closeHandler).toHaveBeenCalledTimes(1);
    expect((closeHandler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
  });
});
