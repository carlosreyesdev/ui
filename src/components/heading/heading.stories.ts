import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './heading.js';
import type { HeadingAlign, HeadingLevel, HeadingSize, HeadingTone } from './heading.js';

interface HeadingArgs {
  text: string;
  level: HeadingLevel;
  size?: HeadingSize;
  tone: HeadingTone;
  align: HeadingAlign;
  truncate: boolean;
}

const meta: Meta<HeadingArgs> = {
  title: 'Components/Heading',
  component: 'cr-heading',
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    text: 'Design System Architecture',
    level: 2,
    tone: 'default',
    align: 'start',
    truncate: false,
  },
  render: (args) => html`
    <cr-heading
      .level=${args.level}
      size=${args.size ?? ''}
      tone=${args.tone}
      align=${args.align}
      ?truncate=${args.truncate}
    >
      ${args.text}
    </cr-heading>
  `,
};

export default meta;
type Story = StoryObj<HeadingArgs>;

export const Default: Story = {};

export const Scale: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <cr-heading level="1">Heading 1 — 4xl</cr-heading>
      <cr-heading level="2">Heading 2 — 3xl</cr-heading>
      <cr-heading level="3">Heading 3 — 2xl</cr-heading>
      <cr-heading level="4">Heading 4 — xl</cr-heading>
      <cr-heading level="5" tone="accent">Heading 5 — lg (accent)</cr-heading>
      <cr-heading level="6" tone="muted">Heading 6 — md (muted)</cr-heading>
    </div>
  `,
};
