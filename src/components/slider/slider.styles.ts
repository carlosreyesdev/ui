import { css } from 'lit';

export const sliderStyles = css`
  :host {
    display: block;
    width: 100%;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: var(--cr-space-2, 0.5rem);
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--cr-space-2, 0.5rem);
  }

  .label {
    font-family: var(--cr-font-label, 'Roboto Mono', monospace);
    text-transform: uppercase;
    letter-spacing: var(--cr-tracking-wider, 0.08em);
    font-size: var(--cr-text-xs, 0.75rem);
    font-weight: var(--cr-font-medium, 500);
    color: var(--cr-text-secondary, #dbe1e6);
  }

  .value {
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    font-weight: var(--cr-font-bold, 700);
    color: var(--cr-accent-text, #33dfbd);
    font-variant-numeric: tabular-nums;
  }

  .range-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    height: 1.5rem;
  }

  input[type='range'] {
    appearance: none;
    -webkit-appearance: none;
    width: 100%;
    height: 4px;
    margin: 0;
    border-radius: var(--cr-radius-sm, 2px);
    background: linear-gradient(
      to right,
      var(--cr-accent, #33dfbd) 0%,
      var(--cr-accent, #33dfbd) var(--cr-slider-progress, 50%),
      var(--cr-border-strong, #464d54) var(--cr-slider-progress, 50%),
      var(--cr-border-strong, #464d54) 100%
    );
    cursor: pointer;
  }

  input[type='range']:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  input[type='range']::-webkit-slider-thumb {
    appearance: none;
    -webkit-appearance: none;
    width: 16px;
    height: 16px;
    border-radius: var(--cr-radius-sm, 2px);
    background-color: var(--cr-accent, #33dfbd);
    border: 2px solid var(--cr-bg, #0a0a0a);
    box-shadow: 0 0 0 1px var(--cr-accent, #33dfbd);
    transition: transform var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  input[type='range']:not(:disabled)::-webkit-slider-thumb:hover {
    transform: scale(1.1);
  }

  input[type='range']::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border-radius: var(--cr-radius-sm, 2px);
    background-color: var(--cr-accent, #33dfbd);
    border: 2px solid var(--cr-bg, #0a0a0a);
    box-shadow: 0 0 0 1px var(--cr-accent, #33dfbd);
    transition: transform var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .hint {
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-size: var(--cr-text-xs, 0.75rem);
    color: var(--cr-text-muted, #8c98a4);
  }
`;
