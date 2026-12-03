import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import '../button/button.js';
import './drawer.js';
import type { CrButton } from '../button/button.js';
import type { CrDrawer } from './drawer.js';

describe('cr-drawer', () => {
  afterEach(() => {
    document.documentElement.style.overflow = '';
    cleanup();
  });

  it('opens and closes on Escape key and emits composed cr-open and cr-close', async () => {
    const el = await mount<CrDrawer>('<cr-drawer heading="Filters">Content</cr-drawer>');
    const openHandler = vi.fn();
    const closeHandler = vi.fn();
    el.addEventListener('cr-open', openHandler);
    el.addEventListener('cr-close', closeHandler);

    el.show();
    await el.updateComplete;
    const panel = el.shadowRoot!.querySelector('[part="panel"]')!;
    expect(panel.tagName).toBe('DIV');
    expect(panel.hasAttribute('role')).toBe(false);
    expect(panel.hasAttribute('aria-modal')).toBe(false);
    expect(panel.hasAttribute('aria-labelledby')).toBe(false);
    expect(el.shadowRoot!.querySelector('[role="dialog"]')).toBeNull();
    expect(el.shadowRoot!.querySelector('dialog')?.open).toBe(true);
    expect(openHandler).toHaveBeenCalledTimes(1);

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(closeHandler).toHaveBeenCalledTimes(1);
    expect((closeHandler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
  });

  it('locks document scroll while open, restores focus on close, and closes on native cancel or backdrop click', async () => {
    const trigger = document.createElement('button');
    trigger.textContent = 'Open filters';
    document.body.appendChild(trigger);
    trigger.focus();

    const el = await mount<CrDrawer>('<cr-drawer heading="Filters">Content</cr-drawer>');
    el.show();
    await el.updateComplete;

    expect(document.documentElement.style.overflow).toBe('hidden');

    const dialog = el.shadowRoot!.querySelector('dialog')!;
    dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
    await el.updateComplete;

    expect(el.open).toBe(false);
    expect(document.documentElement.style.overflow).toBe('');
    expect(document.activeElement).toBe(trigger);

    // Backdrop click closes when closeOnBackdrop is true, ignored when false
    el.closeOnBackdrop = false;
    el.show();
    await el.updateComplete;
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await el.updateComplete;
    expect(el.open).toBe(true);

    el.closeOnBackdrop = true;
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await el.updateComplete;
    expect(el.open).toBe(false);
  });

  it('supports custom close-label and restores focus to a cr-button trigger on close', async () => {
    const trigger = await mount<CrButton>('<cr-button>Abrir filtros</cr-button>');
    trigger.focus();
    expect(document.activeElement).toBe(trigger);

    const el = await mount<CrDrawer>(
      '<cr-drawer heading="Filtros" close-label="Cerrar panel">Contenido</cr-drawer>',
    );
    const closeBtn = el.shadowRoot!.querySelector<HTMLButtonElement>('.close')!;
    expect(closeBtn.getAttribute('aria-label')).toBe('Cerrar panel');

    el.show();
    await el.updateComplete;
    closeBtn.click();
    await el.updateComplete;

    expect(el.open).toBe(false);
    expect(document.activeElement).toBe(trigger);
    expect(trigger.shadowRoot!.activeElement).toBe(trigger.shadowRoot!.querySelector('button'));
  });

  it('releases scroll lock when disconnected while open', async () => {
    const el = await mount<CrDrawer>('<cr-drawer open heading="Filters">Content</cr-drawer>');
    expect(document.documentElement.style.overflow).toBe('hidden');

    el.remove();
    expect(document.documentElement.style.overflow).toBe('');
  });
});
