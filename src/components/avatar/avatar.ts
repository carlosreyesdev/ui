import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { resetStyles } from '../../styles/shared.js';
import { avatarStyles } from './avatar.styles.js';

export type AvatarSize = 'sm' | 'md' | 'lg';
export type AvatarShape = 'square' | 'circle';
export type AvatarStatus = 'online' | 'offline' | 'busy';

/**
 * User avatar supporting images with automatic initials fallback and optional status dot.
 *
 * @tagname cr-avatar
 * @csspart base - Avatar frame element.
 */
@customElement('cr-avatar')
export class CrAvatar extends LitElement {
  static override styles = [resetStyles, avatarStyles];

  /** Image URL. Falls back to initials when omitted or broken. */
  @property({ type: String })
  src?: string;

  /** Full name used for `alt` / `aria-label` and automatic initials generation. */
  @property({ type: String })
  name = '';

  /** Explicit initials override (max 2 characters recommended). */
  @property({ type: String })
  initials?: string;

  /** Size preset. */
  @property({ type: String, reflect: true })
  size: AvatarSize = 'md';

  /** Shape preset. */
  @property({ type: String, reflect: true })
  shape: AvatarShape = 'square';

  /** Optional presence indicator dot. */
  @property({ type: String, reflect: true })
  status?: AvatarStatus;

  @state()
  private imageFailed = false;

  protected override updated(changed: Map<string, unknown>) {
    if (changed.has('src')) {
      this.imageFailed = false;
    }
  }

  private getInitials(): string {
    if (this.initials) return this.initials.slice(0, 2).toUpperCase();
    const parts = this.name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }

  override render() {
    const showImage = Boolean(this.src) && !this.imageFailed;

    return html`
      <span
        part="base"
        class="avatar avatar--${this.size} avatar--${this.shape}"
        role=${showImage ? nothing : 'img'}
        aria-label=${showImage ? nothing : this.name || 'Avatar'}
      >
        ${showImage
          ? html`
              <img
                src=${this.src!}
                alt=${this.name}
                @error=${() => {
                  this.imageFailed = true;
                }}
              />
            `
          : html`<span aria-hidden="true">${this.getInitials()}</span>`}
        ${this.status
          ? html`<span class="status status--${this.status}" aria-hidden="true"></span>`
          : nothing}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-avatar': CrAvatar;
  }
}
