import { css } from 'lit';

export const statStyles = css`
  :host {
    display: block;
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: var(--cr-space-1, 0.25rem);
    height: 100%;
    padding: var(--cr-space-4, 1rem) var(--cr-space-5, 1.25rem);
    background-color: var(--cr-surface, #121212);
    border: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
    border-radius: var(--cr-radius-control, 0px);
  }

  .label {
    font-family: var(--cr-font-label, 'Roboto Mono', monospace);
    letter-spacing: var(--cr-tracking-normal, 0em);
    font-size: var(--cr-text-xs, 0.75rem);
    font-weight: var(--cr-font-medium, 500);
    color: var(--cr-text-muted, #8c98a4);
  }

  .value-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--cr-space-1, 0.25rem) var(--cr-space-3, 0.75rem);
  }

  .value {
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-3xl, 1.875rem);
    font-weight: var(--cr-font-bold, 700);
    line-height: var(--cr-leading-tight, 1.25);
    color: var(--cr-text, #ffffff);
    font-variant-numeric: tabular-nums;
  }

  .delta {
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    font-weight: var(--cr-font-medium, 500);
  }

  .delta--up {
    color: var(--cr-accent-text, #33dfbd);
  }

  .delta--down {
    color: var(--cr-danger, #f05252);
  }

  .delta--neutral {
    color: var(--cr-text-muted, #8c98a4);
  }

  .hint {
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-xs, 0.75rem);
    color: var(--cr-text-muted, #8c98a4);
  }
`;
