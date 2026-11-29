import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/alert/alert.js';
import '../components/badge/badge.js';
import '../components/button/button.js';
import '../components/card/card.js';
import '../components/code-block/code-block.js';
import '../components/divider/divider.js';
import '../components/heading/heading.js';
import '../components/input/input.js';
import '../components/logo/logo.js';
import '../components/progress/progress.js';
import '../components/segmented-control/segmented-control.js';
import '../components/select/select.js';
import '../components/stat/stat.js';
import '../components/switch/switch.js';
import '../components/table/table.js';
import '../components/tag/tag.js';
import '../components/text/text.js';

const meta: Meta = {
  title: 'Patterns/System Showcase',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

const trackOptions = [
  { value: 'all', label: 'All tracks' },
  { value: 'frontend', label: 'Front-end' },
  { value: 'backend', label: 'Back-end' },
];

const releaseColumns = [
  { key: 'package', label: 'Package', sortable: true },
  { key: 'version', label: 'Version', sortable: true },
  { key: 'status', label: 'Status' },
  { key: 'size', label: 'Gzip', align: 'right' as const, sortable: true },
];

const releaseRows = [
  { package: '@carlosreyesdev/ui/button', version: '1.0.0', status: 'Published', size: '2.1 KB' },
  { package: '@carlosreyesdev/ui/table', version: '1.0.0', status: 'Published', size: '3.4 KB' },
  { package: '@carlosreyesdev/ui/command', version: '1.0.0', status: 'Published', size: '4.0 KB' },
  { package: '@carlosreyesdev/ui/tokens.css', version: '1.0.0', status: 'Published', size: '1.2 KB' },
];

const installSnippet = `import '@carlosreyesdev/ui/tokens.css';
import '@carlosreyesdev/ui/heading';
import '@carlosreyesdev/ui/card';
import '@carlosreyesdev/ui/button';`;

export const CourseCatalog: Story = {
  render: () => html`
    <div style="max-width: 980px; display: flex; flex-direction: column; gap: 32px;">
      <header
        style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding-bottom: 20px; border-bottom: 1px solid var(--cr-border);"
      >
        <cr-logo variant="horizontal" tone="current" size="sm"></cr-logo>
        <div style="display: flex; align-items: center; gap: 12px;">
          <cr-segmented-control
            aria-label="Filter courses by track"
            value="frontend"
            .options=${trackOptions}
          ></cr-segmented-control>
          <cr-button variant="primary" size="sm">New course</cr-button>
        </div>
      </header>

      <section style="display: flex; flex-direction: column; gap: 10px;">
        <cr-heading level="1" size="4xl">cursos prácticos</cr-heading>
        <cr-text tone="secondary" measure="base">
          Hands-on engineering workshops grounded in standard web APIs, design systems, and clean component architecture.
        </cr-text>
      </section>

      <section
        style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;"
      >
        <cr-card interactive padding="none">
          <div
            style="background: var(--cr-brand-mint); color: var(--cr-brand-black); padding: 20px; display: flex; flex-direction: column; justify-content: space-between; min-height: 132px;"
          >
            <cr-logo variant="horizontal" tone="positive" size="sm"></cr-logo>
            <cr-text as="span" size="xs" mono style="color: var(--cr-brand-black);">
              8 weeks, 65% complete
            </cr-text>
          </div>
          <div style="padding: 20px; display: flex; flex-direction: column; gap: 14px;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
              <cr-heading level="3" size="lg">Web Components con Lit</cr-heading>
              <cr-badge variant="outline" size="sm">Front-end</cr-badge>
            </div>
            <cr-text size="sm" tone="muted" measure="narrow">
              Build framework-agnostic custom elements with Shadow DOM, CSS tokens, and accessible keyboard patterns.
            </cr-text>
            <cr-progress label="Progress" value="65"></cr-progress>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <cr-tag size="sm">Lit 3</cr-tag>
              <cr-tag size="sm">Tokens</cr-tag>
              <cr-tag size="sm">A11y</cr-tag>
            </div>
          </div>
        </cr-card>

        <cr-card interactive padding="none">
          <div
            style="background: var(--cr-surface-elevated); padding: 20px; border-bottom: 1px solid var(--cr-border); display: flex; flex-direction: column; justify-content: space-between; min-height: 132px;"
          >
            <cr-logo variant="mark-outline" tone="current" size="sm"></cr-logo>
            <cr-text as="span" size="xs" mono tone="muted">
              12 weeks, starts Monday
            </cr-text>
          </div>
          <div style="padding: 20px; display: flex; flex-direction: column; gap: 14px;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
              <cr-heading level="3" size="lg">Arquitectura de APIs</cr-heading>
              <cr-badge variant="warning" size="sm" dot>Enrollment open</cr-badge>
            </div>
            <cr-text size="sm" tone="muted" measure="narrow">
              Design resilient HTTP contracts, structured validation, and observability for production services.
            </cr-text>
            <cr-progress label="Seats reserved" value="84"></cr-progress>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <cr-tag size="sm">TypeScript</cr-tag>
              <cr-tag size="sm">REST</cr-tag>
              <cr-tag size="sm" variant="warning">4 seats left</cr-tag>
            </div>
          </div>
        </cr-card>
      </section>
    </div>
  `,
};

export const ReleaseConsole: Story = {
  render: () => html`
    <div style="max-width: 980px; display: flex; flex-direction: column; gap: 28px;">
      <div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px;">
        <div style="display: flex; flex-direction: column; gap: 6px;">
          <cr-heading level="1" size="3xl">Release console</cr-heading>
          <cr-text size="sm" tone="muted" measure="base">
            Audit theme contrast, sharp 0px geometry, and typography hierarchy across dark and light modes.
          </cr-text>
        </div>
        <div style="display: flex; gap: 8px;">
          <cr-button variant="outline" size="sm">Export manifest</cr-button>
          <cr-button variant="primary" size="sm">Publish release</cr-button>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px;">
        <cr-stat label="Components" value="42" delta="+4 modules" trend="up"></cr-stat>
        <cr-stat label="Custom elements" value="48" delta="Tree-shakeable" trend="neutral"></cr-stat>
        <cr-stat label="Contrast ratio" value="12.6:1" delta="WCAG AAA" trend="up"></cr-stat>
      </div>

      <cr-alert variant="warning" heading="Staging preview active">
        Check both dark and light toolbar themes to confirm semantic warning borders and text remain legible.
      </cr-alert>

      <div style="display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(260px, 1fr); gap: 20px; align-items: start;">
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <cr-table
            striped
            .columns=${releaseColumns}
            .rows=${releaseRows}
          ></cr-table>
          <cr-code-block
            language="ts"
            filename="main.ts"
            .code=${installSnippet}
          ></cr-code-block>
        </div>

        <cr-card variant="default" padding="md">
          <cr-heading slot="header" level="3" size="md">Release settings</cr-heading>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <cr-input
              label="Tag version"
              value="v1.0.0"
              hint="Follows semantic versioning."
            ></cr-input>
            <cr-select
              label="Distribution channel"
              value="latest"
              .options=${[
                { value: 'latest', label: 'Latest (production)' },
                { value: 'next', label: 'Next (prerelease)' },
              ]}
            ></cr-select>
            <cr-divider label="Guards"></cr-divider>
            <cr-switch checked>Run accessibility checks</cr-switch>
            <cr-switch>Generate Custom Elements Manifest</cr-switch>
          </div>
          <div slot="footer" style="display: flex; justify-content: flex-end; gap: 8px;">
            <cr-button variant="ghost" size="sm">Reset</cr-button>
            <cr-button variant="primary" size="sm">Save settings</cr-button>
          </div>
        </cr-card>
      </div>
    </div>
  `,
};
