import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './card.js';
import type { CrCard } from './card.js';

describe('cr-card', () => {
  afterEach(cleanup);

  it('hides header and footer containers when those slots are empty', async () => {
    const el = await mount<CrCard>('<cr-card>Body only</cr-card>');
    expect(el.shadowRoot!.querySelector('[part="header"]')!.classList.contains('hidden')).toBe(true);
    expect(el.shadowRoot!.querySelector('[part="footer"]')!.classList.contains('hidden')).toBe(true);
  });

  it('shows header and footer containers when slotted content is provided', async () => {
    const el = await mount<CrCard>(
      '<cr-card><span slot="header">Title</span>Body<span slot="footer">Actions</span></cr-card>',
    );
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[part="header"]')!.classList.contains('hidden')).toBe(false);
    expect(el.shadowRoot!.querySelector('[part="footer"]')!.classList.contains('hidden')).toBe(false);
  });
});
