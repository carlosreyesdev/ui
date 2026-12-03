// @vitest-environment node
import { render } from '@lit-labs/ssr';
import { collectResult } from '@lit-labs/ssr/lib/render-result.js';
import { html, type TemplateResult } from 'lit';
import { describe, expect, it } from 'vitest';
import { confirm, toast } from '../components/index.js';

async function renderToString(template: TemplateResult): Promise<string> {
  return collectResult(render(template));
}

function stripComments(markup: string): string {
  return markup.replace(/<!--[\s\S]*?-->/g, '');
}

const componentTemplates: Array<{ name: string; template: () => TemplateResult }> = [
  {
    name: 'cr-accordion + cr-accordion-item',
    template: () => html`
      <cr-accordion>
        <cr-accordion-item heading="Details" open>Body content</cr-accordion-item>
      </cr-accordion>
    `,
  },
  { name: 'cr-alert', template: () => html`<cr-alert variant="info">Notice</cr-alert>` },
  { name: 'cr-avatar', template: () => html`<cr-avatar name="Carlos Reyes"></cr-avatar>` },
  { name: 'cr-badge', template: () => html`<cr-badge variant="accent">Beta</cr-badge>` },
  {
    name: 'cr-breadcrumb + cr-breadcrumb-item',
    template: () => html`
      <cr-breadcrumb>
        <cr-breadcrumb-item href="/">Home</cr-breadcrumb-item>
        <cr-breadcrumb-item current>Docs</cr-breadcrumb-item>
      </cr-breadcrumb>
    `,
  },
  { name: 'cr-button', template: () => html`<cr-button variant="primary">Save</cr-button>` },
  {
    name: 'cr-card',
    template: () => html`<cr-card><span slot="header">Title</span>Body</cr-card>`,
  },
  { name: 'cr-checkbox', template: () => html`<cr-checkbox checked>Accept</cr-checkbox>` },
  { name: 'cr-code', template: () => html`<cr-code>pnpm build</cr-code>` },
  {
    name: 'cr-code-block',
    template: () => html`
      <cr-code-block language="ts">
        <pre><code>const x = 1;</code></pre>
      </cr-code-block>
    `,
  },
  {
    name: 'cr-command',
    template: () =>
      html`<cr-command .items=${[{ id: 'docs', label: 'Open docs' }]}></cr-command>`,
  },
  { name: 'cr-copy-button', template: () => html`<cr-copy-button value="hello"></cr-copy-button>` },
  { name: 'cr-dialog', template: () => html`<cr-dialog heading="Confirm">Sure?</cr-dialog>` },
  { name: 'cr-divider', template: () => html`<cr-divider>OR</cr-divider>` },
  { name: 'cr-drawer', template: () => html`<cr-drawer heading="Filters">Content</cr-drawer>` },
  {
    name: 'cr-dropdown + cr-menu-item',
    template: () => html`
      <cr-dropdown open>
        <button slot="trigger" type="button">Menu</button>
        <cr-menu-item value="edit">Edit</cr-menu-item>
      </cr-dropdown>
    `,
  },
  {
    name: 'cr-empty-state',
    template: () =>
      html`<cr-empty-state heading="Nothing yet" description="Create an item."></cr-empty-state>`,
  },
  {
    name: 'cr-file-upload',
    template: () => html`<cr-file-upload label="Upload files"></cr-file-upload>`,
  },
  { name: 'cr-heading', template: () => html`<cr-heading level="2">Section</cr-heading>` },
  {
    name: 'cr-icon-button',
    template: () => html`<cr-icon-button label="Close">×</cr-icon-button>`,
  },
  {
    name: 'cr-input',
    template: () => html`<cr-input label="Email" value="hi@carlosreyes.me"></cr-input>`,
  },
  { name: 'cr-kbd', template: () => html`<cr-kbd>⌘K</cr-kbd>` },
  { name: 'cr-link', template: () => html`<cr-link href="https://carlosreyes.me">Site</cr-link>` },
  { name: 'cr-logo', template: () => html`<cr-logo variant="mark"></cr-logo>` },
  {
    name: 'cr-pagination',
    template: () => html`<cr-pagination page="2" total-pages="5"></cr-pagination>`,
  },
  {
    name: 'cr-popover',
    template: () => html`
      <cr-popover open>
        <button slot="trigger" type="button">Info</button>
        Details
      </cr-popover>
    `,
  },
  { name: 'cr-progress', template: () => html`<cr-progress value="60"></cr-progress>` },
  {
    name: 'cr-radio-group + cr-radio',
    template: () => html`
      <cr-radio-group label="Plan" value="pro">
        <cr-radio value="free">Free</cr-radio>
        <cr-radio value="pro" checked>Pro</cr-radio>
      </cr-radio-group>
    `,
  },
  {
    name: 'cr-segmented-control',
    template: () =>
      html`<cr-segmented-control
        .options=${[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
        ]}
        value="day"
      ></cr-segmented-control>`,
  },
  {
    name: 'cr-select',
    template: () =>
      html`<cr-select
        label="Region"
        value="us"
        .options=${[{ label: 'US', value: 'us' }]}
      ></cr-select>`,
  },
  { name: 'cr-skeleton', template: () => html`<cr-skeleton width="120px"></cr-skeleton>` },
  {
    name: 'cr-slider',
    template: () => html`<cr-slider label="Volume" value="75" unit="%"></cr-slider>`,
  },
  { name: 'cr-spinner', template: () => html`<cr-spinner></cr-spinner>` },
  { name: 'cr-stat', template: () => html`<cr-stat label="Uptime" value="99.9%"></cr-stat>` },
  { name: 'cr-switch', template: () => html`<cr-switch checked>Dark mode</cr-switch>` },
  {
    name: 'cr-table',
    template: () =>
      html`<cr-table
        .columns=${[{ key: 'name', label: 'Name' }]}
        .rows=${[{ name: 'Production' }]}
      ></cr-table>`,
  },
  {
    name: 'cr-tabs + cr-tab + cr-tab-panel',
    template: () => html`
      <cr-tabs active="overview">
        <cr-tab slot="tab" panel="overview" active>Overview</cr-tab>
        <cr-tab-panel name="overview">Overview content</cr-tab-panel>
      </cr-tabs>
    `,
  },
  { name: 'cr-tag', template: () => html`<cr-tag removable>TypeScript</cr-tag>` },
  { name: 'cr-text', template: () => html`<cr-text>Paragraph body</cr-text>` },
  {
    name: 'cr-textarea',
    template: () => html`<cr-textarea label="Bio" value="Hello SSR"></cr-textarea>`,
  },
  {
    name: 'cr-toast + cr-toaster',
    template: () => html`<cr-toaster></cr-toaster><cr-toast open>Saved</cr-toast>`,
  },
  {
    name: 'cr-tooltip',
    template: () => html`<cr-tooltip content="Copy"><button type="button">Copy</button></cr-tooltip>`,
  },
];

