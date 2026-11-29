import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { LitElement, css, html } from 'lit';
import { state } from 'lit/decorators.js';
import { resetStyles } from '../styles/shared.js';
import '../components/alert/alert.js';
import '../components/avatar/avatar.js';
import '../components/badge/badge.js';
import '../components/button/button.js';
import '../components/checkbox/checkbox.js';
import '../components/copy-button/copy-button.js';
import '../components/dialog/dialog.js';
import '../components/divider/divider.js';
import '../components/file-upload/file-upload.js';
import '../components/heading/heading.js';
import '../components/input/input.js';
import '../components/radio/radio.js';
import '../components/slider/slider.js';
import '../components/switch/switch.js';
import '../components/tabs/tabs.js';
import '../components/text/text.js';
import '../components/textarea/textarea.js';
import '../components/toast/toast.js';
import type { ToastVariant } from '../components/toast/toast.js';

class ShowcaseWorkspaceSettings extends LitElement {
  static override styles = [
    resetStyles,
    css`
      :host {
        display: block;
        max-width: 960px;
        color: var(--cr-text);
      }

      .shell {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-6, 1.5rem);
      }

      .header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-4, 1rem);
        padding-bottom: var(--cr-space-5, 1.25rem);
        border-bottom: 1px solid var(--cr-border);
      }

      .identity {
        display: flex;
        align-items: center;
        gap: var(--cr-space-4, 1rem);
      }

      .identity-copy {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-1, 0.25rem);
      }

      .title-row {
        display: flex;
        align-items: center;
        gap: var(--cr-space-3, 0.75rem);
        flex-wrap: wrap;
      }

      .header-actions {
        display: flex;
        align-items: center;
        gap: var(--cr-space-2, 0.5rem);
      }

      .panel-stack {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-6, 1.5rem);
        padding-top: var(--cr-space-4, 1rem);
      }

      .setting-row {
        display: grid;
        grid-template-columns: minmax(190px, 250px) minmax(0, 1fr);
        gap: var(--cr-space-6, 1.5rem);
        align-items: start;
      }

      .setting-meta {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-1, 0.25rem);
      }

      .setting-fields {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-4, 1rem);
        max-width: 540px;
      }

      .checkbox-tree {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-3, 0.75rem);
      }

      .checkbox-children {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-2, 0.5rem);
        padding-left: var(--cr-space-6, 1.5rem);
        border-left: 1px solid var(--cr-border);
      }

      .key-strip {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-3, 0.75rem);
        padding: var(--cr-space-3, 0.75rem) var(--cr-space-4, 1rem);
        background-color: var(--cr-surface);
        border: 1px solid var(--cr-border-strong);
      }

      .key-value {
        font-family: var(--cr-font-mono);
        font-size: var(--cr-text-sm);
        color: var(--cr-accent-text);
        word-break: break-all;
      }

      .key-actions {
        display: flex;
        align-items: center;
        gap: var(--cr-space-2, 0.5rem);
      }

      .switch-stack {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-3, 0.75rem);
      }

      .danger-box {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-4, 1rem);
        padding: var(--cr-space-4, 1rem) var(--cr-space-5, 1.25rem);
        border: 1px solid var(--cr-danger);
        background-color: var(--cr-danger-surface);
      }

      .danger-copy {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-1, 0.25rem);
      }

      .dialog-body {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-4, 1rem);
      }

      .toast-anchor {
        position: fixed;
        right: var(--cr-space-5, 1.25rem);
        bottom: var(--cr-space-5, 1.25rem);
        z-index: var(--cr-z-toast, 600);
      }

      @media (max-width: 720px) {
        .setting-row {
          grid-template-columns: 1fr;
          gap: var(--cr-space-3, 0.75rem);
        }
      }
    `,
  ];

  @state() private projectName = 'cr-studio';
  @state() private nameError = '';
  @state() private description =
    'Component sandbox and token preview workspace for @carlosreyesdev/ui.';
  @state() private visibility = 'team';
  @state() private alerts = {
    failures: true,
    digest: true,
    members: false,
  };
  @state() private signingKey = 'cr_live_8f93c210e4a9b7d651f0a41c';
  @state() private rateLimit = 250;
  @state() private allowBurst = true;
  @state() private requireTls = true;
  @state() private deleteOpen = false;
  @state() private deleteConfirmation = '';
  @state() private toastOpen = false;
  @state() private toastMessage = '';
  @state() private toastVariant: ToastVariant = 'success';

