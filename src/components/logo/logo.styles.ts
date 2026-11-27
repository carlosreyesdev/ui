import { css } from 'lit';

export const logoStyles = css`
  :host {
    display: inline-flex;
    vertical-align: middle;
  }

  .logo {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: var(--cr-font-sans, 'Roboto', sans-serif);
    font-weight: var(--cr-font-medium, 500);
    line-height: 1.05;
    letter-spacing: -0.02em;
    user-select: none;
  }

  .logo--vertical {
    flex-direction: column;
    gap: 0.45em;
    text-align: center;
  }

  /* Sizes (minimum mark height >= 30px per brand guidelines section 6.4) */
  .logo--sm {
    --_mark-h: 30px;
    font-size: 0.9375rem;
  }

  .logo--md {
    --_mark-h: 44px;
    font-size: 1.25rem;
  }

  .logo--lg {
    --_mark-h: 64px;
    font-size: 1.75rem;
  }

  /* Safe area = h / 2 per brand guidelines section 6.5 */
  .logo--safe-area {
    padding: calc(var(--_mark-h) / 2);
  }

  /* Color tones */
  .logo--brand {
    color: var(--cr-brand-mint, #33dfbd);
  }

  .logo--positive {
    color: var(--cr-brand-black, #0a0a0a);
  }

  .logo--negative {
    color: var(--cr-neutral-0, #ffffff);
  }

  .logo--current {
    color: currentColor;
  }

  .svg {
    display: block;
    height: var(--_mark-h);
    width: auto;
    flex-shrink: 0;
  }

  .svg--outline {
    fill: none;
    stroke: currentColor;
    stroke-width: 4;
    vector-effect: non-scaling-stroke;
  }

  .wordmark {
    display: inline-flex;
    align-items: flex-start;
  }

  .tm {
    font-size: 0.45em;
    line-height: 1;
    margin-left: 0.15em;
  }
`;
