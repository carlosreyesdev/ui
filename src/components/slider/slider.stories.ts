import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './slider.js';

interface SliderArgs {
  label: string;
  hint: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit: string;
  showValue: boolean;
  disabled: boolean;
}

const meta: Meta<SliderArgs> = {
  title: 'Components/Slider',
  component: 'cr-slider',
  tags: ['autodocs'],
  args: {
    label: 'Cache TTL',
    hint: 'Duration in seconds before revalidation.',
    min: 0,
    max: 300,
    step: 15,
    value: 120,
    unit: 's',
    showValue: true,
    disabled: false,
  },
  render: (args) => html`
    <div style="max-width: 360px;">
      <cr-slider
        label=${args.label}
        hint=${args.hint}
        .min=${args.min}
        .max=${args.max}
        .step=${args.step}
        .value=${args.value}
        unit=${args.unit}
        ?show-value=${args.showValue}
        ?disabled=${args.disabled}
      ></cr-slider>
    </div>
  `,
};

export default meta;
type Story = StoryObj<SliderArgs>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: 60,
  },
};
