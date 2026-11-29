import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup } from '../test/fixture.js';
import '../components/alert/alert.js';
import '../components/button/button.js';
import '../components/card/card.js';
import '../components/code/code.js';
import '../components/heading/heading.js';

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
});
