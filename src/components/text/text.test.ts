import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './text.js';
import type { CrText } from './text.js';

describe('cr-text', () => {
  afterEach(cleanup);

  it('renders paragraph by default with configured size, weight, and tone classes', async () => {
    const el = await mount<CrText>('<cr-text size="sm" weight="medium" tone="muted">Copy</cr-text>');
    const p = el.shadowRoot!.querySelector('p[part="base"]');
    expect(p).not.toBeNull();
    expect(p!.classList.contains('text--sm')).toBe(true);
    expect(p!.classList.contains('text--medium')).toBe(true);
    expect(p!.classList.contains('text--muted')).toBe(true);
  });

  it('supports rendering alternate tags and mono styling', async () => {
    const el = await mount<CrText>('<cr-text as="span" mono tone="accent">v1.2.0</cr-text>');
    const span = el.shadowRoot!.querySelector('span[part="base"]');
    expect(span).not.toBeNull();
    expect(span!.classList.contains('text--mono')).toBe(true);
    expect(span!.classList.contains('text--accent')).toBe(true);
  });

  it('applies reading measure class when measure prop is set', async () => {
    const el = await mount<CrText>('<cr-text measure="base">Long prose copy.</cr-text>');
    const p = el.shadowRoot!.querySelector('p[part="base"]')!;
    expect(p.classList.contains('text--measure-base')).toBe(true);
  });
});
