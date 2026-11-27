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
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outlined', 'elevated'],
    },
    padding: {
      control: 'inline-radio',
      options: ['none', 'sm', 'md', 'lg'],
    },
    interactive: { control: 'boolean' },
  },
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
