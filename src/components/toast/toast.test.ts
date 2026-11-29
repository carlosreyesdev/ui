import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import { toast } from './toast.js';
import type { CrToast, CrToaster } from './toast.js';

describe('cr-toast', () => {
  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it('auto-dismisses after duration and emits composed cr-close', async () => {
    vi.useFakeTimers();
    const el = await mount<CrToast>('<cr-toast open duration="1500" variant="success">Saved</cr-toast>');
    const handler = vi.fn();
    el.addEventListener('cr-close', handler);

    expect(el.shadowRoot!.querySelector('[role="status"]')).not.toBeNull();

    vi.advanceTimersByTime(1500);
    await el.updateComplete;

    expect(el.open).toBe(false);
    expect(handler).toHaveBeenCalledTimes(1);
    expect((handler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
  });

  it('uses assertive alert role for danger variant', async () => {
    const el = await mount<CrToast>('<cr-toast open duration="0" variant="danger">Error</cr-toast>');
    const base = el.shadowRoot!.querySelector('[part="base"]')!;
    expect(base.getAttribute('role')).toBe('alert');
    expect(base.getAttribute('aria-live')).toBe('assertive');
  });
});

describe('cr-toaster', () => {
  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it('defaults to bottom-right placement and max 3', async () => {
    const toaster = await mount<CrToaster>('<cr-toaster></cr-toaster>');
    const base = toaster.shadowRoot!.querySelector('[part="base"]')!;

    expect(toaster.placement).toBe('bottom-right');
    expect(toaster.max).toBe(3);
    expect(base.classList.contains('toaster--bottom-right')).toBe(true);
    expect(base.getAttribute('role')).toBe('region');
  });

  it('updates placement modifier class when placement changes', async () => {
    const toaster = await mount<CrToaster>('<cr-toaster placement="top-center"></cr-toaster>');
    const base = toaster.shadowRoot!.querySelector('[part="base"]')!;

    expect(base.classList.contains('toaster--top-center')).toBe(true);

    toaster.placement = 'top-right';
    await toaster.updateComplete;

    expect(base.classList.contains('toaster--top-right')).toBe(true);
    expect(toaster.getAttribute('placement')).toBe('top-right');
  });

  it('renders notified toasts with configured options and evicts oldest (FIFO) past max', async () => {
    const toaster = await mount<CrToaster>('<cr-toaster max="3"></cr-toaster>');

    toaster.notify({ message: 'First', variant: 'info', duration: 0 });
    toaster.notify({ message: 'Second', variant: 'success', duration: 0, dismissible: false });
    toaster.notify({ message: 'Third', variant: 'warning', duration: 0 });
    toaster.notify({ message: 'Fourth', variant: 'danger', duration: 0 });
    await toaster.updateComplete;

    const toasts = Array.from(toaster.shadowRoot!.querySelectorAll<CrToast>('cr-toast'));
    expect(toasts).toHaveLength(3);
    expect(toasts.map((t) => t.textContent?.trim())).toEqual(['Second', 'Third', 'Fourth']);
    expect(toasts[0].variant).toBe('success');
    expect(toasts[0].dismissible).toBe(false);
    expect(toasts[2].variant).toBe('danger');
  });

  it('trims oldest toasts when max is lowered dynamically', async () => {
    const toaster = await mount<CrToaster>('<cr-toaster max="4"></cr-toaster>');
    toaster.notify({ message: 'One', duration: 0 });
    toaster.notify({ message: 'Two', duration: 0 });
    toaster.notify({ message: 'Three', duration: 0 });
    await toaster.updateComplete;

    toaster.max = 2;
    await toaster.updateComplete;

    const toasts = Array.from(toaster.shadowRoot!.querySelectorAll<CrToast>('cr-toast'));
    expect(toasts.map((t) => t.textContent?.trim())).toEqual(['Two', 'Three']);
  });

  it('removes toast on auto-dismiss and preserves sibling timers', async () => {
    vi.useFakeTimers();
    const toaster = await mount<CrToaster>('<cr-toaster></cr-toaster>');

    toaster.notify({ message: 'Short', duration: 1000 });
    await toaster.updateComplete;

    vi.advanceTimersByTime(500);
    toaster.notify({ message: 'Long', duration: 2000 });
    await toaster.updateComplete;

    vi.advanceTimersByTime(500);
    await toaster.updateComplete;

    const remaining = Array.from(toaster.shadowRoot!.querySelectorAll<CrToast>('cr-toast'));
    expect(remaining.map((t) => t.textContent?.trim())).toEqual(['Long']);

    vi.advanceTimersByTime(1500);
    await toaster.updateComplete;

    expect(toaster.shadowRoot!.querySelectorAll('cr-toast')).toHaveLength(0);
  });

  it('removes toast when manually closed, dismissed by id, or cleared', async () => {
    const toaster = await mount<CrToaster>('<cr-toaster></cr-toaster>');
    const firstId = toaster.notify({ message: 'First', duration: 0 });
    toaster.notify({ message: 'Second', duration: 0 });
    toaster.notify({ message: 'Third', duration: 0 });
    await toaster.updateComplete;

    const toasts = Array.from(toaster.shadowRoot!.querySelectorAll<CrToast>('cr-toast'));
    await toasts[1].updateComplete;
    const closeBtn = toasts[1].shadowRoot!.querySelector<HTMLButtonElement>('[part="close"]')!;
    closeBtn.click();
    await toaster.updateComplete;

    expect(
      Array.from(toaster.shadowRoot!.querySelectorAll<CrToast>('cr-toast')).map((t) =>
        t.textContent?.trim(),
      ),
    ).toEqual(['First', 'Third']);

    toaster.dismiss(firstId);
    await toaster.updateComplete;
    expect(
      Array.from(toaster.shadowRoot!.querySelectorAll<CrToast>('cr-toast')).map((t) =>
        t.textContent?.trim(),
      ),
    ).toEqual(['Third']);

    toaster.clear();
    await toaster.updateComplete;
    expect(toaster.shadowRoot!.querySelectorAll('cr-toast')).toHaveLength(0);
  });
});

describe('toast() helper', () => {
  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it('dispatches to an existing mounted cr-toaster without creating a duplicate', async () => {
    const existing = await mount<CrToaster>('<cr-toaster placement="top-right" max="2"></cr-toaster>');

    toast('Saved draft', { variant: 'success', duration: 0 });
    await existing.updateComplete;

    expect(document.querySelectorAll('cr-toaster')).toHaveLength(1);
    const rendered = existing.shadowRoot!.querySelector<CrToast>('cr-toast');
    expect(rendered).not.toBeNull();
    expect(rendered!.variant).toBe('success');
    expect(rendered!.textContent?.trim()).toBe('Saved draft');
  });

  it('creates and reuses a default cr-toaster when none is mounted', async () => {
    expect(document.querySelector('cr-toaster')).toBeNull();

    const id1 = toast('Connected', { variant: 'info', duration: 0 });
    const id2 = toast('Synced', { variant: 'success', duration: 0, dismissible: false });

    const toasters = document.querySelectorAll<CrToaster>('cr-toaster');
    expect(toasters).toHaveLength(1);
    expect(id1).not.toBe('');
    expect(id2).not.toBe(id1);

    await toasters[0].updateComplete;
    const rendered = Array.from(toasters[0].shadowRoot!.querySelectorAll<CrToast>('cr-toast'));
    expect(rendered.map((t) => t.textContent?.trim())).toEqual(['Connected', 'Synced']);
    expect(rendered[1].dismissible).toBe(false);
  });
});
