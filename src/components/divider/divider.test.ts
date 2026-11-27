import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './divider.js';
import type { CrDivider } from './divider.js';

describe('cr-divider', () => {
  afterEach(cleanup);

  it('sets role=separator and matching aria-orientation', async () => {
    const horizontal = await mount<CrDivider>('<cr-divider></cr-divider>');
    const vertical = await mount<CrDivider>('<cr-divider orientation="vertical"></cr-divider>');

    const hBase = horizontal.shadowRoot!.querySelector('[part="base"]')!;
    const vBase = vertical.shadowRoot!.querySelector('[part="base"]')!;

    expect(hBase.getAttribute('role')).toBe('separator');
    expect(hBase.getAttribute('aria-orientation')).toBe('horizontal');
    expect(vBase.getAttribute('role')).toBe('separator');
    expect(vBase.getAttribute('aria-orientation')).toBe('vertical');
  });
});
