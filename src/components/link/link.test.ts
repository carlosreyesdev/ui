import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './link.js';
import type { CrLink } from './link.js';

describe('cr-link', () => {
  afterEach(cleanup);

  it('adds target=_blank and rel=noopener noreferrer when external is true', async () => {
    const el = await mount<CrLink>('<cr-link href="https://carlosreyes.me" external>Site</cr-link>');
    const anchor = el.shadowRoot!.querySelector('a')!;

    expect(anchor.getAttribute('target')).toBe('_blank');
    expect(anchor.getAttribute('rel')).toBe('noopener noreferrer');
    expect(el.shadowRoot!.querySelector('.external-icon')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('omits target and rel for internal links', async () => {
    const el = await mount<CrLink>('<cr-link href="/docs">Docs</cr-link>');
    const anchor = el.shadowRoot!.querySelector('a')!;

    expect(anchor.getAttribute('target')).toBeNull();
    expect(anchor.getAttribute('rel')).toBeNull();
    expect(el.shadowRoot!.querySelector('.external-icon')).toBeNull();
  });

  it('delegates focus to the internal anchor', async () => {
    const el = await mount<CrLink>('<cr-link href="/docs">Docs</cr-link>');
    el.focus();
    expect(document.activeElement).toBe(el);
    expect(el.shadowRoot!.activeElement).toBe(el.shadowRoot!.querySelector('a'));
  });
});
