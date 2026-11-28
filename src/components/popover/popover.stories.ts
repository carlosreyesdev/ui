import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../button/button.js';
import './popover.js';
import type { PopoverAlign, PopoverPlacement } from './popover.js';

interface PopoverArgs {
  placement: PopoverPlacement;
  align: PopoverAlign;
  open: boolean;
}

const meta: Meta<PopoverArgs> = {
  title: 'Components/Popover',
  component: 'cr-popover',
  tags: ['autodocs'],
  args: {
    placement: 'bottom',
    align: 'start',
    open: false,
  },
  render: (args) => html`
    <div style="padding: 80px 40px;">
      <cr-popover placement=${args.placement} align=${args.align} ?open=${args.open}>
        <cr-button slot="trigger" variant="outline" size="sm">Filter options</cr-button>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <strong style="font-family: var(--cr-font-label); text-transform: uppercase; letter-spacing: var(--cr-tracking-wider); font-size: 0.75rem;">
            Environment
          </strong>
          <p style="margin: 0; color: var(--cr-text-muted); font-size: 0.8125rem;">
            Filter deployments by target environment or status.
          </p>
          <cr-button variant="primary" size="sm">Apply</cr-button>
        </div>
      </cr-popover>
    </div>
  `,
};

export default meta;
type Story = StoryObj<PopoverArgs>;

export const Default: Story = {};
