import { css } from 'lit';

export const avatarStyles = css`
  :host {
    display: inline-block;
    vertical-align: middle;
  }

  .avatar {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border: var(--cr-border-width, 1px) solid var(--cr-border-strong, #464d54);
    color: var(--cr-accent-text, #33dfbd);
    font-family: var(--cr-font-display, 'Roboto Mono', monospace);
    font-weight: var(--cr-font-bold, 700);
    user-select: none;
  }

  .avatar--square {
    border-radius: var(--cr-radius-sm, 2px);
  }

  .avatar--circle {
    border-radius: 50%;
  }

  .avatar--sm {
    width: 2rem;
    height: 2rem;
    font-size: var(--cr-text-xs, 0.75rem);
  }

  .avatar--md {
    width: 2.5rem;
    height: 2.5rem;
    font-size: var(--cr-text-sm, 0.875rem);
  }

  .avatar--lg {
    width: 3.5rem;
    height: 3.5rem;
    font-size: var(--cr-text-lg, 1.125rem);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: inherit;
    display: block;
  }

  .status {
    position: absolute;
    right: -2px;
    bottom: -2px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 2px solid var(--cr-bg, #0a0a0a);
  }

  .status--online {
    background-color: var(--cr-brand-mint, #33dfbd);
  }

  .status--busy {
    background-color: var(--cr-danger, #f05252);
  }

  .status--offline {
    background-color: var(--cr-neutral-500, #636e79);
  }
`;
