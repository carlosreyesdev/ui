import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './dialog.js';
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
