import { css } from 'lit';

export const dividerStyles = css`
  :host {
    display: block;
    width: 100%;
  }

  :host([orientation='vertical']) {
    display: inline-block;
    width: auto;
    height: 100%;
    min-height: 1rem;
    align-self: stretch;
  }

  .divider {
    display: flex;
    align-items: center;
    gap: var(--cr-space-3, 0.75rem);
    width: 100%;
    color: var(--cr-text-muted, #8c98a4);
    font-family: var(--cr-font-label, 'Roboto Mono', monospace);
    text-transform: uppercase;
    letter-spacing: var(--cr-tracking-wider, 0.08em);
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .line {
    flex: 1;
    height: var(--cr-border-width, 1px);
    background-color: var(--cr-border, #2b2b2b);
  }

  .divider--vertical {
    display: block;
    width: var(--cr-border-width, 1px);
    height: 100%;
    background-color: var(--cr-border, #2b2b2b);
  }
`;
