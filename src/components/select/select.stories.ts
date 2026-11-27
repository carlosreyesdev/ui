import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';
import './select.js';
import type { SelectOption, SelectSize } from './select.js';

const frameworks: SelectOption[] = [
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Angular', value: 'angular' },
  { label: 'Svelte', value: 'svelte' },
  { label: 'Astro', value: 'astro' },
  { label: 'Vanilla JS', value: 'vanilla' },
];

interface SelectArgs {
  label: string;
  placeholder: string;
  value: string;
  size: SelectSize;
  hint: string;
  error: string;
  required: boolean;
  disabled: boolean;
}

const meta: Meta<SelectArgs> = {
  title: 'Components/Select',
  component: 'cr-select',
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'select',
      options: ['', ...frameworks.map((f) => f.value)],
    },
  },
  args: {
    label: 'Target framework',
    placeholder: 'Choose a framework...',
    value: '',
    size: 'md',
    hint: 'Works identically across all web frameworks.',
    error: '',
    required: false,
    disabled: false,
  },
  render: (args) => html`
    <cr-select
      style="max-width: 340px;"
      label=${args.label || nothing}
      placeholder=${args.placeholder || nothing}
      value=${args.value}
      size=${args.size}
      hint=${args.hint || nothing}
      error=${args.error || nothing}
      ?required=${args.required}
      ?disabled=${args.disabled}
      .options=${frameworks}
    ></cr-select>
  `,
};

export default meta;
type Story = StoryObj<SelectArgs>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 340px;">
      <cr-select label="Small" size="sm" value="react" .options=${frameworks}></cr-select>
      <cr-select label="Medium" size="md" value="astro" .options=${frameworks}></cr-select>
      <cr-select label="Large" size="lg" value="vue" .options=${frameworks}></cr-select>
    </div>
  `,
};

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 340px;">
      <cr-select
        label="Pre-selected"
        value="astro"
        hint="Current active runtime."
        .options=${frameworks}
      ></cr-select>
      <cr-select
        label="With error"
        required
        error="Please select a target environment."
        placeholder="Select one..."
        .options=${frameworks}
      ></cr-select>
      <cr-select
        label="Disabled"
        value="vanilla"
        disabled
        .options=${frameworks}
      ></cr-select>
    </div>
  `,
};
