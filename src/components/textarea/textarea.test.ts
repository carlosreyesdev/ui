import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './textarea.js';
import type { CrTextarea } from './textarea.js';

describe('cr-textarea', () => {
  afterEach(cleanup);

  it('wires label, error, and character counter properly', async () => {
    const el = await mount<CrTextarea>(
      '<cr-textarea label="Bio" value="Hello" maxlength="100" error="Required"></cr-textarea>',
    );
    const label = el.shadowRoot!.querySelector('label')!;
    const textarea = el.shadowRoot!.querySelector('textarea')!;
    const error = el.shadowRoot!.querySelector('[role="alert"]')!;

    expect(label.getAttribute('for')).toBe(textarea.id);
    expect(textarea.getAttribute('aria-invalid')).toBe('true');
    expect(textarea.getAttribute('aria-describedby')).toBe(error.id);
    expect(el.shadowRoot!.querySelector('.counter')!.textContent).toBe('5/100');
  });

  it('emits composed cr-input and cr-change events', async () => {
    const el = await mount<CrTextarea>('<cr-textarea></cr-textarea>');
    const inputHandler = vi.fn();
    const changeHandler = vi.fn();
    el.addEventListener('cr-input', inputHandler);
    el.addEventListener('cr-change', changeHandler);

    const native = el.shadowRoot!.querySelector('textarea')!;
    native.value = 'Updated text';
    native.dispatchEvent(new Event('input', { bubbles: true }));
    native.dispatchEvent(new Event('change', { bubbles: true }));

    expect(el.value).toBe('Updated text');
    expect((inputHandler.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: 'Updated text' });
    expect((inputHandler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
    expect((changeHandler.mock.calls[0][0] as CustomEvent).detail).toEqual({
      value: 'Updated text',
    });
  });

  it('delegates focus to the internal textarea', async () => {
    const el = await mount<CrTextarea>('<cr-textarea label="Notes"></cr-textarea>');
    el.focus();
    expect(document.activeElement).toBe(el);
    expect(el.shadowRoot!.activeElement).toBe(el.shadowRoot!.querySelector('textarea'));
  });
});
