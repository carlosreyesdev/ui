import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './slider.js';
import type { CrSlider } from './slider.js';

describe('cr-slider', () => {
  afterEach(cleanup);

  it('renders label, value readout with unit, and range bounds', async () => {
    const el = await mount<CrSlider>(
      '<cr-slider label="Opacity" min="0" max="100" step="5" value="75" unit="%"></cr-slider>',
    );

    expect(el.shadowRoot!.querySelector('[part="label"]')!.textContent).toBe('Opacity');
    expect(el.shadowRoot!.querySelector('[part="value"]')!.textContent).toBe('75%');

    const input = el.shadowRoot!.querySelector<HTMLInputElement>('input[type="range"]')!;
    expect(input.min).toBe('0');
    expect(input.max).toBe('100');
    expect(input.step).toBe('5');
    expect(input.value).toBe('75');
  });

  it('emits cr-input and cr-change with numeric value', async () => {
    const el = await mount<CrSlider>('<cr-slider value="20"></cr-slider>');
    const onInput = vi.fn();
    const onChange = vi.fn();
    el.addEventListener('cr-input', onInput);
    el.addEventListener('cr-change', onChange);

    const input = el.shadowRoot!.querySelector<HTMLInputElement>('input[type="range"]')!;
    input.value = '60';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    await el.updateComplete;

    expect(el.value).toBe(60);
    expect(onInput.mock.calls[0][0].detail).toEqual({ value: 60 });
    expect(onChange.mock.calls[0][0].detail).toEqual({ value: 60 });
  });

  it('delegates focus to the internal range input', async () => {
    const el = await mount<CrSlider>('<cr-slider label="Volume"></cr-slider>');
    el.focus();
    expect(document.activeElement).toBe(el);
    expect(el.shadowRoot!.activeElement).toBe(el.shadowRoot!.querySelector('input[type="range"]'));
  });
});
