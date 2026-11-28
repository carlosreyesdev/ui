import { css } from 'lit';

export const toastStyles = css`
  :host {
    display: block;
  }

  .toast {
    display: flex;
    align-items: center;
    gap: var(--cr-space-3, 0.75rem);
    min-width: 260px;
    max-width: 420px;
    padding: var(--cr-space-3, 0.75rem) var(--cr-space-4, 1rem);
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-left-width: 3px;
    border-radius: var(--cr-radius-overlay, 0px);
    box-shadow: var(--cr-shadow-md);
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
  }

  .toast--info {
    border-left-color: var(--cr-secondary, #7f65ef);
  }

  .toast--success {
    border-left-color: var(--cr-accent, #33dfbd);
  }

  .toast--warning {
    border-left-color: var(--cr-warning, #f5b942);
  }

  .toast--danger {
    border-left-color: var(--cr-danger, #f05252);
  }

  .message {
    flex: 1;
    line-height: var(--cr-leading-normal, 1.5);
  }

  .close {
    appearance: none;
    background: transparent;
    border: none;
    color: var(--cr-text-muted, #8c98a4);
    cursor: pointer;
    padding: var(--cr-space-1, 0.25rem);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-sm, 0.875rem);
    line-height: 1;
    border-radius: var(--cr-radius-control, 0px);
  }

  .close:hover {
    color: var(--cr-text, #ffffff);
  }
`;
