import { css } from 'lit';

export const dialogStyles = css`
  :host {
    display: contents;
  }

  dialog {
    padding: 0;
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-overlay, 0px);
    background-color: var(--cr-surface, #121212);
    color: var(--cr-text, #ffffff);
    width: min(92vw, var(--cr-dialog-width, 520px));
    max-height: 85vh;
    box-shadow: var(--cr-shadow-md);
    overflow: hidden;
  }

  dialog::backdrop {
    background-color: var(--cr-backdrop, rgb(10 10 10 / 0.72));
    backdrop-filter: blur(2px);
  }

  .container {
    display: flex;
    flex-direction: column;
    max-height: 85vh;
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--cr-space-4, 1rem);
    padding: var(--cr-space-4, 1rem) var(--cr-space-5, 1.25rem);
    border-bottom: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
  }

  .heading {
    margin: 0;
    font-family: var(--cr-font-display, 'Roboto Mono', monospace);
    font-size: var(--cr-text-lg, 1.125rem);
    font-weight: var(--cr-font-bold, 700);
    text-wrap: balance;
    color: var(--cr-text, #ffffff);
  }

  .close {
    appearance: none;
    background: transparent;
    border: var(--cr-border-width, 1px) solid transparent;
    border-radius: var(--cr-radius-control, 0px);
    color: var(--cr-text-muted, #8c98a4);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-lg, 1.125rem);
    line-height: 1;
    padding: var(--cr-space-1, 0.25rem) var(--cr-space-2, 0.5rem);
    cursor: pointer;
    transition:
      color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .close:hover {
    color: var(--cr-text, #ffffff);
    border-color: var(--cr-border-strong, #464d54);
  }

  .body {
    padding: var(--cr-space-5, 1.25rem);
    overflow-y: auto;
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
    line-height: var(--cr-leading-normal, 1.5);
    color: var(--cr-text-secondary, #dbe1e6);
  }

  .footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: var(--cr-space-2, 0.5rem);
    padding: var(--cr-space-4, 1rem) var(--cr-space-5, 1.25rem);
    border-top: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
  }

  .hidden {
    display: none;
  }

  ::slotted(p[data-cr-confirm-message]) {
    margin: 0;
  }

  ::slotted(button[data-cr-confirm-action]) {
    appearance: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: var(--cr-space-2, 0.5rem) var(--cr-space-4, 1rem);
    border-radius: var(--cr-radius-control, 0px);
    border: var(--cr-border-width, 1px) solid transparent;
    font-family: var(--cr-font-label, 'Roboto Mono', monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    font-weight: var(--cr-font-medium, 500);
    line-height: 1.25;
    cursor: pointer;
    transition:
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  ::slotted(button[data-cr-confirm-action='cancel']) {
    background: transparent;
    border-color: var(--cr-border-strong, #464d54);
    color: var(--cr-text, #ffffff);
  }

  ::slotted(button[data-cr-confirm-action='cancel']:hover) {
    background-color: var(--cr-surface-elevated, #1b1b1b);
  }

  ::slotted(button[data-cr-confirm-action='confirm'][data-variant='primary']) {
    background-color: var(--cr-accent, #33dfbd);
    border-color: var(--cr-accent, #33dfbd);
    color: var(--cr-on-accent, #0a0a0a);
  }

  ::slotted(button[data-cr-confirm-action='confirm'][data-variant='primary']:hover) {
    background-color: var(--cr-accent-hover, #6be9d0);
    border-color: var(--cr-accent-hover, #6be9d0);
  }

  ::slotted(button[data-cr-confirm-action='confirm'][data-variant='danger']) {
    background-color: var(--cr-danger, #f05252);
    border-color: var(--cr-danger, #f05252);
    color: var(--cr-on-danger, #0a0a0a);
  }

  ::slotted(button[data-cr-confirm-action='confirm'][data-variant='danger']:hover) {
    opacity: 0.9;
  }
`;
