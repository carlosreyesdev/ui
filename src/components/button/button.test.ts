import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './button.js';
import type { CrButton } from './button.js';

describe('cr-button', () => {
  afterEach(cleanup);

  it('dispatches a composed cr-click event on click', async () => {
    const el = await mount<CrButton>('<cr-button>Save</cr-button>');
    const handler = vi.fn();
    el.addEventListener('cr-click', handler);

    el.shadowRoot!.querySelector('button')!.click();

    expect(handler).toHaveBeenCalledTimes(1);
    const event = handler.mock.calls[0][0] as CustomEvent;
    expect(event.bubbles).toBe(true);
    expect(event.composed).toBe(true);
  });

  it('does not dispatch cr-click when disabled or loading', async () => {
    const disabledEl = await mount<CrButton>('<cr-button disabled>Save</cr-button>');
    const loadingEl = await mount<CrButton>('<cr-button loading>Save</cr-button>');
    const handler = vi.fn();

    disabledEl.addEventListener('cr-click', handler);
    loadingEl.addEventListener('cr-click', handler);

    disabledEl.shadowRoot!.querySelector('button')!.click();
    loadingEl.shadowRoot!.querySelector('button')!.click();

    expect(handler).not.toHaveBeenCalled();
    expect(loadingEl.shadowRoot!.querySelector('button')!.getAttribute('aria-busy')).toBe('true');
  });

  it('renders an anchor with safe rel when href and target=_blank are set', async () => {
    const el = await mount<CrButton>(
      '<cr-button href="https://carlosreyes.me" target="_blank">Website</cr-button>',
    );
    const anchor = el.shadowRoot!.querySelector('a');
    expect(anchor).not.toBeNull();
    expect(anchor!.getAttribute('href')).toBe('https://carlosreyes.me');
    expect(anchor!.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('falls back to a disabled button instead of an anchor when href and disabled are both set', async () => {
    const el = await mount<CrButton>(
      '<cr-button href="https://carlosreyes.me" disabled>Website</cr-button>',
    );
    expect(el.shadowRoot!.querySelector('a')).toBeNull();
    const button = el.shadowRoot!.querySelector('button');
    expect(button).not.toBeNull();
    expect(button!.disabled).toBe(true);
  });
});
