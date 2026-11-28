import { css } from 'lit';

export const linkStyles = css`
  :host {
    display: inline;
  }

  .link {
    display: inline-flex;
    align-items: center;
    gap: 0.25em;
    font-family: inherit;
    font-weight: var(--cr-font-medium, 500);
    text-underline-offset: 0.22em;
    text-decoration-thickness: 1px;
    border-radius: var(--cr-radius-control, 0px);
    transition: color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .link--accent {
    color: var(--cr-accent-text, #33dfbd);
  }

  .link--accent:hover {
    color: var(--cr-accent-hover, #6be9d0);
  }

  .link--default {
    color: var(--cr-text, #ffffff);
  }

  .link--default:hover {
    color: var(--cr-accent-text, #33dfbd);
  }

  .link--muted {
    color: var(--cr-text-muted, #8c98a4);
  }

  .link--muted:hover {
    color: var(--cr-text, #ffffff);
  }

  .link--underline-always {
    text-decoration: underline;
  }

  .link--underline-hover {
    text-decoration: none;
  }

  .link--underline-hover:hover {
    text-decoration: underline;
  }

  .link--underline-none {
    text-decoration: none;
  }

  .external-icon {
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: 0.85em;
    line-height: 1;
  }
`;
