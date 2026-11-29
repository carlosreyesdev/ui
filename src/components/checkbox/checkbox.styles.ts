import { css } from 'lit';

export const checkboxStyles = css`
  :host {
    display: inline-flex;
    vertical-align: middle;
  }

  .wrapper {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--cr-space-2, 0.5rem);
    cursor: pointer;
    user-select: none;
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
    line-height: max(1.125rem, calc(1em * var(--cr-leading-tight, 1.25)));
    color: var(--cr-text, #ffffff);
  }

  .wrapper--disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .native {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
    margin: 0;
    pointer-events: none;
  }

  .box {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.125rem;
    height: 1.125rem;
    flex-shrink: 0;
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-control, 0px);
    background-color: var(--cr-surface, #121212);
    color: var(--cr-on-accent, #0a0a0a);
    transition:
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .box svg {
    display: block;
    flex-shrink: 0;
  }

  .wrapper:hover:not(.wrapper--disabled) .box {
    border-color: var(--cr-accent-text, #33dfbd);
  }

  .native:focus-visible + .box {
    outline: 2px solid var(--cr-focus-ring, #33dfbd);
    outline-offset: 2px;
  }

  .box--checked {
    background-color: var(--cr-accent, #33dfbd);
    border-color: var(--cr-accent, #33dfbd);
  }

  .box--invalid {
    border-color: var(--cr-danger, #f05252);
  }

  .label {
    text-box-trim: trim-both;
    text-box-edge: cap alphabetic;
  }

  .label[hidden] {
    display: none;
  }
`;
