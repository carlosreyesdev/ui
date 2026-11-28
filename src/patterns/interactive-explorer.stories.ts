import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { LitElement, css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { resetStyles } from '../styles/shared.js';
import '../components/alert/alert.js';
import '../components/avatar/avatar.js';
import '../components/badge/badge.js';
import '../components/button/button.js';
import '../components/checkbox/checkbox.js';
import '../components/code/code.js';
import '../components/code-block/code-block.js';
import '../components/copy-button/copy-button.js';
import '../components/divider/divider.js';
import '../components/drawer/drawer.js';
import '../components/dropdown/dropdown.js';
import '../components/empty-state/empty-state.js';
import '../components/heading/heading.js';
import '../components/icon-button/icon-button.js';
import '../components/input/input.js';
import '../components/pagination/pagination.js';
import '../components/popover/popover.js';
import '../components/segmented-control/segmented-control.js';
import '../components/select/select.js';
import '../components/skeleton/skeleton.js';
import '../components/spinner/spinner.js';
import '../components/tag/tag.js';
import '../components/text/text.js';
import '../components/toast/toast.js';
import '../components/tooltip/tooltip.js';
import type { ToastVariant } from '../components/toast/toast.js';

type DeployStatus = 'live' | 'degraded' | 'building';
type ViewMode = 'loaded' | 'loading' | 'empty' | 'error';

interface DeploymentRecord {
  id: string;
  service: string;
  owner: string;
  status: DeployStatus;
  region: 'us-east' | 'eu-west' | 'sa-east';
  commit: string;
  latency: string;
  updated: string;
  url: string;
  logs: string;
}

const DEPLOYMENTS: DeploymentRecord[] = [
  {
    id: 'dep_94a1f8c0',
    service: 'edge-router',
    owner: 'Carlos Reyes',
    status: 'live',
    region: 'us-east',
    commit: '7f3c91a',
    latency: '22 ms',
    updated: '4m ago',
    url: 'https://edge-router.carlosreyes.dev',
    logs: `[14:12:04] boot worker=edge-router region=us-east
[14:12:04] routes loaded=48 checksum=7f3c91a
[14:12:05] healthcheck 200 OK (11ms)
[14:12:06] traffic shifted 100% -> dep_94a1f8c0`,
  },
  {
    id: 'dep_83b2e19d',
    service: 'docs-cdn',
    owner: 'Elena Vargas',
    status: 'live',
    region: 'eu-west',
    commit: 'a14b802',
    latency: '18 ms',
    updated: '19m ago',
    url: 'https://docs.carlosreyes.dev',
    logs: `[13:57:10] bundle verified assets=114 gzip=41.2KB
[13:57:11] cache purge queued edge=eu-west
[13:57:12] healthcheck 200 OK (9ms)`,
  },
  {
    id: 'dep_71c9d03e',
    service: 'auth-worker',
    owner: 'Diego Morales',
    status: 'degraded',
    region: 'us-east',
    commit: '4e09bc7',
    latency: '148 ms',
    updated: '27m ago',
    url: 'https://auth.carlosreyes.dev',
    logs: `[13:49:02] warn upstream jwks fetch slow (134ms)
[13:49:18] retry=1 succeeded status=200
[13:49:44] p95 latency above 120ms threshold`,
  },
  {
    id: 'dep_65e0b77a',
    service: 'storybook-preview',
    owner: 'Carlos Reyes',
    status: 'building',
    region: 'sa-east',
    commit: '9d2f51c',
    latency: '--',
    updated: 'Just now',
    url: 'https://preview.carlosreyes.dev',
    logs: `[14:16:01] pnpm run build:cem completed (0.8s)
[14:16:03] vite bundling 42 component entries
[14:16:07] uploading static preview artifacts...`,
  },
  {
    id: 'dep_54a8c12f',
    service: 'token-registry',
    owner: 'Sofia Navarro',
    status: 'live',
    region: 'eu-west',
    commit: 'c8821fe',
    latency: '15 ms',
    updated: '1h ago',
    url: 'https://tokens.carlosreyes.dev',
    logs: `[13:02:14] tokens.css published size=1.2KB gzip
[13:02:14] dark/light contrast audit passed (AA/AAA)
[13:02:15] healthcheck 200 OK (6ms)`,
  },
  {
    id: 'dep_42f1a90b',
    service: 'webhook-relay',
    owner: 'Mateo Silva',
    status: 'live',
    region: 'us-east',
    commit: '1b74e30',
    latency: '31 ms',
    updated: '2h ago',
    url: 'https://hooks.carlosreyes.dev',
    logs: `[12:14:22] tls=1.3 enforced for 14 webhook targets
[12:14:23] queue depth=0 worker=healthy`,
  },
  {
    id: 'dep_39d4e55c',
    service: 'media-optimizer',
    owner: 'Elena Vargas',
    status: 'degraded',
    region: 'sa-east',
    commit: '6a31d99',
    latency: '164 ms',
    updated: '3h ago',
    url: 'https://media.carlosreyes.dev',
    logs: `[11:09:40] warn avif encoder queue saturation (82%)
[11:10:02] fallback webp active for batch #402`,
  },
  {
    id: 'dep_28b7c44e',
    service: 'course-api',
    owner: 'Carlos Reyes',
    status: 'live',
    region: 'sa-east',
    commit: 'f051c82',
    latency: '27 ms',
    updated: '5h ago',
    url: 'https://courses-api.carlosreyes.dev',
    logs: `[09:11:08] migrations up to date (v18)
[09:11:09] read replica connected latency=4ms`,
  },
  {
    id: 'dep_17c3a88d',
    service: 'search-index',
    owner: 'Diego Morales',
    status: 'live',
    region: 'eu-west',
    commit: '3c90b11',
    latency: '19 ms',
    updated: '6h ago',
    url: 'https://search.carlosreyes.dev',
    logs: `[08:22:31] indexed 48 custom elements + 190 stories
[08:22:32] query benchmark p99=19ms`,
  },
  {
    id: 'dep_06a9f22b',
    service: 'analytics-ingest',
    owner: 'Sofia Navarro',
    status: 'live',
    region: 'us-east',
    commit: '8e47a05',
    latency: '24 ms',
    updated: '8h ago',
    url: 'https://ingest.carlosreyes.dev',
    logs: `[06:04:19] collector started batch=500ms
[06:04:20] healthcheck 200 OK (12ms)`,
  },
];

const VIEW_MODE_OPTIONS = [
  { value: 'loaded', label: 'Live' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

const REGION_OPTIONS = [
  { value: 'all', label: 'All regions' },
  { value: 'us-east', label: 'us-east' },
  { value: 'eu-west', label: 'eu-west' },
  { value: 'sa-east', label: 'sa-east' },
];

const PAGE_SIZE = 4;

class ShowcaseInteractiveExplorer extends LitElement {
  static override styles = [
    resetStyles,
    css`
      :host {
        display: block;
        max-width: 1020px;
        color: var(--cr-text);
      }

      .shell {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-5, 1.25rem);
      }

      .header {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: var(--cr-space-4, 1rem);
        padding-bottom: var(--cr-space-4, 1rem);
        border-bottom: 1px solid var(--cr-border);
      }

      .header-copy {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-1, 0.25rem);
      }

      .toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-3, 0.75rem);
      }

      .search-wrap {
        flex: 1 1 260px;
        max-width: 420px;
      }

      .toolbar-actions {
        display: flex;
        align-items: center;
        gap: var(--cr-space-2, 0.5rem);
      }

      .popover-panel {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-4, 1rem);
        min-width: 240px;
      }

      .popover-checks {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-2, 0.5rem);
      }

      .popover-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: var(--cr-space-2, 0.5rem);
        padding-top: var(--cr-space-2, 0.5rem);
        border-top: 1px solid var(--cr-border);
      }

      .active-filters {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--cr-space-2, 0.5rem);
      }

      .directory {
        border: 1px solid var(--cr-border);
        background-color: var(--cr-surface);
      }

      .dir-head,
      .dir-row {
        display: grid;
        grid-template-columns: minmax(190px, 1.6fr) 136px 96px 88px 84px;
        gap: var(--cr-space-3, 0.75rem);
        align-items: center;
        padding: var(--cr-space-3, 0.75rem) var(--cr-space-4, 1rem);
      }

      .dir-head {
        background-color: var(--cr-bg);
        border-bottom: 1px solid var(--cr-border);
      }

      .dir-row {
        border-bottom: 1px solid var(--cr-border);
        transition: background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
      }

      .dir-row:last-child {
        border-bottom: none;
      }

      .dir-row:hover {
        background-color: var(--cr-surface-stripe);
      }

      .service-cell {
        display: flex;
        align-items: center;
        gap: var(--cr-space-3, 0.75rem);
        min-width: 0;
      }

      .service-meta {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }

      .status-cell {
        display: flex;
        align-items: center;
        gap: var(--cr-space-2, 0.5rem);
      }

      .actions-cell {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: var(--cr-space-1, 0.25rem);
      }

      .loading-banner {
        display: flex;
        align-items: center;
        gap: var(--cr-space-3, 0.75rem);
        padding: var(--cr-space-3, 0.75rem) var(--cr-space-4, 1rem);
        border-bottom: 1px solid var(--cr-border);
        background-color: var(--cr-bg);
      }

      .skeleton-row {
        display: grid;
        grid-template-columns: minmax(190px, 1.6fr) 136px 96px 88px 84px;
        gap: var(--cr-space-3, 0.75rem);
        align-items: center;
        padding: var(--cr-space-3, 0.75rem) var(--cr-space-4, 1rem);
        border-bottom: 1px solid var(--cr-border);
      }

      .skeleton-row:last-child {
        border-bottom: none;
      }

      .skeleton-service {
        display: flex;
        align-items: center;
        gap: var(--cr-space-3, 0.75rem);
      }

      .skeleton-lines {
        display: flex;
        flex-direction: column;
        gap: 6px;
        flex: 1;
      }

      .footer-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-3, 0.75rem);
      }

      .error-actions {
        margin-top: var(--cr-space-3, 0.75rem);
      }

      .drawer-content {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-5, 1.25rem);
      }

      .drawer-owner {
        display: flex;
        align-items: center;
        gap: var(--cr-space-3, 0.75rem);
      }

      .meta-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--cr-space-3, 0.75rem);
        padding: var(--cr-space-3, 0.75rem);
        background-color: var(--cr-bg);
        border: 1px solid var(--cr-border);
      }

      .meta-item {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .toast-anchor {
        position: fixed;
        right: var(--cr-space-5, 1.25rem);
        bottom: var(--cr-space-5, 1.25rem);
        z-index: var(--cr-z-toast, 600);
      }

      @media (max-width: 720px) {
        .dir-head {
          display: none;
        }

        .dir-row,
        .skeleton-row {
          grid-template-columns: 1fr auto;
          gap: var(--cr-space-2, 0.5rem);
        }

        .hide-mobile {
          display: none;
        }
      }
    `,
  ];

  @state() private viewMode: ViewMode = 'loaded';
  @state() private searchQuery = '';
  @state() private statusFilters: DeployStatus[] = ['live', 'degraded', 'building'];
  @state() private regionFilter = 'all';
  @state() private popoverOpen = false;
  @state() private currentPage = 1;
  @state() private selectedDeploy: DeploymentRecord | null = null;
  @state() private toastOpen = false;
  @state() private toastMessage = '';
  @state() private toastVariant: ToastVariant = 'info';

  private refreshTimer?: ReturnType<typeof setTimeout>;

  override disconnectedCallback() {
    super.disconnectedCallback();
    if (this.refreshTimer !== undefined) clearTimeout(this.refreshTimer);
  }

  private notify(message: string, variant: ToastVariant = 'info') {
    this.toastOpen = false;
    queueMicrotask(() => {
      this.toastMessage = message;
      this.toastVariant = variant;
      this.toastOpen = true;
    });
  }

  private get filteredDeployments(): DeploymentRecord[] {
    const q = this.searchQuery.trim().toLowerCase();
    return DEPLOYMENTS.filter((item) => {
      if (!this.statusFilters.includes(item.status)) return false;
      if (this.regionFilter !== 'all' && item.region !== this.regionFilter) return false;
      if (!q) return true;
      return `${item.service} ${item.commit} ${item.owner} ${item.region}`
        .toLowerCase()
        .includes(q);
    });
  }

  private get hasActiveFilters(): boolean {
    return (
      this.searchQuery.trim().length > 0 ||
      this.regionFilter !== 'all' ||
      this.statusFilters.length < 3
    );
  }

  private toggleStatusFilter(status: DeployStatus, checked: boolean) {
    if (checked && !this.statusFilters.includes(status)) {
      this.statusFilters = [...this.statusFilters, status];
    } else if (!checked) {
      this.statusFilters = this.statusFilters.filter((s) => s !== status);
    }
    this.currentPage = 1;
  }

  private clearFilters() {
    this.searchQuery = '';
    this.statusFilters = ['live', 'degraded', 'building'];
    this.regionFilter = 'all';
    this.currentPage = 1;
    if (this.viewMode === 'empty') {
      this.viewMode = 'loaded';
    }
    this.notify('Filters cleared.', 'info');
  }

  private triggerRefresh() {
    if (this.refreshTimer !== undefined) clearTimeout(this.refreshTimer);
    this.viewMode = 'loading';
    this.refreshTimer = setTimeout(() => {
      this.viewMode = 'loaded';
      this.notify('Deployments synced.', 'success');
    }, 650);
  }

  private handleRowAction(item: DeploymentRecord, action: string) {
    if (action === 'inspect') {
      this.selectedDeploy = item;
    } else if (action === 'copy-url') {
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(item.url).catch(() => {});
      }
      this.notify(`Copied ${item.url}.`, 'info');
    } else if (action === 'redeploy') {
      this.notify(`Redeploy queued for ${item.service}.`, 'success');
    } else if (action === 'rollback') {
      this.notify(`Rollback started for ${item.service}.`, 'warning');
    }
  }

  private renderStatusBadge(status: DeployStatus) {
    if (status === 'live') {
      return html`<cr-badge variant="mint" size="sm" dot>Live</cr-badge>`;
    }
    if (status === 'degraded') {
      return html`<cr-badge variant="warning" size="sm" dot>Degraded</cr-badge>`;
    }
    return html`
      <span class="status-cell">
        <cr-spinner size="sm" label="Building"></cr-spinner>
        <cr-badge variant="outline" size="sm">Building</cr-badge>
      </span>
    `;
  }

  private renderActiveFilterTags() {
    if (!this.hasActiveFilters) return nothing;
    const omittedStatuses = (['live', 'degraded', 'building'] as DeployStatus[]).filter(
      (s) => !this.statusFilters.includes(s),
    );

    return html`
      <div class="active-filters">
        ${this.regionFilter !== 'all'
          ? html`
              <cr-tag
                size="sm"
                variant="mint"
                removable
                remove-label="Remove region filter"
                @cr-remove=${() => {
                  this.regionFilter = 'all';
                  this.currentPage = 1;
                }}
              >
                Region: ${this.regionFilter}
              </cr-tag>
            `
          : nothing}
        ${omittedStatuses.length > 0
          ? this.statusFilters.map(
              (status) => html`
                <cr-tag
                  size="sm"
                  variant="outline"
                  removable
                  remove-label="Remove ${status} status filter"
                  @cr-remove=${() => this.toggleStatusFilter(status, false)}
                >
                  Status: ${status}
                </cr-tag>
              `,
            )
          : nothing}
        ${this.searchQuery.trim()
          ? html`
              <cr-tag
                size="sm"
                variant="default"
                removable
                remove-label="Clear search term"
                @cr-remove=${() => {
                  this.searchQuery = '';
                  this.currentPage = 1;
                }}
              >
                Search: ${this.searchQuery.trim()}
              </cr-tag>
            `
          : nothing}
        <cr-button variant="ghost" size="sm" @cr-click=${this.clearFilters}>
          Clear filters
        </cr-button>
      </div>
    `;
  }

  private renderEmptyState() {
    return html`
      <cr-empty-state
        heading="No deployments match these filters"
        description="Remove a filter or clear your search to view all 10 workspace deployments."
      >
        <svg
          slot="icon"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <rect x="3" y="4" width="18" height="6"></rect>
          <rect x="3" y="14" width="18" height="6"></rect>
          <path d="M7 7h.01M7 17h.01"></path>
        </svg>
        <cr-button slot="actions" variant="primary" size="sm" @cr-click=${this.clearFilters}>
          Clear filters
        </cr-button>
        <cr-button slot="actions" variant="outline" size="sm" @cr-click=${this.triggerRefresh}>
          Sync deployments
        </cr-button>
      </cr-empty-state>
    `;
  }

  private renderLoadingState() {
    return html`
      <div class="directory" aria-busy="true" aria-label="Loading deployments">
        <div class="loading-banner">
          <cr-spinner size="sm" label="Syncing deployments"></cr-spinner>
          <cr-text as="span" size="xs" mono tone="muted">Syncing deployment status...</cr-text>
        </div>
        ${[0, 1, 2, 3].map(
          () => html`
            <div class="skeleton-row">
              <div class="skeleton-service">
                <cr-skeleton variant="circle" width="28px" height="28px"></cr-skeleton>
                <div class="skeleton-lines">
                  <cr-skeleton variant="text" width="130px" height="14px"></cr-skeleton>
                  <cr-skeleton variant="text" width="76px" height="11px"></cr-skeleton>
                </div>
              </div>
              <cr-skeleton variant="rect" width="78px" height="22px"></cr-skeleton>
              <cr-skeleton class="hide-mobile" variant="text" width="58px" height="14px"></cr-skeleton>
              <cr-skeleton class="hide-mobile" variant="text" width="46px" height="14px"></cr-skeleton>
              <cr-skeleton variant="rect" width="60px" height="28px"></cr-skeleton>
            </div>
          `,
        )}
      </div>
    `;
  }

  private renderErrorState() {
    return html`
      <cr-alert variant="danger" heading="Could not load deployments">
        The deployment API timed out after 10 seconds. Check your connection or try loading again.
        <div class="error-actions">
          <cr-button variant="outline" size="sm" @cr-click=${this.triggerRefresh}>
            Retry request
          </cr-button>
        </div>
      </cr-alert>
    `;
  }

  private renderLoadedState() {
    const filtered = this.filteredDeployments;
    if (filtered.length === 0) {
      return this.renderEmptyState();
    }

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const safePage = Math.min(this.currentPage, totalPages);
    const startIndex = (safePage - 1) * PAGE_SIZE;
    const pageRows = filtered.slice(startIndex, startIndex + PAGE_SIZE);
    const endIndex = startIndex + pageRows.length;

    return html`
      <div class="directory">
        <div class="dir-head" aria-hidden="true">
          <cr-text as="span" size="xs" mono tone="muted">Service</cr-text>
          <cr-text as="span" size="xs" mono tone="muted">Status</cr-text>
          <cr-text as="span" size="xs" mono tone="muted">Region</cr-text>
          <cr-text as="span" size="xs" mono tone="muted">Latency</cr-text>
          <cr-text as="span" size="xs" mono tone="muted" align="end">Actions</cr-text>
        </div>

        ${pageRows.map(
          (item) => html`
            <div class="dir-row">
              <div class="service-cell">
                <cr-avatar
                  size="sm"
                  .name=${item.owner}
                  .status=${item.status === 'live' ? 'online' : item.status === 'degraded' ? 'busy' : 'offline'}
                ></cr-avatar>
                <div class="service-meta">
                  <cr-text as="span" size="sm" weight="medium" truncate>${item.service}</cr-text>
                  <cr-text as="span" size="xs" mono tone="muted">
                    ${item.commit} (${item.updated})
                  </cr-text>
                </div>
              </div>

              <div>${this.renderStatusBadge(item.status)}</div>

              <div class="hide-mobile">
                <cr-text as="span" size="xs" mono tone="secondary">${item.region}</cr-text>
              </div>

              <div class="hide-mobile">
                <cr-text as="span" size="xs" mono tone="muted">${item.latency}</cr-text>
              </div>

              <div class="actions-cell">
                <cr-tooltip content="Inspect deployment" placement="top">
                  <cr-icon-button
                    label="Inspect ${item.service}"
                    variant="ghost"
                    size="sm"
                    @cr-click=${() => {
                      this.selectedDeploy = item;
                    }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                    >
                      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </cr-icon-button>
                </cr-tooltip>

                <cr-dropdown
                  align="end"
                  @cr-select=${(e: CustomEvent<{ value: string }>) =>
                    this.handleRowAction(item, e.detail.value)}
                >
                  <cr-icon-button
                    slot="trigger"
                    label="Actions for ${item.service}"
                    variant="ghost"
                    size="sm"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <circle cx="5" cy="12" r="2"></circle>
                      <circle cx="12" cy="12" r="2"></circle>
                      <circle cx="19" cy="12" r="2"></circle>
                    </svg>
                  </cr-icon-button>
                  <cr-menu-item value="inspect">Inspect logs</cr-menu-item>
                  <cr-menu-item value="copy-url">Copy deploy URL</cr-menu-item>
                  <cr-menu-item value="redeploy">Redeploy build</cr-menu-item>
                  <cr-menu-item value="rollback" variant="danger">Roll back</cr-menu-item>
                </cr-dropdown>
              </div>
            </div>
          `,
        )}
      </div>

      <div class="footer-bar">
        <cr-text as="span" size="xs" mono tone="muted">
          Showing ${startIndex + 1} to ${endIndex} of ${filtered.length} deployments
        </cr-text>
        <cr-pagination
          .page=${safePage}
          .totalPages=${totalPages}
          @cr-page-change=${(e: CustomEvent<{ page: number }>) => {
            this.currentPage = e.detail.page;
          }}
        ></cr-pagination>
      </div>
    `;
  }

  override render() {
    const active = this.selectedDeploy;

    return html`
      <div class="shell">
        <header class="header">
          <div class="header-copy">
            <cr-heading level="1" size="3xl">Deployments</cr-heading>
            <cr-text size="sm" tone="muted" measure="base">
              Filter live services, inspect logs in a slide-over drawer, and preview async states.
            </cr-text>
          </div>
          <cr-segmented-control
            label="Preview async state"
            size="sm"
            .value=${this.viewMode}
            .options=${VIEW_MODE_OPTIONS}
            @cr-change=${(e: CustomEvent<{ value: string }>) => {
              this.viewMode = e.detail.value as ViewMode;
            }}
          ></cr-segmented-control>
        </header>

        <div class="toolbar">
          <div class="search-wrap">
            <cr-input
              type="search"
              size="sm"
              clearable
              placeholder="Filter by service, owner, or commit..."
              .value=${this.searchQuery}
              @cr-input=${(e: CustomEvent<{ value: string }>) => {
                this.searchQuery = e.detail.value;
                this.currentPage = 1;
              }}
            ></cr-input>
          </div>

          <div class="toolbar-actions">
            <cr-popover
              label="Filter deployments"
              placement="bottom"
              align="end"
              .open=${this.popoverOpen}
              @cr-open=${() => {
                this.popoverOpen = true;
              }}
              @cr-close=${() => {
                this.popoverOpen = false;
              }}
            >
              <cr-button slot="trigger" variant="outline" size="sm">Filters</cr-button>
              <div class="popover-panel">
                <div class="popover-checks">
                  <cr-text as="span" size="xs" mono tone="muted">Status</cr-text>
                  <cr-checkbox
                    .checked=${this.statusFilters.includes('live')}
                    @cr-change=${(e: CustomEvent<{ checked: boolean }>) =>
                      this.toggleStatusFilter('live', e.detail.checked)}
                  >
                    Live
                  </cr-checkbox>
                  <cr-checkbox
                    .checked=${this.statusFilters.includes('degraded')}
                    @cr-change=${(e: CustomEvent<{ checked: boolean }>) =>
                      this.toggleStatusFilter('degraded', e.detail.checked)}
                  >
                    Degraded
                  </cr-checkbox>
                  <cr-checkbox
                    .checked=${this.statusFilters.includes('building')}
                    @cr-change=${(e: CustomEvent<{ checked: boolean }>) =>
                      this.toggleStatusFilter('building', e.detail.checked)}
                  >
                    Building
                  </cr-checkbox>
                </div>

                <cr-select
                  label="Region"
                  size="sm"
                  .value=${this.regionFilter}
                  .options=${REGION_OPTIONS}
                  @cr-change=${(e: CustomEvent<{ value: string }>) => {
                    this.regionFilter = e.detail.value;
                    this.currentPage = 1;
                  }}
                ></cr-select>

                <div class="popover-footer">
                  <cr-button variant="ghost" size="sm" @cr-click=${this.clearFilters}>
                    Reset
                  </cr-button>
                  <cr-button
                    variant="primary"
                    size="sm"
                    @cr-click=${() => {
                      this.popoverOpen = false;
                    }}
                  >
                    Done
                  </cr-button>
                </div>
              </div>
            </cr-popover>

            <cr-tooltip content="Sync deployment status" placement="top">
              <cr-icon-button
                label="Sync deployment status"
                variant="outline"
                size="sm"
                @cr-click=${this.triggerRefresh}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                >
                  <path d="M21 12a9 9 0 1 1-2.64-6.36"></path>
                  <path d="M21 3v6h-6"></path>
                </svg>
              </cr-icon-button>
            </cr-tooltip>
          </div>
        </div>

        ${this.renderActiveFilterTags()}

        ${this.viewMode === 'loading'
          ? this.renderLoadingState()
          : this.viewMode === 'empty'
            ? this.renderEmptyState()
            : this.viewMode === 'error'
              ? this.renderErrorState()
              : this.renderLoadedState()}

        <cr-drawer
          placement="right"
          .open=${active !== null}
          .heading=${active ? active.service : ''}
          @cr-close=${() => {
            this.selectedDeploy = null;
          }}
        >
          ${active
            ? html`
                <div class="drawer-content">
                  <div class="drawer-owner">
                    <cr-avatar size="md" .name=${active.owner} status="online"></cr-avatar>
                    <div>
                      <cr-text as="div" size="sm" weight="medium">${active.owner}</cr-text>
                      <cr-text as="div" size="xs" mono tone="muted">
                        Updated ${active.updated}
                      </cr-text>
                    </div>
                  </div>

                  <div class="meta-grid">
                    <div class="meta-item">
                      <cr-text as="span" size="xs" mono tone="muted">Status</cr-text>
                      <div>${this.renderStatusBadge(active.status)}</div>
                    </div>
                    <div class="meta-item">
                      <cr-text as="span" size="xs" mono tone="muted">Region</cr-text>
                      <cr-text as="span" size="sm" mono>${active.region}</cr-text>
                    </div>
                    <div class="meta-item">
                      <cr-text as="span" size="xs" mono tone="muted">Commit</cr-text>
                      <cr-code variant="accent">${active.commit}</cr-code>
                    </div>
                    <div class="meta-item">
                      <cr-text as="span" size="xs" mono tone="muted">p95 Latency</cr-text>
                      <cr-text as="span" size="sm" mono>${active.latency}</cr-text>
                    </div>
                  </div>

                  <cr-divider label="Runtime logs"></cr-divider>

                  <cr-code-block
                    language="log"
                    filename="${active.service}.log"
                    .code=${active.logs}
                  ></cr-code-block>
                </div>
              `
            : nothing}

          ${active
            ? html`
                <cr-copy-button
                  slot="footer"
                  size="sm"
                  variant="outline"
                  label="Copy deploy ID"
                  copied-label="Copied"
                  .value=${active.id}
                  @cr-copy=${() => this.notify(`Copied ${active.id}.`, 'info')}
                ></cr-copy-button>
                <cr-button
                  slot="footer"
                  variant="primary"
                  size="sm"
                  @cr-click=${() => {
                    this.selectedDeploy = null;
                  }}
                >
                  Close
                </cr-button>
              `
            : nothing}
        </cr-drawer>

        <div class="toast-anchor">
          <cr-toast
            .open=${this.toastOpen}
            .variant=${this.toastVariant}
            duration="3200"
            @cr-close=${() => {
              this.toastOpen = false;
            }}
          >
            ${this.toastMessage}
          </cr-toast>
        </div>
      </div>
    `;
  }
}

if (!customElements.get('cr-showcase-interactive-explorer')) {
  customElements.define('cr-showcase-interactive-explorer', ShowcaseInteractiveExplorer);
}

const meta: Meta = {
  title: 'Patterns/Interactive Explorer',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const InteractiveExplorer: Story = {
  render: () => html`<cr-showcase-interactive-explorer></cr-showcase-interactive-explorer>`,
};
