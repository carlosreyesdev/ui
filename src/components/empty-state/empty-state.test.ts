import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './empty-state.js';
import type { CrEmptyState } from './empty-state.js';

describe('cr-empty-state', () => {
  afterEach(cleanup);

  it('renders heading and description', async () => {
    const el = await mount<CrEmptyState>(
      '<cr-empty-state heading="No results" description="Try adjusting your filters."></cr-empty-state>',
    );

    expect(el.shadowRoot!.querySelector('[part="heading"]')!.textContent).toBe('No results');
    expect(el.shadowRoot!.querySelector('[part="description"]')!.textContent).toBe(
      'Try adjusting your filters.',
    );
  });

  it('reveals icon and actions containers when slotted', async () => {
    const el = await mount<CrEmptyState>(`
      <cr-empty-state heading="Empty">
        <span slot="icon">∅</span>
        <button slot="actions">Create</button>
      </cr-empty-state>
    `);

    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[part="icon"]')!.classList.contains('icon--hidden')).toBe(
      false,
    );
    expect(
      el.shadowRoot!.querySelector('[part="actions"]')!.classList.contains('actions--hidden'),
    ).toBe(false);
  });
});
