import { css } from 'lit';

export const alertStyles = css`
  :host {
    display: block;
  }

  .alert {
    display: flex;
    align-items: flex-start;
    gap: var(--cr-space-3, 0.75rem);
    padding: var(--cr-space-3, 0.75rem) var(--cr-space-4, 1rem);
    border-style: solid;
    border-width: var(--cr-border-width, 1px);
    border-left-width: 3px;
    border-radius: var(--cr-radius-control, 0px);
    background-color: var(--cr-surface, #121212);
    border-color: var(--cr-border, #2b2b2b);
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
    line-height: var(--cr-leading-normal, 1.5);
  }

  .alert--info {
    border-left-color: var(--cr-secondary, #7f65ef);
  }

  .alert--success {
    border-left-color: var(--cr-accent-text, #33dfbd);
  }

  .alert--warning {
    border-left-color: var(--cr-warning, #f5b942);
  }

  .alert--danger {
    border-left-color: var(--cr-danger, #f05252);
  }

  .prefix {
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-weight: var(--cr-font-bold, 700);
    font-size: var(--cr-text-xs, 0.75rem);
    line-height: 1.7;
    flex-shrink: 0;
  }

  .alert--info .prefix {
    color: var(--cr-secondary-text, #a491f5);
  }

  .alert--success .prefix {
    color: var(--cr-accent-text, #33dfbd);
  }

  .alert--warning .prefix {
    color: var(--cr-warning-text, #f5b942);
  }

  .alert--danger .prefix {
    color: var(--cr-danger, #f05252);
  }

  .content {
    flex: 1;
    min-width: 0;
  }

  .title {
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-weight: var(--cr-font-bold, 700);
    font-size: var(--cr-text-sm, 0.875rem);
    margin: 0 0 var(--cr-space-1, 0.25rem);
    color: var(--cr-text, #ffffff);
  }

  .body {
    color: var(--cr-text-secondary, #dbe1e6);
  }

  .close {
    appearance: none;
    background: transparent;
    border: none;
    color: var(--cr-text-muted, #8c98a4);
    cursor: pointer;
    padding: var(--cr-space-1, 0.25rem);
    line-height: 1;
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-sm, 0.875rem);
    border-radius: var(--cr-radius-control, 0px);
    transition: color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .close:hover {
    color: var(--cr-text, #ffffff);
  }
`;
