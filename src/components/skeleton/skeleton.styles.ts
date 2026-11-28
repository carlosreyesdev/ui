import { css } from 'lit';

export const skeletonStyles = css`
  :host {
    display: block;
  }

  .skeleton {
    display: block;
    background-color: var(--cr-surface-elevated, #2b2b2b);
    border-radius: var(--cr-radius-control, 0px);
  }

  .skeleton--text {
    height: 1em;
    width: 100%;
  }

  .skeleton--rect {
    height: 6rem;
    width: 100%;
  }

  .skeleton--circle {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
  }

  .skeleton--animated {
    animation: cr-pulse 1.5s ease-in-out infinite;
  }

  @keyframes cr-pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.4;
    }
  }
`;
