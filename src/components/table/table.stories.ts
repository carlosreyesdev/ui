import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './table.js';
import type { TableColumn } from './table.js';

const columns: TableColumn[] = [
  { key: 'component', label: 'Component', sortable: true },
  { key: 'category', label: 'Category', sortable: true },
  { key: 'gzip', label: 'Gzip (kB)', sortable: true, align: 'right' },
];

const rows = [
  { component: '<cr-button>', category: 'Actions', gzip: 1.95 },
  { component: '<cr-input>', category: 'Forms', gzip: 2.06 },
  { component: '<cr-logo>', category: 'Brand', gzip: 1.34 },
  { component: '<cr-tabs>', category: 'Navigation', gzip: 1.77 },
  { component: '<cr-dialog>', category: 'Overlays', gzip: 1.79 },
];

const meta: Meta = {
  title: 'Components/Table',
  component: 'cr-table',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Sortable: Story = {
  render: () => html`
    <cr-table
      style="max-width: 680px;"
      .columns=${columns}
      .rows=${rows}
      striped
      hoverable
    ></cr-table>
  `,
};
