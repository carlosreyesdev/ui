import { css } from 'lit';

export const progressStyles = css`
  :host {
    display: block;
    width: 100%;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: var(--cr-space-1, 0.25rem);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .label {
    font-family: var(--cr-font-label, 'Roboto Mono', monospace);
    text-transform: uppercase;
    letter-spacing: var(--cr-tracking-wider, 0.08em);
    color: var(--cr-text-secondary, #dbe1e6);
  }

  .value {
    font-variant-numeric: tabular-nums;
  }

  .value {
    color: var(--cr-accent-text, #33dfbd);
  }

  .track {
    position: relative;
    width: 100%;
    height: 6px;
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border-radius: var(--cr-radius-none, 0px);
    overflow: hidden;
  }

  .bar {
    height: 100%;
    background-color: var(--cr-accent, #33dfbd);
    transition: width var(--cr-duration-normal, 180ms) var(--cr-ease-default, ease);
  }

  .bar--indeterminate {
    position: absolute;
    width: 35%;
    animation: cr-indeterminate 1.2s var(--cr-ease-default, ease) infinite;
  }

  @keyframes cr-indeterminate {
    0% {
      left: -35%;
    }
    100% {
      left: 100%;
    }
  }
`;
