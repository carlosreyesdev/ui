import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';
import './progress.js';

interface ProgressArgs {
  label: string;
  value: number;
  max: number;
  showValue: boolean;
  indeterminate: boolean;
}

const meta: Meta<ProgressArgs> = {
  title: 'Components/Progress',
  component: 'cr-progress',
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
  args: {
    label: 'Bundle optimization',
    value: 68,
    max: 100,
    showValue: true,
    indeterminate: false,
  },
  render: (args) => html`
    <cr-progress
      style="max-width: 420px;"
      label=${args.label || nothing}
      .value=${args.value}
      .max=${args.max}
      ?show-value=${args.showValue}
      ?indeterminate=${args.indeterminate}
    ></cr-progress>
  `,
};

export default meta;
type Story = StoryObj<ProgressArgs>;

export const Default: Story = {};

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 20px; max-width: 420px;">
      <cr-progress label="Starting build" value="15" show-value></cr-progress>
      <cr-progress label="Bundle optimization" value="68" show-value></cr-progress>
      <cr-progress label="Complete" value="100" show-value></cr-progress>
      <cr-progress label="Syncing registry..." indeterminate></cr-progress>
    </div>
  `,
};
