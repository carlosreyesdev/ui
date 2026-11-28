import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './logo.js';
import type { LogoSize, LogoTone, LogoVariant } from './logo.js';

interface LogoArgs {
  variant: LogoVariant;
  tone: LogoTone;
  size: LogoSize;
  safeArea: boolean;
  label: string;
}

const meta: Meta<LogoArgs> = {
  title: 'Brand/Logo',
  component: 'cr-logo',
  tags: ['autodocs'],
  args: {
    variant: 'horizontal',
    tone: 'brand',
    size: 'md',
    safeArea: false,
    label: 'Carlos Reyes',
  },
  render: (args) => html`
    <cr-logo
      variant=${args.variant}
      tone=${args.tone}
      size=${args.size}
      ?safe-area=${args.safeArea}
      label=${args.label}
    ></cr-logo>
  `,
};

export default meta;
type Story = StoryObj<LogoArgs>;

export const Default: Story = {};

export const OfficialLockups: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; max-width: 780px;">
      <div style="background: var(--cr-brand-black); padding: 32px; display: grid; place-items: center; border: 1px solid var(--cr-brand-charcoal);">
        <cr-logo variant="horizontal" tone="brand" size="md"></cr-logo>
      </div>
      <div style="background: var(--cr-brand-mint); padding: 32px; display: grid; place-items: center;">
        <cr-logo variant="horizontal" tone="positive" size="md"></cr-logo>
      </div>
      <div style="background: var(--cr-neutral-0); padding: 32px; display: grid; place-items: center; border: 1px solid var(--cr-brand-ice);">
        <cr-logo variant="vertical" tone="positive" size="md"></cr-logo>
      </div>
      <div style="background: var(--cr-brand-black); padding: 32px; display: grid; place-items: center; border: 1px solid var(--cr-brand-charcoal);">
        <cr-logo variant="mark" tone="brand" size="lg"></cr-logo>
      </div>
      <div style="background: var(--cr-brand-black); padding: 32px; display: grid; place-items: center; border: 1px solid var(--cr-brand-charcoal);">
        <cr-logo variant="mark-outline" tone="brand" size="lg"></cr-logo>
      </div>
      <div style="background: var(--cr-brand-black); padding: 16px; display: grid; place-items: center; border: 1px dashed var(--cr-brand-mint);">
        <cr-logo variant="horizontal" tone="brand" size="sm" safe-area></cr-logo>
      </div>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: center;">
      <cr-logo variant="horizontal" tone="brand" size="sm"></cr-logo>
      <cr-logo variant="horizontal" tone="brand" size="md"></cr-logo>
      <cr-logo variant="horizontal" tone="brand" size="lg"></cr-logo>
    </div>
  `,
};
