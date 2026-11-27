import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './spinner.js';
import type { CrSpinner } from './spinner.js';

describe('cr-spinner', () => {
  afterEach(cleanup);

  it('exposes role=status and aria-label', async () => {
    const el = await mount<CrSpinner>('<cr-spinner label="Fetching data"></cr-spinner>');
    const base = el.shadowRoot!.querySelector('[part="base"]')!;
    expect(base.getAttribute('role')).toBe('status');
    expect(base.getAttribute('aria-label')).toBe('Fetching data');
  });
});
