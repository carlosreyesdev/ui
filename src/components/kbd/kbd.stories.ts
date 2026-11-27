import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './kbd.js';

interface KbdArgs {
  key: string;
}

const meta: Meta<KbdArgs> = {
  title: 'Components/Kbd',
  component: 'cr-kbd',
  tags: ['autodocs'],
  argTypes: {
    key: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    key: '⌘',
  },
  render: (args) => html`<cr-kbd>${args.key}</cr-kbd>`,
};

export default meta;
type Story = StoryObj<KbdArgs>;

export const Default: Story = {};

export const Shortcuts: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px; font-size: var(--cr-text-sm);">
      <div style="display: flex; align-items: center; gap: 6px;">
        <span>Open command palette:</span>
        <cr-kbd>⌘</cr-kbd>
        <span>+</span>
        <cr-kbd>K</cr-kbd>
      </div>
      <div style="display: flex; align-items: center; gap: 6px;">
        <span>Save file:</span>
        <cr-kbd>Ctrl</cr-kbd>
        <span>+</span>
        <cr-kbd>S</cr-kbd>
      </div>
      <div style="display: flex; align-items: center; gap: 6px;">
        <span>Dismiss dialog:</span>
        <cr-kbd>Esc</cr-kbd>
      </div>
    </div>
  `,
};
