import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './button.js';
import type { ButtonSize, ButtonVariant } from './button.js';

interface ButtonArgs {
  label: string;
  variant: ButtonVariant;
  size: ButtonSize;
  disabled: boolean;
  loading: boolean;
  fullWidth: boolean;
}

const meta: Meta<ButtonArgs> = {
  title: 'Components/Button',
  component: 'cr-button',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: {
    label: 'Ejecutar acción',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
  render: (args) => html`
    <cr-button
      variant=${args.variant}
      size=${args.size}
      ?disabled=${args.disabled}
      ?loading=${args.loading}
      ?full-width=${args.fullWidth}
    >
      ${args.label}
    </cr-button>
  `,
};

export default meta;
type Story = StoryObj<ButtonArgs>;

export const Primary: Story = {};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
      <cr-button variant="primary">Primary</cr-button>
      <cr-button variant="secondary">Secondary</cr-button>
      <cr-button variant="outline">Outline</cr-button>
      <cr-button variant="ghost">Ghost</cr-button>
      <cr-button variant="danger">Danger</cr-button>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
      <cr-button size="sm">Small</cr-button>
      <cr-button size="md">Medium</cr-button>
      <cr-button size="lg">Large</cr-button>
    </div>
  `,
};

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
      <cr-button>Normal</cr-button>
      <cr-button loading>Cargando...</cr-button>
      <cr-button disabled>Deshabilitado</cr-button>
    </div>
  `,
};
