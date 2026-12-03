import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './switch.js';
import type { SwitchSize } from './switch.js';

interface SwitchArgs {
  text: string;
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
    text: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    text: 'Enable telemetry',
    label: '',
    checked: true,
    size: 'md',
    disabled: false,
  },
  render: (args) => html`
    <cr-switch
      size=${args.size}
      label=${args.label}
      ?checked=${args.checked}
      ?disabled=${args.disabled}
    >
      ${args.text}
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
      <cr-switch label="Compact unlabeled switch"></cr-switch>
    </div>
  `,
};
