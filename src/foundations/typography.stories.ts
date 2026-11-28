import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Foundations/Typography',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

const scale = [
  { token: '--cr-text-5xl', size: '48px / 3rem', font: '--cr-font-display', sample: 'Carlos Reyes UI' },
  { token: '--cr-text-4xl', size: '36px / 2.25rem', font: '--cr-font-display', sample: 'Design system' },
  { token: '--cr-text-3xl', size: '30px / 1.875rem', font: '--cr-font-display', sample: 'Web Components' },
  { token: '--cr-text-2xl', size: '24px / 1.5rem', font: '--cr-font-display', sample: 'Framework agnostic' },
  { token: '--cr-text-xl', size: '20px / 1.25rem', font: '--cr-font-display', sample: 'Accessible by default' },
  { token: '--cr-text-lg', size: '18px / 1.125rem', font: '--cr-font-sans', sample: 'Built with Lit 3 and semantic tokens.' },
  { token: '--cr-text-base', size: '16px / 1rem', font: '--cr-font-sans', sample: 'Sharp geometry, clear hierarchy, and high contrast.' },
  { token: '--cr-text-sm', size: '14px / 0.875rem', font: '--cr-font-sans', sample: 'Supporting copy, form fields, and UI actions.' },
  { token: '--cr-text-xs', size: '12px / 0.75rem', font: '--cr-font-mono', sample: 'Metadata, field labels, and numeric readouts' },
];

export const FontFamilies: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 24px; max-width: 820px;">
      <div style="padding: 24px; border: 1px solid var(--cr-border); background: var(--cr-surface);">
        <div style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-accent-text); margin-bottom: 8px;">
          --cr-font-display / --cr-font-mono
        </div>
        <div style="font-family: var(--cr-font-display); font-size: var(--cr-text-3xl); font-weight: 700; margin-bottom: 12px;">
          Roboto Mono
        </div>
        <p style="font-family: var(--cr-font-sans); font-size: var(--cr-text-sm); color: var(--cr-text-muted); margin: 0 0 12px; max-width: var(--cr-measure-base);">
          Headings, highlights, code snippets, numeric readouts, and compact UI metadata.
        </p>
        <div style="font-family: var(--cr-font-mono); font-size: var(--cr-text-sm); color: var(--cr-text-secondary); line-height: 1.7;">
          0123456789<br />
          abcdefghijklmnopqrstuvwxyz<br />
          ABCDEFGHIJKLMNOPQRSTUVWXYZ
        </div>
      </div>

      <div style="padding: 24px; border: 1px solid var(--cr-border); background: var(--cr-surface);">
        <div style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-accent-text); margin-bottom: 8px;">
          --cr-font-sans
        </div>
        <div style="font-family: var(--cr-font-sans); font-size: var(--cr-text-3xl); font-weight: 700; margin-bottom: 12px;">
          Roboto
        </div>
        <p style="font-family: var(--cr-font-sans); font-size: var(--cr-text-sm); color: var(--cr-text-muted); margin: 0 0 12px; max-width: var(--cr-measure-base);">
          Body prose, descriptions, form input values, and primary interface actions.
        </p>
        <div style="font-family: var(--cr-font-sans); font-size: var(--cr-text-sm); color: var(--cr-text-secondary); line-height: 1.7;">
          0123456789<br />
          abcdefghijklmnopqrstuvwxyz<br />
          ABCDEFGHIJKLMNOPQRSTUVWXYZ
        </div>
      </div>
    </div>
  `,
};

export const TypeScale: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 820px;">
      ${scale.map(
        (item) => html`
          <div style="display: grid; grid-template-columns: 180px 1fr; align-items: baseline; gap: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--cr-border);">
            <div>
              <div style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-accent-text);">
                ${item.token}
              </div>
              <div style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-text-muted);">
                ${item.size}
              </div>
            </div>
            <div style="font-family: var(${item.font}); font-size: var(${item.token}); font-weight: ${item.font === '--cr-font-display' ? 700 : 400}; line-height: var(--cr-leading-tight);">
              ${item.sample}
            </div>
          </div>
        `,
      )}
    </div>
  `,
};
