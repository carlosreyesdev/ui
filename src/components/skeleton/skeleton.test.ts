import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './skeleton.js';
import type { CrSkeleton } from './skeleton.js';

describe('cr-skeleton', () => {
  afterEach(cleanup);

  it('marks skeleton decorative with aria-hidden=true and applies dimensions', async () => {
    const el = await mount<CrSkeleton>('<cr-skeleton variant="rect" width="120px" height="40px"></cr-skeleton>');
    const base = el.shadowRoot!.querySelector<HTMLElement>('[part="base"]')!;
    expect(base.getAttribute('aria-hidden')).toBe('true');
    expect(base.style.width).toBe('120px');
    expect(base.style.height).toBe('40px');
  });
});
