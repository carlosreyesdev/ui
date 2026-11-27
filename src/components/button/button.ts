import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { buttonStyles } from './button.styles.js';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * Botón principal del sistema de diseño de Carlos Reyes.
 *
 * @tagname cr-button
 * @slot - Etiqueta principal del botón.
 * @slot prefix - Icono o contenido antes de la etiqueta.
 * @slot suffix - Icono o contenido después de la etiqueta.
 * @csspart base - Elemento `<button>` o `<a>` interno.
 * @csspart label - Contenedor de la etiqueta.
 * @fires cr-click - Se emite al hacer clic cuando el botón no está deshabilitado ni cargando.
 */
@customElement('cr-button')
export class CrButton extends LitElement {
  static override styles = [resetStyles, focusRingStyles, buttonStyles];

  /** Estilo visual del botón. */
  @property({ type: String, reflect: true })
  variant: ButtonVariant = 'primary';

  /** Tamaño del botón. */
  @property({ type: String, reflect: true })
  size: ButtonSize = 'md';

  /** Tipo nativo del botón cuando no se usa `href`. */
  @property({ type: String })
  type: ButtonType = 'button';

  /** Deshabilita la interacción del botón. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Muestra un indicador de carga y bloquea la interacción. */
  @property({ type: Boolean, reflect: true })
  loading = false;

  /** Expande el botón al 100% del ancho disponible. */
  @property({ type: Boolean, reflect: true, attribute: 'full-width' })
  fullWidth = false;

  /** Si se define, renderiza el botón como enlace `<a>`. */
  @property({ type: String })
  href?: string;

  /** Atributo `target` cuando se utiliza `href`. */
  @property({ type: String })
  target?: '_blank' | '_self' | '_parent' | '_top';

  private handleClick(event: MouseEvent) {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.dispatchEvent(
      new CustomEvent('cr-click', {
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    const classes = `button button--${this.variant} button--${this.size}${
      this.loading ? ' button--loading' : ''
    }`;

    const content = html`
      ${this.loading
        ? html`<span class="spinner" aria-hidden="true"></span>`
        : html`<slot name="prefix"></slot>`}
      <span part="label"><slot></slot></span>
      <slot name="suffix"></slot>
    `;

    if (this.href && !this.disabled) {
      return html`
        <a
          part="base"
          class=${classes}
          href=${this.href}
          target=${this.target ?? nothing}
          rel=${this.target === '_blank' ? 'noopener noreferrer' : nothing}
          aria-disabled=${this.loading ? 'true' : nothing}
          aria-busy=${this.loading ? 'true' : nothing}
          @click=${this.handleClick}
        >
          ${content}
        </a>
      `;
    }

    return html`
      <button
        part="base"
        class=${classes}
        type=${this.type}
        ?disabled=${this.disabled || this.loading}
        aria-busy=${this.loading ? 'true' : nothing}
        @click=${this.handleClick}
      >
        ${content}
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-button': CrButton;
  }
}
