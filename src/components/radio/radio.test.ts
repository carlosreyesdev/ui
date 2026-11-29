import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './radio.js';
import type { CrRadio, CrRadioGroup } from './radio.js';

describe('cr-radio-group', () => {
  afterEach(cleanup);

  it('syncs checked state and emits composed cr-change on selection', async () => {
    const group = await mount<CrRadioGroup>(`
      <cr-radio-group label="Manager" value="pnpm">
        <cr-radio value="pnpm">pnpm</cr-radio>
        <cr-radio value="npm">npm</cr-radio>
      </cr-radio-group>
    `);
    const handler = vi.fn();
    group.addEventListener('cr-change', handler);

    const radios = group.querySelectorAll<CrRadio>('cr-radio');
    expect(radios[0].checked).toBe(true);
    expect(radios[1].checked).toBe(false);

    radios[1].shadowRoot!.querySelector<HTMLElement>('[role="radio"]')!.click();
    await group.updateComplete;

    expect(group.value).toBe('npm');
    expect(radios[0].checked).toBe(false);
    expect(radios[1].checked).toBe(true);
    expect(handler).toHaveBeenCalledTimes(1);
    const event = handler.mock.calls[0][0] as CustomEvent;
    expect(event.detail).toEqual({ value: 'npm' });
    expect(event.composed).toBe(true);
  });

  it('supports arrow-key navigation skipping disabled options', async () => {
    const group = await mount<CrRadioGroup>(`
      <cr-radio-group value="a">
        <cr-radio value="a">A</cr-radio>
        <cr-radio value="b" disabled>B</cr-radio>
        <cr-radio value="c">C</cr-radio>
      </cr-radio-group>
    `);

    group.shadowRoot!
      .querySelector('fieldset')!
      .dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await group.updateComplete;

    expect(group.value).toBe('c');
  });

  it('shows the radio label part only when slot content is provided', async () => {
    const group = await mount<CrRadioGroup>(`
      <cr-radio-group value="a">
        <cr-radio value="a">Option A</cr-radio>
        <cr-radio value="b" aria-label="Option B"></cr-radio>
      </cr-radio-group>
    `);

    const radios = group.querySelectorAll<CrRadio>('cr-radio');
    expect(radios[0].shadowRoot!.querySelector('[part="label"]')!.hasAttribute('hidden')).toBe(
      false,
    );
    expect(radios[1].shadowRoot!.querySelector('[part="label"]')!.hasAttribute('hidden')).toBe(
      true,
    );
  });
});
