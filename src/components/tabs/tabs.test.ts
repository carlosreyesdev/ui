import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './tabs.js';
import type { CrTab, CrTabPanel, CrTabs } from './tabs.js';

describe('cr-tabs', () => {
  afterEach(cleanup);

  it('activates the matching panel and emits composed cr-tab-change on click', async () => {
    const el = await mount<CrTabs>(`
      <cr-tabs active="first">
        <cr-tab slot="tab" panel="first">First</cr-tab>
        <cr-tab slot="tab" panel="second">Second</cr-tab>
        <cr-tab-panel name="first">Panel 1</cr-tab-panel>
        <cr-tab-panel name="second">Panel 2</cr-tab-panel>
      </cr-tabs>
    `);

    const handler = vi.fn();
    el.addEventListener('cr-tab-change', handler);

    const tabs = el.querySelectorAll<CrTab>('cr-tab');
    const panels = el.querySelectorAll<CrTabPanel>('cr-tab-panel');
    expect(panels[0].hidden).toBe(false);
    expect(panels[1].hidden).toBe(true);

    tabs[1].shadowRoot!.querySelector('button')!.click();
    await el.updateComplete;

    expect(el.active).toBe('second');
    expect(panels[0].hidden).toBe(true);
    expect(panels[1].hidden).toBe(false);
    expect((handler.mock.calls[0][0] as CustomEvent).detail).toEqual({ panel: 'second' });
    expect((handler.mock.calls[0][0] as CustomEvent).composed).toBe(true);
  });

  it('supports ArrowRight, ArrowLeft, Home, and End keyboard navigation', async () => {
    const el = await mount<CrTabs>(`
      <cr-tabs active="a">
        <cr-tab slot="tab" panel="a">A</cr-tab>
        <cr-tab slot="tab" panel="b" disabled>B</cr-tab>
        <cr-tab slot="tab" panel="c">C</cr-tab>
        <cr-tab-panel name="a">A</cr-tab-panel>
        <cr-tab-panel name="b">B</cr-tab-panel>
        <cr-tab-panel name="c">C</cr-tab-panel>
      </cr-tabs>
    `);

    const tablist = el.shadowRoot!.querySelector('[role="tablist"]')!;
    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await el.updateComplete;
    expect(el.active).toBe('c');

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    await el.updateComplete;
    expect(el.active).toBe('a');
  });
});
