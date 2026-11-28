import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { headingStyles } from './heading.styles.js';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';
export type HeadingTone = 'default' | 'secondary' | 'muted' | 'accent' | 'violet';
export type HeadingAlign = 'start' | 'center' | 'end';

const DEFAULT_LEVEL_SIZE: Record<HeadingLevel, HeadingSize> = {
  1: '4xl',
  2: '3xl',
  3: '2xl',
  4: 'xl',
  5: 'lg',
  6: 'md',
};

/**
 * Typography primitive for semantic `<h1>`–`<h6>` headings in the brand `Roboto Mono` display scale.
 *
 * @tagname cr-heading
 * @slot - Heading text content.
 * @csspart base - Rendered native heading element (`<h1>`–`<h6>`).
 */
@customElement('cr-heading')
export class CrHeading extends LitElement {
  static override styles = [resetStyles, headingStyles];

  /** Semantic heading level (`1` through `6`). */
  @property({ type: Number, reflect: true })
  level: HeadingLevel = 2;

  /** Visual size override. Defaults to the scale matching `level`. */
  @property({ type: String, reflect: true })
  size?: HeadingSize;

  /** Color tone from the brand theme tokens. */
  @property({ type: String, reflect: true })
  tone: HeadingTone = 'default';

  /** Text alignment. */
  @property({ type: String, reflect: true })
  align: HeadingAlign = 'start';

  /** Truncates overflowing text with an ellipsis on a single line. */
  @property({ type: Boolean, reflect: true })
  truncate = false;

  override render() {
    const clampedLevel = Math.min(6, Math.max(1, Number(this.level) || 2)) as HeadingLevel;
    const resolvedSize = this.size ?? DEFAULT_LEVEL_SIZE[clampedLevel];
    const classes = [
      'heading',
      `heading--${resolvedSize}`,
      `heading--${this.tone}`,
      `heading--align-${this.align}`,
      this.truncate ? 'heading--truncate' : '',
    ]
      .filter(Boolean)
      .join(' ');

    switch (clampedLevel) {
      case 1:
        return html`<h1 part="base" class=${classes}><slot></slot></h1>`;
      case 2:
        return html`<h2 part="base" class=${classes}><slot></slot></h2>`;
      case 3:
        return html`<h3 part="base" class=${classes}><slot></slot></h3>`;
      case 4:
        return html`<h4 part="base" class=${classes}><slot></slot></h4>`;
      case 5:
        return html`<h5 part="base" class=${classes}><slot></slot></h5>`;
      case 6:
        return html`<h6 part="base" class=${classes}><slot></slot></h6>`;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-heading': CrHeading;
  }
}
