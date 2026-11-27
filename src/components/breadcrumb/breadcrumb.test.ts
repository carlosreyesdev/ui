import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './breadcrumb.js';
import type { CrBreadcrumb, CrBreadcrumbItem } from './breadcrumb.js';

describe('cr-breadcrumb', () => {
  afterEach(cleanup);

  it('marks the last item as current and omits its trailing separator', async () => {
    const el = await mount<CrBreadcrumb>(`
      <cr-breadcrumb>
        <cr-breadcrumb-item href="/">Home</cr-breadcrumb-item>
        <cr-breadcrumb-item href="/components">Components</cr-breadcrumb-item>
        <cr-breadcrumb-item>Breadcrumb</cr-breadcrumb-item>
      </cr-breadcrumb>
    `);

    const items = Array.from(el.querySelectorAll<CrBreadcrumbItem>('cr-breadcrumb-item'));
    await Promise.all(items.map((i) => i.updateComplete));

    expect(items[0].shadowRoot!.querySelector('a')).not.toBeNull();
    expect(items[0].shadowRoot!.querySelector('[part="separator"]')).not.toBeNull();

    const lastLink = items[2].shadowRoot!.querySelector('[part="link"]')!;
    expect(lastLink.getAttribute('aria-current')).toBe('page');
    expect(items[2].shadowRoot!.querySelector('[part="separator"]')).toBeNull();
  });

  it('propagates custom separator to all non-last items', async () => {
    const el = await mount<CrBreadcrumb>(`
      <cr-breadcrumb separator=">">
        <cr-breadcrumb-item href="/">Docs</cr-breadcrumb-item>
        <cr-breadcrumb-item>Tokens</cr-breadcrumb-item>
      </cr-breadcrumb>
    `);

    const first = el.querySelector<CrBreadcrumbItem>('cr-breadcrumb-item')!;
    await first.updateComplete;

    expect(first.shadowRoot!.querySelector('[part="separator"]')!.textContent).toBe('>');
  });
});
