import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './pagination.js';

interface PaginationArgs {
  page: number;
  totalPages: number;
  siblingCount: number;
}

const meta: Meta<PaginationArgs> = {
  title: 'Components/Pagination',
  component: 'cr-pagination',
  tags: ['autodocs'],
  args: {
    page: 5,
    totalPages: 12,
    siblingCount: 1,
  },
  render: (args) => html`
    <cr-pagination
      .page=${args.page}
      .totalPages=${args.totalPages}
      .siblingCount=${args.siblingCount}
    ></cr-pagination>
  `,
};

export default meta;
type Story = StoryObj<PaginationArgs>;

export const Default: Story = {};

export const Ranges: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px;">
      <cr-pagination page="1" total-pages="5"></cr-pagination>
      <cr-pagination page="6" total-pages="12"></cr-pagination>
      <cr-pagination page="12" total-pages="12" sibling-count="2"></cr-pagination>
    </div>
  `,
};
