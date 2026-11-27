import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './progress.js';
import type { CrProgress } from './progress.js';

describe('cr-progress', () => {
  afterEach(cleanup);

  it('clamps value and sets ARIA progressbar attributes', async () => {
    const el = await mount<CrProgress>('<cr-progress label="Upload" value="150" max="100" show-value></cr-progress>');
    const track = el.shadowRoot!.querySelector('[role="progressbar"]')!;
    expect(track.getAttribute('aria-valuenow')).toBe('100');
    expect(track.getAttribute('aria-valuemax')).toBe('100');
    expect(el.shadowRoot!.querySelector('.value')!.textContent).toBe('100%');
  });

  it('omits aria-valuenow when indeterminate', async () => {
    const el = await mount<CrProgress>('<cr-progress indeterminate></cr-progress>');
    const track = el.shadowRoot!.querySelector('[role="progressbar"]')!;
    expect(track.getAttribute('aria-valuenow')).toBeNull();
  });
});
