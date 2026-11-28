import { css } from 'lit';

export const reducedMotionStyles = css`
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;

export const resetStyles = css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  ${reducedMotionStyles}
`;

export const focusRingStyles = css`
  :where(button, a, input, select, textarea, [tabindex]):focus-visible {
    outline: 2px solid var(--cr-focus-ring, #33dfbd);
    outline-offset: 2px;
  }
`;
