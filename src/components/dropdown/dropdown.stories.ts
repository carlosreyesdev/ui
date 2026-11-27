import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './dropdown.js';
import '../button/button.js';

const meta: Meta = {
  title: 'Components/Dropdown',
  component: 'cr-dropdown',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <div style="padding-bottom: 140px;">
      <cr-dropdown>
        <cr-button slot="trigger" variant="outline" size="sm">Actions ▾</cr-button>
        <cr-menu-item value="edit">Edit component</cr-menu-item>
        <cr-menu-item value="duplicate">Duplicate</cr-menu-item>
        <cr-menu-item value="archive" disabled>Archive</cr-menu-item>
        <cr-menu-item value="delete" variant="danger">Delete</cr-menu-item>
      </cr-dropdown>
    </div>
  `,
};
