import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './copy-button.js';
import type { CopyButtonSize, CopyButtonVariant } from './copy-button.js';

interface CopyButtonArgs {
  value: string;
  label: string;
  copiedLabel: string;
  variant: CopyButtonVariant;
  size: CopyButtonSize;
  iconOnly: boolean;
  disabled: boolean;
}

const meta: Meta<CopyButtonArgs> = {
  title: 'Components/Copy Button',
  component: 'cr-copy-button',
  tags: ['autodocs'],
  args: {
    value: 'pnpm add @carlosreyesdev/ui',
    label: 'Copy',
    copiedLabel: 'Copied',
    variant: 'outline',
    size: 'md',
    iconOnly: false,
    disabled: false,
  },
  render: (args) => html`
    <cr-copy-button
      value=${args.value}
      label=${args.label}
      copied-label=${args.copiedLabel}
      variant=${args.variant}
      size=${args.size}
      ?icon-only=${args.iconOnly}
      ?disabled=${args.disabled}
    ></cr-copy-button>
  `,
};

export default meta;
type Story = StoryObj<CopyButtonArgs>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => html`
    <div style="display: flex; gap: 10px; align-items: center;">
      <cr-copy-button value="npm i @carlosreyesdev/ui" variant="outline"></cr-copy-button>
      <cr-copy-button value="npm i @carlosreyesdev/ui" variant="secondary"></cr-copy-button>
      <cr-copy-button value="npm i @carlosreyesdev/ui" variant="ghost"></cr-copy-button>
      <cr-copy-button value="npm i @carlosreyesdev/ui" variant="outline" icon-only></cr-copy-button>
    </div>
  `,
};
