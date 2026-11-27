import { css } from 'lit';

export const buttonStyles = css`
  :host {
    display: inline-block;
    vertical-align: middle;
  }

  :host([full-width]) {
    display: block;
    width: 100%;
  }

  .button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--cr-space-2, 0.5rem);
    width: 100%;
    font-family: var(--cr-font-display, 'Roboto Mono', monospace);
    font-weight: var(--cr-font-medium, 500);
    line-height: var(--cr-leading-none, 1);
    letter-spacing: var(--cr-tracking-normal, 0em);
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
    border-style: solid;
    border-width: var(--cr-border-width, 1px);
    border-radius: var(--cr-radius-sm, 2px);
    transition:
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      box-shadow var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      transform var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .button:active:not(:disabled):not([aria-disabled='true']) {
    transform: translateY(1px);
  }

  /* Tamaños */
  .button--sm {
    min-height: 2rem;
    padding: 0 var(--cr-space-3, 0.75rem);
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .button--md {
    min-height: 2.5rem;
    padding: 0 var(--cr-space-4, 1rem);
    font-size: var(--cr-text-sm, 0.875rem);
  }

  .button--lg {
    min-height: 3rem;
    padding: 0 var(--cr-space-6, 1.5rem);
    font-size: var(--cr-text-base, 1rem);
  }

  /* Variante Primary (Mint #33DFBD + texto #0A0A0A = AAA) */
  .button--primary {
    background-color: var(--cr-accent, #33dfbd);
    border-color: var(--cr-accent, #33dfbd);
    color: var(--cr-on-accent, #0a0a0a);
  }

  .button--primary:hover:not(:disabled):not([aria-disabled='true']) {
    background-color: var(--cr-accent-hover, #6be9d0);
    border-color: var(--cr-accent-hover, #6be9d0);
  }

  .button--primary:active:not(:disabled):not([aria-disabled='true']) {
    background-color: var(--cr-accent-active, #24c9a8);
    border-color: var(--cr-accent-active, #24c9a8);
  }

  /* Variante Secondary (Superficie elevada + borde nítido) */
  .button--secondary {
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border-color: var(--cr-border-strong, #464d54);
    color: var(--cr-text, #ffffff);
  }

  .button--secondary:hover:not(:disabled):not([aria-disabled='true']) {
    background-color: var(--cr-surface-hover, #353535);
    border-color: var(--cr-accent-text, #33dfbd);
  }

  /* Variante Outline (Estética minimalista de líneas finas del manual) */
  .button--outline {
    background-color: transparent;
    border-color: var(--cr-border-strong, #464d54);
    color: var(--cr-text, #ffffff);
  }

  .button--outline:hover:not(:disabled):not([aria-disabled='true']) {
    border-color: var(--cr-accent-text, #33dfbd);
    color: var(--cr-accent-text, #33dfbd);
  }

  /* Variante Ghost */
  .button--ghost {
    background-color: transparent;
    border-color: transparent;
    color: var(--cr-text, #ffffff);
  }

  .button--ghost:hover:not(:disabled):not([aria-disabled='true']) {
    background-color: var(--cr-surface-elevated, #2b2b2b);
  }

  /* Variante Danger */
  .button--danger {
    background-color: var(--cr-danger, #f05252);
    border-color: var(--cr-danger, #f05252);
    color: var(--cr-on-danger, #ffffff);
  }

  .button--danger:hover:not(:disabled):not([aria-disabled='true']) {
    background-color: var(--cr-danger-hover, #d93838);
    border-color: var(--cr-danger-hover, #d93838);
  }

  /* Estados Disabled & Loading */
  .button:disabled,
  .button[aria-disabled='true'] {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .button--loading {
    cursor: wait;
  }

  .spinner {
    width: 1em;
    height: 1em;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: cr-spin 0.65s linear infinite;
  }

  @keyframes cr-spin {
    to {
      transform: rotate(360deg);
    }
  }
`;
