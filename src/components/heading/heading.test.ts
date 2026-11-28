import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './heading.js';
import type { CrHeading } from './heading.js';

describe('cr-heading', () => {
  afterEach(cleanup);

  it('renders the matching semantic heading tag for level', async () => {
    const el = await mount<CrHeading>('<cr-heading level="1">Title</cr-heading>');
    const h1 = el.shadowRoot!.querySelector('h1[part="base"]');
    expect(h1).not.toBeNull();
    expect(h1!.classList.contains('heading--4xl')).toBe(true);
  });

  it('allows overriding visual size independently of semantic level', async () => {
    const el = await mount<CrHeading>(
      '<cr-heading level="3" size="lg" tone="accent" truncate>Section</cr-heading>',
    );
    const h3 = el.shadowRoot!.querySelector('h3[part="base"]')!;
    expect(h3.classList.contains('heading--lg')).toBe(true);
    expect(h3.classList.contains('heading--accent')).toBe(true);
    expect(h3.classList.contains('heading--truncate')).toBe(true);
  });

  it('supports the 5xl display size preset', async () => {
    const el = await mount<CrHeading>('<cr-heading level="1" size="5xl">Hero</cr-heading>');
    const h1 = el.shadowRoot!.querySelector('h1[part="base"]')!;
    expect(h1.classList.contains('heading--5xl')).toBe(true);
  });
});
