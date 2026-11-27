import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './dialog.js';
import type { CrDialog } from './dialog.js';

describe('cr-dialog', () => {
  afterEach(cleanup);

  it('opens and closes programmatically and emits composed cr-open and cr-close', async () => {
    const el = await mount<CrDialog>('<cr-dialog heading="Confirm">Body</cr-dialog>');
    const openHandler = vi.fn();
    const closeHandler = vi.fn();
    el.addEventListener('cr-open', openHandler);
    el.addEventListener('cr-close', closeHandler);

    el.show();
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(openHandler).toHaveBeenCalledTimes(1);
    expect((openHandler.mock.calls[0][0] as CustomEvent).composed).toBe(true);

    el.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label="Close dialog"]')!.click();
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(closeHandler).toHaveBeenCalledTimes(1);
    expect((closeHandler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
  });

  it('closes on native cancel event (Escape key)', async () => {
    const el = await mount<CrDialog>('<cr-dialog open heading="Confirm">Body</cr-dialog>');
    const closeHandler = vi.fn();
    el.addEventListener('cr-close', closeHandler);

    el.shadowRoot!.querySelector('dialog')!.dispatchEvent(new Event('cancel', { cancelable: true }));
    await el.updateComplete;

    expect(el.open).toBe(false);
    expect(closeHandler).toHaveBeenCalledTimes(1);
  });
});
