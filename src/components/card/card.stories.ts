import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './card.js';
import '../badge/badge.js';
import '../button/button.js';
import type { CardPadding, CardVariant } from './card.js';

interface CardArgs {
  variant: CardVariant;
  padding: CardPadding;
  interactive: boolean;
}

const meta: Meta<CardArgs> = {
  title: 'Components/Card',
  component: 'cr-card',
  tags: ['autodocs'],
  args: {
    variant: 'default',
    padding: 'md',
    interactive: false,
  },
  render: (args) => html`
    <cr-card
      style="max-width: 380px;"
      variant=${args.variant}
      padding=${args.padding}
      ?interactive=${args.interactive}
    >
      <div
        slot="header"
        style="display: flex; align-items: center; justify-content: space-between;"
      >
        <span style="font-family: var(--cr-font-display); font-weight: 700;">
          carlosreyesdev-ui
        </span>
        <cr-badge variant="mint" size="sm">WC</cr-badge>
      </div>
      <p style="margin: 0; color: var(--cr-text-secondary); line-height: 1.5; font-size: var(--cr-text-sm);">
        Framework-agnostic Web Components built with Lit, semantic design tokens, and high contrast.
      </p>
      <div slot="footer" style="display: flex; justify-content: flex-end; gap: 8px;">
        <cr-button variant="ghost" size="sm">Docs</cr-button>
        <cr-button variant="primary" size="sm">Install</cr-button>
      </div>
    </cr-card>
  `,
};

export default meta;
type Story = StoryObj<CardArgs>;

export const Default: Story = {};

export const Interactive: Story = {
  args: {
    interactive: true,
    variant: 'outlined',
  },
};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; max-width: 760px;">
      <cr-card variant="default">
        <strong slot="header">Default</strong>
        <p style="margin: 0; color: var(--cr-text-secondary); font-size: var(--cr-text-sm);">
          Standard surface container with hairline border.
        </p>
      </cr-card>
      <cr-card variant="outlined">
        <strong slot="header">Outlined</strong>
        <p style="margin: 0; color: var(--cr-text-secondary); font-size: var(--cr-text-sm);">
          Transparent container with crisp border emphasis.
        </p>
      </cr-card>
      <cr-card variant="elevated">
        <strong slot="header">Elevated</strong>
        <p style="margin: 0; color: var(--cr-text-secondary); font-size: var(--cr-text-sm);">
          Raised surface for prominent panels and callouts.
        </p>
      </cr-card>
    </div>
  `,
};
