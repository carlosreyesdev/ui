import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './select.js';
import type { CrSelect } from './select.js';

describe('cr-select', () => {
  afterEach(cleanup);

  it('renders options and emits composed cr-change with selected value', async () => {
    const el = await mount<CrSelect>('<cr-select label="Framework"></cr-select>');
    el.options = [
      { label: 'React', value: 'react' },
      { label: 'Astro', value: 'astro' },
    ];
    await el.updateComplete;

    const handler = vi.fn();
    el.addEventListener('cr-change', handler);

    const select = el.shadowRoot!.querySelector('select')!;
    select.value = 'astro';
    select.dispatchEvent(new Event('change', { bubbles: true }));

    expect(el.value).toBe('astro');
    expect(handler).toHaveBeenCalledTimes(1);
    const event = handler.mock.calls[0][0] as CustomEvent;
    expect(event.detail).toEqual({ value: 'astro' });
    expect(event.composed).toBe(true);
  });

  it('connects error message via aria-describedby and sets aria-invalid', async () => {
    const el = await mount<CrSelect>('<cr-select error="Required"></cr-select>');
    const select = el.shadowRoot!.querySelector('select')!;
    const error = el.shadowRoot!.querySelector('[role="alert"]')!;

    expect(select.getAttribute('aria-invalid')).toBe('true');
    expect(select.getAttribute('aria-describedby')).toBe(error.id);
  });

  it('delegates focus to the internal select element', async () => {
    const el = await mount<CrSelect>('<cr-select label="Region"></cr-select>');
    el.focus();
    expect(document.activeElement).toBe(el);
    expect(el.shadowRoot!.activeElement).toBe(el.shadowRoot!.querySelector('select'));
  });
});
