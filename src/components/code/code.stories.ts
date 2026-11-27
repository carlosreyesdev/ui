import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './code.js';

const meta: Meta = {
  title: 'Components/Code',
  component: 'cr-code',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const InlineUsage: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 560px; line-height: 1.7;">
      <p style="margin: 0;">
        Install the package with <cr-code>pnpm add carlosreyesdev-ui</cr-code> and import
        <cr-code variant="default">carlosreyesdev-ui/tokens.css</cr-code> once at your root.
      </p>
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <cr-code variant="accent">accent (default)</cr-code>
        <cr-code variant="default">default</cr-code>
        <cr-code variant="violet">violet</cr-code>
      </div>
    </div>
  `,
};
