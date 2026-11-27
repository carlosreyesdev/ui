import { css } from 'lit';

export const tagStyles = css`
  :host {
    display: inline-flex;
    vertical-align: middle;
  }

  .tag {
    display: inline-flex;
    align-items: center;
    gap: var(--cr-space-1, 0.25rem);
    font-family: var(--cr-font-display, 'Roboto Mono', monospace);
    font-weight: var(--cr-font-medium, 500);
    line-height: 1;
    white-space: nowrap;
    border-style: solid;
    border-width: var(--cr-border-width, 1px);
    border-radius: var(--cr-radius-sm, 2px);
    letter-spacing: var(--cr-tracking-wide, 0.04em);
    transition:
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  /* Sizes */
  .tag--sm {
    min-height: 1.5rem;
    padding: 0 var(--cr-space-2, 0.5rem);
    font-size: 0.6875rem;
  }

  .tag--md {
    min-height: 1.75rem;
    padding: 0 var(--cr-space-2, 0.5rem);
    font-size: var(--cr-text-xs, 0.75rem);
  }

  /* Variants */
  .tag--default {
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border-color: var(--cr-border-strong, #464d54);
    color: var(--cr-text-secondary, #dbe1e6);
  }

  .tag--mint {
    background-color: var(--cr-accent, #33dfbd);
    border-color: var(--cr-accent, #33dfbd);
    color: var(--cr-on-accent, #0a0a0a);
  }

  .tag--violet {
    background-color: var(--cr-secondary, #7f65ef);
    border-color: var(--cr-secondary, #7f65ef);
    color: var(--cr-on-secondary, #0a0a0a);
  }

  .tag--outline {
    background-color: transparent;
    border-color: var(--cr-border-strong, #464d54);
    color: var(--cr-text, #ffffff);
  }

  .tag--warning {
    background-color: rgb(245 185 66 / 0.14);
    border-color: var(--cr-status-warning, #f5b942);
    color: var(--cr-status-warning, #f5b942);
  }

  .tag--danger {
    background-color: rgb(240 82 82 / 0.14);
    border-color: var(--cr-danger, #f05252);
    color: var(--cr-danger, #f05252);
  }

  /* Selectable / selected */
  .tag--selectable {
    cursor: pointer;
    user-select: none;
  }

  .tag--selectable:hover:not(.tag--disabled) {
    border-color: var(--cr-accent, #33dfbd);
  }

  .tag--selected {
    background-color: var(--cr-accent, #33dfbd);
    border-color: var(--cr-accent, #33dfbd);
    color: var(--cr-on-accent, #0a0a0a);
  }

  .tag--disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .remove-btn {
    appearance: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1rem;
    height: 1rem;
    padding: 0;
    margin-left: var(--cr-space-1, 0.25rem);
    margin-right: calc(var(--cr-space-1, 0.25rem) * -0.5);
    border: none;
    border-radius: var(--cr-radius-sm, 2px);
    background: transparent;
    color: currentColor;
    font-size: 0.875rem;
    line-height: 1;
    cursor: pointer;
    opacity: 0.75;
    transition: opacity var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .remove-btn:hover:not(:disabled) {
    opacity: 1;
  }

  .remove-btn:disabled {
    cursor: not-allowed;
  }
`;
