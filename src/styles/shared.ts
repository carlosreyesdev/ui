import { css } from 'lit';

export const resetStyles = css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
`;

export const focusRingStyles = css`
  :where(button, a, input, select, textarea, [tabindex]):focus-visible {
    outline: 2px solid var(--cr-focus-ring, #33dfbd);
    outline-offset: 2px;
  }
`;
