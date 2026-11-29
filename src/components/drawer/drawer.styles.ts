import { css } from 'lit';

export const drawerStyles = css`
  :host {
    display: contents;
  }

  dialog.dialog {
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: inherit;
    max-width: none;
    max-height: none;
    width: 100vw;
    height: 100dvh;
    overflow: visible;
  }

  dialog.dialog:not([open]) {
    display: none;
  }

  dialog.dialog[open] {
    display: flex;
  }

  dialog.dialog::backdrop {
    background-color: var(--cr-backdrop, rgb(10 10 10 / 0.72));
    backdrop-filter: blur(2px);
  }

  dialog.dialog--right[open] {
    justify-content: flex-end;
  }

  dialog.dialog--left[open] {
    justify-content: flex-start;
  }

  dialog.dialog--bottom[open] {
    align-items: flex-end;
  }

  .panel {
    display: flex;
    flex-direction: column;
    background-color: var(--cr-surface, #121212);
    color: var(--cr-text, #ffffff);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    box-shadow: var(--cr-shadow-md);
    overflow: hidden;
  }

  .panel--right {
    width: min(92vw, var(--cr-drawer-size, 400px));
    height: 100%;
    border-top: none;
    border-bottom: none;
    border-right: none;
  }

  .panel--left {
    width: min(92vw, var(--cr-drawer-size, 400px));
    height: 100%;
    border-top: none;
    border-bottom: none;
    border-left: none;
  }

  .panel--bottom {
    width: 100%;
    max-height: 80vh;
    border-left: none;
    border-right: none;
    border-bottom: none;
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
  }

  .close:hover {
    color: var(--cr-text, #ffffff);
    border-color: var(--cr-border-strong, #464d54);
  }

  .body {
    flex: 1;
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
`;