describe('SSR & Declarative Shadow DOM', () => {
  it.each(componentTemplates)(
    'renders $name with Declarative Shadow DOM deterministically in Node',
    async ({ template }) => {
      const first = await renderToString(template());
      const second = await renderToString(template());

      expect(first).toContain('shadowrootmode="open"');
      expect(second).toBe(first);
    },
  );

  it('serializes initial form values as HTML attributes/content for SSR', async () => {
    const inputHtml = await renderToString(
      html`<cr-input label="Email" value="hi@carlosreyes.me"></cr-input>`,
    );
    expect(inputHtml).toContain('id="cr-input"');
    expect(inputHtml).toContain('value="hi@carlosreyes.me"');

    const textareaHtml = await renderToString(
      html`<cr-textarea label="Bio" value="Hello SSR" maxlength="100"></cr-textarea>`,
    );
    expect(textareaHtml).toContain('id="cr-textarea"');
    expect(stripComments(textareaHtml)).toContain('9/100');

    const sliderHtml = await renderToString(html`<cr-slider label="Opacity" value="75"></cr-slider>`);
    expect(sliderHtml).toContain('id="cr-slider"');
    expect(sliderHtml).toContain('value="75"');

    const checkboxHtml = await renderToString(html`<cr-checkbox checked>Accept</cr-checkbox>`);
    expect(checkboxHtml).toContain('checked');
  });

  it('keeps checkbox, switch, and radio labels visible in initial SSR markup', async () => {
    const checkboxHtml = await renderToString(html`<cr-checkbox>Accept terms</cr-checkbox>`);
    const switchHtml = await renderToString(html`<cr-switch>Enable alerts</cr-switch>`);
    const radioHtml = await renderToString(html`<cr-radio value="a">Option A</cr-radio>`);

    expect(checkboxHtml).not.toMatch(/part="label"[^>]*\bhidden\b/);
    expect(switchHtml).not.toMatch(/part="label"[^>]*\bhidden\b/);
    expect(switchHtml).toContain('id="switch-label"');
    expect(switchHtml).toContain('aria-labelledby="switch-label"');
    expect(radioHtml).not.toMatch(/part="label"[^>]*\bhidden\b/);
  });

  it('emits accessible SSR markup for popover, dropdown, drawer, alert live modes, input mobile hints, and delegatesFocus', async () => {
    const popoverHtml = await renderToString(html`
      <cr-popover><button slot="trigger">Info</button>Details</cr-popover>
    `);
    expect(popoverHtml).not.toMatch(/class="trigger"[^>]*aria-(?:haspopup|expanded)/);

    const dropdownHtml = await renderToString(html`
      <cr-dropdown><button slot="trigger">Menu</button><cr-menu-item value="a">A</cr-menu-item></cr-dropdown>
    `);
    expect(dropdownHtml).not.toMatch(/class="trigger"[^>]*aria-(?:haspopup|expanded)/);

    const drawerHtml = await renderToString(
      html`<cr-drawer heading="Filters" close-label="Cerrar">Body</cr-drawer>`,
    );
    expect(drawerHtml).toContain('<div part="panel"');
    expect(drawerHtml).not.toContain('role="dialog"');
    expect(drawerHtml).not.toContain('aria-modal="true"');
    expect(drawerHtml).toContain('aria-label="Cerrar"');

    const silentAlertHtml = await renderToString(
      html`<cr-alert variant="warning" live="off">Disclaimer</cr-alert>`,
    );
    expect(silentAlertHtml).not.toMatch(/part="base"[^>]*role=/);

    const mobileInputHtml = await renderToString(
      html`<cr-input label="Price" inputmode="decimal" enterkeyhint="done" autocomplete="off"></cr-input>`,
    );
    expect(mobileInputHtml).toContain('inputmode="decimal"');
    expect(mobileInputHtml).toContain('enterkeyhint="done"');
    expect(mobileInputHtml).toContain('autocomplete="off"');

    const buttonHtml = await renderToString(html`<cr-button>Save</cr-button>`);
    expect(buttonHtml).toContain('shadowrootdelegatesfocus');
  });

  it('hides the trailing breadcrumb separator via CSS for SSR', async () => {
    const breadcrumbHtml = await renderToString(
      html`<cr-breadcrumb-item>Current</cr-breadcrumb-item>`,
    );
    expect(breadcrumbHtml).toContain(':host(:last-of-type) .separator');
  });

  it('keeps slotted cr-code-block content visible in SSR, reserves gutter width, and supports line-count SSR hint', async () => {
    const slottedHtml = await renderToString(html`
      <cr-code-block language="ts" filename="app.ts">
        <pre><code>const x = 1;</code></pre>
      </cr-code-block>
    `);
    expect(slottedHtml).toContain('<slot');
    expect(slottedHtml).not.toContain('<slot hidden');
    expect(slottedHtml).toContain('<pre><code>const x = 1;</code></pre>');
    // Reserves the line-number gutter width in DSD so client hydration causes zero horizontal shift
    expect(slottedHtml).toContain('class="gutter"');
    expect(slottedHtml).toContain('min-width: 2.5rem');

    const noNumbersHtml = await renderToString(html`
      <cr-code-block language="ts" .lineNumbers=${false}>
        <pre><code>const x = 1;</code></pre>
      </cr-code-block>
    `);
    expect(noNumbersHtml).not.toContain('class="gutter"');

    const hintedHtml = await renderToString(html`
      <cr-code-block language="ts" line-count="3">
        <pre><code>const a = 1;
const b = 2;
const c = 3;</code></pre>
      </cr-code-block>
    `);
    const cleanHinted = stripComments(hintedHtml);
    expect(cleanHinted).toContain('<span class="line-num">01</span>');
    expect(cleanHinted).toContain('<span class="line-num">02</span>');
    expect(cleanHinted).toContain('<span class="line-num">03</span>');

    const legacyHtml = await renderToString(
      html`<cr-code-block language="ts" code="const y = 2;"></cr-code-block>`,
    );
    expect(stripComments(legacyHtml)).toContain('const y = 2;');
  });

  it('guards imperative browser helpers safely on the server', async () => {
    await expect(confirm({ message: 'Delete?' })).resolves.toBe(false);
    expect(toast('Saved')).toBe('');
  });
});
