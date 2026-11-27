import { css } from 'lit';

export const tabsStyles = css`
  :host {
    display: block;
  }

  .tablist {
    display: flex;
    align-items: center;
    gap: var(--cr-space-1, 0.25rem);
    border-bottom: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
    overflow-x: auto;
  }

  .panels {
    padding-top: var(--cr-space-4, 1rem);
  }
`;

export const tabStyles = css`
  :host {
    display: inline-flex;
  }

  button {
    position: relative;
    appearance: none;
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
    padding: var(--cr-space-2, 0.5rem) var(--cr-space-4, 1rem);
    font-family: var(--cr-font-display, 'Roboto Mono', monospace);
    font-size: var(--cr-text-sm, 0.875rem);
    font-weight: var(--cr-font-medium, 500);
    color: var(--cr-text-muted, #8c98a4);
    cursor: pointer;
    white-space: nowrap;
    transition:
      color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  button:hover:not(:disabled) {
    color: var(--cr-text, #ffffff);
  }

  button[aria-selected='true'] {
    color: var(--cr-accent-text, #33dfbd);
    border-bottom-color: var(--cr-accent, #33dfbd);
  }

  button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const tabPanelStyles = css`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }
`;
