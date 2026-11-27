import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './dropdown.js';
import '../button/button.js';
import type { DropdownAlign } from './dropdown.js';

interface DropdownArgs {
  align: DropdownAlign;
  open: boolean;
}

const meta: Meta<DropdownArgs> = {
  title: 'Components/Dropdown',
  component: 'cr-dropdown',
  tags: ['autodocs'],
  args: {
    align: 'start',
    open: false,
  },
  render: (args) => html`
    <div style="padding-bottom: 160px; display: flex; justify-content: ${args.align === 'end' ? 'flex-end' : 'flex-start'};">
      <cr-dropdown align=${args.align} ?open=${args.open}>
        <cr-button slot="trigger" variant="outline" size="sm">Actions ▾</cr-button>
        <cr-menu-item value="edit">Edit component</cr-menu-item>
        <cr-menu-item value="duplicate">Duplicate</cr-menu-item>
        <cr-menu-item value="archive" disabled>Archive</cr-menu-item>
        <cr-menu-item value="delete" variant="danger">Delete</cr-menu-item>
      </cr-dropdown>
    </div>
  `,
};

export default meta;
type Story = StoryObj<DropdownArgs>;

export const Default: Story = {};

export const EndAligned: Story = {
  args: {
    align: 'end',
  },
};

export const OpenByDefault: Story = {
  args: {
    open: true,
  },
};
