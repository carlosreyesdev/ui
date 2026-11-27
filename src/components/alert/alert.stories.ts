import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './alert.js';
import type { AlertVariant } from './alert.js';

interface AlertArgs {
  variant: AlertVariant;
  heading: string;
  message: string;
  dismissible: boolean;
}

const meta: Meta<AlertArgs> = {
  title: 'Components/Alert',
  component: 'cr-alert',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['info', 'success', 'warning', 'danger'],
    },
    heading: { control: 'text' },
    message: { control: 'text' },
    dismissible: { control: 'boolean' },
  },
  args: {
    variant: 'success',
    heading: 'Deployment complete',
    message: 'Your Web Components bundle is live and ready to consume.',
    dismissible: true,
  },
  render: (args) => html`
    <cr-alert
      style="max-width: 540px;"
      variant=${args.variant}
      heading=${args.heading}
      ?dismissible=${args.dismissible}
    >
      ${args.message}
    </cr-alert>
  `,
};

export default meta;
type Story = StoryObj<AlertArgs>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 540px;">
      <cr-alert variant="info" heading="Information">
        Tokens automatically adapt to light and dark themes.
      </cr-alert>
      <cr-alert variant="success" heading="Success">
        Build passed with zero TypeScript or accessibility errors.
      </cr-alert>
      <cr-alert variant="warning" heading="Warning">
        Custom element manifest should be regenerated before publishing.
      </cr-alert>
      <cr-alert variant="danger" heading="Error">
        Unable to connect to the package registry.
      </cr-alert>
    </div>
  `,
};
