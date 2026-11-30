import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './code-block.js';
import type { CrCodeBlock } from './code-block.js';

describe('cr-code-block', () => {
  afterEach(cleanup);

  it('renders slotted <pre><code> with synced zero-padded line numbers and copies plain text', async () => {
    const el = await mount<CrCodeBlock>(`
      <cr-code-block language="ts" filename="app.ts">
        <pre><code>const a = 1;\nconst b = 2;\nconsole.log(a + b);</code></pre>
      </cr-code-block>
    `);
    await el.updateComplete;

    const nums = Array.from(el.shadowRoot!.querySelectorAll('.gutter .line-num')).map(
      (n) => n.textContent,
    );
    expect(nums).toEqual(['01', '02', '03']);

    const handler = vi.fn();
    el.addEventListener('cr-copy', handler);

    const btn = el.shadowRoot!.querySelector<HTMLButtonElement>('[part="copy"]')!;
    btn.click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;

    expect(handler).toHaveBeenCalledTimes(1);
    const event = handler.mock.calls[0][0] as CustomEvent<{ code: string }>;
    expect(event.detail).toEqual({ code: 'const a = 1;\nconst b = 2;\nconsole.log(a + b);' });
    expect(event.composed).toBe(true);
    expect(btn.textContent?.trim()).toBe('Copied');
  });

  it('preserves syntax-highlighted token spans and copies clean text (Shiki-style)', async () => {
    const el = await mount<CrCodeBlock>(`
      <cr-code-block language="ts">
        <pre class="shiki" style="background-color:#24292e"><code><span class="line"><span style="color:#33dfbd">const</span> x = 42;</span>\n<span class="line"><span style="color:#a491f5">export</span> { x };</span>\n</code></pre>
      </cr-code-block>
    `);
    await el.updateComplete;

    const nums = Array.from(el.shadowRoot!.querySelectorAll('.gutter .line-num')).map(
      (n) => n.textContent,
    );
    expect(nums).toEqual(['01', '02']);

    const handler = vi.fn();
    el.addEventListener('cr-copy', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('[part="copy"]')!.click();
    await new Promise((r) => setTimeout(r, 0));

    expect((handler.mock.calls[0][0] as CustomEvent).detail).toEqual({
      code: 'const x = 42;\nexport { x };',
    });
  });

  it('supports newline-less .line spans emitted by highlighters', async () => {
    const el = await mount<CrCodeBlock>(`
      <cr-code-block language="ts">
        <pre><code><span class="line">line one</span><span class="line">line two</span></code></pre>
      </cr-code-block>
    `);
    await el.updateComplete;

    const nums = Array.from(el.shadowRoot!.querySelectorAll('.gutter .line-num')).map(
      (n) => n.textContent,
    );
    expect(nums).toEqual(['01', '02']);

    const handler = vi.fn();
    el.addEventListener('cr-copy', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('[part="copy"]')!.click();
    await new Promise((r) => setTimeout(r, 0));

    expect((handler.mock.calls[0][0] as CustomEvent).detail).toEqual({
      code: 'line one\nline two',
    });
  });

  it('supports plain text directly in the default slot', async () => {
    const el = await mount<CrCodeBlock>(
      `<cr-code-block language="bash">pnpm add @carlosreyesdev/ui</cr-code-block>`,
    );
    await el.updateComplete;

    const nums = Array.from(el.shadowRoot!.querySelectorAll('.gutter .line-num')).map(
      (n) => n.textContent,
    );
    expect(nums).toEqual(['01']);

    const handler = vi.fn();
    el.addEventListener('cr-copy', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('[part="copy"]')!.click();
    await new Promise((r) => setTimeout(r, 0));

    expect((handler.mock.calls[0][0] as CustomEvent).detail).toEqual({
      code: 'pnpm add @carlosreyesdev/ui',
    });
  });

  it('updates gutter line numbers when slotted code text mutates dynamically', async () => {
    const el = await mount<CrCodeBlock>(`
      <cr-code-block language="ts">
        <pre><code>const a = 1;</code></pre>
      </cr-code-block>
    `);
    await el.updateComplete;

    expect(el.shadowRoot!.querySelectorAll('.gutter .line-num')).toHaveLength(1);

    el.querySelector('code')!.textContent = 'const a = 1;\nconst b = 2;\nconst c = 3;';
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;

    const nums = Array.from(el.shadowRoot!.querySelectorAll('.gutter .line-num')).map(
      (n) => n.textContent,
    );
    expect(nums).toEqual(['01', '02', '03']);
  });

  it('hides line numbers when lineNumbers is false', async () => {
    const el = await mount<CrCodeBlock>(`
      <cr-code-block language="bash">
        <pre><code>pnpm build</code></pre>
      </cr-code-block>
    `);
    el.lineNumbers = false;
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.gutter')).toBeNull();
  });

  it('keeps deprecated code property working as fallback when slot is empty', async () => {
    const el = await mount<CrCodeBlock>('<cr-code-block></cr-code-block>');
    el.code = 'const a = 1;\nconst b = 2;';
    await el.updateComplete;

    const nums = Array.from(el.shadowRoot!.querySelectorAll('.line-num')).map((n) => n.textContent);
    expect(nums).toEqual(['01', '02']);

    const handler = vi.fn();
    el.addEventListener('cr-copy', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('[part="copy"]')!.click();
    await new Promise((r) => setTimeout(r, 0));

    expect((handler.mock.calls[0][0] as CustomEvent).detail).toEqual({
      code: 'const a = 1;\nconst b = 2;',
    });
  });

  it('replaces an initial line-count SSR hint with the actual slotted line count once hydrated', async () => {
    const el = await mount<CrCodeBlock>(`
      <cr-code-block language="ts" line-count="5">
        <pre><code>const a = 1;\nconst b = 2;</code></pre>
      </cr-code-block>
    `);
    await el.updateComplete;

    const nums = Array.from(el.shadowRoot!.querySelectorAll('.gutter .line-num')).map(
      (n) => n.textContent,
    );
    expect(nums).toEqual(['01', '02']);
  });

  it('omits the gutter after hydration when no slotted content is provided', async () => {
    const el = await mount<CrCodeBlock>('<cr-code-block language="ts"></cr-code-block>');
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.gutter')).toBeNull();
  });
});
