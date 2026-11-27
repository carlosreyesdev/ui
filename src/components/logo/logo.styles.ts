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
    user-select: none;
  }

  .logo--vertical {
    flex-direction: column;
    gap: calc(var(--_mark-h) * 0.28);
  }

  /* Sizes (minimum mark height >= 30px per brand guidelines section 6.4) */
  .logo--sm {
    --_mark-h: 30px;
  }

  .logo--md {
    --_mark-h: 44px;
  }

  .logo--lg {
    --_mark-h: 64px;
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

  .svg--wordmark {
    display: block;
    height: calc(var(--_mark-h) * 0.42);
    width: auto;
    flex-shrink: 0;
  }

  .svg--outline {
    fill: none;
    stroke: currentColor;
    stroke-width: 4;
    vector-effect: non-scaling-stroke;
  }
`;
