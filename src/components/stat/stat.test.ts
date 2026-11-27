import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './stat.js';
import type { CrStat } from './stat.js';

describe('cr-stat', () => {
  afterEach(cleanup);

  it('renders label, value, and trend delta', async () => {
    const el = await mount<CrStat>(
      '<cr-stat label="Uptime" value="99.98%" delta="+0.02%" trend="up"></cr-stat>',
    );
    expect(el.shadowRoot!.querySelector('.label')!.textContent).toBe('Uptime');
    expect(el.shadowRoot!.querySelector('.value')!.textContent).toBe('99.98%');
    expect(el.shadowRoot!.querySelector('.delta--up')!.textContent).toBe('+0.02%');
  });
});
