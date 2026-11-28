import { css } from 'lit';

export const fileUploadStyles = css`
  :host {
    display: block;
    width: 100%;
  }

  .wrapper {
    display: flex;
    flex-direction: column;
    gap: var(--cr-space-3, 0.75rem);
  }

  .dropzone {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--cr-space-2, 0.5rem);
    padding: var(--cr-space-8, 2rem) var(--cr-space-4, 1rem);
    text-align: center;
    background-color: var(--cr-surface, #121212);
    border: var(--cr-border-width, 1px) dashed var(--cr-border-strong, #464d54);
    border-radius: var(--cr-radius-control, 0px);
    cursor: pointer;
    transition:
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      background-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .dropzone:hover:not(.dropzone--disabled) {
    border-color: var(--cr-accent, #33dfbd);
  }

  .dropzone--dragging {
    border-color: var(--cr-accent, #33dfbd);
    background-color: var(--cr-accent-surface, rgb(51 223 189 / 0.08));
  }

  .dropzone--disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .icon {
    color: var(--cr-accent-text, #33dfbd);
  }

  .label {
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
    font-weight: var(--cr-font-medium, 500);
    color: var(--cr-text, #ffffff);
  }

  .hint {
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-xs, 0.75rem);
    color: var(--cr-text-muted, #8c98a4);
  }

  .input {
    display: none;
  }

  .error {
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-xs, 0.75rem);
    color: var(--cr-danger, #f05252);
  }

  .list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--cr-space-2, 0.5rem);
  }

  .item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--cr-space-3, 0.75rem);
    padding: var(--cr-space-2, 0.5rem) var(--cr-space-3, 0.75rem);
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
    border-radius: var(--cr-radius-control, 0px);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    color: var(--cr-text, #ffffff);
  }

  .item-meta {
    display: flex;
    align-items: center;
    gap: var(--cr-space-2, 0.5rem);
    min-width: 0;
  }

  .item-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .item-size {
    color: var(--cr-text-muted, #8c98a4);
    flex-shrink: 0;
  }

  .remove-btn {
    appearance: none;
    border: none;
    background: transparent;
    color: var(--cr-text-muted, #8c98a4);
    font-size: 1rem;
    line-height: 1;
    cursor: pointer;
    padding: 2px 4px;
    border-radius: var(--cr-radius-control, 0px);
  }

  .remove-btn:hover {
    color: var(--cr-danger, #f05252);
  }
`;
