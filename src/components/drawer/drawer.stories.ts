import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './drawer.js';
import '../button/button.js';
import type { CrDrawer } from './drawer.js';

const meta: Meta = {
  title: 'Components/Drawer',
  component: 'cr-drawer',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Interactive: Story = {
  render: () => {
    const open = (e: Event) => {
      const drawer = (e.currentTarget as HTMLElement).parentElement!.querySelector<CrDrawer>(
        'cr-drawer',
      );
      drawer?.show();
    };
    const close = (e: Event) => {
      const drawer = (e.currentTarget as HTMLElement).closest('cr-drawer') as CrDrawer | null;
      drawer?.hide();
    };

    return html`
      <div>
        <cr-button @cr-click=${open}>Open drawer</cr-button>
        <cr-drawer heading="Settings" placement="right">
          <p style="margin: 0;">Configure workspace tokens, theme preferences, and build targets.</p>
          <div slot="footer" style="display: flex; gap: 8px;">
            <cr-button variant="ghost" size="sm" @cr-click=${close}>Cancel</cr-button>
            <cr-button variant="primary" size="sm" @cr-click=${close}>Save</cr-button>
          </div>
        </cr-drawer>
      </div>
    `;
  },
};
