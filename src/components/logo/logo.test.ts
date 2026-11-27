import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './logo.js';
import type { CrLogo } from './logo.js';

describe('cr-logo', () => {
  afterEach(cleanup);

  it('exposes role=img, accessible label, and renders the official horizontal vector', async () => {
    const el = await mount<CrLogo>('<cr-logo></cr-logo>');
    const base = el.shadowRoot!.querySelector('[part="base"]')!;
    const svg = el.shadowRoot!.querySelector('[part="svg"]')!;
    expect(base.getAttribute('role')).toBe('img');
    expect(base.getAttribute('aria-label')).toBe('Carlos Reyes');
    expect(svg.getAttribute('viewBox')).toBe('0 0 427.6 191.96');
  });

  it('renders the official iso vector in filled and outline modes', async () => {
    const filled = await mount<CrLogo>('<cr-logo variant="mark"></cr-logo>');
    const outline = await mount<CrLogo>('<cr-logo variant="mark-outline"></cr-logo>');

    expect(filled.shadowRoot!.querySelector('[part="svg"]')!.getAttribute('viewBox')).toBe(
      '0 0 232 278',
    );
    expect(filled.shadowRoot!.querySelector('[part="svg"]')!.getAttribute('fill')).toBe(
      'currentColor',
    );
    expect(outline.shadowRoot!.querySelector('[part="svg"]')!.getAttribute('fill')).toBe('none');
  });

  it('renders the official vector wordmark under the iso in vertical variant', async () => {
    const el = await mount<CrLogo>('<cr-logo variant="vertical"></cr-logo>');
    const wordmark = el.shadowRoot!.querySelector('[part="wordmark"]');
    expect(wordmark?.tagName.toLowerCase()).toBe('svg');
    expect(wordmark?.getAttribute('viewBox')).toBe('0 0 442 68');
  });
});
