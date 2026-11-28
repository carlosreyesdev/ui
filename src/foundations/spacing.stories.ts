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
  { token: '--cr-radius-control', value: '0px (default controls & cards)' },
  { token: '--cr-radius-overlay', value: '0px (default overlays & dialogs)' },
  { token: '--cr-radius-sm', value: '2px (opt-in primitive)' },
  { token: '--cr-radius-md', value: '4px (opt-in primitive)' },
  { token: '--cr-radius-lg', value: '8px (opt-in primitive)' },
  { token: '--cr-radius-full', value: '9999px (circular affordances)' },
];

const layers = [
  { token: '--cr-z-dropdown', value: '100' },
  { token: '--cr-z-sticky', value: '200' },
  { token: '--cr-z-popover', value: '300' },
  { token: '--cr-z-overlay', value: '400' },
  { token: '--cr-z-modal', value: '500' },
  { token: '--cr-z-toast', value: '600' },
  { token: '--cr-z-tooltip', value: '700' },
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
            <div style="height: 16px; width: var(${s.token}); background: var(--cr-accent);"></div>
          </div>
        `,
      )}
    </div>
  `,
};

export const BorderRadii: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 24px;">
      ${radii.map(
        (r) => html`
          <div style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start; max-width: 180px;">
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

export const StackingLayers: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 8px; max-width: 420px;">
      ${layers.map(
        (l) => html`
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; border: 1px solid var(--cr-border); background: var(--cr-surface);">
            <span style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-accent-text);">
              ${l.token}
            </span>
            <span style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-text-muted);">
              ${l.value}
            </span>
          </div>
        `,
      )}
    </div>
  `,
};
