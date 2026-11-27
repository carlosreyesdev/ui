import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { skeletonStyles } from './skeleton.styles.js';

export type SkeletonVariant = 'text' | 'rect' | 'circle';

/**
 * Loading placeholder skeleton.
 *
 * @tagname cr-skeleton
 * @csspart base - Skeleton placeholder box.
 */
@customElement('cr-skeleton')
export class CrSkeleton extends LitElement {
  static override styles = [resetStyles, skeletonStyles];

  /** Shape preset. */
  @property({ type: String, reflect: true })
  variant: SkeletonVariant = 'text';

  /** Custom CSS width (e.g. `200px`, `60%`). */
  @property({ type: String })
  width?: string;

  /** Custom CSS height (e.g. `16px`, `8rem`). */
  @property({ type: String })
  height?: string;

  /** Enables subtle pulsing animation. */
  @property({ type: Boolean })
  animated = true;

  override render() {
    const inlineStyle = [
      this.width ? `width: ${this.width}` : '',
      this.height ? `height: ${this.height}` : '',
    ]
      .filter(Boolean)
      .join('; ');

    return html`
      <span
        part="base"
        class="skeleton skeleton--${this.variant} ${this.animated ? 'skeleton--animated' : ''}"
        style=${inlineStyle}
        aria-hidden="true"
      ></span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-skeleton': CrSkeleton;
  }
}
