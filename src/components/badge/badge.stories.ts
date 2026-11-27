import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './badge.js';
import type { BadgeSize, BadgeVariant } from './badge.js';

interface BadgeArgs {
  label: string;
  variant: BadgeVariant;
  size: BadgeSize;
  dot: boolean;
}

const meta: Meta<BadgeArgs> = {
  title: 'Components/Badge',
  component: 'cr-badge',
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    label: 'v1.0.0',
    variant: 'mint',
    size: 'md',
    dot: false,
  },
  render: (args) => html`
    <cr-badge variant=${args.variant} size=${args.size} ?dot=${args.dot}>
      ${args.label}
    </cr-badge>
  `,
};

export default meta;
type Story = StoryObj<BadgeArgs>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center;">
      <cr-badge variant="default">Default</cr-badge>
      <cr-badge variant="mint">Mint</cr-badge>
      <cr-badge variant="violet">Violet</cr-badge>
      <cr-badge variant="outline">Outline</cr-badge>
      <cr-badge variant="warning">Warning</cr-badge>
      <cr-badge variant="danger">Danger</cr-badge>
    </div>
  `,
};

export const WithStatusDot: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center;">
      <cr-badge variant="outline" dot>Online</cr-badge>
      <cr-badge variant="default" dot>Idle</cr-badge>
      <cr-badge variant="danger" dot>Offline</cr-badge>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center;">
      <cr-badge variant="mint" size="sm">Small</cr-badge>
      <cr-badge variant="mint" size="md">Medium</cr-badge>
    </div>
  `,
};
