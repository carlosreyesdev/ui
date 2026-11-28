import { css } from 'lit';

export const badgeStyles = css`
  :host {
    display: inline-flex;
    vertical-align: middle;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: var(--cr-space-1, 0.25rem);
    font-family: var(--cr-font-label, 'Roboto Mono', monospace);
    text-transform: uppercase;
    letter-spacing: var(--cr-tracking-wider, 0.08em);
    font-weight: var(--cr-font-medium, 500);
    line-height: 1;
    white-space: nowrap;
    border-style: solid;
    border-width: var(--cr-border-width, 1px);
    border-radius: var(--cr-radius-sm, 2px);
  }

  /* Sizes */
  .badge--sm {
    min-height: 1.25rem;
    padding: 0 var(--cr-space-2, 0.5rem);
    font-size: 0.6875rem;
  }

  .badge--md {
    min-height: 1.5rem;
    padding: 0 var(--cr-space-2, 0.5rem);
    font-size: var(--cr-text-xs, 0.75rem);
  }

  /* Variants */
  .badge--default {
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border-color: var(--cr-border-strong, #464d54);
    color: var(--cr-text-secondary, #dbe1e6);
  }

  .badge--mint {
    background-color: var(--cr-accent, #33dfbd);
    border-color: var(--cr-accent, #33dfbd);
    color: var(--cr-on-accent, #0a0a0a);
  }

  .badge--violet {
    background-color: var(--cr-secondary, #7f65ef);
    border-color: var(--cr-secondary, #7f65ef);
    color: var(--cr-on-secondary, #0a0a0a);
  }

  .badge--outline {
    background-color: transparent;
    border-color: var(--cr-accent-text, #33dfbd);
    color: var(--cr-accent-text, #33dfbd);
  }

  .badge--warning {
    background-color: rgb(245 185 66 / 0.14);
    border-color: var(--cr-status-warning, #f5b942);
    color: var(--cr-status-warning, #f5b942);
  }

  .badge--danger {
    background-color: var(--cr-danger, #f05252);
    border-color: var(--cr-danger, #f05252);
    color: var(--cr-on-danger, #ffffff);
  }

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: currentColor;
    flex-shrink: 0;
  }
`;
