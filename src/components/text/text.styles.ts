import { css } from 'lit';

export const textStyles = css`
  :host {
    display: block;
  }

  :host([as='span']),
  :host([as='small']),
  :host([as='label']) {
    display: inline;
  }

  .text {
    margin: 0;
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    line-height: var(--cr-leading-normal, 1.5);
    text-wrap: pretty;
  }

  .text--mono {
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
  }

  /* Reading measures */
  .text--measure-narrow {
    max-width: var(--cr-measure-narrow, 45ch);
  }

  .text--measure-base {
    max-width: var(--cr-measure-base, 65ch);
  }

  .text--measure-wide {
    max-width: var(--cr-measure-wide, 75ch);
  }

  /* Sizes */
  .text--xs {
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .text--sm {
    font-size: var(--cr-text-sm, 0.875rem);
  }

  .text--base {
    font-size: var(--cr-text-base, 1rem);
  }

  .text--lg {
    font-size: var(--cr-text-lg, 1.125rem);
  }

  .text--xl {
    font-size: var(--cr-text-xl, 1.25rem);
  }

  /* Weights */
  .text--light {
    font-weight: var(--cr-font-light, 300);
  }

  .text--regular {
    font-weight: var(--cr-font-regular, 400);
  }

  .text--medium {
    font-weight: var(--cr-font-medium, 500);
  }

  .text--bold {
    font-weight: var(--cr-font-bold, 700);
  }

  /* Tones */
  .text--default {
    color: var(--cr-text, #ffffff);
  }

  .text--secondary {
    color: var(--cr-text-secondary, #dbe1e6);
  }

  .text--muted {
    color: var(--cr-text-muted, #8c98a4);
  }

  .text--accent {
    color: var(--cr-accent-text, #33dfbd);
  }

  .text--violet {
    color: var(--cr-secondary-text, #a491f5);
  }

  .text--danger {
    color: var(--cr-danger, #f05252);
  }

  /* Alignment */
  .text--align-start {
    text-align: start;
  }

  .text--align-center {
    text-align: center;
  }

  .text--align-end {
    text-align: end;
  }

  .text--truncate {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;
