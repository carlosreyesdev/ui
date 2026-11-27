import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './checkbox.js';

interface CheckboxArgs {
  label: string;
  checked: boolean;
  indeterminate: boolean;
  disabled: boolean;
  invalid: boolean;
}

const meta: Meta<CheckboxArgs> = {
  title: 'Components/Checkbox',
  component: 'cr-checkbox',
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    label: 'Enable automated releases',
    checked: true,
    indeterminate: false,
    disabled: false,
    invalid: false,
  },
  render: (args) => html`
    <cr-checkbox
      ?checked=${args.checked}
      ?indeterminate=${args.indeterminate}
      ?disabled=${args.disabled}
      ?invalid=${args.invalid}
    >
      ${args.label}
    </cr-checkbox>
  `,
};

export default meta;
type Story = StoryObj<CheckboxArgs>;

export const Default: Story = {};

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <cr-checkbox>Unchecked</cr-checkbox>
      <cr-checkbox checked>Checked</cr-checkbox>
      <cr-checkbox indeterminate>Indeterminate (partially selected)</cr-checkbox>
      <cr-checkbox invalid>Invalid / required acceptance</cr-checkbox>
      <cr-checkbox disabled>Disabled unchecked</cr-checkbox>
      <cr-checkbox disabled checked>Disabled checked</cr-checkbox>
    </div>
  `,
};
