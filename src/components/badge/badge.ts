import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { badgeStyles } from './badge.styles.js';

export type BadgeVariant = 'default' | 'mint' | 'violet' | 'outline' | 'warning' | 'danger';
export type BadgeSize = 'sm' | 'md';

/**
 * Compact status or metadata badge.
 *
 * @tagname cr-badge
 * @slot - Badge text content.
 * @csspart base - Root badge span element.
 * @csspart dot - Optional status indicator dot.
 */
@customElement('cr-badge')
export class CrBadge extends LitElement {
  static override styles = [resetStyles, badgeStyles];

  /** Visual style variant. */
  @property({ type: String, reflect: true })
  variant: BadgeVariant = 'default';

  /** Size of the badge. */
  @property({ type: String, reflect: true })
  size: BadgeSize = 'md';

  /** Displays a leading status indicator dot. */
  @property({ type: Boolean, reflect: true })
  dot = false;

  override render() {
    return html`
      <span part="base" class="badge badge--${this.variant} badge--${this.size}">
        ${this.dot ? html`<span part="dot" class="dot" aria-hidden="true"></span>` : nothing}
        <slot></slot>
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-badge': CrBadge;
  }
}
