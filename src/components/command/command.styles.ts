import { css } from 'lit';

export const commandStyles = css`
  dialog {
    padding: 0;
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-md, 4px);
    background-color: var(--cr-surface, #121212);
    color: var(--cr-text, #ffffff);
    width: min(36rem, calc(100vw - 2rem));
    max-height: min(30rem, calc(100vh - 4rem));
    box-shadow: var(--cr-shadow-md, 0 4px 12px rgb(10 10 10 / 0.24));
    overflow: hidden;
  }

  dialog::backdrop {
    background-color: rgb(10 10 10 / 0.72);
    backdrop-filter: blur(2px);
  }

  .container {
    display: flex;
    flex-direction: column;
    max-height: min(30rem, calc(100vh - 4rem));
  }

  .header {
    display: flex;
    align-items: center;
    gap: var(--cr-space-2, 0.5rem);
    padding: var(--cr-space-3, 0.75rem) var(--cr-space-4, 1rem);
    border-bottom: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
  }

  .prompt {
    color: var(--cr-accent-text, #33dfbd);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-sm, 0.875rem);
    font-weight: var(--cr-font-bold, 700);
    user-select: none;
  }

  .input {
    flex: 1;
    min-width: 0;
    border: none;
    background: transparent;
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
    outline: none;
  }

  .input:focus,
  .input:focus-visible {
    outline: none;
  }

  .input::placeholder {
    color: var(--cr-text-muted, #8c98a4);
  }

  .esc {
    padding: 2px 6px;
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-sm, 2px);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: 0.6875rem;
    color: var(--cr-text-muted, #8c98a4);
  }

  .list {
    overflow-y: auto;
    padding: var(--cr-space-2, 0.5rem);
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .group-label {
    padding: var(--cr-space-2, 0.5rem) var(--cr-space-2, 0.5rem) var(--cr-space-1, 0.25rem);
    font-family: var(--cr-font-display, 'Roboto Mono', monospace);
    font-size: 0.6875rem;
    font-weight: var(--cr-font-medium, 500);
    letter-spacing: var(--cr-tracking-wide, 0.04em);
    text-transform: uppercase;
    color: var(--cr-text-muted, #8c98a4);
  }

  .item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--cr-space-3, 0.75rem);
    width: 100%;
    padding: var(--cr-space-2, 0.5rem) var(--cr-space-3, 0.75rem);
    border: none;
    border-radius: var(--cr-radius-sm, 2px);
    background: transparent;
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
    text-align: left;
    cursor: pointer;
    transition: background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .item--active {
    background-color: var(--cr-surface-elevated, #2b2b2b);
    color: var(--cr-accent-text, #33dfbd);
  }

  .item--disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .item-content {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .item-description {
    font-size: var(--cr-text-xs, 0.75rem);
    color: var(--cr-text-muted, #8c98a4);
  }

  .shortcut {
    padding: 2px 6px;
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-sm, 2px);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: 0.6875rem;
    color: var(--cr-text-muted, #8c98a4);
    flex-shrink: 0;
  }

  .empty {
    padding: var(--cr-space-6, 1.5rem) var(--cr-space-4, 1rem);
    text-align: center;
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    color: var(--cr-text-muted, #8c98a4);
  }
`;
