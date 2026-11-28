import { css } from 'lit';

export const textareaStyles = css`
  :host {
    display: block;
    width: 100%;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: var(--cr-space-1, 0.25rem);
  }

  .label-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--cr-space-2, 0.5rem);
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

  .counter {
    font-family: var(--cr-font-mono, monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    color: var(--cr-text-muted, #8c98a4);
  }

  textarea {
    width: 100%;
    padding: var(--cr-space-3, 0.75rem);
    background-color: var(--cr-surface, #121212);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-sm, 2px);
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
    line-height: var(--cr-leading-normal, 1.5);
    transition:
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      box-shadow var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  textarea::placeholder {
    color: var(--cr-text-muted, #8c98a4);
  }

  textarea:hover:not(:disabled) {
    border-color: var(--cr-text-muted, #8c98a4);
  }

  textarea:focus:not(:disabled),
  textarea:focus-visible:not(:disabled) {
    outline: none;
    border-color: var(--cr-focus-ring, #33dfbd);
    box-shadow: 0 0 0 1px var(--cr-focus-ring, #33dfbd);
  }

  textarea.is-error {
    border-color: var(--cr-danger, #f05252);
  }

  textarea.is-error:focus {
    border-color: var(--cr-danger, #f05252);
    box-shadow: 0 0 0 1px var(--cr-danger, #f05252);
  }

  textarea:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .resize-none {
    resize: none;
  }

  .resize-vertical {
    resize: vertical;
  }

  .resize-both {
    resize: both;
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
