import { css } from 'lit';

export const inputStyles = css`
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
    display: flex;
    align-items: center;
    gap: var(--cr-space-2, 0.5rem);
    background-color: var(--cr-surface, #121212);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-sm, 2px);
    transition:
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      box-shadow var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .control:hover:not(.control--disabled) {
    border-color: var(--cr-text-muted, #8c98a4);
  }

  .control:focus-within:not(.control--disabled) {
    border-color: var(--cr-focus-ring, #33dfbd);
    box-shadow: 0 0 0 1px var(--cr-focus-ring, #33dfbd);
  }

  .control--error {
    border-color: var(--cr-danger, #f05252);
  }

  .control--error:focus-within {
    border-color: var(--cr-danger, #f05252);
    box-shadow: 0 0 0 1px var(--cr-danger, #f05252);
  }

  .control--disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  /* Sizes */
  .control--sm {
    min-height: 2rem;
    padding: 0 var(--cr-space-2, 0.5rem);
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .control--md {
    min-height: 2.5rem;
    padding: 0 var(--cr-space-3, 0.75rem);
    font-size: var(--cr-text-sm, 0.875rem);
  }

  .control--lg {
    min-height: 3rem;
    padding: 0 var(--cr-space-4, 1rem);
    font-size: var(--cr-text-base, 1rem);
  }

  input {
    flex: 1;
    min-width: 0;
    width: 100%;
    border: none;
    background: transparent;
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: inherit;
    line-height: var(--cr-leading-normal, 1.5);
    outline: none;
  }

  input:focus,
  input:focus-visible {
    outline: none;
  }

  input::placeholder {
    color: var(--cr-text-muted, #8c98a4);
  }

  input:disabled {
    cursor: not-allowed;
  }

  .action-btn {
    appearance: none;
    border: none;
    background: transparent;
    color: var(--cr-text-muted, #8c98a4);
    font-family: var(--cr-font-mono, monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    cursor: pointer;
    padding: var(--cr-space-1, 0.25rem);
    line-height: 1;
    border-radius: var(--cr-radius-sm, 2px);
  }

  .action-btn:hover {
    color: var(--cr-text, #ffffff);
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
