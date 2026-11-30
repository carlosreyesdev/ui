import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../styles/prose.css';
import '../components/alert/alert.js';
import '../components/badge/badge.js';
import '../components/button/button.js';
import '../components/card/card.js';
import '../components/code-block/code-block.js';
import '../components/divider/divider.js';
import '../components/heading/heading.js';
import '../components/text/text.js';

const diagramSvg = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 220" fill="none">
  <rect width="720" height="220" fill="#0A0A0A"/>
  <path d="M0 44H720M0 88H720M0 132H720M0 176H720M90 0V220M180 0V220M270 0V220M360 0V220M450 0V220M540 0V220M630 0V220" stroke="#2B2B2B" stroke-width="1"/>
  <rect x="48" y="64" width="164" height="92" fill="#121212" stroke="#33DFBD" stroke-width="1.5"/>
  <text x="64" y="100" fill="#33DFBD" font-family="monospace" font-size="13" font-weight="700">tokens.css</text>
  <text x="64" y="124" fill="#DBE1E6" font-family="monospace" font-size="11">--cr-* custom props</text>
  <path d="M212 110H278" stroke="#33DFBD" stroke-width="1.5"/>
  <rect x="278" y="64" width="164" height="92" fill="#121212" stroke="#7F65EF" stroke-width="1.5"/>
  <text x="294" y="100" fill="#A491F5" font-family="monospace" font-size="13" font-weight="700">@layer cr-prose</text>
  <text x="294" y="124" fill="#DBE1E6" font-family="monospace" font-size="11">.cr-prose Markdown</text>
  <path d="M442 110H508" stroke="#7F65EF" stroke-width="1.5"/>
  <rect x="508" y="64" width="164" height="92" fill="#121212" stroke="#DBE1E6" stroke-width="1.5"/>
  <text x="524" y="100" fill="#FFFFFF" font-family="monospace" font-size="13" font-weight="700">&lt;cr-*&gt; Shadow</text>
  <text x="524" y="124" fill="#DBE1E6" font-family="monospace" font-size="11">Isolated components</text>
</svg>`);

const diagramDataUri = `data:image/svg+xml;charset=utf-8,${diagramSvg}`;

const codeSample = `import '@carlosreyesdev/ui/tokens.css';
import '@carlosreyesdev/ui/prose.css';

