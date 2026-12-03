import { css } from 'lit';

export const emptyStateStyles = css`
  :host {
    display: block;
  }

  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: var(--cr-space-3, 0.75rem);
    padding: var(--cr-space-10, 2.5rem) var(--cr-space-6, 1.5rem);
    background-color: var(--cr-surface, #121212);
    border: var(--cr-border-width, 1px) dashed var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-control, 0px);
  }

  .empty--compact {
    padding: var(--cr-space-6, 1.5rem) var(--cr-space-4, 1rem);
    gap: var(--cr-space-2, 0.5rem);
  }

  .icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3rem;
    height: 3rem;
    border-radius: var(--cr-radius-control, 0px);
    background-color: var(--cr-surface-elevated, #1b1b1b);
    color: var(--cr-accent-text, #33dfbd);
    font-size: 1.25rem;
  }

  .icon--hidden {
    display: none;
  }

  .heading {
    margin: 0;
    font-family: var(--cr-font-display, 'Roboto Mono', monospace);
    font-size: var(--cr-text-lg, 1.125rem);
    font-weight: var(--cr-font-bold, 700);
    color: var(--cr-text, #ffffff);
    line-height: var(--cr-leading-tight, 1.25);
    text-wrap: balance;
  }

  .description {
    margin: 0;
    max-width: 40ch;
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
    color: var(--cr-text-muted, #8c98a4);
    line-height: var(--cr-leading-normal, 1.5);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--cr-space-2, 0.5rem);
    margin-top: var(--cr-space-2, 0.5rem);
  }

  .actions--hidden {
    display: none;
  }
`;
