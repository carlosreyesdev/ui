import { css } from 'lit';

export const kbdStyles = css`
  :host {
    display: inline-block;
    vertical-align: baseline;
  }

  kbd {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 1.5rem;
    padding: 0.125rem 0.4rem;
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    font-weight: var(--cr-font-medium, 500);
    line-height: 1.3;
    color: var(--cr-text, #ffffff);
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    border-bottom-width: 2px;
    border-radius: var(--cr-radius-control, 0px);
  }
`;