// Wrap rendered Markdown/MDX HTML in .cr-prose — supports [data-theme="light"] automatically
export function Article({ html }: { html: string }) {
  return <article className="cr-prose" dangerouslySetInnerHTML={{ __html: html }} />;
}`;

const renderMarkdownArticle = () => html`
  <article class="cr-prose">
    <h1>Designing Technical Prose for Markdown &amp; MDX</h1>

    <p>
      The optional <code>@carlosreyesdev/ui/prose.css</code> stylesheet exposes a single scoped
      <code>.cr-prose</code> class wrapped in <code>@layer cr-prose</code>. It brings
      <strong>Roboto Mono</strong> display headings, <em>comfortable reading rhythm</em>,
      <mark>token-driven surfaces</mark>, and <del>ad-hoc overrides</del> hairline geometry to plain
      Markdown output without affecting the rest of your app.
    </p>

    <p>
      Jump straight to the <a href="#gfm-tables">GFM table matrix</a>, press <kbd>⌘</kbd> + <kbd>K</kbd>
      in the app shell to search docs, or hit <kbd>Esc</kbd> to dismiss overlays. Every color pair is
      backed by semantic <code>--cr-*</code> tokens for WCAG AA contrast in both dark and light themes.
    </p>

    <h2 id="typography-hierarchy"><a href="#typography-hierarchy">Typography &amp; Vertical Rhythm</a></h2>

    <p>
      Reading measure defaults to <code>--cr-measure-base</code> (<code>65ch</code>) so long-form
      documentation stays effortless to scan on wide monitors.
    </p>

    <h3>Heading 3 with <code>inline code</code></h3>
    <p>
      Inline code borrows the exact surface, border, and <code>--cr-accent-text</code> palette from
      <code>&lt;cr-code&gt;</code> while wrapping cleanly across lines.
    </p>

    <h4>Heading 4 — Supporting Subsection</h4>
    <h5>Heading 5 — Reference Detail</h5>
    <h6>Heading 6 — Compact Metadata Label</h6>

    <p>
      Consecutive headings tighten their top spacing automatically so stacked sections never leave
      hollow vertical gaps.
    </p>

    <hr />

    <h2>Lists, Task Lists &amp; Blockquotes</h2>

    <ul>
      <li>
        <strong>Zero global side effects:</strong> Styles only apply inside <code>.cr-prose</code> and
        live inside <code>@layer cr-prose</code>.
      </li>
      <li>
        <strong>Nested lists:</strong> Maintain clean indentation and muted sub-markers:
        <ul>
          <li>Square mint markers at root level</li>
          <li>Muted markers on nested sub-items</li>
        </ul>
      </li>
      <li><strong>Framework-agnostic:</strong> Works in Astro, MDX, Next.js, Vue, Svelte, and static HTML.</li>
    </ul>

    <ol>
      <li>Load <code>@carlosreyesdev/ui/tokens.css</code> once at the application root.</li>
      <li>Import <code>@carlosreyesdev/ui/prose.css</code> wherever Markdown content renders.</li>
      <li>
        Apply <code>class="cr-prose"</code> to the article wrapper and switch themes with
        <code>data-theme="light"</code>.
      </li>
    </ol>

    <ul class="contains-task-list">
      <li class="task-list-item">
        <input type="checkbox" checked disabled /> Align headings, links, code, and keycaps with <code>&lt;cr-*&gt;</code> primitives
      </li>
      <li class="task-list-item">
        <input type="checkbox" checked disabled /> Support dark (<code>:root</code>) and light (<code>[data-theme="light"]</code>) tokens
      </li>
      <li class="task-list-item">
        <input type="checkbox" disabled /> Add optional syntax-highlighting theme bindings for Shiki
      </li>
    </ul>

    <blockquote>
      <p>
        Sharp <code>0px</code> corners, <code>1px</code> hairlines, and monospaced display hierarchy
        keep technical prose visually unified with surrounding <code>&lt;cr-*&gt;</code> UI controls.
      </p>
      <blockquote>
        <p>Nested blockquotes shift their leading bar to the secondary violet accent token.</p>
      </blockquote>
    </blockquote>

    <h2>Code Blocks &amp; Media</h2>

    <pre><code>${codeSample}</code></pre>

    <figure>
      <img
        src=${diagramDataUri}
        alt="Architecture flow from tokens.css through @layer cr-prose to isolated cr-* Shadow DOM components"
      />
      <figcaption>
        Figure 1 — Design tokens feed both @layer cr-prose and Shadow DOM components without specificity conflicts.
      </figcaption>
    </figure>

    <h2 id="gfm-tables"><a href="#gfm-tables">GFM Tables &amp; Horizontal Overflow</a></h2>

    <p>
      Tables inherit the hairline frame, monospaced muted headers, alternating stripes, and horizontal
      overflow scrolling of <code>&lt;cr-table&gt;</code> without requiring an extra wrapper element.
    </p>

    <table>
      <thead>
        <tr>
          <th>Entry Point</th>
          <th>Layer</th>
          <th>Purpose</th>
          <th>Scope</th>
          <th>Dark / Light</th>
          <th align="right">Default Measure</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>@carlosreyesdev/ui/tokens.css</code></td>
          <td>Unlayered</td>
          <td>Core brand &amp; semantic CSS custom properties</td>
          <td><code>:root</code>, <code>[data-theme='light']</code></td>
          <td>Automatic</td>
          <td align="right">N/A</td>
        </tr>
        <tr>
          <td><code>@carlosreyesdev/ui/base.css</code></td>
          <td><code>@layer cr-base</code></td>
          <td>Optional canvas, typography, focus &amp; selection reset</td>
          <td>Global document</td>
          <td>Automatic</td>
          <td align="right">Fluid</td>
        </tr>
        <tr>
          <td><code>@carlosreyesdev/ui/prose.css</code></td>
          <td><code>@layer cr-prose</code></td>
          <td>Markdown &amp; MDX long-form HTML typography</td>
          <td><code>.cr-prose</code></td>
          <td>Automatic</td>
          <td align="right"><code>65ch</code></td>
        </tr>
      </tbody>
    </table>

    <details>
      <summary>How does .cr-prose coexist with Tailwind CSS?</summary>
      <p>
        Because every rule lives inside <code>@layer cr-prose</code> with low-specificity
        <code>:where()</code> selectors, unlayered styles and utility classes override individual
        elements cleanly. Wrap arbitrary embedded widgets in <code>.not-cr-prose</code> to opt a
        subtree out completely.
      </p>
    </details>
  </article>
