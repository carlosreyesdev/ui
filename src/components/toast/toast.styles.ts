import { css } from 'lit';

export const toastStyles = css`
  :host {
    display: block;
  }

  .toast {
    display: flex;
    align-items: center;
    gap: var(--cr-space-3, 0.75rem);
    min-width: 260px;
    max-width: 420px;
    padding: var(--cr-space-3, 0.75rem) var(--cr-space-4, 1rem);
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-left-width: 3px;
    border-radius: var(--cr-radius-overlay, 0px);
    box-shadow: var(--cr-shadow-md);
    color: var(--cr-text, #ffffff);
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-sm, 0.875rem);
  }

  .toast--info {
    border-left-color: var(--cr-secondary, #7f65ef);
  }

  .toast--success {
    border-left-color: var(--cr-accent, #33dfbd);
  }

  .toast--warning {
    border-left-color: var(--cr-warning, #f5b942);
  }

  .toast--danger {
    border-left-color: var(--cr-danger, #f05252);
  }

  .message {
    flex: 1;
    line-height: var(--cr-leading-normal, 1.5);
  }

  .close {
    appearance: none;
    background: transparent;
    border: none;
    color: var(--cr-text-muted, #8c98a4);
    cursor: pointer;
    padding: var(--cr-space-1, 0.25rem);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-sm, 0.875rem);
    line-height: 1;
    border-radius: var(--cr-radius-control, 0px);
  }

  .close:hover {
    color: var(--cr-text, #ffffff);
  }
`;

export const toasterStyles = css`
  :host {
    display: contents;
  }

  .toaster {
    position: fixed;
    z-index: var(--cr-z-toast, 600);
    display: flex;
    gap: var(--cr-space-2, 0.5rem);
    max-width: calc(100vw - var(--cr-space-8, 2rem));
    pointer-events: none;
  }

  .toaster--bottom-right {
    bottom: var(--cr-space-4, 1rem);
    right: var(--cr-space-4, 1rem);
    flex-direction: column;
    align-items: flex-end;
  }

  .toaster--top-right {
    top: var(--cr-space-4, 1rem);
    right: var(--cr-space-4, 1rem);
    flex-direction: column-reverse;
    align-items: flex-end;
  }

  .toaster--bottom-center {
    bottom: var(--cr-space-4, 1rem);
    left: 50%;
    transform: translateX(-50%);
    flex-direction: column;
    align-items: center;
  }

  .toaster--top-center {
    top: var(--cr-space-4, 1rem);
    left: 50%;
    transform: translateX(-50%);
    flex-direction: column-reverse;
    align-items: center;
  }

  .toaster cr-toast {
    pointer-events: auto;
  }

  @media (max-width: 640px) {
    .toaster {
      left: var(--cr-space-3, 0.75rem);
      right: var(--cr-space-3, 0.75rem);
      max-width: none;
      transform: none;
      align-items: stretch;
    }

    .toaster--bottom-right,
    .toaster--bottom-center {
      bottom: var(--cr-space-3, 0.75rem);
    }

    .toaster--top-right,
    .toaster--top-center {
      top: var(--cr-space-3, 0.75rem);
    }

    .toaster cr-toast {
      width: 100%;
    }

    .toaster cr-toast::part(base) {
      width: 100%;
      min-width: 0;
      max-width: none;
    }
  }
`;