  private notify(message: string, variant: ToastVariant = 'success') {
    this.toastOpen = false;
    queueMicrotask(() => {
      this.toastMessage = message;
      this.toastVariant = variant;
      this.toastOpen = true;
    });
  }

  private get allAlertsChecked(): boolean {
    return this.alerts.failures && this.alerts.digest && this.alerts.members;
  }

  private get someAlertsChecked(): boolean {
    const count = Number(this.alerts.failures) + Number(this.alerts.digest) + Number(this.alerts.members);
    return count > 0 && count < 3;
  }

  private toggleAllAlerts(event: CustomEvent<{ checked: boolean }>) {
    const next = event.detail.checked;
    this.alerts = { failures: next, digest: next, members: next };
  }

  private handleSave() {
    if (!this.projectName.trim()) {
      this.nameError = 'Enter a project name before saving.';
      this.notify('Fix the highlighted field to save changes.', 'warning');
      return;
    }
    this.nameError = '';
    this.notify('Changes saved.', 'success');
  }

  private handleReset() {
    this.projectName = 'cr-studio';
    this.nameError = '';
    this.description =
      'Component sandbox and token preview workspace for @carlosreyesdev/ui.';
    this.visibility = 'team';
    this.alerts = { failures: true, digest: true, members: false };
    this.rateLimit = 250;
    this.allowBurst = true;
    this.requireTls = true;
    this.notify('Form reset to saved values.', 'info');
  }

  private handleRotateKey() {
    const suffix = Math.random().toString(16).slice(2, 10);
    this.signingKey = `cr_live_8f93c210e4a9b7d6${suffix}`;
    this.notify('Signing key rotated. Update active clients.', 'warning');
  }

  private handleDeleteProject() {
    if (this.deleteConfirmation.trim() !== this.projectName.trim()) return;
    this.deleteOpen = false;
    this.deleteConfirmation = '';
    this.notify('Project deleted.', 'danger');
  }

