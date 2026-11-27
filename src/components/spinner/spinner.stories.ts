import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './spinner.js';
import type { SpinnerSize, SpinnerTone } from './spinner.js';

interface SpinnerArgs {
  size: SpinnerSize;
  tone: SpinnerTone;
  label: string;
}

const meta: Meta<SpinnerArgs> = {
  title: 'Components/Spinner',
  component: 'cr-spinner',
  tags: ['autodocs'],
  args: {
    size: 'md',
    tone: 'accent',
    label: 'Loading',
  },
  render: (args) => html`
    <cr-spinner size=${args.size} tone=${args.tone} label=${args.label}></cr-spinner>
  `,
};

export default meta;
type Story = StoryObj<SpinnerArgs>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px;">
      <cr-spinner size="sm"></cr-spinner>
      <cr-spinner size="md"></cr-spinner>
      <cr-spinner size="lg"></cr-spinner>
    </div>
  `,
};

export const Tones: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 20px;">
      <cr-spinner tone="accent"></cr-spinner>
      <span style="color: var(--cr-text-primary); display: inline-flex; align-items: center; gap: 8px;">
        <cr-spinner tone="current" size="sm"></cr-spinner>
        Inherits currentColor
      </span>
    </div>
  `,
};
