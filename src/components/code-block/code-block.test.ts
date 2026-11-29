import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './code-block.js';
import type { CrCodeBlock } from './code-block.js';

describe('cr-code-block', () => {
  afterEach(cleanup);

  it('renders zero-padded line numbers for each line of code', async () => {
    const el = await mount<CrCodeBlock>('<cr-code-block></cr-code-block>');
    el.code = 'const a = 1;\nconst b = 2;';
    await el.updateComplete;

    const nums = Array.from(el.shadowRoot!.querySelectorAll('.line-num')).map((n) => n.textContent);
    expect(nums).toEqual(['01', '02']);
  });

  it('emits composed cr-copy and updates button label on copy click', async () => {
    const el = await mount<CrCodeBlock>('<cr-code-block></cr-code-block>');
    el.code = 'pnpm add @carlosreyesdev/ui';
    await el.updateComplete;

    const handler = vi.fn();
    el.addEventListener('cr-copy', handler);

    const btn = el.shadowRoot!.querySelector<HTMLButtonElement>('[part="copy"]')!;
    btn.click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;

    expect(handler).toHaveBeenCalledTimes(1);
    const event = handler.mock.calls[0][0] as CustomEvent;
    expect(event.detail).toEqual({ code: 'pnpm add @carlosreyesdev/ui' });
    expect(event.composed).toBe(true);
    expect(btn.textContent?.trim()).toBe('Copied');
  });
});
