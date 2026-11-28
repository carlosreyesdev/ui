import { css } from 'lit';

export const tableStyles = css`
  :host {
    display: block;
    width: 100%;
  }

  .wrapper {
    width: 100%;
    overflow-x: auto;
    border: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
    border-radius: var(--cr-radius-sm, 2px);
    background-color: var(--cr-surface, #121212);
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
    color: var(--cr-text, #ffffff);
  }

  th {
    padding: var(--cr-space-3, 0.75rem) var(--cr-space-4, 1rem);
    text-align: left;
    font-family: var(--cr-font-label, 'Roboto Mono', monospace);
    text-transform: uppercase;
    letter-spacing: var(--cr-tracking-wider, 0.08em);
    font-size: var(--cr-text-xs, 0.75rem);
    font-weight: var(--cr-font-medium, 500);
    color: var(--cr-text-muted, #8c98a4);
    border-bottom: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
    white-space: nowrap;
  }

  td {
    padding: var(--cr-space-3, 0.75rem) var(--cr-space-4, 1rem);
    border-bottom: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
    color: var(--cr-text-secondary, #dbe1e6);
  }

  .table--compact th,
  .table--compact td {
    padding: var(--cr-space-2, 0.5rem) var(--cr-space-3, 0.75rem);
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .table--striped tbody tr:nth-child(even) {
    background-color: rgb(255 255 255 / 0.02);
  }

  .table--hoverable tbody tr:hover {
    background-color: var(--cr-surface-elevated, #2b2b2b);
  }

  .sort-btn {
    appearance: none;
    background: transparent;
    border: none;
    padding: 0;
    color: inherit;
    font: inherit;
    text-transform: inherit;
    letter-spacing: inherit;
    display: inline-flex;
    align-items: center;
    gap: var(--cr-space-1, 0.25rem);
    cursor: pointer;
  }

  .sort-btn:hover {
    color: var(--cr-accent-text, #33dfbd);
  }

  .sort-indicator {
    color: var(--cr-accent-text, #33dfbd);
  }

  .align-right {
    text-align: right;
  }

  .align-center {
    text-align: center;
  }

  .empty {
    text-align: center;
    padding: var(--cr-space-8, 2rem) var(--cr-space-4, 1rem);
    color: var(--cr-text-muted, #8c98a4);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-xs, 0.75rem);
  }
`;
