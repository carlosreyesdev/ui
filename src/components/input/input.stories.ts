import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './input.js';
import type { InputSize, InputType } from './input.js';

interface InputArgs {
  label: string;
  placeholder: string;
  type: InputType;
  size: InputSize;
  hint: string;
  error: string;
  required: boolean;
  disabled: boolean;
  clearable: boolean;
}

const meta: Meta<InputArgs> = {
  title: 'Components/Input',
  component: 'cr-input',
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'search', 'number', 'url'],
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
    },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    clearable: { control: 'boolean' },
  },
  args: {
    label: 'Email address',
    placeholder: 'contact@carlosreyes.me',
    type: 'email',
    size: 'md',
    hint: 'Used for account notifications only.',
    error: '',
    required: true,
    disabled: false,
    clearable: true,
  },
  render: (args) => html`
    <cr-input
      style="max-width: 360px;"
      label=${args.label}
      placeholder=${args.placeholder}
      type=${args.type}
      size=${args.size}
      hint=${args.hint}
      error=${args.error}
      ?required=${args.required}
      ?disabled=${args.disabled}
      ?clearable=${args.clearable}
    ></cr-input>
  `,
};

export default meta;
type Story = StoryObj<InputArgs>;

export const Default: Story = {};

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 360px;">
      <cr-input label="Username" value="carlosreyesdev" clearable></cr-input>
      <cr-input label="Password" type="password" value="supersecret"></cr-input>
      <cr-input
        label="API Key"
        value="invalid_key"
        error="Key must start with cr_live_"
      ></cr-input>
      <cr-input label="Disabled" value="Read-only value" disabled></cr-input>
    </div>
  `,
};
