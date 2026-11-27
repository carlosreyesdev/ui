import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './radio.js';
import type { RadioOrientation } from './radio.js';

interface RadioGroupArgs {
  label: string;
  value: string;
  orientation: RadioOrientation;
  disabled: boolean;
}

const meta: Meta<RadioGroupArgs> = {
  title: 'Components/RadioGroup',
  component: 'cr-radio-group',
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'select',
      options: ['pnpm', 'npm', 'bun', 'yarn'],
    },
  },
  args: {
    label: 'Package manager',
    value: 'pnpm',
    orientation: 'vertical',
    disabled: false,
  },
  render: (args) => html`
    <cr-radio-group
      label=${args.label}
      value=${args.value}
      orientation=${args.orientation}
      ?disabled=${args.disabled}
    >
      <cr-radio value="pnpm">pnpm</cr-radio>
      <cr-radio value="npm">npm</cr-radio>
      <cr-radio value="bun">bun</cr-radio>
      <cr-radio value="yarn" disabled>yarn (disabled)</cr-radio>
    </cr-radio-group>
  `,
};

export default meta;
type Story = StoryObj<RadioGroupArgs>;

export const Default: Story = {};

export const Horizontal: Story = {
  render: () => html`
    <cr-radio-group label="Theme" value="dark" orientation="horizontal">
      <cr-radio value="dark">Dark</cr-radio>
      <cr-radio value="light">Light</cr-radio>
      <cr-radio value="system">System</cr-radio>
    </cr-radio-group>
  `,
};

export const DisabledGroup: Story = {
  render: () => html`
    <cr-radio-group label="Deployment region" value="us-east" disabled>
      <cr-radio value="us-east">US East</cr-radio>
      <cr-radio value="eu-west">EU West</cr-radio>
    </cr-radio-group>
  `,
};
