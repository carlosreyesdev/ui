import { css } from 'lit';

export const switchStyles = css`
  :host {
    display: inline-block;
    vertical-align: middle;
  }

  .wrapper {
    display: inline-flex;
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

  .track {
    position: relative;
    display: inline-flex;
    align-items: center;
    padding: 2px;
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-control, 0px);
    background-color: var(--cr-surface-elevated, #2b2b2b);
    cursor: inherit;
    transition:
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .track--sm {
    width: 2rem;
    height: 1.125rem;
  }

  .track--md {
    width: 2.5rem;
    height: 1.375rem;
  }

  .track--checked {
    background-color: var(--cr-accent, #33dfbd);
    border-color: var(--cr-accent, #33dfbd);
  }

  .thumb {
    border-radius: var(--cr-radius-control, 0px);
    background-color: var(--cr-text, #ffffff);
    transition:
      transform var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .track--sm .thumb {
    width: 0.75rem;
    height: 0.75rem;
  }

  .track--md .thumb {
    width: 1rem;
    height: 1rem;
  }

  .track--checked .thumb {
    background-color: var(--cr-on-accent, #0a0a0a);
  }

  .track--sm.track--checked .thumb {
    transform: translateX(0.875rem);
  }

  .track--md.track--checked .thumb {
    transform: translateX(1.125rem);
  }

  .label {
    text-box-trim: trim-both;
    text-box-edge: cap alphabetic;
  }

  .label[hidden] {
    display: none;
  }
`;
