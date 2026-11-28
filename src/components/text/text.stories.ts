import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './text.js';
import type { TextAlign, TextElement, TextMeasure, TextSize, TextTone, TextWeight } from './text.js';

interface TextArgs {
  content: string;
  as: TextElement;
  size: TextSize;
  weight: TextWeight;
  tone: TextTone;
  mono: boolean;
  align: TextAlign;
  measure?: TextMeasure;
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
      measure=${args.measure ?? ''}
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
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <cr-text size="xl" weight="bold">Lead paragraph in default tone</cr-text>
      <cr-text size="base" tone="secondary" measure="base">
        Standard body copy constrained to a comfortable 65ch reading measure so long descriptions remain effortless to scan across wide viewports.
      </cr-text>
      <cr-text size="sm" tone="muted">Secondary helper text in muted tone</cr-text>
      <cr-text size="sm" mono tone="accent">v1.0.0 release tag</cr-text>
      <cr-text size="xs" mono tone="violet">Supporting annotation</cr-text>
      <cr-text size="xs" tone="danger">Enter a valid email address.</cr-text>
    </div>
  `,
};
