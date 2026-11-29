import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';
import './table.js';
import '../badge/badge.js';
import type { SortDirection, TableColumn } from './table.js';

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

interface TableArgs {
  striped: boolean;
  hoverable: boolean;
  compact: boolean;
  sortKey: string;
  sortDirection: SortDirection;
  emptyText: string;
}

const meta: Meta<TableArgs> = {
  title: 'Components/Table',
  component: 'cr-table',
  tags: ['autodocs'],
  argTypes: {
    sortKey: {
      control: 'select',
      options: ['', 'component', 'category', 'gzip'],
    },
  },
  args: {
    striped: true,
    hoverable: true,
    compact: false,
    sortKey: '',
    sortDirection: 'asc',
    emptyText: 'No records available.',
  },
  render: (args) => html`
    <cr-table
      style="max-width: 680px;"
      .columns=${columns}
      .rows=${rows}
      sort-key=${args.sortKey || nothing}
      sort-direction=${args.sortDirection}
      empty-text=${args.emptyText}
      ?striped=${args.striped}
      ?hoverable=${args.hoverable}
      ?compact=${args.compact}
    ></cr-table>
  `,
};

export default meta;
type Story = StoryObj<TableArgs>;

export const Default: Story = {};

export const Compact: Story = {
  args: {
    compact: true,
    striped: true,
  },
};

export const EmptyState: Story = {
  render: () => html`
    <cr-table
      style="max-width: 680px;"
      .columns=${columns}
      .rows=${[]}
      empty-text="No matching components found."
    ></cr-table>
  `,
};

export const CustomCellRenderer: Story = {
  render: () => {
    const customColumns: TableColumn[] = [
      { key: 'component', label: 'Component', sortable: true },
      {
        key: 'status',
        label: 'Status',
        sortable: true,
        render: (value) => html`
          <cr-badge size="sm" variant=${value === 'stable' ? 'mint' : 'violet'}>
            ${String(value)}
          </cr-badge>
        `,
      },
      { key: 'gzip', label: 'Gzip (kB)', sortable: true, align: 'right' },
    ];
    const customRows = [
      { component: '<cr-button>', status: 'stable', gzip: 1.95 },
      { component: '<cr-drawer>', status: 'stable', gzip: 1.87 },
      { component: '<cr-toaster>', status: 'new', gzip: 2.31 },
    ];

    return html`
      <cr-table style="max-width: 680px;" .columns=${customColumns} .rows=${customRows}></cr-table>
    `;
  },
};
