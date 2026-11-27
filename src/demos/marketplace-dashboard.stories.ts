import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '../index.js';
import type {
  CrCommand,
  CrDialog,
  CrPagination,
  CrSegmentedControl,
  CrSelect,
  CrStat,
  CrTable,
  CrToast,
} from '../index.js';

const meta: Meta = {
  title: 'Demos/Marketplace Dashboard',
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
};

export default meta;
type Story = StoryObj;

function renderMarketplaceDashboard(): HTMLElement {
  const root = document.createElement('div');
  root.className = 'demo-market';

  root.innerHTML = `
    <style>
      .demo-market {
        display: grid;
        grid-template-columns: 260px minmax(0, 1fr);
        min-height: 100vh;
        background: var(--cr-bg);
        color: var(--cr-text);
        font-family: var(--cr-font-sans);
      }

      .demo-market * {
        box-sizing: border-box;
      }

      .mkt-nav {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-4);
        padding: var(--cr-space-5) var(--cr-space-4);
        background: var(--cr-surface);
        border-right: 1px solid var(--cr-border);
      }

      .mkt-nav__links {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-1);
      }

      .mkt-nav__item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--cr-space-2) var(--cr-space-3);
        border-radius: var(--cr-radius-sm);
        border: 1px solid transparent;
        background: transparent;
        color: var(--cr-text-secondary);
        font-family: var(--cr-font-display);
        font-size: var(--cr-text-xs);
        cursor: pointer;
        text-align: left;
      }

      .mkt-nav__item--active {
        background: var(--cr-surface-elevated);
        border-color: var(--cr-border-strong);
        color: var(--cr-accent-text);
      }

      .mkt-body {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }

      .mkt-topbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-3);
        padding: var(--cr-space-3) var(--cr-space-6);
        border-bottom: 1px solid var(--cr-border);
        background: var(--cr-bg);
      }

      .mkt-content {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-5);
        padding: var(--cr-space-6);
        max-width: 1280px;
        width: 100%;
        margin: 0 auto;
      }

      .mkt-header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-4);
      }

      .mkt-stats {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: var(--cr-space-4);
      }

      .mkt-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-3);
        margin-bottom: var(--cr-space-4);
      }

      .mkt-toolbar__filters {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--cr-space-2);
      }

      .mkt-table-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: var(--cr-space-4);
        flex-wrap: wrap;
        gap: var(--cr-space-3);
      }

      .mkt-grid-2 {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--cr-space-4);
      }

      .mkt-form-stack {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-4);
      }

      .mkt-toast-anchor {
        position: fixed;
        right: var(--cr-space-5);
        bottom: var(--cr-space-5);
        z-index: 60;
      }

      @media (max-width: 1024px) {
        .mkt-stats {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .mkt-grid-2 {
          grid-template-columns: 1fr;
        }
      }

      @media (max-width: 820px) {
        .demo-market {
          grid-template-columns: 1fr;
        }
        .mkt-nav {
          display: none;
        }
      }
    </style>

    <aside class="mkt-nav">
      <div style="display: flex; align-items: center; justify-content: space-between;">
        <cr-logo variant="horizontal" size="sm"></cr-logo>
        <cr-badge variant="mint" size="sm">OPS</cr-badge>
      </div>

      <cr-divider label="KOVA MARKET"></cr-divider>

      <nav class="mkt-nav__links" aria-label="Dashboard sections">
        <button type="button" class="mkt-nav__item mkt-nav__item--active">
          <span>Overview</span>
          <cr-badge size="sm" variant="mint">Live</cr-badge>
        </button>
        <button type="button" class="mkt-nav__item">
          <span>Orders</span>
          <cr-badge size="sm">142</cr-badge>
        </button>
        <button type="button" class="mkt-nav__item">
          <span>Catalog</span>
          <cr-badge size="sm">38</cr-badge>
        </button>
        <button type="button" class="mkt-nav__item">
          <span>Payouts</span>
          <cr-badge size="sm" variant="violet">$4.2k</cr-badge>
        </button>
      </nav>

      <div style="margin-top: auto; display: flex; flex-direction: column; gap: 12px;">
        <cr-card variant="outlined" padding="sm">
          <cr-text size="xs" weight="bold" mono>Store API Key</cr-text>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 8px; gap: 6px;">
            <cr-code>kv_live_98a2...</cr-code>
            <cr-copy-button size="sm" variant="ghost" icon-only value="kv_live_98a2f40c11b9"></cr-copy-button>
          </div>
        </cr-card>
        <cr-progress label="Monthly GMV goal" value="78" show-value></cr-progress>
      </div>
    </aside>

    <div class="mkt-body">
      <header class="mkt-topbar">
        <cr-breadcrumb>
          <cr-breadcrumb-item href="#kova">Kova Market</cr-breadcrumb-item>
          <cr-breadcrumb-item href="#seller">Seller Hub</cr-breadcrumb-item>
          <cr-breadcrumb-item>Overview</cr-breadcrumb-item>
        </cr-breadcrumb>

        <div style="display: flex; align-items: center; gap: 10px;">
          <cr-button id="mkt-cmd-btn" size="sm" variant="outline">
            Quick search <cr-kbd>⌘K</cr-kbd>
          </cr-button>
          <cr-button id="new-listing-btn" size="sm" variant="primary">+ New listing</cr-button>
          <cr-dropdown align="end">
            <cr-avatar slot="trigger" name="Elena Vance" size="sm" status="online" style="cursor: pointer;"></cr-avatar>
            <cr-menu-item value="store">View storefront</cr-menu-item>
            <cr-menu-item value="payouts">Payout settings</cr-menu-item>
            <cr-menu-item value="signout" variant="danger">Sign out</cr-menu-item>
          </cr-dropdown>
        </div>
      </header>

      <main class="mkt-content">
        <cr-alert variant="info" heading="Scheduled payout ready" dismissible>
          Your weekly settlement of <strong>$4,280.00</strong> is queued for bank transfer.
          <cr-link href="#payouts" style="margin-left: 6px;">Review breakdown</cr-link>
        </cr-alert>

        <div class="mkt-header">
          <div>
            <cr-heading level="1" size="2xl">Seller Operations</cr-heading>
            <cr-text size="sm" tone="muted">Real-time orders, inventory velocity, and settlement health.</cr-text>
          </div>
          <cr-segmented-control id="period-control" label="Reporting period"></cr-segmented-control>
        </div>

        <section class="mkt-stats">
          <cr-stat id="stat-gmv" label="Gross Volume" value="$48,920" delta="+14.2%" trend="up" hint="vs previous period"></cr-stat>
          <cr-stat id="stat-orders" label="Orders Fulfilled" value="612" delta="+8.4%" trend="up" hint="99.1% on-time SLA"></cr-stat>
          <cr-stat id="stat-refunds" label="Refund Rate" value="1.2%" delta="-0.4%" trend="down" hint="Below 2% target"></cr-stat>
          <cr-stat id="stat-aov" label="Avg Order Value" value="$79.90" delta="0.0%" trend="neutral" hint="38 active SKUs"></cr-stat>
        </section>

        <cr-tabs active="orders">
          <cr-tab slot="tab" panel="orders">Recent Orders</cr-tab>
          <cr-tab slot="tab" panel="fulfillment">Fulfillment & SLA</cr-tab>
          <cr-tab slot="tab" panel="loading">Skeleton Preview</cr-tab>

          <cr-tab-panel name="orders">
            <div class="mkt-toolbar">
              <div class="mkt-toolbar__filters">
                <cr-input id="order-search" size="sm" placeholder="Search order or buyer..." clearable style="width: 240px;"></cr-input>
                <cr-select id="status-filter" size="sm" style="width: 160px;"></cr-select>
                <cr-popover placement="bottom" align="start" label="Advanced filters">
                  <cr-button slot="trigger" size="sm" variant="outline">Filters</cr-button>
                  <div style="display: flex; flex-direction: column; gap: 12px; width: 240px;">
                    <cr-slider label="Min order total" min="0" max="500" step="25" value="50" unit="$"></cr-slider>
                    <cr-checkbox checked>Express shipping only</cr-checkbox>
                    <cr-checkbox>Flagged for review</cr-checkbox>
                  </div>
                </cr-popover>
              </div>
              <div id="active-filters" style="display: flex; gap: 6px; flex-wrap: wrap;">
                <cr-tag size="sm" variant="outline" removable>Region: LATAM</cr-tag>
                <cr-tag size="sm" variant="mint" removable>Verified Buyers</cr-tag>
              </div>
            </div>

            <cr-table id="orders-table" striped hoverable></cr-table>
            <cr-empty-state
              id="orders-empty"
              compact
              heading="No matching orders"
              description="Adjust your search query or clear the status filter."
              style="display: none; margin-top: 12px;"
            >
              <cr-button id="reset-filters-btn" slot="actions" size="sm" variant="outline">Reset filters</cr-button>
            </cr-empty-state>

            <div class="mkt-table-footer">
              <cr-text id="orders-count" size="xs" tone="muted" mono>Showing 6 of 142 orders</cr-text>
              <cr-pagination id="orders-pagination" page="1" total-pages="8"></cr-pagination>
            </div>
          </cr-tab-panel>

          <cr-tab-panel name="fulfillment">
            <div class="mkt-grid-2">
              <cr-card variant="outlined" padding="md">
                <cr-heading level="4" size="sm" slot="header">Warehouse Dispatch SLA</cr-heading>
                <div style="display: flex; flex-direction: column; gap: 14px;">
                  <cr-progress label="Same-day packaging" value="92" show-value></cr-progress>
                  <cr-progress label="Carrier handoff" value="86" show-value></cr-progress>
                  <cr-progress label="Customs clearance" value="64" show-value></cr-progress>
                </div>
              </cr-card>
              <cr-card variant="outlined" padding="md">
                <cr-heading level="4" size="sm" slot="header">Automation Rules</cr-heading>
                <div style="display: flex; flex-direction: column; gap: 12px;">
                  <cr-switch checked>Auto-capture verified payments</cr-switch>
                  <cr-switch checked>Send tracking webhook to buyers</cr-switch>
                  <cr-switch>Hold orders above $1,500 for manual review</cr-switch>
                </div>
              </cr-card>
            </div>
          </cr-tab-panel>

          <cr-tab-panel name="loading">
            <cr-card variant="outlined" padding="md">
              <cr-heading level="4" size="sm" slot="header">Async Analytics Widget Placeholder</cr-heading>
              <div style="display: flex; flex-direction: column; gap: 12px;">
                <div style="display: flex; align-items: center; gap: 12px;">
                  <cr-skeleton variant="circle" width="40px" height="40px"></cr-skeleton>
                  <div style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
                    <cr-skeleton variant="text" width="35%"></cr-skeleton>
                    <cr-skeleton variant="text" width="60%"></cr-skeleton>
                  </div>
                </div>
                <cr-skeleton variant="rect" width="100%" height="120px"></cr-skeleton>
              </div>
            </cr-card>
          </cr-tab-panel>
        </cr-tabs>
      </main>
    </div>

    <cr-dialog id="listing-dialog" heading="Create Marketplace Listing">
      <div class="mkt-form-stack">
        <cr-input id="listing-title" label="Product title" placeholder="Mechanical Keycap Set — Mint Edition" required></cr-input>
        <cr-select id="listing-category" label="Category"></cr-select>
        <cr-textarea label="Description" rows="3" placeholder="Highlight materials, dimensions, and shipping lead time..."></cr-textarea>
        <cr-file-upload label="Upload product gallery" hint="PNG or WebP up to 5 MB" accept=".png,.webp,.jpg" multiple></cr-file-upload>
        <cr-checkbox checked>Publish immediately to storefront</cr-checkbox>
      </div>
      <div slot="footer" style="display: flex; gap: 8px;">
        <cr-button id="cancel-listing-btn" variant="ghost" size="sm">Cancel</cr-button>
        <cr-button id="save-listing-btn" variant="primary" size="sm">Publish listing</cr-button>
      </div>
    </cr-dialog>

    <cr-command id="mkt-command" placeholder="Jump to order, SKU, or action..."></cr-command>

    <div class="mkt-toast-anchor">
      <cr-toast id="mkt-toast" variant="success" duration="2500"></cr-toast>
    </div>
  `;

  const toast = root.querySelector<CrToast>('#mkt-toast')!;
  const showToast = (msg: string, variant: 'info' | 'success' | 'warning' | 'danger' = 'success') => {
    toast.variant = variant;
    toast.textContent = msg;
    toast.show();
  };

  // Period segmented control -> updates KPI stats
  const periodMetrics: Record<string, [string, string, string, string]> = {
    '7d': ['$12,480', '154', '0.9%', '$81.04'],
    '30d': ['$48,920', '612', '1.2%', '$79.90'],
    '90d': ['$142,350', '1,804', '1.4%', '$78.91'],
  };

  const periodControl = root.querySelector<CrSegmentedControl>('#period-control')!;
  periodControl.options = [
    { value: '7d', label: '7d' },
    { value: '30d', label: '30d' },
    { value: '90d', label: '90d' },
  ];
  periodControl.value = '30d';
  periodControl.addEventListener('cr-change', (e: Event) => {
    const period = (e as CustomEvent<{ value: string }>).detail.value;
    const [gmv, orders, refunds, aov] = periodMetrics[period];
    root.querySelector<CrStat>('#stat-gmv')!.value = gmv;
    root.querySelector<CrStat>('#stat-orders')!.value = orders;
    root.querySelector<CrStat>('#stat-refunds')!.value = refunds;
    root.querySelector<CrStat>('#stat-aov')!.value = aov;
    showToast(`Updated metrics for ${period} window`, 'info');
  });

  // Orders table + filtering
  const allOrders = [
    { id: 'KV-9041', buyer: 'Sofia Morales', item: 'CR Studio Desk Mat', total: 64, status: 'Shipped' },
    { id: 'KV-9042', buyer: 'Diego Herrera', item: 'Mint Mechanical Keycaps', total: 129, status: 'Processing' },
    { id: 'KV-9043', buyer: 'Maya Lin', item: 'Aluminum USB-C Dock', total: 185, status: 'Delivered' },
    { id: 'KV-9044', buyer: 'Lucas Romero', item: 'Monospace Poster Pack', total: 42, status: 'Shipped' },
    { id: 'KV-9045', buyer: 'Camila Vega', item: 'Ergonomic Split Wrist Rest', total: 58, status: 'Pending' },
    { id: 'KV-9046', buyer: 'Andres Silva', item: 'Noise-Isolating Mic Arm', total: 149, status: 'Delivered' },
  ];

  const table = root.querySelector<CrTable>('#orders-table')!;
  table.columns = [
    { key: 'id', label: 'Order ID', sortable: true },
    { key: 'buyer', label: 'Buyer', sortable: true },
    { key: 'item', label: 'Product' },
    { key: 'total', label: 'Total ($)', sortable: true, align: 'right' },
    { key: 'status', label: 'Status', sortable: true },
  ];

  const statusFilter = root.querySelector<CrSelect>('#status-filter')!;
  statusFilter.options = [
    { value: 'all', label: 'All statuses' },
    { value: 'Delivered', label: 'Delivered' },
    { value: 'Shipped', label: 'Shipped' },
    { value: 'Processing', label: 'Processing' },
    { value: 'Pending', label: 'Pending' },
  ];
  statusFilter.value = 'all';

  let searchQuery = '';
  let statusValue = 'all';

  const applyFilters = () => {
    const filtered = allOrders.filter((row) => {
      const matchesStatus = statusValue === 'all' || row.status === statusValue;
      const matchesSearch =
        !searchQuery ||
        `${row.id} ${row.buyer} ${row.item}`.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
    table.rows = filtered;
    const emptyEl = root.querySelector<HTMLElement>('#orders-empty')!;
    table.style.display = filtered.length === 0 ? 'none' : 'block';
    emptyEl.style.display = filtered.length === 0 ? 'block' : 'none';
    root.querySelector('#orders-count')!.textContent = `Showing ${filtered.length} of ${allOrders.length} orders`;
  };
  applyFilters();

  root.querySelector('#order-search')!.addEventListener('cr-input', (e: Event) => {
    searchQuery = (e as CustomEvent<{ value: string }>).detail.value;
    applyFilters();
  });

  statusFilter.addEventListener('cr-change', (e: Event) => {
    statusValue = (e as CustomEvent<{ value: string }>).detail.value;
    applyFilters();
  });

  root.querySelector('#reset-filters-btn')!.addEventListener('cr-click', () => {
    searchQuery = '';
    statusValue = 'all';
    statusFilter.value = 'all';
    (root.querySelector('#order-search') as HTMLInputElement).value = '';
    applyFilters();
  });

  root.querySelector('#active-filters')!.addEventListener('cr-remove', (e: Event) => {
    (e.target as HTMLElement).remove();
    showToast('Filter chip removed', 'info');
  });

  root.querySelector<CrPagination>('#orders-pagination')!.addEventListener('cr-page-change', (e: Event) => {
    const page = (e as CustomEvent<{ page: number }>).detail.page;
    showToast(`Loaded orders page ${page}`, 'info');
  });

  // Listing modal & command palette
  const categorySelect = root.querySelector<CrSelect>('#listing-category')!;
  categorySelect.options = [
    { value: 'hardware', label: 'Desk Hardware' },
    { value: 'keyboards', label: 'Keyboards & Keycaps' },
    { value: 'prints', label: 'Studio Prints' },
  ];
  categorySelect.value = 'keyboards';

  const dialog = root.querySelector<CrDialog>('#listing-dialog')!;
  root.querySelector('#new-listing-btn')!.addEventListener('cr-click', () => dialog.show());
  root.querySelector('#cancel-listing-btn')!.addEventListener('cr-click', () => dialog.hide());
  root.querySelector('#save-listing-btn')!.addEventListener('cr-click', () => {
    dialog.hide();
    showToast('New listing published to Kova Market');
  });

  const command = root.querySelector<CrCommand>('#mkt-command')!;
  command.items = [
    { id: 'listing', label: 'Create new listing', group: 'Actions', shortcut: 'N' },
    { id: 'payout', label: 'Download settlement CSV', group: 'Payouts', shortcut: 'E' },
    { id: 'pending', label: 'Filter pending orders', group: 'Orders' },
  ];
  root.querySelector('#mkt-cmd-btn')!.addEventListener('cr-click', () => command.show());
  command.addEventListener('cr-select', (e: Event) => {
    const id = (e as CustomEvent<{ item: { id: string } }>).detail.item.id;
    if (id === 'listing') dialog.show();
    if (id === 'payout') showToast('Settlement CSV downloaded');
    if (id === 'pending') {
      statusValue = 'Pending';
      statusFilter.value = 'Pending';
      applyFilters();
    }
  });

  return root;
}

export const Fullscreen: Story = {
  render: () => renderMarketplaceDashboard(),
};
