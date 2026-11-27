import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './toast.js';
import '../button/button.js';
import type { CrToast, ToastVariant } from './toast.js';

interface ToastArgs {
  variant: ToastVariant;
  message: string;
  open: boolean;
  duration: number;
  dismissible: boolean;
}

const meta: Meta<ToastArgs> = {
  title: 'Components/Toast',
  component: 'cr-toast',
  tags: ['autodocs'],
  argTypes: {
    message: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    variant: 'success',
    message: 'Copied to clipboard.',
    open: true,
    duration: 0,
    dismissible: true,
  },
  render: (args) => html`
    <cr-toast
      variant=${args.variant}
      ?open=${args.open}
      .duration=${args.duration}
      ?dismissible=${args.dismissible}
    >
      ${args.message}
    </cr-toast>
  `,
};

export default meta;
type Story = StoryObj<ToastArgs>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <cr-toast open duration="0" variant="info">Syncing design tokens...</cr-toast>
      <cr-toast open duration="0" variant="success">Copied to clipboard.</cr-toast>
      <cr-toast open duration="0" variant="warning">Session expires in 5 minutes.</cr-toast>
      <cr-toast open duration="0" variant="danger">Failed to save changes.</cr-toast>
    </div>
  `,
};

export const AutoDismiss: Story = {
  render: () => {
    const trigger = (e: Event) => {
      const toast = (e.currentTarget as HTMLElement).parentElement!.querySelector<CrToast>(
        'cr-toast',
      );
      toast?.show();
    };
    return html`
      <div style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;">
        <cr-button size="sm" @cr-click=${trigger}>Trigger toast (2.5s)</cr-button>
        <cr-toast variant="success" duration="2500">Build succeeded in 54ms.</cr-toast>
      </div>
    `;
  },
};
