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

  /* Sizes (minimum mark height >= 30px per brand guidelines section 6.4) */
  .logo--sm {
    --_logo-h: 30px;
  }

  .logo--md {
    --_logo-h: 48px;
  }

  .logo--lg {
    --_logo-h: 72px;
  }

  .logo--vertical.logo--sm {
    --_logo-h: 52px;
  }

  .logo--vertical.logo--md {
    --_logo-h: 80px;
  }

  .logo--vertical.logo--lg {
    --_logo-h: 112px;
  }

  /* Safe area = h / 2 per brand guidelines section 6.5 */
  .logo--safe-area {
    padding: calc(var(--_logo-h) / 2);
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

  .svg-wrap {
    display: inline-flex;
  }

  .svg-wrap svg {
    display: block;
    height: var(--_logo-h);
    width: auto;
  }

  .logo--mark-outline .svg-wrap svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    vector-effect: non-scaling-stroke;
  }
`;
