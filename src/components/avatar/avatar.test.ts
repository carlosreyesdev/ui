import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './avatar.js';
import type { CrAvatar } from './avatar.js';

describe('cr-avatar', () => {
  afterEach(cleanup);

  it('derives initials from name and falls back cleanly on image error', async () => {
    const el = await mount<CrAvatar>(
      '<cr-avatar name="Carlos Reyes" src="https://example.invalid/avatar.png"></cr-avatar>',
    );
    const img = el.shadowRoot!.querySelector('img')!;
    img.dispatchEvent(new Event('error'));
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('img')).toBeNull();
    expect(el.shadowRoot!.textContent?.trim()).toBe('CR');
    expect(el.shadowRoot!.querySelector('[part="base"]')!.getAttribute('aria-label')).toBe(
      'Carlos Reyes',
    );
  });
});
