import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './tooltip.js';
import '../button/button.js';
import type { TooltipPlacement } from './tooltip.js';

interface TooltipArgs {
  content: string;
  placement: TooltipPlacement;
  disabled: boolean;
}

const meta: Meta<TooltipArgs> = {
  title: 'Components/Tooltip',
  component: 'cr-tooltip',
  tags: ['autodocs'],
  args: {
    content: 'Copy snippet (⌘C)',
    placement: 'top',
    disabled: false,
  },
  render: (args) => html`
    <div style="padding: 40px 80px; display: inline-block;">
      <cr-tooltip
        content=${args.content}
        placement=${args.placement}
        ?disabled=${args.disabled}
      >
        <cr-button variant="outline" size="sm">Hover or focus me</cr-button>
      </cr-tooltip>
    </div>
  `,
};

export default meta;
type Story = StoryObj<TooltipArgs>;

export const Default: Story = {};

export const Placements: Story = {
  render: () => html`
    <div style="display: flex; gap: 16px; padding: 48px 64px; flex-wrap: wrap;">
      <cr-tooltip content="Top tooltip" placement="top">
        <cr-button variant="outline" size="sm">Top</cr-button>
      </cr-tooltip>
      <cr-tooltip content="Bottom tooltip" placement="bottom">
        <cr-button variant="outline" size="sm">Bottom</cr-button>
      </cr-tooltip>
      <cr-tooltip content="Left tooltip" placement="left">
        <cr-button variant="outline" size="sm">Left</cr-button>
      </cr-tooltip>
      <cr-tooltip content="Right tooltip" placement="right">
        <cr-button variant="outline" size="sm">Right</cr-button>
      </cr-tooltip>
    </div>
  `,
};
