import { css } from 'lit';

export const accordionStyles = css`
  :host {
    display: block;
    width: 100%;
    border: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
    border-radius: var(--cr-radius-control, 0px);
    background-color: var(--cr-surface, #121212);
    overflow: hidden;
  }
`;

export const accordionItemStyles = css`
  :host {
    display: block;
    border-bottom: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
  }

  :host(:last-of-type) {
    border-bottom: none;
  }

  .trigger {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--cr-space-3, 0.75rem);
    padding: var(--cr-space-4, 1rem) var(--cr-space-5, 1.25rem);
    background: transparent;
    border: none;
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
    font-weight: var(--cr-font-medium, 500);
    text-align: left;
    cursor: pointer;
    transition:
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .trigger:hover:not(:disabled) {
    background-color: var(--cr-surface-elevated, #1b1b1b);
    color: var(--cr-accent-text, #33dfbd);
  }

  .trigger:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .icon {
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    color: var(--cr-accent-text, #33dfbd);
    flex-shrink: 0;
  }

  .panel {
    padding: 0 var(--cr-space-5, 1.25rem) var(--cr-space-4, 1rem);
    color: var(--cr-text-secondary, #dbe1e6);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
    line-height: var(--cr-leading-normal, 1.5);
  }

  .panel[hidden] {
    display: none;
  }
`;
