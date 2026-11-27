import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './segmented-control.js';
import type { SegmentedControlSize, SegmentedOption } from './segmented-control.js';

interface SegmentedArgs {
  value: string;
  size: SegmentedControlSize;
  fullWidth: boolean;
  disabled: boolean;
  options: SegmentedOption[];
}

const meta: Meta<SegmentedArgs> = {
  title: 'Components/Segmented Control',
  component: 'cr-segmented-control',
  tags: ['autodocs'],
  args: {
    value: '30d',
    size: 'md',
    fullWidth: false,
    disabled: false,
    options: [
      { value: '7d', label: '7d' },
      { value: '30d', label: '30d' },
      { value: '90d', label: '90d' },
    ],
  },
  render: (args) => html`
    <cr-segmented-control
      .options=${args.options}
      value=${args.value}
      size=${args.size}
      ?full-width=${args.fullWidth}
      ?disabled=${args.disabled}
    ></cr-segmented-control>
  `,
};

export default meta;
type Story = StoryObj<SegmentedArgs>;

export const Default: Story = {};

export const ViewSwitcher: Story = {
  args: {
    value: 'list',
    options: [
      { value: 'list', label: 'List' },
      { value: 'board', label: 'Board' },
      { value: 'timeline', label: 'Timeline', disabled: true },
    ],
  },
};
