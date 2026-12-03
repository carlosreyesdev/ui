import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './alert.js';
import type { CrAlert } from './alert.js';

describe('cr-alert', () => {
  afterEach(cleanup);

  it('uses role=status for info/success and role=alert for warning/danger', async () => {
    const info = await mount<CrAlert>('<cr-alert variant="info">Info</cr-alert>');
    const danger = await mount<CrAlert>('<cr-alert variant="danger">Error</cr-alert>');

    expect(info.shadowRoot!.querySelector('[part="base"]')!.getAttribute('role')).toBe('status');
    expect(danger.shadowRoot!.querySelector('[part="base"]')!.getAttribute('role')).toBe('alert');
  });

  it('closes and dispatches composed cr-dismiss when dismiss button is clicked', async () => {
    const el = await mount<CrAlert>('<cr-alert dismissible>Notice</cr-alert>');
    const handler = vi.fn();
    el.addEventListener('cr-dismiss', handler);

    el.shadowRoot!.querySelector<HTMLButtonElement>('[part="close"]')!.click();
    await el.updateComplete;

    expect(el.open).toBe(false);
    expect(el.shadowRoot!.querySelector('[part="base"]')).toBeNull();
    expect(handler).toHaveBeenCalledTimes(1);
    expect((handler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
  });

  it('respects live mode overrides (auto, polite, assertive, off) and custom dismiss-label', async () => {
    const politeDanger = await mount<CrAlert>(
      '<cr-alert variant="danger" live="polite">Non-blocking notice</cr-alert>',
    );
    expect(politeDanger.shadowRoot!.querySelector('[part="base"]')!.getAttribute('role')).toBe(
      'status',
    );

    const assertiveInfo = await mount<CrAlert>(
      '<cr-alert variant="info" live="assertive">Immediate update</cr-alert>',
    );
    expect(assertiveInfo.shadowRoot!.querySelector('[part="base"]')!.getAttribute('role')).toBe(
      'alert',
    );

    const silent = await mount<CrAlert>(
      '<cr-alert variant="warning" live="off" dismissible dismiss-label="Cerrar aviso">Static disclaimer</cr-alert>',
    );
    expect(silent.shadowRoot!.querySelector('[part="base"]')!.hasAttribute('role')).toBe(false);
    expect(silent.shadowRoot!.querySelector('[part="close"]')!.getAttribute('aria-label')).toBe(
      'Cerrar aviso',
    );
  });
});
