import { css } from 'lit';

export const codeStyles = css`
  :host {
    display: inline;
    vertical-align: baseline;
  }

  code {
    display: inline-flex;
    align-items: center;
    padding: 0.1em 0.4em;
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: 0.875em;
    line-height: 1.35;
    border-style: solid;
    border-width: var(--cr-border-width, 1px);
    border-radius: var(--cr-radius-control, 0px);
    background-color: var(--cr-surface-elevated, #1b1b1b);
    border-color: var(--cr-border-strong, #464d54);
  }

  .code--accent {
    color: var(--cr-accent-text, #33dfbd);
  }

  .code--default {
    color: var(--cr-text, #ffffff);
  }

  .code--violet {
    color: var(--cr-secondary-text, #a491f5);
  }
`;
