import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { toast } from './toast.js';
import '../button/button.js';
import type { CrToast, CrToaster, ToasterPlacement, ToastVariant } from './toast.js';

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
      const toastEl = (e.currentTarget as HTMLElement).parentElement!.querySelector<CrToast>(
        'cr-toast',
      );
      toastEl?.show();
    };
    return html`
      <div style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;">
        <cr-button size="sm" @cr-click=${trigger}>Trigger toast (2.5s)</cr-button>
        <cr-toast variant="success" duration="2500">Build succeeded in 54ms.</cr-toast>
      </div>
    `;
  },
};

export const Toaster: Story = {
  render: () => {
    const placements: ToasterPlacement[] = [
      'bottom-right',
      'top-right',
      'bottom-center',
      'top-center',
    ];
    let counter = 0;

    const getToaster = (e: Event) =>
      (e.currentTarget as HTMLElement).closest('[data-toaster-demo]')?.querySelector<CrToaster>(
        'cr-toaster',
      );

    const setPlacement = (placement: ToasterPlacement) => (e: Event) => {
      const toaster = getToaster(e);
      if (toaster) toaster.placement = placement;
    };

    const fire = (variant: ToastVariant, text: string) => () => {
      counter += 1;
      toast(`${text} (#${counter})`, { variant, duration: 4000 });
    };

    const fireBurst = () => {
      const samples: Array<{ variant: ToastVariant; message: string }> = [
        { variant: 'info', message: 'Queued build job' },
        { variant: 'success', message: 'Tokens compiled' },
        { variant: 'warning', message: 'Cache invalidated' },
        { variant: 'danger', message: 'Oldest toast evicted (FIFO max=3)' },
      ];
      for (const sample of samples) {
        counter += 1;
        toast(`${sample.message} (#${counter})`, { variant: sample.variant, duration: 5000 });
      }
    };

    const clearAll = (e: Event) => {
      getToaster(e)?.clear();
    };

    return html`
      <div
        data-toaster-demo
        style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;"
      >
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          <cr-button size="sm" variant="secondary" @cr-click=${fire('info', 'Syncing tokens...')}>
            Info
          </cr-button>
          <cr-button size="sm" variant="primary" @cr-click=${fire('success', 'Changes saved.')}>
            Success
          </cr-button>
          <cr-button
            size="sm"
            variant="outline"
            @cr-click=${fire('warning', 'Session expires soon.')}
          >
            Warning
          </cr-button>
          <cr-button size="sm" variant="danger" @cr-click=${fire('danger', 'Failed to publish.')}>
            Danger
          </cr-button>
          <cr-button size="sm" variant="ghost" @cr-click=${fireBurst}>
            Burst 4 (max=3 FIFO)
          </cr-button>
          <cr-button size="sm" variant="ghost" @cr-click=${clearAll}>Clear all</cr-button>
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
          <span
            style="font-family: var(--cr-font-label); font-size: var(--cr-text-xs); color: var(--cr-text-muted);"
          >
            Placement:
          </span>
          ${placements.map(
            (placement) => html`
              <cr-button size="sm" variant="outline" @cr-click=${setPlacement(placement)}>
                ${placement}
              </cr-button>
            `,
          )}
        </div>

        <cr-toaster placement="bottom-right" max="3"></cr-toaster>
      </div>
    `;
  },
};
