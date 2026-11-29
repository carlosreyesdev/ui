import { css } from 'lit';

export const popoverStyles = css`
  :host {
    position: relative;
    display: inline-flex;
  }

  .trigger {
    display: inline-flex;
  }

  .panel {
    position: fixed;
    inset: auto;
    margin: 0;
    z-index: var(--cr-z-popover, 300);
    min-width: 14rem;
    max-width: calc(100vw - var(--cr-space-4, 1rem));
    padding: var(--cr-space-4, 1rem);
    background-color: var(--cr-surface, #121212);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-overlay, 0px);
    box-shadow: var(--cr-shadow-md, 0 8px 24px rgb(0 0 0 / 0.42));
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
  }
`;