  override render() {
    const confirmMatches =
      this.deleteConfirmation.trim() === (this.projectName.trim() || 'cr-studio');

    return html`
      <div class="shell">
        <header class="header">
          <div class="identity">
            <cr-avatar name="Carlos Reyes" size="lg" status="online"></cr-avatar>
            <div class="identity-copy">
              <div class="title-row">
                <cr-heading level="1" size="2xl">${this.projectName || 'Untitled project'}</cr-heading>
                <cr-badge variant="mint" size="sm" dot>Active</cr-badge>
              </div>
              <cr-text size="sm" tone="muted">
                Manage project identity, notification rules, and API signing keys.
              </cr-text>
            </div>
          </div>

          <div class="header-actions">
            <cr-button variant="ghost" size="sm" @cr-click=${this.handleReset}>Reset</cr-button>
            <cr-button variant="primary" size="sm" @cr-click=${this.handleSave}>Save changes</cr-button>
          </div>
        </header>

        <cr-tabs active="general">
          <cr-tab slot="tab" panel="general">General</cr-tab>
          <cr-tab slot="tab" panel="api">API &amp; limits</cr-tab>
          <cr-tab slot="tab" panel="danger">Danger zone</cr-tab>

          <cr-tab-panel name="general">
            <div class="panel-stack">
              <section class="setting-row">
                <div class="setting-meta">
                  <cr-heading level="2" size="md">Project identity</cr-heading>
                  <cr-text size="sm" tone="muted" measure="narrow">
                    Shown in build logs, preview links, and team invitations.
                  </cr-text>
                </div>
                <div class="setting-fields">
                  <cr-input
                    label="Project name"
                    required
                    .value=${this.projectName}
                    .error=${this.nameError}
                    hint="Lowercase letters, numbers, and hyphens."
                    @cr-input=${(e: CustomEvent<{ value: string }>) => {
                      this.projectName = e.detail.value;
                      if (this.nameError && e.detail.value.trim()) this.nameError = '';
                    }}
                  ></cr-input>
                  <cr-textarea
                    label="Description"
                    rows="3"
                    maxlength="180"
                    .value=${this.description}
                    hint="Briefly describe what this workspace builds."
                    @cr-input=${(e: CustomEvent<{ value: string }>) => {
                      this.description = e.detail.value;
                    }}
                  ></cr-textarea>
                  <cr-file-upload
                    label="Drop a project mark here or browse"
                    hint="SVG or PNG, max 2 MB"
                    accept="image/svg+xml,image/png"
                    .maxSize=${2 * 1024 * 1024}
                    @cr-change=${(e: CustomEvent<{ files: File[] }>) => {
                      if (e.detail.files.length > 0) {
                        this.notify(`Selected ${e.detail.files[0].name}.`, 'info');
                      }
                    }}
                  ></cr-file-upload>
                </div>
              </section>

              <cr-divider></cr-divider>

              <section class="setting-row">
                <div class="setting-meta">
                  <cr-heading level="2" size="md">Access level</cr-heading>
                  <cr-text size="sm" tone="muted" measure="narrow">
                    Controls who can inspect preview deployments and download tokens.
                  </cr-text>
                </div>
                <div class="setting-fields">
                  <cr-radio-group
                    label="Visibility"
                    .value=${this.visibility}
                    @cr-change=${(e: CustomEvent<{ value: string }>) => {
                      this.visibility = e.detail.value;
                    }}
                  >
                    <cr-radio value="public">Public: anyone with the URL can view previews</cr-radio>
                    <cr-radio value="team">Team: signed-in workspace members only</cr-radio>
                    <cr-radio value="private">Private: restricted to project maintainers</cr-radio>
                  </cr-radio-group>
                </div>
              </section>

              <cr-divider></cr-divider>

              <section class="setting-row">
                <div class="setting-meta">
                  <cr-heading level="2" size="md">Notifications</cr-heading>
                  <cr-text size="sm" tone="muted" measure="narrow">
                    Choose which workspace events send an email to maintainers.
                  </cr-text>
                </div>
                <div class="setting-fields">
                  <div class="checkbox-tree">
                    <cr-checkbox
                      .checked=${this.allAlertsChecked}
                      .indeterminate=${this.someAlertsChecked}
                      @cr-change=${this.toggleAllAlerts}
                    >
                      All activity notifications
                    </cr-checkbox>
                    <div class="checkbox-children">
                      <cr-checkbox
                        .checked=${this.alerts.failures}
                        @cr-change=${(e: CustomEvent<{ checked: boolean }>) => {
                          this.alerts = { ...this.alerts, failures: e.detail.checked };
                        }}
                      >
                        Failed builds and broken checks
                      </cr-checkbox>
                      <cr-checkbox
                        .checked=${this.alerts.digest}
                        @cr-change=${(e: CustomEvent<{ checked: boolean }>) => {
                          this.alerts = { ...this.alerts, digest: e.detail.checked };
                        }}
                      >
                        Weekly usage summary
                      </cr-checkbox>
                      <cr-checkbox
                        .checked=${this.alerts.members}
                        @cr-change=${(e: CustomEvent<{ checked: boolean }>) => {
                          this.alerts = { ...this.alerts, members: e.detail.checked };
                        }}
                      >
                        New member joins the project
                      </cr-checkbox>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </cr-tab-panel>

          <cr-tab-panel name="api">
            <div class="panel-stack">
              <section class="setting-row">
                <div class="setting-meta">
                  <cr-heading level="2" size="md">Signing key</cr-heading>
                  <cr-text size="sm" tone="muted" measure="narrow">
                    Used to sign preview manifest requests from CI runners.
                  </cr-text>
                </div>
                <div class="setting-fields">
                  <div class="key-strip">
                    <span class="key-value">${this.signingKey}</span>
                    <div class="key-actions">
                      <cr-copy-button
                        size="sm"
                        variant="outline"
                        .value=${this.signingKey}
                        label="Copy key"
                        copied-label="Copied"
                        @cr-copy=${() => this.notify('Signing key copied.', 'info')}
                      ></cr-copy-button>
                      <cr-button variant="ghost" size="sm" @cr-click=${this.handleRotateKey}>
                        Rotate key
                      </cr-button>
                    </div>
                  </div>
                </div>
              </section>

              <cr-divider></cr-divider>

              <section class="setting-row">
                <div class="setting-meta">
                  <cr-heading level="2" size="md">Throughput ceiling</cr-heading>
                  <cr-text size="sm" tone="muted" measure="narrow">
                    Cap sustained requests before rate limiting responds with HTTP 429.
                  </cr-text>
                </div>
                <div class="setting-fields">
                  <cr-slider
                    label="Sustained rate limit"
                    min="50"
                    max="500"
                    step="25"
                    unit=" req/s"
                    .value=${this.rateLimit}
                    .hint=${`Allows up to ${(this.rateLimit * 60).toLocaleString()} requests per minute.`}
                    @cr-input=${(e: CustomEvent<{ value: number }>) => {
                      this.rateLimit = e.detail.value;
                    }}
                  ></cr-slider>
                  <div class="switch-stack">
                    <cr-switch
                      .checked=${this.allowBurst}
                      @cr-change=${(e: CustomEvent<{ checked: boolean }>) => {
                        this.allowBurst = e.detail.checked;
                      }}
                    >
                      Allow 10-second bursts up to 2x ceiling
                    </cr-switch>
                    <cr-switch
                      .checked=${this.requireTls}
                      @cr-change=${(e: CustomEvent<{ checked: boolean }>) => {
                        this.requireTls = e.detail.checked;
                      }}
                    >
                      Require TLS 1.3 for outgoing webhooks
                    </cr-switch>
                  </div>
                </div>
              </section>
            </div>
          </cr-tab-panel>

          <cr-tab-panel name="danger">
            <div class="panel-stack">
              <cr-alert variant="danger" heading="Actions here cannot be undone">
                Deleting this project immediately revokes its signing key and removes all preview builds.
              </cr-alert>

              <div class="danger-box">
                <div class="danger-copy">
                  <cr-heading level="2" size="md">Delete project</cr-heading>
                  <cr-text size="sm" tone="secondary" measure="base">
                    Permanently remove ${this.projectName || 'cr-studio'} and disconnect all linked deployments.
                  </cr-text>
                </div>
                <cr-button
                  variant="danger"
                  size="sm"
                  @cr-click=${() => {
                    this.deleteConfirmation = '';
                    this.deleteOpen = true;
                  }}
                >
                  Delete project
                </cr-button>
              </div>
            </div>
          </cr-tab-panel>
        </cr-tabs>

        <cr-dialog
          heading="Delete project"
          .open=${this.deleteOpen}
          @cr-close=${() => {
            this.deleteOpen = false;
          }}
        >
          <div class="dialog-body">
            <cr-text size="sm" tone="secondary">
              This permanently removes all deployments, build history, and API keys for
              <strong>${this.projectName || 'cr-studio'}</strong>.
            </cr-text>
            <cr-input
              label="Type the project name to confirm"
              .placeholder=${this.projectName || 'cr-studio'}
              .value=${this.deleteConfirmation}
              @cr-input=${(e: CustomEvent<{ value: string }>) => {
                this.deleteConfirmation = e.detail.value;
              }}
            ></cr-input>
          </div>
          <cr-button
            slot="footer"
            variant="ghost"
            size="sm"
            @cr-click=${() => {
              this.deleteOpen = false;
            }}
          >
            Cancel
          </cr-button>
          <cr-button
            slot="footer"
            variant="danger"
            size="sm"
            ?disabled=${!confirmMatches}
            @cr-click=${this.handleDeleteProject}
          >
            Delete project
          </cr-button>
        </cr-dialog>

        <div class="toast-anchor">
          <cr-toast
            .open=${this.toastOpen}
            .variant=${this.toastVariant}
            duration="3500"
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

if (!customElements.get('cr-showcase-workspace-settings')) {
  customElements.define('cr-showcase-workspace-settings', ShowcaseWorkspaceSettings);
}

const meta: Meta = {
  title: 'Patterns/Workspace Settings',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const WorkspaceSettings: Story = {
  render: () => html`<cr-showcase-workspace-settings></cr-showcase-workspace-settings>`,
};
