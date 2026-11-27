import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './skeleton.js';

const meta: Meta = {
  title: 'Components/Skeleton',
  component: 'cr-skeleton',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const CardPlaceholder: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 340px;">
      <div style="display: flex; align-items: center; gap: 12px;">
        <cr-skeleton variant="circle"></cr-skeleton>
        <div style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
          <cr-skeleton variant="text" width="60%"></cr-skeleton>
          <cr-skeleton variant="text" width="40%"></cr-skeleton>
        </div>
      </div>
      <cr-skeleton variant="rect" height="96px"></cr-skeleton>
    </div>
  `,
};
