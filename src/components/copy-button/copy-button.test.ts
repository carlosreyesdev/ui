import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './copy-button.js';
import type { CrCopyButton } from './copy-button.js';

describe('cr-copy-button', () => {
  afterEach(cleanup);

  it('switches to copied state and emits cr-copy on click', async () => {
    const el = await mount<CrCopyButton>(
      '<cr-copy-button value="pnpm add @carlosreyesdev/ui"></cr-copy-button>',
    );
    const onCopy = vi.fn();
    el.addEventListener('cr-copy', onCopy);

    const btn = el.shadowRoot!.querySelector<HTMLButtonElement>('[part="base"]')!;
    expect(el.shadowRoot!.querySelector('[part="label"]')!.textContent).toBe('Copy');

    btn.click();
    await el.updateComplete;
    // Wait a microtask for async clipboard promise
    await Promise.resolve();
    await el.updateComplete;

    expect(onCopy).toHaveBeenCalledTimes(1);
    expect(onCopy.mock.calls[0][0].detail).toEqual({ value: 'pnpm add @carlosreyesdev/ui' });
    expect(el.shadowRoot!.querySelector('[part="label"]')!.textContent).toBe('Copied');
  });

  it('omits visible text label in icon-only mode while preserving aria-label', async () => {
    const el = await mount<CrCopyButton>(
      '<cr-copy-button value="abc" label="Copy token" icon-only></cr-copy-button>',
    );

    expect(el.shadowRoot!.querySelector('[part="label"]')).toBeNull();
    expect(el.shadowRoot!.querySelector('[part="base"]')!.getAttribute('aria-label')).toBe(
      'Copy token',
    );
  });
});
