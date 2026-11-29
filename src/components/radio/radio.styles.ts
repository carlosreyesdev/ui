import { css } from 'lit';

export const radioGroupStyles = css`
  :host {
    display: block;
  }

  fieldset {
    border: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--cr-space-2, 0.5rem);
  }

  legend {
    padding: 0;
    margin-bottom: var(--cr-space-1, 0.25rem);
    font-family: var(--cr-font-label, 'Roboto Mono', monospace);
    letter-spacing: var(--cr-tracking-normal, 0em);
    font-size: var(--cr-text-xs, 0.75rem);
    font-weight: var(--cr-font-medium, 500);
    color: var(--cr-text-secondary, #dbe1e6);
  }

  .items {
    display: flex;
    flex-direction: column;
    gap: var(--cr-space-2, 0.5rem);
  }

  .items--horizontal {
    flex-direction: row;
    flex-wrap: wrap;
    gap: var(--cr-space-4, 1rem);
  }
`;

export const radioStyles = css`
  :host {
    display: inline-flex;
    vertical-align: middle;
  }

  .radio {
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

  .radio--disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .control {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 1.125rem;
    height: 1.125rem;
    border-radius: 50%;
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    background-color: var(--cr-surface, #121212);
    transition: border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .radio:hover:not(.radio--disabled) .control {
    border-color: var(--cr-accent-text, #33dfbd);
  }

  .radio:focus-visible {
    outline: 2px solid var(--cr-focus-ring, #33dfbd);
    outline-offset: 3px;
    border-radius: var(--cr-radius-control, 0px);
  }

  .control--checked {
    border-color: var(--cr-accent, #33dfbd);
  }

  .dot {
    display: block;
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background-color: var(--cr-accent, #33dfbd);
    opacity: 0;
    transform: scale(0.5);
    transition:
      opacity var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      transform var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .control--checked .dot {
    opacity: 1;
    transform: scale(1);
  }

  .label {
    text-box-trim: trim-both;
    text-box-edge: cap alphabetic;
  }

  .label[hidden] {
    display: none;
  }
`;
