import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './pagination.js';

const meta: Meta = {
  title: 'Components/Pagination',
  component: 'cr-pagination',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px;">
      <cr-pagination page="1" total-pages="5"></cr-pagination>
      <cr-pagination page="6" total-pages="12"></cr-pagination>
    </div>
  `,
};
