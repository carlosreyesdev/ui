import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './link.js';
import type { LinkUnderline, LinkVariant } from './link.js';

interface LinkArgs {
  label: string;
  href: string;
  variant: LinkVariant;
  underline: LinkUnderline;
  external: boolean;
}

const meta: Meta<LinkArgs> = {
  title: 'Components/Link',
  component: 'cr-link',
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    label: 'Explore documentation',
    href: 'https://carlosreyes.me',
    variant: 'accent',
    underline: 'hover',
    external: false,
  },
  render: (args) => html`
    <cr-link
      href=${args.href}
      variant=${args.variant}
      underline=${args.underline}
      ?external=${args.external}
    >
      ${args.label}
    </cr-link>
  `,
};

export default meta;
type Story = StoryObj<LinkArgs>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: center;">
      <cr-link href="#accent" variant="accent">Accent link</cr-link>
      <cr-link href="#default" variant="default">Default link</cr-link>
      <cr-link href="#muted" variant="muted">Muted link</cr-link>
      <cr-link href="https://carlosreyes.me" external>External link</cr-link>
    </div>
  `,
};

export const UnderlineStyles: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: center;">
      <cr-link href="#hover" underline="hover">Underline on hover</cr-link>
      <cr-link href="#always" underline="always">Always underlined</cr-link>
      <cr-link href="#none" underline="none">No underline</cr-link>
    </div>
  `,
};
