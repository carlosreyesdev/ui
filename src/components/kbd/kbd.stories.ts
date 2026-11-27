import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './kbd.js';

const meta: Meta = {
  title: 'Components/Kbd',
  component: 'cr-kbd',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Shortcuts: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 6px; font-size: var(--cr-text-sm);">
      <span>Open command palette:</span>
      <cr-kbd>⌘</cr-kbd>
      <span>+</span>
      <cr-kbd>K</cr-kbd>
    </div>
  `,
};
