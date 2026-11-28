import { css } from 'lit';

export const tooltipStyles = css`
  :host {
    position: relative;
    display: inline-flex;
    align-items: center;
  }

  .trigger {
    display: inline-flex;
  }

  .tooltip {
    position: absolute;
    z-index: var(--cr-z-tooltip, 700);
    pointer-events: none;
    padding: var(--cr-space-1, 0.25rem) var(--cr-space-2, 0.5rem);
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-overlay, 0px);
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-xs, 0.75rem);
    line-height: var(--cr-leading-tight, 1.25);
    white-space: nowrap;
    box-shadow: var(--cr-shadow-sm);
    opacity: 0;
    transition: opacity var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .tooltip--open {
    opacity: 1;
  }

  .tooltip--top {
    bottom: calc(100% + 6px);
    left: 50%;
    transform: translateX(-50%);
  }

  .tooltip--bottom {
    top: calc(100% + 6px);
    left: 50%;
    transform: translateX(-50%);
  }

  .tooltip--left {
    right: calc(100% + 6px);
    top: 50%;
    transform: translateY(-50%);
  }

  .tooltip--right {
    left: calc(100% + 6px);
    top: 50%;
    transform: translateY(-50%);
  }
`;
