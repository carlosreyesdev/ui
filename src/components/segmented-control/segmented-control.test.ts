import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './segmented-control.js';
import type { CrSegmentedControl } from './segmented-control.js';

describe('cr-segmented-control', () => {
  afterEach(cleanup);

  it('selects an option on click and emits cr-change', async () => {
    const el = await mount<CrSegmentedControl>('<cr-segmented-control></cr-segmented-control>');
    el.options = [
      { value: '7d', label: '7d' },
      { value: '30d', label: '30d' },
      { value: '90d', label: '90d' },
    ];
    el.value = '7d';
    await el.updateComplete;

    const onChange = vi.fn();
    el.addEventListener('cr-change', onChange);

    const buttons = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('button[role="radio"]');
    expect(buttons[0].getAttribute('aria-checked')).toBe('true');

    buttons[1].click();
    await el.updateComplete;

    expect(el.value).toBe('30d');
    expect(buttons[1].getAttribute('aria-checked')).toBe('true');
    expect(onChange.mock.calls[0][0].detail).toEqual({ value: '30d' });
  });

  it('supports arrow-key navigation across enabled options', async () => {
    const el = await mount<CrSegmentedControl>('<cr-segmented-control></cr-segmented-control>');
    el.options = [
      { value: 'list', label: 'List' },
      { value: 'board', label: 'Board' },
    ];
    el.value = 'list';
    await el.updateComplete;

    const group = el.shadowRoot!.querySelector<HTMLElement>('[role="radiogroup"]')!;
    group.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await el.updateComplete;

    expect(el.value).toBe('board');
  });

  it('delegates focus to the active segment button', async () => {
    const el = await mount<CrSegmentedControl>('<cr-segmented-control></cr-segmented-control>');
    el.options = [
      { value: 'list', label: 'List' },
      { value: 'board', label: 'Board' },
    ];
    el.value = 'board';
    await el.updateComplete;

    const buttons = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('button[role="radio"]');
    el.focus();
    expect(document.activeElement).toBe(el);
    expect(el.shadowRoot!.activeElement).toBe(buttons[1]);
  });
});
