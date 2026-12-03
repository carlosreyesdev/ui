import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './input.js';
import type { CrInput } from './input.js';

describe('cr-input', () => {
  afterEach(cleanup);

  it('wires label, hint, and error via accessible attributes', async () => {
    const el = await mount<CrInput>(
      '<cr-input label="Email" hint="Work email" error="Invalid email"></cr-input>',
    );
    const label = el.shadowRoot!.querySelector('label')!;
    const input = el.shadowRoot!.querySelector('input')!;
    const error = el.shadowRoot!.querySelector('[role="alert"]')!;

    expect(label.getAttribute('for')).toBe(input.id);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe(error.id);
    expect(el.shadowRoot!.querySelector('.hint')).toBeNull();
  });

  it('emits composed cr-input and cr-change events with updated value', async () => {
    const el = await mount<CrInput>('<cr-input></cr-input>');
    const inputHandler = vi.fn();
    const changeHandler = vi.fn();
    el.addEventListener('cr-input', inputHandler);
    el.addEventListener('cr-change', changeHandler);

    const native = el.shadowRoot!.querySelector('input')!;
    native.value = 'carlos';
    native.dispatchEvent(new Event('input', { bubbles: true }));
    native.dispatchEvent(new Event('change', { bubbles: true }));

    expect(el.value).toBe('carlos');
    expect((inputHandler.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: 'carlos' });
    expect((inputHandler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
    expect((changeHandler.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: 'carlos' });
  });

  it('clears value and emits cr-clear + cr-input when clear button is clicked', async () => {
    const el = await mount<CrInput>('<cr-input value="hello" clearable></cr-input>');
    const clearHandler = vi.fn();
    const inputHandler = vi.fn();
    el.addEventListener('cr-clear', clearHandler);
    el.addEventListener('cr-input', inputHandler);

    el.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label="Clear input"]')!.click();
    await el.updateComplete;

    expect(el.value).toBe('');
    expect(clearHandler).toHaveBeenCalledTimes(1);
    expect((inputHandler.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: '' });
  });

  it('toggles password visibility between password and text', async () => {
    const el = await mount<CrInput>('<cr-input type="password" value="secret"></cr-input>');
    const native = el.shadowRoot!.querySelector('input')!;
    const toggle = el.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label="Show password"]')!;

    expect(native.type).toBe('password');
    toggle.click();
    await el.updateComplete;
    expect(native.type).toBe('text');
  });

  it('forwards inputmode (attribute & inputMode property), enterkeyhint, and autocomplete to native input', async () => {
    const el = await mount<CrInput>(
      '<cr-input label="Amount" enterkeyhint="done" autocomplete="transaction-amount"></cr-input>',
    );
    const native = el.shadowRoot!.querySelector('input')!;

    expect(native.getAttribute('enterkeyhint')).toBe('done');
    expect(native.getAttribute('autocomplete')).toBe('transaction-amount');
    expect(native.hasAttribute('inputmode')).toBe(false);

    // Attribute path
    el.setAttribute('inputmode', 'decimal');
    await el.updateComplete;
    expect(el.inputMode).toBe('decimal');
    expect(native.getAttribute('inputmode')).toBe('decimal');

    // Property path (used by React 19 JSX inputMode="numeric")
    el.inputMode = 'numeric';
    await el.updateComplete;
    expect(el.getAttribute('inputmode')).toBe('numeric');
    expect(native.getAttribute('inputmode')).toBe('numeric');

    el.enterKeyHint = 'search';
    await el.updateComplete;
    expect(el.getAttribute('enterkeyhint')).toBe('search');
    expect(native.getAttribute('enterkeyhint')).toBe('search');

    // Clearing removes the attribute cleanly
    el.inputMode = '';
    await el.updateComplete;
    expect(el.hasAttribute('inputmode')).toBe(false);
    expect(native.hasAttribute('inputmode')).toBe(false);
  });

  it('supports custom clear-label, show-password-label, and hide-password-label', async () => {
    const el = await mount<CrInput>(
      '<cr-input type="password" value="secret" clearable clear-label="Borrar" show-password-label="Mostrar contraseña" hide-password-label="Ocultar contraseña"></cr-input>',
    );

    expect(el.shadowRoot!.querySelector('[aria-label="Borrar"]')).not.toBeNull();
    const toggle = el.shadowRoot!.querySelector<HTMLButtonElement>(
      '[aria-label="Mostrar contraseña"]',
    )!;
    expect(toggle).not.toBeNull();

    toggle.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[aria-label="Ocultar contraseña"]')).not.toBeNull();
  });

  it('delegates focus to the internal native input', async () => {
    const el = await mount<CrInput>('<cr-input label="Email"></cr-input>');
    const native = el.shadowRoot!.querySelector('input')!;

    el.focus();
    expect(document.activeElement).toBe(el);
    expect(el.shadowRoot!.activeElement).toBe(native);
  });
});
