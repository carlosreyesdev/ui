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
    <div style="display: flex; flex-direction: column; gap: 16px;">
      <cr-heading level="1" size="5xl">Carlos Reyes design system</cr-heading>
      <cr-heading level="1">Framework-agnostic Web Components</cr-heading>
      <cr-heading level="2">Built on semantic tokens</cr-heading>
      <cr-heading level="3">Sharp geometry and clear contrast</cr-heading>
      <cr-heading level="4">Accessible keyboard navigation</cr-heading>
      <cr-heading level="5" tone="accent">Section highlight</cr-heading>
      <cr-heading level="6" tone="muted">Supporting subheading</cr-heading>
    </div>
  `,
};
