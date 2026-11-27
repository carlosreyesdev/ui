import { css } from 'lit';

export const cardStyles = css`
  :host {
    display: block;
  }

  .card {
    display: flex;
    flex-direction: column;
    border-style: solid;
    border-width: var(--cr-border-width, 1px);
    border-radius: var(--cr-radius-sm, 2px);
    overflow: hidden;
    transition:
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      box-shadow var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      transform var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  /* Variants */
  .card--default {
    background-color: var(--cr-surface, #121212);
    border-color: var(--cr-border, #2b2b2b);
  }

  .card--outlined {
    background-color: transparent;
    border-color: var(--cr-border-strong, #464d54);
  }

  .card--elevated {
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border-color: var(--cr-border-strong, #464d54);
    box-shadow: var(--cr-shadow-md);
  }

  /* Interactive hover accent */
  .card--interactive {
    cursor: pointer;
  }

  .card--interactive:hover {
    border-color: var(--cr-accent-text, #33dfbd);
    box-shadow: var(--cr-shadow-glow-mint);
  }

  /* Padding presets */
  .card--padding-none {
    --_card-pad: 0;
  }

  .card--padding-sm {
    --_card-pad: var(--cr-space-3, 0.75rem);
  }

  .card--padding-md {
    --_card-pad: var(--cr-space-5, 1.25rem);
  }

  .card--padding-lg {
    --_card-pad: var(--cr-space-6, 1.5rem);
  }

  .header {
    padding: var(--_card-pad);
    border-bottom: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
  }

  .body {
    padding: var(--_card-pad);
    flex: 1;
  }

  .footer {
    padding: var(--_card-pad);
    border-top: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
  }

  .hidden {
    display: none;
  }
`;
