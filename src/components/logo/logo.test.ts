import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './logo.js';
import type { CrLogo } from './logo.js';

describe('cr-logo', () => {
  afterEach(cleanup);

  it('exposes role=img, accessible label, and renders the official horizontal SVG', async () => {
    const el = await mount<CrLogo>('<cr-logo></cr-logo>');
    const base = el.shadowRoot!.querySelector('[part="base"]')!;
    const svg = el.shadowRoot!.querySelector('svg')!;
    expect(base.getAttribute('role')).toBe('img');
    expect(base.getAttribute('aria-label')).toBe('Carlos Reyes');
    expect(svg.querySelectorAll('path').length).toBe(14);
  });

  it('renders the official vertical and mark SVGs directly from source assets', async () => {
    const vertical = await mount<CrLogo>('<cr-logo variant="vertical"></cr-logo>');
    const mark = await mount<CrLogo>('<cr-logo variant="mark"></cr-logo>');
    const outline = await mount<CrLogo>('<cr-logo variant="mark-outline"></cr-logo>');

    expect(vertical.shadowRoot!.querySelectorAll('svg path').length).toBe(15);
    expect(mark.shadowRoot!.querySelectorAll('svg path').length).toBe(3);
    expect(outline.shadowRoot!.querySelector('[part="base"]')!.classList.contains('logo--mark-outline')).toBe(
      true,
    );
  });
});