`;

const meta: Meta = {
  title: 'Foundations/Prose',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Opt-in Markdown/MDX typography layer (`@carlosreyesdev/ui/prose.css`, wrapped in `@layer cr-prose`). Apply `.cr-prose` to style plain rendered HTML consistently with `<cr-*>` primitives across dark and light themes without clobbering embedded Web Components.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const MarkdownDocument: Story = {
  render: () => html`
    <div style="padding: var(--cr-space-6); background: var(--cr-bg);">
      ${renderMarkdownArticle()}
    </div>
  `,
};

export const DarkAndLightComparison: Story = {
  render: () => html`
    <div
      style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: var(--cr-space-6); align-items: start;"
    >
      <section
        data-theme="dark"
        style="padding: var(--cr-space-6); background: var(--cr-bg); color: var(--cr-text); border: var(--cr-border-width) solid var(--cr-border);"
      >
        <div
          style="margin-bottom: var(--cr-space-4); padding-bottom: var(--cr-space-2); border-bottom: var(--cr-border-width) solid var(--cr-border); font-family: var(--cr-font-label); font-size: var(--cr-text-xs); color: var(--cr-accent-text);"
        >
          data-theme="dark" (default)
        </div>
        ${renderMarkdownArticle()}
      </section>

      <section
        data-theme="light"
        style="padding: var(--cr-space-6); background: var(--cr-bg); color: var(--cr-text); border: var(--cr-border-width) solid var(--cr-border);"
      >
        <div
          style="margin-bottom: var(--cr-space-4); padding-bottom: var(--cr-space-2); border-bottom: var(--cr-border-width) solid var(--cr-border); font-family: var(--cr-font-label); font-size: var(--cr-text-xs); color: var(--cr-accent-text);"
        >
          data-theme="light"
        </div>
        ${renderMarkdownArticle()}
      </section>
    </div>
  `,
};

export const WithWebComponents: Story = {
  render: () => html`
    <div style="padding: var(--cr-space-6); background: var(--cr-bg);">
      <article class="cr-prose">
        <h1>MDX Document with Embedded <code>&lt;cr-*&gt;</code> Components</h1>
        <p>
          Standard Markdown paragraphs, links, and inline <code>code</code> sit alongside interactive
          <code>&lt;cr-*&gt;</code> Web Components without style leakage or specificity conflicts.
        </p>

        <cr-alert variant="info" heading="Shadow DOM & slot safety">
          Prose selectors never pierce Shadow DOM, and named slots (<code>slot="header"</code>,
          <code>slot="footer"</code>) are excluded so embedded components preserve their exact layout.
        </cr-alert>

        <h2>Embedded Card &amp; Code Block</h2>
        <p>
          Below is a <code>&lt;cr-card&gt;</code> using named slots and <code>&lt;cr-button&gt;</code>
          directly inside <code>.cr-prose</code>:
        </p>

        <cr-card variant="outlined" padding="md">
          <div
            slot="header"
            style="display: flex; align-items: center; justify-content: space-between; gap: var(--cr-space-3);"
          >
            <cr-heading level="3" size="md">Interactive Release Card</cr-heading>
            <cr-badge variant="mint" size="sm">v1.3.0</cr-badge>
          </div>
          <cr-text size="sm" tone="secondary">
            Slotted content inside <code>&lt;cr-card&gt;</code> keeps its component rhythm instead of
            inheriting prose heading margins.
          </cr-text>
          <div slot="footer" style="display: flex; justify-content: flex-end; gap: var(--cr-space-2);">
            <cr-button variant="ghost" size="sm">Cancel</cr-button>
            <cr-button variant="primary" size="sm">Deploy</cr-button>
          </div>
        </cr-card>

        <p>
          You can also mix <code>&lt;cr-code-block&gt;</code> when you want line numbers and a copy
          button, or use <code>.not-cr-prose</code> to opt custom HTML subtrees out of prose rules.
        </p>

        <cr-code-block language="ts" filename="article.ts">
          <pre><code>${codeSample}</code></pre>
        </cr-code-block>

        <p>
          Embedded block components (<code>&lt;cr-code-block&gt;</code>, <code>&lt;cr-alert&gt;</code>,
          <code>&lt;cr-card&gt;</code>, <code>&lt;cr-table&gt;</code>, <code>&lt;cr-divider&gt;</code>)
          inherit the same vertical rhythm and edge margin trimming as native <code>&lt;pre&gt;</code>,
          <code>&lt;blockquote&gt;</code>, and <code>&lt;hr&gt;</code> elements.
        </p>

        <cr-divider label="Opt-out subtree"></cr-divider>

        <div
          class="not-cr-prose"
          style="padding: var(--cr-space-4); border: var(--cr-border-width) solid var(--cr-border); background: var(--cr-surface);"
        >
          <h3 style="margin: 0 0 4px;">Raw unstyled HTML inside .not-cr-prose</h3>
          <p style="margin: 0;">This subtree opts out of .cr-prose rules completely.</p>
        </div>
      </article>
    </div>
  `,
};
