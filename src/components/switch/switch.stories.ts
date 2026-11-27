import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './switch.js';
import type { SwitchSize } from './switch.js';

interface SwitchArgs {
  label: string;
  checked: boolean;
  size: SwitchSize;
  disabled: boolean;
}

const meta: Meta<SwitchArgs> = {
  title: 'Components/Switch',
  component: 'cr-switch',
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    label: 'Enable telemetry',
    checked: true,
    size: 'md',
    disabled: false,
  },
  render: (args) => html`
    <cr-switch
      size=${args.size}
      ?checked=${args.checked}
      ?disabled=${args.disabled}
    >
      ${args.label}
    </cr-switch>
  `,
};

export default meta;
type Story = StoryObj<SwitchArgs>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <cr-switch size="sm" checked>Small switch</cr-switch>
      <cr-switch size="md" checked>Medium switch</cr-switch>
    </div>
  `,
};

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <cr-switch>Off</cr-switch>
      <cr-switch checked>On</cr-switch>
      <cr-switch disabled>Disabled off</cr-switch>
      <cr-switch disabled checked>Disabled on</cr-switch>
    </div>
  `,
};
