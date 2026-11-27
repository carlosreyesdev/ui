import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './text.js';
import type { TextAlign, TextElement, TextSize, TextTone, TextWeight } from './text.js';

interface TextArgs {
  content: string;
  as: TextElement;
  size: TextSize;
  weight: TextWeight;
  tone: TextTone;
  mono: boolean;
  align: TextAlign;
  truncate: boolean;
}

const meta: Meta<TextArgs> = {
  title: 'Components/Text',
  component: 'cr-text',
  tags: ['autodocs'],
  argTypes: {
    content: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    content: 'Framework-agnostic Web Components built with Lit 3 and CSS Design Tokens.',
    as: 'p',
    size: 'base',
    weight: 'regular',
    tone: 'default',
    mono: false,
    align: 'start',
    truncate: false,
  },
  render: (args) => html`
    <cr-text
      as=${args.as}
      size=${args.size}
      weight=${args.weight}
      tone=${args.tone}
      align=${args.align}
      ?mono=${args.mono}
      ?truncate=${args.truncate}
    >
      ${args.content}
    </cr-text>
  `,
};

export default meta;
type Story = StoryObj<TextArgs>;

export const Default: Story = {};

export const TonesAndScale: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 8px;">
      <cr-text size="xl" weight="bold">Extra Large Bold — Default tone</cr-text>
      <cr-text size="base" tone="secondary">Base copy — Secondary tone</cr-text>
      <cr-text size="sm" tone="muted">Supporting caption — Muted tone</cr-text>
      <cr-text size="sm" mono tone="accent">Monospace highlight — Accent tone</cr-text>
      <cr-text size="xs" mono tone="violet">Metadata label — Violet tone</cr-text>
      <cr-text size="xs" tone="danger">Validation message — Danger tone</cr-text>
    </div>
  `,
};
