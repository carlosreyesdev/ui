import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './code.js';
import type { CrCode } from './code.js';

describe('cr-code', () => {
  afterEach(cleanup);

  it('renders a semantic code element with the requested variant class', async () => {
    const el = await mount<CrCode>('<cr-code variant="violet">const x = 1</cr-code>');
    const code = el.shadowRoot!.querySelector('code')!;
    expect(code).not.toBeNull();
    expect(code.classList.contains('code--violet')).toBe(true);
  });
});
