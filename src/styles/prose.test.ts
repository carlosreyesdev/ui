import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup } from '../test/fixture.js';
import '../components/alert/alert.js';
import '../components/button/button.js';
import '../components/card/card.js';
import '../components/code/code.js';
import '../components/code-block/code-block.js';
import '../components/divider/divider.js';
import '../components/heading/heading.js';
import '../components/table/table.js';

const stylesDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(stylesDir, '../..');
const proseCss = readFileSync(resolve(stylesDir, 'prose.css'), 'utf8');
const pkg = JSON.parse(readFileSync(resolve(repoRoot, 'package.json'), 'utf8')) as {
  exports: Record<string, unknown>;
};

describe('prose.css opt-in stylesheet', () => {
  afterEach(cleanup);

  it('is exported from package.json as ./prose.css -> ./dist/prose.css', () => {
    expect(pkg.exports['./prose.css']).toBe('./dist/prose.css');
  });

  it('wraps all rules inside @layer cr-prose and exposes .cr-prose', () => {
    const withoutComments = proseCss.replace(/\/\*[\s\S]*?\*\//g, '').trim();
    expect(withoutComments.startsWith('@layer cr-prose {')).toBe(true);
    expect(withoutComments.endsWith('}')).toBe(true);
    expect(proseCss).toContain('.cr-prose {');
  });

  it('sets reading measure from --cr-measure-base and never redefines --cr-* tokens', () => {
    expect(proseCss).toMatch(/\.cr-prose\s*\{[\s\S]*?max-width:\s*var\(--cr-measure-base/);
    // Should never assign/override --cr-* custom properties
    expect(proseCss).not.toMatch(/--cr-[a-z0-9-]+\s*:/);
  });

  it('uses only --cr-* tokens for colors (no hardcoded colors outside var(--cr-*, fallback))', () => {
    // Strip comments and var(--cr-*, ...) fallbacks, then verify no raw hex/rgb/hsl literals remain
    const stripped = proseCss
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/var\(--cr-[a-z0-9-]+(?:\s*,\s*[^)]+(?:\([^)]*\))?[^)]*)?\)/g, 'TOKEN');

    expect(stripped).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(stripped).not.toMatch(/\brgba?\(/);
    expect(stripped).not.toMatch(/\bhsla?\(/);
  });

  it('covers all Markdown/MDX HTML elements including GFM task lists and scrollable tables', () => {
    const requiredFragments = [
      'h1, h2, h3, h4, h5, h6',
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      ':where(p)',
      ':where(strong, b)',
      ':where(em, i)',
      ':where(a)',
      ':where(ul, ol)',
      'contains-task-list',
      "input[type='checkbox']",
      ':where(blockquote)',
      ':where(code)',
      ':where(pre)',
      ':where(pre code)',
      ':where(hr)',
      ':where(kbd)',
      ':where(img)',
      ':where(figure)',
      ':where(figcaption)',
      ':where(table)',
      'overflow-x: auto',
      ':where(thead)',
      ':where(th)',
      ':where(td)',
    ];

    for (const fragment of requiredFragments) {
      expect(proseCss, `Missing ${fragment}`).toContain(fragment);
    }
  });

  it('avoids broad selectors that could clobber embedded <cr-*> Web Components', () => {
    const withoutComments = proseCss.replace(/\/\*[\s\S]*?\*\//g, '');
    expect(withoutComments).not.toMatch(/\.cr-prose\s+\*/);
    expect(withoutComments).not.toMatch(/\.cr-prose\s*>\s*\*/);
    expect(withoutComments).not.toMatch(/\.cr-prose\s+:where\([^)]*\b(?:div|span|button|svg)\b/);
  });

  it('positions task list checkboxes outside inline baseline so inline code cannot misalign them', () => {
    const taskCheckboxRule = proseCss.match(
      /\.cr-prose :where\(li > input\[type='checkbox'\], li > p > input\[type='checkbox'\]\)[\s\S]*?\{([\s\S]*?)\}/,
    );
    expect(taskCheckboxRule).toBeTruthy();
    const body = taskCheckboxRule![1];
    expect(body).toContain('position: absolute;');
    expect(body).toContain('display: grid;');
    expect(body).toContain('font-size: inherit;');
    expect(body).not.toContain('inline-grid');
  });

  it('excludes named slots and .not-cr-prose subtrees while keeping <cr-*> Shadow DOM isolated', async () => {
    const styleEl = document.createElement('style');
    styleEl.textContent = proseCss;
    document.head.appendChild(styleEl);

    try {
      const container = document.createElement('div');
      container.innerHTML = `
        <article class="cr-prose">
          <h2>Markdown heading</h2>
          <p>Markdown paragraph</p>
          <cr-card variant="outlined">
            <h3 slot="header" id="slotted-h3">Slotted heading</h3>
            <cr-heading level="3" id="cr-h">Shadow heading</cr-heading>
            <cr-button variant="primary" id="cr-btn">Action</cr-button>
          </cr-card>
          <h3 class="not-cr-prose" id="optout-h3">Opt-out heading</h3>
        </article>
      `;
      document.body.appendChild(container);

      const crHeading = container.querySelector('#cr-h') as HTMLElement & {
        updateComplete: Promise<boolean>;
      };
      const crBtn = container.querySelector('#cr-btn') as HTMLElement & {
        updateComplete: Promise<boolean>;
      };
      await Promise.all([crHeading.updateComplete, crBtn.updateComplete]);

      // Embedded Web Components render inside isolated Shadow DOM
      expect(crHeading.shadowRoot?.querySelector('h3')).toBeTruthy();
      expect(crBtn.shadowRoot?.querySelector('button')).toBeTruthy();

      // Slotted and .not-cr-prose elements do not match prose selectors
      const slottedH3 = container.querySelector('#slotted-h3')!;
      const optoutH3 = container.querySelector('#optout-h3')!;
      const proseH2 = container.querySelector('h2')!;

      const selector =
        '.cr-prose :where(h1, h2, h3, h4, h5, h6):not(:where(.not-cr-prose, .not-cr-prose *, [slot], [slot] *))';
      expect(proseCss).toContain(selector);
      expect(proseH2.matches(selector)).toBe(true);
      expect(slottedH3.matches(selector)).toBe(false);
      expect(optoutH3.matches(selector)).toBe(false);
    } finally {
      styleEl.remove();
    }
  });

  it('applies vertical rhythm and edge margin trimming to embedded <cr-*> block components', () => {
    const container = document.createElement('div');
    container.innerHTML = `
      <article class="cr-prose" id="flow">
        <cr-code-block id="first-code"><pre><code>const a = 1;</code></pre></cr-code-block>
        <p>Following paragraph</p>
        <cr-alert id="mid-alert" variant="info">Notice</cr-alert>
        <cr-card id="mid-card">Card body</cr-card>
        <cr-table id="mid-table"></cr-table>
        <cr-divider id="hr-divider"></cr-divider>
        <cr-divider id="vr-divider" orientation="vertical"></cr-divider>
        <cr-code-block id="optout-code" class="not-cr-prose"><pre><code>const b = 2;</code></pre></cr-code-block>
        <cr-code-block id="last-code"><pre><code>const c = 3;</code></pre></cr-code-block>
      </article>
    `;
    document.body.appendChild(container);

    const blockSelector =
      '.cr-prose :where(cr-code-block, cr-alert, cr-card, cr-table, cr-accordion, cr-tabs, cr-empty-state):not(:where(.not-cr-prose, .not-cr-prose *, [slot], [slot] *))';
    const dividerSelector =
      ".cr-prose :where(cr-divider:not([orientation='vertical'])):not(:where(.not-cr-prose, .not-cr-prose *, [slot], [slot] *))";
    const firstEdgeSelector =
      ".cr-prose > :where(h1, h2, h3, h4, h5, h6, p, ul, ol, blockquote, pre, hr, figure, table, dl, details, cr-code-block, cr-alert, cr-card, cr-table, cr-divider:not([orientation='vertical']), cr-accordion, cr-tabs, cr-empty-state):not(.not-cr-prose):first-child";
    const lastEdgeSelector =
      ".cr-prose > :where(h1, h2, h3, h4, h5, h6, p, ul, ol, blockquote, pre, hr, figure, table, dl, details, cr-code-block, cr-alert, cr-card, cr-table, cr-divider:not([orientation='vertical']), cr-accordion, cr-tabs, cr-empty-state):not(.not-cr-prose):last-child";

    expect(proseCss).toContain('cr-code-block, cr-alert, cr-card, cr-table, cr-accordion, cr-tabs, cr-empty-state');
    expect(proseCss).toContain("cr-divider:not([orientation='vertical'])");

    expect(container.querySelector('#first-code')!.matches(blockSelector)).toBe(true);
    expect(container.querySelector('#mid-alert')!.matches(blockSelector)).toBe(true);
    expect(container.querySelector('#mid-card')!.matches(blockSelector)).toBe(true);
    expect(container.querySelector('#mid-table')!.matches(blockSelector)).toBe(true);
    expect(container.querySelector('#optout-code')!.matches(blockSelector)).toBe(false);

    expect(container.querySelector('#hr-divider')!.matches(dividerSelector)).toBe(true);
    expect(container.querySelector('#vr-divider')!.matches(dividerSelector)).toBe(false);

    expect(container.querySelector('#first-code')!.matches(firstEdgeSelector)).toBe(true);
    expect(container.querySelector('#mid-alert')!.matches(firstEdgeSelector)).toBe(false);
    expect(container.querySelector('#last-code')!.matches(lastEdgeSelector)).toBe(true);
    expect(container.querySelector('#mid-card')!.matches(lastEdgeSelector)).toBe(false);

    // Container edge-trimming rules must appear after embedded block rhythm rules
    const embeddedIndex = proseCss.indexOf('cr-code-block, cr-alert, cr-card');
    const nestedTrimIndex = proseCss.indexOf('blockquote > :last-child');
    const rootTrimIndex = proseCss.indexOf(':not(.not-cr-prose):last-child');
    expect(embeddedIndex).toBeGreaterThan(-1);
    expect(nestedTrimIndex).toBeGreaterThan(embeddedIndex);
    expect(rootTrimIndex).toBeGreaterThan(nestedTrimIndex);
  });
});
