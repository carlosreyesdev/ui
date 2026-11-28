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
    position: absolute;
    z-index: var(--cr-z-popover, 300);
    min-width: 14rem;
    padding: var(--cr-space-4, 1rem);
    background-color: var(--cr-surface, #121212);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-overlay, 0px);
    box-shadow: var(--cr-shadow-md, 0 8px 24px rgb(0 0 0 / 0.42));
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
  }

  /* Placement */
  .panel--bottom {
    top: calc(100% + var(--cr-space-2, 0.5rem));
  }

  .panel--top {
    bottom: calc(100% + var(--cr-space-2, 0.5rem));
  }

  .panel--left {
    right: calc(100% + var(--cr-space-2, 0.5rem));
    top: 0;
  }

  .panel--right {
    left: calc(100% + var(--cr-space-2, 0.5rem));
    top: 0;
  }

  /* Horizontal alignment for top/bottom */
  .panel--bottom.panel--start,
  .panel--top.panel--start {
    left: 0;
  }

  .panel--bottom.panel--center,
  .panel--top.panel--center {
    left: 50%;
    transform: translateX(-50%);
  }

  .panel--bottom.panel--end,
  .panel--top.panel--end {
    right: 0;
  }
`;
