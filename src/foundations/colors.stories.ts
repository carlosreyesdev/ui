import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Foundations/Colors',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

interface Swatch {
  name: string;
  token: string;
  hex: string;
  note?: string;
}

const brandPrimary: Swatch[] = [
  { name: 'Brand Black', token: '--cr-brand-black', hex: '#0A0A0A', note: 'Pantone Black 4' },
  { name: 'Brand Mint', token: '--cr-brand-mint', hex: '#33DFBD', note: 'Pantone 333 C' },
];

const brandSecondary: Swatch[] = [
  { name: 'Brand Violet', token: '--cr-brand-violet', hex: '#7F65EF', note: 'Pantone 814 C — accents only' },
  { name: 'Brand Ice', token: '--cr-brand-ice', hex: '#DBE1E6', note: 'Pantone 538 C' },
  { name: 'Brand Charcoal', token: '--cr-brand-charcoal', hex: '#2B2B2B', note: 'Pantone 19-4008 TCX' },
];

const semanticTokens = [
  { name: 'Background', token: '--cr-bg' },
  { name: 'Surface', token: '--cr-surface' },
  { name: 'Surface Elevated', token: '--cr-surface-elevated' },
  { name: 'Surface Stripe', token: '--cr-surface-stripe' },
  { name: 'Border', token: '--cr-border' },
  { name: 'Border Strong', token: '--cr-border-strong' },
  { name: 'Text Primary', token: '--cr-text' },
  { name: 'Text Secondary', token: '--cr-text-secondary' },
  { name: 'Text Muted', token: '--cr-text-muted' },
  { name: 'Accent', token: '--cr-accent' },
  { name: 'Accent Text', token: '--cr-accent-text' },
  { name: 'Accent Surface', token: '--cr-accent-surface' },
  { name: 'Secondary', token: '--cr-secondary' },
  { name: 'Warning', token: '--cr-warning' },
  { name: 'Warning Text', token: '--cr-warning-text' },
  { name: 'Warning Surface', token: '--cr-warning-surface' },
  { name: 'Danger', token: '--cr-danger' },
  { name: 'Danger Surface', token: '--cr-danger-surface' },
];

const renderSwatchGrid = (swatches: Swatch[]) => html`
  <div
    style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px;"
  >
    ${swatches.map(
      (s) => html`
        <div
          style="border: 1px solid var(--cr-border); border-radius: var(--cr-radius-control); overflow: hidden; background: var(--cr-surface);"
        >
          <div style="height: 88px; background: var(${s.token}); border-bottom: 1px solid var(--cr-border);"></div>
          <div style="padding: 12px;">
            <div style="font-family: var(--cr-font-display); font-size: var(--cr-text-sm); font-weight: 700;">
              ${s.name}
            </div>
            <div style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-accent-text); margin-top: 4px;">
              ${s.token}
            </div>
            <div style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-text-muted); margin-top: 2px;">
              ${s.hex}${s.note ? ` (${s.note})` : ''}
            </div>
          </div>
        </div>
      `,
    )}
  </div>
`;

export const BrandPalette: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 32px; max-width: 960px;">
      <section>
        <h2 style="font-family: var(--cr-font-display); font-size: var(--cr-text-xl); margin: 0 0 8px;">
          // Primary Palette
        </h2>
        <p style="font-family: var(--cr-font-sans); color: var(--cr-text-muted); margin: 0 0 16px; font-size: var(--cr-text-sm); max-width: var(--cr-measure-base);">
          Core brand colors. Mint (#33DFBD) paired with Black (#0A0A0A) achieves a 12.6:1 AAA contrast ratio.
        </p>
        ${renderSwatchGrid(brandPrimary)}
      </section>

      <section>
        <h2 style="font-family: var(--cr-font-display); font-size: var(--cr-text-xl); margin: 0 0 8px;">
          // Secondary Palette
        </h2>
        <p style="font-family: var(--cr-font-sans); color: var(--cr-text-muted); margin: 0 0 16px; font-size: var(--cr-text-sm); max-width: var(--cr-measure-base);">
          Supporting colors for details, elevated surfaces, and secondary copy — never dominant.
        </p>
        ${renderSwatchGrid(brandSecondary)}
      </section>
    </div>
  `,
};

export const SemanticThemeTokens: Story = {
  render: () => html`
    <div style="max-width: 960px;">
      <h2 style="font-family: var(--cr-font-display); font-size: var(--cr-text-xl); margin: 0 0 8px;">
        // Semantic Tokens (Active Theme)
      </h2>
      <p style="font-family: var(--cr-font-sans); color: var(--cr-text-muted); margin: 0 0 16px; font-size: var(--cr-text-sm); max-width: var(--cr-measure-base);">
        Toggle the theme switcher in the toolbar to verify dark and light contrast pairs.
      </p>
      <div
        style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px;"
      >
        ${semanticTokens.map(
          (t) => html`
            <div
              style="display: flex; align-items: center; gap: 12px; padding: 10px 12px; border: 1px solid var(--cr-border); border-radius: var(--cr-radius-control); background: var(--cr-surface);"
            >
              <span
                style="width: 32px; height: 32px; flex-shrink: 0; border-radius: var(--cr-radius-control); background: var(${t.token}); border: 1px solid var(--cr-border-strong);"
              ></span>
              <div style="min-width: 0;">
                <div style="font-family: var(--cr-font-sans); font-size: var(--cr-text-sm); font-weight: 500;">
                  ${t.name}
                </div>
                <div style="font-family: var(--cr-font-mono); font-size: var(--cr-text-xs); color: var(--cr-text-muted); overflow: hidden; text-overflow: ellipsis;">
                  ${t.token}
                </div>
              </div>
            </div>
          `,
        )}
      </div>
    </div>
  `,
};
