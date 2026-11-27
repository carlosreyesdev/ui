import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './kbd.js';
import type { CrKbd } from './kbd.js';

describe('cr-kbd', () => {
  afterEach(cleanup);

  it('renders a semantic kbd element', async () => {
    const el = await mount<CrKbd>('<cr-kbd>Esc</cr-kbd>');
    expect(el.shadowRoot!.querySelector('kbd')).not.toBeNull();
  });
});
