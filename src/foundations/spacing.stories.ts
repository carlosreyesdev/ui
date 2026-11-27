import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Foundations/Spacing & Geometry',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

const spaces = [
  { token: '--cr-space-1', px: '4px' },
  { token: '--cr-space-2', px: '8px' },
  { token: '--cr-space-3', px: '12px' },
  { token: '--cr-space-4', px: '16px' },
  { token: '--cr-space-5', px: '20px' },
  { token: '--cr-space-6', px: '24px' },
  { token: '--cr-space-8', px: '32px' },
  { token: '--cr-space-10', px: '40px' },
  { token: '--cr-space-12', px: '48px' },
];

const radii = [
  { token: '--cr-radius-none', value: '0px' },
  { token: '--cr-radius-sm', value: '2px (default UI)' },
  { token: '--cr-radius-md', value: '4px' },
  { token: '--cr-radius-lg', value: '8px' },
  { token: '--cr-radius-full', value: '9999px' },
];

export const SpacingScale: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 640px;">
      ${spaces.map(
        (s) => html`
          <div style="display: grid; grid-template-columns: 160px 60px 1fr; align-items: center; gap: 12px;">
            <span style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-accent-text);">
              ${s.token}
            </span>
            <span style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-text-muted);">
              ${s.px}
            </span>
            <div style="height: 16px; width: var(${s.token}); background: var(--cr-accent); border-radius: var(--cr-radius-sm);"></div>
          </div>
        `,
      )}
    </div>
  `,
};

export const BorderRadii: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 20px;">
      ${radii.map(
        (r) => html`
          <div style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start;">
            <div
              style="width: 72px; height: 72px; background: var(--cr-surface-elevated); border: 1px solid var(--cr-accent-text); border-radius: var(${r.token});"
            ></div>
            <div style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-accent-text);">
              ${r.token}
            </div>
            <div style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-text-muted);">
              ${r.value}
            </div>
          </div>
        `,
      )}
    </div>
  `,
};
