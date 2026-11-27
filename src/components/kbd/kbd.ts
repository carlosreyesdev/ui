import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { kbdStyles } from './kbd.styles.js';

/**
 * Keyboard shortcut keycap indicator.
 *
 * @tagname cr-kbd
 * @slot - Key label (e.g. `⌘`, `Ctrl`, `K`).
 * @csspart base - Native `<kbd>` element.
 */
@customElement('cr-kbd')
export class CrKbd extends LitElement {
  static override styles = [resetStyles, kbdStyles];

  override render() {
    return html`<kbd part="base"><slot></slot></kbd>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-kbd': CrKbd;
  }
}
