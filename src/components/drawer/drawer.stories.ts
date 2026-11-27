import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './drawer.js';
import '../button/button.js';
import type { CrDrawer, DrawerPlacement } from './drawer.js';

interface DrawerArgs {
  heading: string;
  placement: DrawerPlacement;
  closeOnBackdrop: boolean;
}

const openDrawer = (e: Event) => {
  const root = (e.currentTarget as HTMLElement).parentElement!;
  root.querySelector<CrDrawer>('cr-drawer')?.show();
};

const closeDrawer = (e: Event) => {
  const drawer = (e.currentTarget as HTMLElement).closest('cr-drawer') as CrDrawer | null;
  drawer?.hide();
};

const meta: Meta<DrawerArgs> = {
  title: 'Components/Drawer',
  component: 'cr-drawer',
  tags: ['autodocs'],
  args: {
    heading: 'Workspace settings',
    placement: 'right',
    closeOnBackdrop: true,
  },
  render: (args) => html`
    <div>
      <cr-button @cr-click=${openDrawer}>Open drawer (${args.placement})</cr-button>
      <cr-drawer
        heading=${args.heading}
        placement=${args.placement}
        .closeOnBackdrop=${args.closeOnBackdrop}
      >
        <p style="margin: 0; line-height: 1.6;">
          Configure workspace tokens, theme preferences, and build targets without leaving the current view.
        </p>
        <div slot="footer" style="display: flex; gap: 8px;">
          <cr-button variant="ghost" size="sm" @cr-click=${closeDrawer}>Cancel</cr-button>
          <cr-button variant="primary" size="sm" @cr-click=${closeDrawer}>Save</cr-button>
        </div>
      </cr-drawer>
    </div>
  `,
};

export default meta;
type Story = StoryObj<DrawerArgs>;

export const Default: Story = {};

export const Placements: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 12px;">
      <div>
        <cr-button variant="outline" size="sm" @cr-click=${openDrawer}>Right</cr-button>
        <cr-drawer heading="Right drawer" placement="right">
          <p style="margin: 0;">Anchored to the right edge of the viewport.</p>
        </cr-drawer>
      </div>
      <div>
        <cr-button variant="outline" size="sm" @cr-click=${openDrawer}>Left</cr-button>
        <cr-drawer heading="Navigation" placement="left">
          <p style="margin: 0;">Anchored to the left edge of the viewport.</p>
        </cr-drawer>
      </div>
      <div>
        <cr-button variant="outline" size="sm" @cr-click=${openDrawer}>Bottom</cr-button>
        <cr-drawer heading="Quick actions" placement="bottom">
          <p style="margin: 0;">Bottom sheet anchored to the bottom of the viewport.</p>
        </cr-drawer>
      </div>
    </div>
  `,
};
