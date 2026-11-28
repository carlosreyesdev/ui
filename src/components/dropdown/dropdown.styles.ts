import { css } from 'lit';

export const dropdownStyles = css`
  :host {
    position: relative;
    display: inline-block;
  }

  .menu {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    z-index: var(--cr-z-dropdown, 100);
    min-width: 180px;
    padding: var(--cr-space-1, 0.25rem) 0;
    background-color: var(--cr-surface, #121212);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-overlay, 0px);
    box-shadow: var(--cr-shadow-md);
  }

  .menu--end {
    left: auto;
    right: 0;
  }
`;

export const menuItemStyles = css`
  :host {
    display: block;
  }

  button {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--cr-space-3, 0.75rem);
    padding: var(--cr-space-2, 0.5rem) var(--cr-space-3, 0.75rem);
    background: transparent;
    border: none;
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
    text-align: left;
    cursor: pointer;
    transition:
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  button:hover:not(:disabled),
  button:focus-visible:not(:disabled) {
    background-color: var(--cr-surface-elevated, #2b2b2b);
    color: var(--cr-accent-text, #33dfbd);
    outline: none;
  }

  .item--danger {
    color: var(--cr-danger, #f05252);
  }

  .item--danger:hover:not(:disabled),
  .item--danger:focus-visible:not(:disabled) {
    background-color: var(--cr-danger-surface, rgb(240 82 82 / 0.14));
    color: var(--cr-danger, #f05252);
  }

  button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;
