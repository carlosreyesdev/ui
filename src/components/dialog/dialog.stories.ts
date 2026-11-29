import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { confirm } from './dialog.js';
import '../button/button.js';
import type { CrDialog } from './dialog.js';

interface DialogArgs {
  heading: string;
  body: string;
  closeOnBackdrop: boolean;
}

const openDialog = (e: Event) => {
  const root = (e.currentTarget as HTMLElement).parentElement!;
  root.querySelector<CrDialog>('cr-dialog')?.show();
};

const closeDialog = (e: Event) => {
  const dialog = (e.currentTarget as HTMLElement).closest('cr-dialog') as CrDialog | null;
  dialog?.hide();
};

const meta: Meta<DialogArgs> = {
  title: 'Components/Dialog',
  component: 'cr-dialog',
  tags: ['autodocs'],
  argTypes: {
    body: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    heading: 'Publish package',
    body: 'Are you sure you want to publish @carlosreyesdev/ui@1.0.0 to the npm registry?',
    closeOnBackdrop: true,
  },
  render: (args) => html`
    <div>
      <cr-button @cr-click=${openDialog}>Open dialog</cr-button>
      <cr-dialog heading=${args.heading} .closeOnBackdrop=${args.closeOnBackdrop}>
        <p style="margin: 0;">${args.body}</p>
        <div slot="footer" style="display: flex; gap: 8px;">
          <cr-button variant="ghost" size="sm" @cr-click=${closeDialog}>Cancel</cr-button>
          <cr-button variant="primary" size="sm" @cr-click=${closeDialog}>Publish</cr-button>
        </div>
      </cr-dialog>
    </div>
  `,
};

export default meta;
type Story = StoryObj<DialogArgs>;

export const Default: Story = {};

export const DestructiveConfirmation: Story = {
  render: () => html`
    <div>
      <cr-button variant="danger" @cr-click=${openDialog}>Delete project</cr-button>
      <cr-dialog heading="Delete project" .closeOnBackdrop=${false}>
        <p style="margin: 0;">
          This action is permanent and cannot be undone. Backdrop dismissal is disabled so the user must explicitly choose an action.
        </p>
        <div slot="footer" style="display: flex; gap: 8px;">
          <cr-button variant="ghost" size="sm" @cr-click=${closeDialog}>Cancel</cr-button>
          <cr-button variant="danger" size="sm" @cr-click=${closeDialog}>Delete permanently</cr-button>
        </div>
      </cr-dialog>
    </div>
  `,
};

export const WithoutFooter: Story = {
  render: () => html`
    <div>
      <cr-button variant="outline" @cr-click=${openDialog}>View release notes</cr-button>
      <cr-dialog heading="v1.0.0 Release Notes">
        <p style="margin: 0; line-height: 1.6;">
          Initial public release with 31 framework-agnostic Lit Web Components, CSS design tokens, and full dark/light theme support.
        </p>
      </cr-dialog>
    </div>
  `,
};

export const ImperativeConfirm: Story = {
  render: () => {
    const runConfirm = (variant: 'primary' | 'danger') => async (e: Event) => {
      const container = (e.currentTarget as HTMLElement).closest('[data-confirm-demo]');
      const output = container?.querySelector<HTMLElement>('[data-result]');
      const accepted = await confirm(
        variant === 'danger'
          ? {
              heading: 'Delete deployment',
              message: 'This deployment and its build logs will be permanently removed.',
              confirmLabel: 'Delete',
              variant: 'danger',
            }
          : {
              heading: 'Promote to production',
              message: 'Deploy build #142 to production traffic immediately?',
              confirmLabel: 'Promote',
              variant: 'primary',
            },
      );
      if (output) {
        output.textContent = `Last result: ${accepted ? 'confirmed (true)' : 'cancelled (false)'}`;
      }
    };

    return html`
      <div
        data-confirm-demo
        style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;"
      >
        <div style="display: flex; gap: 8px;">
          <cr-button size="sm" @cr-click=${runConfirm('primary')}>confirm() primary</cr-button>
          <cr-button size="sm" variant="danger" @cr-click=${runConfirm('danger')}>
            confirm() danger
          </cr-button>
        </div>
        <span
          data-result
          style="font-family: var(--cr-font-label); font-size: var(--cr-text-xs); color: var(--cr-text-muted);"
        >
          Last result: —
        </span>
      </div>
    `;
  },
};
