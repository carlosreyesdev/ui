import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './accordion.js';
import type { CrAccordion, CrAccordionItem } from './accordion.js';

describe('cr-accordion', () => {
  afterEach(cleanup);

  it('collapses sibling items when multiple is false and emits composed cr-toggle', async () => {
    const el = await mount<CrAccordion>(`
      <cr-accordion>
        <cr-accordion-item heading="One" open>Body 1</cr-accordion-item>
        <cr-accordion-item heading="Two">Body 2</cr-accordion-item>
      </cr-accordion>
    `);

    const handler = vi.fn();
    el.addEventListener('cr-toggle', handler);

    const items = el.querySelectorAll<CrAccordionItem>('cr-accordion-item');
    items[1].shadowRoot!.querySelector<HTMLButtonElement>('[part="trigger"]')!.click();
    await el.updateComplete;

    expect(items[0].open).toBe(false);
    expect(items[1].open).toBe(true);
    expect(handler).toHaveBeenCalledTimes(1);
    expect((handler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
  });

  it('keeps sibling items open when multiple is true', async () => {
    const el = await mount<CrAccordion>(`
      <cr-accordion multiple>
        <cr-accordion-item heading="One" open>Body 1</cr-accordion-item>
        <cr-accordion-item heading="Two">Body 2</cr-accordion-item>
      </cr-accordion>
    `);

    const items = el.querySelectorAll<CrAccordionItem>('cr-accordion-item');
    items[1].shadowRoot!.querySelector<HTMLButtonElement>('[part="trigger"]')!.click();
    await el.updateComplete;

    expect(items[0].open).toBe(true);
    expect(items[1].open).toBe(true);
  });
});
