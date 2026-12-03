import { css } from 'lit';

export const segmentedControlStyles = css`
  :host {
    display: inline-flex;
  }

  :host([full-width]) {
    display: flex;
    width: 100%;
  }

  .group {
    display: inline-flex;
    align-items: center;
    padding: 2px;
    gap: 2px;
    background-color: var(--cr-surface, #121212);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-control, 0px);
  }

  .group--full {
    display: flex;
    width: 100%;
  }

  .option {
    appearance: none;
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: var(--cr-radius-control, 0px);
    background-color: transparent;
    color: var(--cr-text-muted, #8c98a4);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-weight: var(--cr-font-medium, 500);
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    transition:
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .group--full .option {
    flex: 1 1 0;
  }

  .option--sm {
    min-height: 1.625rem;
    padding: 0 var(--cr-space-2, 0.5rem);
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .option--md {
    min-height: 2.125rem;
    padding: 0 var(--cr-space-3, 0.75rem);
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .option:hover:not(:disabled):not(.option--active) {
    color: var(--cr-text, #ffffff);
    background-color: var(--cr-surface-elevated, #1b1b1b);
  }

  .option--active {
    background-color: var(--cr-accent, #33dfbd);
    color: var(--cr-on-accent, #0a0a0a);
    font-weight: var(--cr-font-bold, 700);
  }

  .option:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;
