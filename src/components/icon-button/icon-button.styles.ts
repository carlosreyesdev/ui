import { css } from 'lit';

export const iconButtonStyles = css`
  :host {
    display: inline-block;
    vertical-align: middle;
  }

  .icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    cursor: pointer;
    user-select: none;
    border-style: solid;
    border-width: var(--cr-border-width, 1px);
    border-radius: var(--cr-radius-control, 0px);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    line-height: 1;
    transition:
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      transform var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .icon-btn:active:not(:disabled) {
    transform: translateY(1px);
  }

  /* Sizes */
  .icon-btn--sm {
    width: 2rem;
    height: 2rem;
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .icon-btn--md {
    width: 2.5rem;
    height: 2.5rem;
    font-size: var(--cr-text-sm, 0.875rem);
  }

  .icon-btn--lg {
    width: 3rem;
    height: 3rem;
    font-size: var(--cr-text-base, 1rem);
  }

  /* Variants */
  .icon-btn--primary {
    background-color: var(--cr-accent, #33dfbd);
    border-color: var(--cr-accent, #33dfbd);
    color: var(--cr-on-accent, #0a0a0a);
  }

  .icon-btn--primary:hover:not(:disabled) {
    background-color: var(--cr-accent-hover, #6be9d0);
    border-color: var(--cr-accent-hover, #6be9d0);
  }

  .icon-btn--secondary {
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border-color: var(--cr-border-strong, #464d54);
    color: var(--cr-text, #ffffff);
  }

  .icon-btn--secondary:hover:not(:disabled) {
    background-color: var(--cr-surface-hover, #353535);
    border-color: var(--cr-accent-text, #33dfbd);
  }

  .icon-btn--outline {
    background-color: transparent;
    border-color: var(--cr-border-strong, #464d54);
    color: var(--cr-text, #ffffff);
  }

  .icon-btn--outline:hover:not(:disabled) {
    border-color: var(--cr-accent-text, #33dfbd);
    color: var(--cr-accent-text, #33dfbd);
  }

  .icon-btn--ghost {
    background-color: transparent;
    border-color: transparent;
    color: var(--cr-text, #ffffff);
  }

  .icon-btn--ghost:hover:not(:disabled) {
    background-color: var(--cr-surface-elevated, #2b2b2b);
  }

  .icon-btn--danger {
    background-color: var(--cr-danger, #f05252);
    border-color: var(--cr-danger, #f05252);
    color: var(--cr-on-danger, #ffffff);
  }

  .icon-btn--danger:hover:not(:disabled) {
    background-color: var(--cr-danger-hover, #d93838);
    border-color: var(--cr-danger-hover, #d93838);
  }

  .icon-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;
