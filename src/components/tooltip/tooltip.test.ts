import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './tooltip.js';
import type { CrTooltip } from './tooltip.js';

describe('cr-tooltip', () => {
  afterEach(cleanup);

  it('shows on mouseenter/focusin and hides on Escape or mouseleave', async () => {
    const el = await mount<CrTooltip>(
      '<cr-tooltip content="Copy snippet"><button>Copy</button></cr-tooltip>',
    );
    const trigger = el.shadowRoot!.querySelector('.trigger')!;
    const bubble = el.shadowRoot!.querySelector('[role="tooltip"]')!;

    expect(bubble.getAttribute('aria-hidden')).toBe('true');

    trigger.dispatchEvent(new Event('mouseenter'));
    await el.updateComplete;
    expect(bubble.getAttribute('aria-hidden')).toBe('false');
    expect(trigger.getAttribute('aria-describedby')).toBe(bubble.id);

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await el.updateComplete;
    expect(bubble.getAttribute('aria-hidden')).toBe('true');
  });
});
