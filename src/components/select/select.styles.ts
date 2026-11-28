import { css } from 'lit';

export const selectStyles = css`
  :host {
    display: block;
    width: 100%;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: var(--cr-space-1, 0.25rem);
  }

  .label {
    display: inline-flex;
    align-items: center;
    gap: var(--cr-space-1, 0.25rem);
    font-family: var(--cr-font-label, 'Roboto Mono', monospace);
    text-transform: uppercase;
    letter-spacing: var(--cr-tracking-wider, 0.08em);
    font-size: var(--cr-text-xs, 0.75rem);
    font-weight: var(--cr-font-medium, 500);
    color: var(--cr-text-secondary, #dbe1e6);
  }

  .required {
    color: var(--cr-accent-text, #33dfbd);
  }

  .control {
    position: relative;
    display: flex;
    align-items: center;
  }

  select {
    appearance: none;
    width: 100%;
    padding-right: 2.25rem;
    background-color: var(--cr-surface, #121212);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-sm, 2px);
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    cursor: pointer;
    transition:
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      box-shadow var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .select--sm {
    min-height: 2rem;
    padding-left: var(--cr-space-2, 0.5rem);
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .select--md {
    min-height: 2.5rem;
    padding-left: var(--cr-space-3, 0.75rem);
    font-size: var(--cr-text-sm, 0.875rem);
  }

  .select--lg {
    min-height: 3rem;
    padding-left: var(--cr-space-4, 1rem);
    font-size: var(--cr-text-base, 1rem);
  }

  select:hover:not(:disabled) {
    border-color: var(--cr-text-muted, #8c98a4);
  }

  select:focus:not(:disabled),
  select:focus-visible:not(:disabled) {
    outline: none;
    border-color: var(--cr-focus-ring, #33dfbd);
    box-shadow: 0 0 0 1px var(--cr-focus-ring, #33dfbd);
  }

  select.is-error {
    border-color: var(--cr-danger, #f05252);
  }

  select:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .chevron {
    position: absolute;
    right: var(--cr-space-3, 0.75rem);
    pointer-events: none;
    color: var(--cr-text-muted, #8c98a4);
    font-family: var(--cr-font-mono, monospace);
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .hint {
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-xs, 0.75rem);
    color: var(--cr-text-muted, #8c98a4);
  }

  .error {
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-xs, 0.75rem);
    color: var(--cr-danger, #f05252);
  }
`;
