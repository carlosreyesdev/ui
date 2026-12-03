import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { tabPanelStyles, tabsStyles, tabStyles } from './tabs.styles.js';

/**
 * Individual tab trigger used inside `<cr-tabs>` with `slot="tab"`.
 *
 * @tagname cr-tab
 * @slot - Tab label.
 */
@customElement('cr-tab')
export class CrTab extends LitElement {
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, focusRingStyles, tabStyles];

  /** Panel identifier linked to a matching `<cr-tab-panel name="...">`. */
  @property({ type: String, reflect: true })
  panel = '';

  /** Active selection state managed by `<cr-tabs>`. */
  @property({ type: Boolean, reflect: true })
  active = false;

  /** Disables selecting this tab. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Focuses the internal tab button. */
  override focus(options?: FocusOptions) {
    this.renderRoot.querySelector('button')?.focus(options);
  }

  focusButton() {
    this.focus();
  }

  private handleClick() {
    if (this.disabled) return;
    this.dispatchEvent(
      new CustomEvent('cr-tab-select', {
        detail: { panel: this.panel },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`
      <button
        type="button"
        role="tab"
        id="tab-${this.panel}"
        aria-selected=${this.active ? 'true' : 'false'}
        aria-controls="panel-${this.panel}"
        tabindex=${this.active ? 0 : -1}
        ?disabled=${this.disabled}
        @click=${this.handleClick}
      >
        <slot></slot>
      </button>
    `;
  }
}

/**
 * Tab content panel paired with a `<cr-tab panel="...">`.
 *
 * @tagname cr-tab-panel
 * @slot - Panel content.
 */
@customElement('cr-tab-panel')
export class CrTabPanel extends LitElement {
  static override styles = [resetStyles, tabPanelStyles];

  /** Panel identifier matched against `<cr-tab panel="...">`. */
  @property({ type: String, reflect: true })
  name = '';

  override render() {
    return html`
      <div role="tabpanel" id="panel-${this.name}" aria-labelledby="tab-${this.name}">
        <slot></slot>
      </div>
    `;
  }
}

/**
 * Accessible tabs container implementing roving tabindex and keyboard navigation.
 *
 * @tagname cr-tabs
 * @slot tab - `<cr-tab>` elements.
 * @slot - `<cr-tab-panel>` elements.
 * @fires cr-tab-change - Fired when the active tab changes with `{ panel: string }`.
 */
@customElement('cr-tabs')
export class CrTabs extends LitElement {
  static override styles = [resetStyles, tabsStyles];

  /** Name of the currently active panel. */
  @property({ type: String, reflect: true })
  active = '';

  private getTabs(): CrTab[] {
    return Array.from(this.querySelectorAll('cr-tab'));
  }

  private getPanels(): CrTabPanel[] {
    return Array.from(this.querySelectorAll('cr-tab-panel'));
  }

  protected override firstUpdated() {
    this.sync();
  }

  protected override updated() {
    this.sync();
  }

  private sync() {
    const tabs = this.getTabs();
    const panels = this.getPanels();
    const enabled = tabs.filter((t) => !t.disabled);

    if (!this.active && enabled.length > 0) {
      this.active = enabled[0].panel;
    }

    tabs.forEach((tab) => {
      tab.active = tab.panel === this.active;
    });

    panels.forEach((panel) => {
      panel.hidden = panel.name !== this.active;
    });
  }

  private activate(panel: string) {
    if (panel === this.active) return;
    this.active = panel;
    this.sync();
    this.dispatchEvent(
      new CustomEvent('cr-tab-change', {
        detail: { panel },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override connectedCallback() {
    super.connectedCallback();
    this.addEventListener('cr-tab-select', this.handleSelect as EventListener);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('cr-tab-select', this.handleSelect as EventListener);
  }

  private handleSelect = (event: CustomEvent<{ panel: string }>) => {
    event.stopPropagation();
    this.activate(event.detail.panel);
  };

  private handleKeydown(event: KeyboardEvent) {
    const enabled = this.getTabs().filter((t) => !t.disabled);
    if (enabled.length === 0) return;

    const currentIndex = Math.max(
      0,
      enabled.findIndex((t) => t.panel === this.active),
    );
    let targetIndex: number | null = null;

    if (event.key === 'ArrowRight') targetIndex = (currentIndex + 1) % enabled.length;
    else if (event.key === 'ArrowLeft')
      targetIndex = (currentIndex - 1 + enabled.length) % enabled.length;
    else if (event.key === 'Home') targetIndex = 0;
    else if (event.key === 'End') targetIndex = enabled.length - 1;

    if (targetIndex === null) return;

    event.preventDefault();
    const nextTab = enabled[targetIndex];
    this.activate(nextTab.panel);
    nextTab.focusButton();
  }

  override render() {
    return html`
      <div
        class="tablist"
        role="tablist"
        @keydown=${this.handleKeydown}
      >
        <slot name="tab" @slotchange=${this.sync}></slot>
      </div>
      <div class="panels">
        <slot @slotchange=${this.sync}></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-tabs': CrTabs;
    'cr-tab': CrTab;
    'cr-tab-panel': CrTabPanel;
  }
}
