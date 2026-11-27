import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './logo.js';
import type { CrLogo } from './logo.js';

describe('cr-logo', () => {
  afterEach(cleanup);

  it('exposes role=img and accessible label', async () => {
    const el = await mount<CrLogo>('<cr-logo></cr-logo>');
    const base = el.shadowRoot!.querySelector('[part="base"]')!;
    expect(base.getAttribute('role')).toBe('img');
    expect(base.getAttribute('aria-label')).toBe('Carlos Reyes');
  });

  it('omits wordmark when variant=mark', async () => {
    const el = await mount<CrLogo>('<cr-logo variant="mark"></cr-logo>');
    expect(el.shadowRoot!.querySelector('[part="mark"]')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('[part="wordmark"]')).toBeNull();
  });
});
