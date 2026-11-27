import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './icon-button.js';
import type { ButtonSize, ButtonVariant } from '../button/button.js';

interface IconButtonArgs {
  label: string;
  variant: ButtonVariant;
  size: ButtonSize;
  disabled: boolean;
}

const copyIcon = html`
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <rect x="9" y="9" width="13" height="13" rx="1"></rect>
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"></path>
  </svg>
`;

const meta: Meta<IconButtonArgs> = {
  title: 'Components/IconButton',
  component: 'cr-icon-button',
  tags: ['autodocs'],
  args: {
    label: 'Copy code',
    variant: 'outline',
    size: 'md',
    disabled: false,
  },
  render: (args) => html`
    <cr-icon-button
      label=${args.label}
      variant=${args.variant}
      size=${args.size}
      ?disabled=${args.disabled}
    >
      ${copyIcon}
    </cr-icon-button>
  `,
};

export default meta;
type Story = StoryObj<IconButtonArgs>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
      <cr-icon-button variant="primary" label="Primary">${copyIcon}</cr-icon-button>
      <cr-icon-button variant="secondary" label="Secondary">${copyIcon}</cr-icon-button>
      <cr-icon-button variant="outline" label="Outline">${copyIcon}</cr-icon-button>
      <cr-icon-button variant="ghost" label="Ghost">${copyIcon}</cr-icon-button>
      <cr-icon-button variant="danger" label="Delete item">${copyIcon}</cr-icon-button>
      <cr-icon-button variant="outline" disabled label="Disabled">${copyIcon}</cr-icon-button>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 12px; align-items: center;">
      <cr-icon-button size="sm" label="Small">${copyIcon}</cr-icon-button>
      <cr-icon-button size="md" label="Medium">${copyIcon}</cr-icon-button>
      <cr-icon-button size="lg" label="Large">${copyIcon}</cr-icon-button>
    </div>
  `,
};
