import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Foundations/Typography',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

const scale = [
  { token: '--cr-text-4xl', size: '36px / 2.25rem', sample: 'Design System' },
  { token: '--cr-text-3xl', size: '30px / 1.875rem', sample: 'Web Components' },
  { token: '--cr-text-2xl', size: '24px / 1.5rem', sample: 'Framework Agnostic' },
  { token: '--cr-text-xl', size: '20px / 1.25rem', sample: 'Accessible by Default' },
  { token: '--cr-text-lg', size: '18px / 1.125rem', sample: 'Built with Lit & Tokens' },
  { token: '--cr-text-base', size: '16px / 1rem', sample: 'Clean geometry and high contrast.' },
  { token: '--cr-text-sm', size: '14px / 0.875rem', sample: 'Supporting labels and UI controls.' },
  { token: '--cr-text-xs', size: '12px / 0.75rem', sample: 'METADATA · CAPTIONS · BADGES' },
];

export const FontFamilies: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 24px; max-width: 820px;">
      <div style="padding: 24px; border: 1px solid var(--cr-border); border-radius: var(--cr-radius-sm); background: var(--cr-surface);">
        <div style="font-family: var(--cr-font-label); text-transform: uppercase; letter-spacing: var(--cr-tracking-wider); font-size: var(--cr-text-xs); color: var(--cr-accent-text); margin-bottom: 8px;">
          --cr-font-sans · Prose, headings & actions
        </div>
        <div style="font-family: var(--cr-font-sans); font-size: var(--cr-text-3xl); font-weight: 700; margin-bottom: 12px;">
          Roboto
        </div>
        <div style="font-family: var(--cr-font-sans); font-size: var(--cr-text-sm); color: var(--cr-text-secondary); line-height: 1.7;">
          0123456789<br />
          abcdefghijklmnopqrstuvwxyz<br />
          ABCDEFGHIJKLMNOPQRSTUVWXYZ
        </div>
      </div>

      <div style="padding: 24px; border: 1px solid var(--cr-border); border-radius: var(--cr-radius-sm); background: var(--cr-surface);">
        <div style="font-family: var(--cr-font-label); text-transform: uppercase; letter-spacing: var(--cr-tracking-wider); font-size: var(--cr-text-xs); color: var(--cr-accent-text); margin-bottom: 8px;">
          --cr-font-mono · Code, keys & numeric data
        </div>
        <div style="font-family: var(--cr-font-mono); font-size: var(--cr-text-3xl); font-weight: 500; margin-bottom: 12px;">
          Roboto Mono
        </div>
        <div style="font-family: var(--cr-font-mono); font-size: var(--cr-text-sm); color: var(--cr-text-secondary); line-height: 1.7;">
          0123456789<br />
          abcdefghijklmnopqrstuvwxyz<br />
          ABCDEFGHIJKLMNOPQRSTUVWXYZ
        </div>
      </div>

      <div style="padding: 24px; border: 1px solid var(--cr-border); border-radius: var(--cr-radius-sm); background: var(--cr-surface);">
        <div style="font-family: var(--cr-font-label); text-transform: uppercase; letter-spacing: var(--cr-tracking-wider); font-size: var(--cr-text-xs); color: var(--cr-accent-text); margin-bottom: 8px;">
          --cr-font-label · Labels, badges & metadata
        </div>
        <div style="font-family: var(--cr-font-label); font-size: var(--cr-text-3xl); font-weight: 500; margin-bottom: 12px; text-transform: uppercase; letter-spacing: var(--cr-tracking-wider);">
          Label
        </div>
        <div style="font-family: var(--cr-font-label); font-size: var(--cr-text-sm); color: var(--cr-text-secondary); line-height: 1.7; text-transform: uppercase; letter-spacing: var(--cr-tracking-wider);">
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
            <div style="font-family: var(--cr-font-sans); font-size: var(${item.token}); line-height: var(--cr-leading-tight);">
              ${item.sample}
            </div>
          </div>
        `,
      )}
    </div>
  `,
};
