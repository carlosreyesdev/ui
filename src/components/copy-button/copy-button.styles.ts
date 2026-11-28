import { css } from 'lit';

export const copyButtonStyles = css`
  :host {
    display: inline-flex;
    vertical-align: middle;
  }

  button {
    appearance: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--cr-space-2, 0.5rem);
    font-family: var(--cr-font-label, 'Roboto Mono', monospace);
    text-transform: uppercase;
    letter-spacing: var(--cr-tracking-wider, 0.08em);
    font-weight: var(--cr-font-medium, 500);
    line-height: 1;
    white-space: nowrap;
    border-style: solid;
    border-width: var(--cr-border-width, 1px);
    border-radius: var(--cr-radius-sm, 2px);
    cursor: pointer;
    transition:
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  /* Sizes */
  .btn--sm {
    min-height: 1.75rem;
    padding: 0 var(--cr-space-2, 0.5rem);
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .btn--md {
    min-height: 2.25rem;
    padding: 0 var(--cr-space-3, 0.75rem);
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .btn--icon-only.btn--sm {
    width: 1.75rem;
    padding: 0;
  }

  .btn--icon-only.btn--md {
    width: 2.25rem;
    padding: 0;
  }

  /* Variants */
  .btn--outline {
    background-color: transparent;
    border-color: var(--cr-border-strong, #464d54);
    color: var(--cr-text-secondary, #dbe1e6);
  }

  .btn--outline:hover:not(:disabled) {
    border-color: var(--cr-accent, #33dfbd);
    color: var(--cr-accent-text, #33dfbd);
  }

  .btn--secondary {
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border-color: var(--cr-border-strong, #464d54);
    color: var(--cr-text, #ffffff);
  }

  .btn--secondary:hover:not(:disabled) {
    background-color: var(--cr-surface-hover, #353535);
    border-color: var(--cr-accent, #33dfbd);
  }

  .btn--ghost {
    background-color: transparent;
    border-color: transparent;
    color: var(--cr-text-muted, #8c98a4);
  }

  .btn--ghost:hover:not(:disabled) {
    background-color: var(--cr-surface-elevated, #2b2b2b);
    color: var(--cr-text, #ffffff);
  }

  /* Copied state */
  .btn--copied {
    border-color: var(--cr-accent, #33dfbd);
    color: var(--cr-accent-text, #33dfbd);
  }

  .icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
`;
