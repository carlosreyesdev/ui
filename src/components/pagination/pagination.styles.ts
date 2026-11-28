import { css } from 'lit';

export const paginationStyles = css`
  :host {
    display: inline-block;
  }

  nav {
    display: inline-flex;
    align-items: center;
    gap: var(--cr-space-1, 0.25rem);
  }

  button {
    min-width: 2rem;
    height: 2rem;
    padding: 0 var(--cr-space-2, 0.5rem);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    border: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
    border-radius: var(--cr-radius-control, 0px);
    color: var(--cr-text-secondary, #dbe1e6);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    cursor: pointer;
    transition:
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  button:hover:not(:disabled):not([aria-current='page']) {
    border-color: var(--cr-accent-text, #33dfbd);
    color: var(--cr-accent-text, #33dfbd);
  }

  button[aria-current='page'] {
    background-color: var(--cr-accent, #33dfbd);
    border-color: var(--cr-accent, #33dfbd);
    color: var(--cr-on-accent, #0a0a0a);
    font-weight: var(--cr-font-bold, 700);
  }

  button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .ellipsis {
    padding: 0 var(--cr-space-1, 0.25rem);
    color: var(--cr-text-muted, #8c98a4);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    user-select: none;
  }
`;
