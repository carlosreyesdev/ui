import { css } from 'lit';

export const spinnerStyles = css`
  :host {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: middle;
  }

  .spinner {
    border-radius: 50%;
    border-style: solid;
    border-color: var(--cr-border-strong, #464d54);
    border-top-color: var(--cr-accent, #33dfbd);
    animation: cr-spin 0.7s linear infinite;
  }

  .spinner--current {
    border-color: color-mix(in srgb, currentColor 25%, transparent);
    border-top-color: currentColor;
  }

  .spinner--sm {
    width: 1rem;
    height: 1rem;
    border-width: 2px;
  }

  .spinner--md {
    width: 1.5rem;
    height: 1.5rem;
    border-width: 2px;
  }

  .spinner--lg {
    width: 2.25rem;
    height: 2.25rem;
    border-width: 3px;
  }

  @keyframes cr-spin {
    to {
      transform: rotate(360deg);
    }
  }
`;
