import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import '../button/button.js';
import { confirm } from './dialog.js';
import type { CrButton } from '../button/button.js';
import type { CrDialog } from './dialog.js';

describe('cr-dialog', () => {
  afterEach(() => {
    document.documentElement.style.overflow = '';
    cleanup();
  });

  it('opens and closes programmatically and emits composed cr-open and cr-close', async () => {
    const el = await mount<CrDialog>('<cr-dialog heading="Confirm">Body</cr-dialog>');
    const openHandler = vi.fn();
    const closeHandler = vi.fn();
    el.addEventListener('cr-open', openHandler);
    el.addEventListener('cr-close', closeHandler);

    el.show();
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(document.documentElement.style.overflow).toBe('hidden');
    expect(openHandler).toHaveBeenCalledTimes(1);
    expect((openHandler.mock.calls[0][0] as CustomEvent).composed).toBe(true);

    el.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label="Close dialog"]')!.click();
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(document.documentElement.style.overflow).toBe('');
    expect(closeHandler).toHaveBeenCalledTimes(1);
    expect((closeHandler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
  });

  it('closes on native cancel event (Escape key)', async () => {
    const el = await mount<CrDialog>('<cr-dialog open heading="Confirm">Body</cr-dialog>');
    const closeHandler = vi.fn();
    el.addEventListener('cr-close', closeHandler);

    el.shadowRoot!.querySelector('dialog')!.dispatchEvent(new Event('cancel', { cancelable: true }));
    await el.updateComplete;

    expect(el.open).toBe(false);
    expect(closeHandler).toHaveBeenCalledTimes(1);
  });

  it('confirm() helper resolves true on confirm and cleans up the dialog', async () => {
    const promise = confirm({
      heading: 'Delete project',
      message: 'This action cannot be undone.',
      confirmLabel: 'Delete',
      variant: 'danger',
    });

    const dialog = document.querySelector<CrDialog>('cr-dialog')!;
    expect(dialog).not.toBeNull();
    await dialog.updateComplete;

    const confirmBtn = dialog.querySelector<HTMLButtonElement>(
      'button[data-cr-confirm-action="confirm"]',
    )!;
    expect(confirmBtn.textContent).toBe('Delete');
    expect(confirmBtn.getAttribute('data-variant')).toBe('danger');

    confirmBtn.click();
    const result = await promise;

    expect(result).toBe(true);
    expect(document.querySelector('cr-dialog')).toBeNull();
    expect(document.documentElement.style.overflow).toBe('');
  });

  it('confirm() helper resolves false on cancel or Escape dismissal', async () => {
    const p1 = confirm({ message: 'Discard draft?' });
    const d1 = document.querySelector<CrDialog>('cr-dialog')!;
    await d1.updateComplete;
    d1.querySelector<HTMLButtonElement>('button[data-cr-confirm-action="cancel"]')!.click();
    expect(await p1).toBe(false);
    expect(document.querySelector('cr-dialog')).toBeNull();

    const p2 = confirm({ message: 'Discard draft?' });
    const d2 = document.querySelector<CrDialog>('cr-dialog')!;
    await d2.updateComplete;
    d2.shadowRoot!.querySelector('dialog')!.dispatchEvent(new Event('cancel', { cancelable: true }));
    expect(await p2).toBe(false);
    expect(document.querySelector('cr-dialog')).toBeNull();
  });

  it('supports custom close-label and restores focus to a cr-button trigger on close', async () => {
    const trigger = await mount<CrButton>('<cr-button>Open</cr-button>');
    trigger.focus();

    const el = await mount<CrDialog>(
      '<cr-dialog heading="Confirmar" close-label="Cerrar diálogo">Contenido</cr-dialog>',
    );
    const closeBtn = el.shadowRoot!.querySelector<HTMLButtonElement>('.close')!;
    expect(closeBtn.getAttribute('aria-label')).toBe('Cerrar diálogo');

    el.show();
    await el.updateComplete;
    closeBtn.click();
    await el.updateComplete;

    expect(el.open).toBe(false);
    expect(document.activeElement).toBe(trigger);
    expect(trigger.shadowRoot!.activeElement).toBe(trigger.shadowRoot!.querySelector('button'));
  });
});
