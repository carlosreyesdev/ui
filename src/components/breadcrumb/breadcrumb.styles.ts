import { css } from 'lit';

export const breadcrumbStyles = css`
  :host {
    display: block;
  }

  ol {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--cr-space-2, 0.5rem);
    list-style: none;
    margin: 0;
    padding: 0;
  }
`;

export const breadcrumbItemStyles = css`
  :host {
    display: inline-flex;
    align-items: center;
    gap: var(--cr-space-2, 0.5rem);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    line-height: var(--cr-leading-tight, 1.25);
  }

  .link {
    color: var(--cr-text-muted, #8c98a4);
    text-decoration: none;
    border-radius: var(--cr-radius-control, 0px);
    transition: color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .link:hover {
    color: var(--cr-accent-text, #33dfbd);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .current {
    color: var(--cr-text, #ffffff);
    font-weight: var(--cr-font-medium, 500);
  }

  .separator {
    color: var(--cr-border-strong, #464d54);
    user-select: none;
  }

  :host(:last-of-type) .separator {
    display: none;
  }
`;
