import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './dialog.js';
import '../button/button.js';
import type { CrDialog } from './dialog.js';

const meta: Meta = {
  title: 'Components/Dialog',
  component: 'cr-dialog',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Interactive: Story = {
  render: () => {
    const openDialog = (e: Event) => {
      const root = (e.currentTarget as HTMLElement).parentElement!;
      const dialog = root.querySelector<CrDialog>('cr-dialog');
      dialog?.show();
    };
    const closeDialog = (e: Event) => {
      const dialog = (e.currentTarget as HTMLElement).closest('cr-dialog') as CrDialog | null;
      dialog?.hide();
    };

    return html`
      <div>
        <cr-button @cr-click=${openDialog}>Open dialog</cr-button>
        <cr-dialog heading="Publish package">
          <p style="margin: 0;">
            Are you sure you want to publish <code>carlosreyesdev-ui@1.0.0</code> to the npm registry?
          </p>
          <div slot="footer" style="display: flex; gap: 8px;">
            <cr-button variant="ghost" size="sm" @cr-click=${closeDialog}>Cancel</cr-button>
            <cr-button variant="primary" size="sm" @cr-click=${closeDialog}>Publish</cr-button>
          </div>
        </cr-dialog>
      </div>
    `;
  },
};
