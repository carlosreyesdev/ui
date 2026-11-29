import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './code.js';
import type { CodeVariant } from './code.js';

interface CodeArgs {
  text: string;
  variant: CodeVariant;
}

const meta: Meta<CodeArgs> = {
  title: 'Components/Code',
  component: 'cr-code',
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    text: 'pnpm add @carlosreyesdev/ui',
    variant: 'accent',
  },
  render: (args) => html`
    <cr-code variant=${args.variant}>${args.text}</cr-code>
  `,
};

export default meta;
type Story = StoryObj<CodeArgs>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; gap: 12px; flex-wrap: wrap; align-items: center;">
      <cr-code variant="accent">accent (default)</cr-code>
      <cr-code variant="default">default</cr-code>
      <cr-code variant="violet">violet</cr-code>
    </div>
  `,
};

export const InlineUsage: Story = {
  render: () => html`
    <p style="margin: 0; max-width: 560px; line-height: 1.7;">
      Install the package with <cr-code>pnpm add @carlosreyesdev/ui</cr-code>, import
      <cr-code variant="default">@carlosreyesdev/ui/tokens.css</cr-code> once at your root,
      and toggle light mode via <cr-code variant="violet">data-theme="light"</cr-code>.
    </p>
  `,
};
