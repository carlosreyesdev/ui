import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './icon-button.js';
import type { CrIconButton } from './icon-button.js';

describe('cr-icon-button', () => {
  afterEach(cleanup);

  it('applies aria-label and title from label prop and emits composed cr-click', async () => {
    const el = await mount<CrIconButton>('<cr-icon-button label="Copy">+</cr-icon-button>');
    const button = el.shadowRoot!.querySelector('button')!;
    const handler = vi.fn();
    el.addEventListener('cr-click', handler);

    expect(button.getAttribute('aria-label')).toBe('Copy');
    expect(button.getAttribute('title')).toBe('Copy');

    button.click();
    expect(handler).toHaveBeenCalledTimes(1);
    expect((handler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
  });

  it('blocks cr-click when disabled', async () => {
    const el = await mount<CrIconButton>('<cr-icon-button label="Copy" disabled>+</cr-icon-button>');
    const handler = vi.fn();
    el.addEventListener('cr-click', handler);

    el.shadowRoot!.querySelector('button')!.click();
    expect(handler).not.toHaveBeenCalled();
  });

  it('delegates focus to the internal button', async () => {
    const el = await mount<CrIconButton>('<cr-icon-button label="Close">×</cr-icon-button>');
    el.focus();
    expect(document.activeElement).toBe(el);
    expect(el.shadowRoot!.activeElement).toBe(el.shadowRoot!.querySelector('button'));
  });
});
