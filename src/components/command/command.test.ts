import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './command.js';
import type { CrCommand } from './command.js';

describe('cr-command', () => {
  afterEach(cleanup);

  it('filters commands by query and selects active command with Enter', async () => {
    const el = await mount<CrCommand>('<cr-command open></cr-command>');
    el.items = [
      { id: 'theme', label: 'Toggle theme', group: 'Preferences' },
      { id: 'docs', label: 'Open documentation', group: 'Navigation' },
    ];
    await el.updateComplete;

    const onSelect = vi.fn();
    el.addEventListener('cr-select', onSelect);

    const input = el.shadowRoot!.querySelector<HTMLInputElement>('[part="input"]')!;
    input.value = 'doc';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await el.updateComplete;

    const options = el.shadowRoot!.querySelectorAll('[part="item"]');
    expect(options.length).toBe(1);
    expect(options[0].textContent).toContain('Open documentation');

    el.shadowRoot!.querySelector('dialog')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }),
    );
    await el.updateComplete;

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0][0].detail.item.id).toBe('docs');
    expect(el.open).toBe(false);
  });

  it('toggles open state via Ctrl+K when shortcut is enabled', async () => {
    const el = await mount<CrCommand>('<cr-command></cr-command>');
    expect(el.open).toBe(false);

    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }),
    );
    await el.updateComplete;

    expect(el.open).toBe(true);
  });
});
