import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { textStyles } from './text.styles.js';

export type TextElement = 'p' | 'span' | 'div' | 'label' | 'small';
export type TextSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl';
export type TextWeight = 'light' | 'regular' | 'medium' | 'bold';
export type TextTone = 'default' | 'secondary' | 'muted' | 'accent' | 'violet' | 'danger';
export type TextAlign = 'start' | 'center' | 'end';
export type TextMeasure = 'narrow' | 'base' | 'wide';

/**
 * Typography primitive for body and supporting copy using `Roboto` or `Roboto Mono` tokens.
 *
 * @tagname cr-text
 * @slot - Text content.
 * @csspart base - Rendered text element (`<p>`, `<span>`, `<div>`, `<label>`, or `<small>`).
 */
@customElement('cr-text')
export class CrText extends LitElement {
  static override styles = [resetStyles, textStyles];

  /** Underlying HTML element to render. */
  @property({ type: String, reflect: true })
  as: TextElement = 'p';

  /** Font size from the type scale. */
  @property({ type: String, reflect: true })
  size: TextSize = 'base';

  /** Font weight preset. */
  @property({ type: String, reflect: true })
  weight: TextWeight = 'regular';

  /** Color tone from the brand theme tokens. */
  @property({ type: String, reflect: true })
  tone: TextTone = 'default';

  /** Switches font family to `Roboto Mono`. */
  @property({ type: Boolean, reflect: true })
  mono = false;

  /** Text alignment. */
  @property({ type: String, reflect: true })
  align: TextAlign = 'start';

  /** Optional maximum reading measure (`narrow` = 45ch, `base` = 65ch, `wide` = 75ch). */
  @property({ type: String, reflect: true })
  measure?: TextMeasure;

  /** Truncates overflowing text with an ellipsis on a single line. */
  @property({ type: Boolean, reflect: true })
  truncate = false;

  override render() {
    const classes = [
      'text',
      `text--${this.size}`,
      `text--${this.weight}`,
      `text--${this.tone}`,
      `text--align-${this.align}`,
      this.measure ? `text--measure-${this.measure}` : '',
      this.mono ? 'text--mono' : '',
      this.truncate ? 'text--truncate' : '',
    ]
      .filter(Boolean)
      .join(' ');

    switch (this.as) {
      case 'span':
        return html`<span part="base" class=${classes}><slot></slot></span>`;
      case 'div':
        return html`<div part="base" class=${classes}><slot></slot></div>`;
      case 'label':
        return html`<label part="base" class=${classes}><slot></slot></label>`;
      case 'small':
        return html`<small part="base" class=${classes}><slot></slot></small>`;
      case 'p':
      default:
        return html`<p part="base" class=${classes}><slot></slot></p>`;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-text': CrText;
  }
}
