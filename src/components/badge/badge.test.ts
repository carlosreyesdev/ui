import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './badge.js';
import type { CrBadge } from './badge.js';

describe('cr-badge', () => {
  afterEach(cleanup);

  it('renders decorative status dot with aria-hidden when dot is enabled', async () => {
    const el = await mount<CrBadge>('<cr-badge dot>Online</cr-badge>');
    const dot = el.shadowRoot!.querySelector('[part="dot"]');
    expect(dot).not.toBeNull();
    expect(dot!.getAttribute('aria-hidden')).toBe('true');
  });

  it('omits status dot by default', async () => {
    const el = await mount<CrBadge>('<cr-badge>v1.0</cr-badge>');
    expect(el.shadowRoot!.querySelector('[part="dot"]')).toBeNull();
  });
});
