import { css } from 'lit';

export const headingStyles = css`
  :host {
    display: block;
  }

  .heading {
    margin: 0;
    font-family: var(--cr-font-display, 'Roboto Mono', monospace);
    font-weight: var(--cr-font-bold, 700);
    line-height: var(--cr-leading-tight, 1.25);
    letter-spacing: var(--cr-tracking-tight, -0.02em);
  }

  /* Sizes */
  .heading--xs {
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .heading--sm {
    font-size: var(--cr-text-sm, 0.875rem);
  }

  .heading--md {
    font-size: var(--cr-text-base, 1rem);
  }

  .heading--lg {
    font-size: var(--cr-text-lg, 1.125rem);
  }

  .heading--xl {
    font-size: var(--cr-text-xl, 1.25rem);
  }

  .heading--2xl {
    font-size: var(--cr-text-2xl, 1.5rem);
  }

  .heading--3xl {
    font-size: var(--cr-text-3xl, 1.875rem);
  }

  .heading--4xl {
    font-size: var(--cr-text-4xl, 2.25rem);
  }

  /* Tones */
  .heading--default {
    color: var(--cr-text, #ffffff);
  }

  .heading--secondary {
    color: var(--cr-text-secondary, #dbe1e6);
  }

  .heading--muted {
    color: var(--cr-text-muted, #8c98a4);
  }

  .heading--accent {
    color: var(--cr-accent-text, #33dfbd);
  }

  .heading--violet {
    color: var(--cr-secondary-text, #a491f5);
  }

  /* Alignment */
  .heading--align-start {
    text-align: start;
  }

  .heading--align-center {
    text-align: center;
  }

  .heading--align-end {
    text-align: end;
  }

  .heading--truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;
