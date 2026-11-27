import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './avatar.js';

const meta: Meta = {
  title: 'Components/Avatar',
  component: 'cr-avatar',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Variants: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px;">
      <cr-avatar name="Carlos Reyes" size="sm" status="online"></cr-avatar>
      <cr-avatar name="Carlos Reyes" size="md" status="busy"></cr-avatar>
      <cr-avatar name="Carlos Reyes" size="lg" shape="circle" status="offline"></cr-avatar>
    </div>
  `,
};
