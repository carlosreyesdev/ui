import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './divider.js';
import type { DividerOrientation } from './divider.js';

interface DividerArgs {
  orientation: DividerOrientation;
  label: string;
}

const meta: Meta<DividerArgs> = {
  title: 'Components/Divider',
  component: 'cr-divider',
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Optional centered label (horizontal orientation only).',
      table: { category: 'slots' },
    },
  },
  args: {
    orientation: 'horizontal',
    label: '// SECTION',
  },
  render: (args) =>
    args.orientation === 'vertical'
      ? html`
          <div style="display: flex; align-items: center; gap: 16px; height: 28px;">
            <span>Left</span>
            <cr-divider orientation="vertical"></cr-divider>
            <span>Right</span>
          </div>
        `
      : html`
          <div style="max-width: 480px;">
            <cr-divider orientation="horizontal">${args.label}</cr-divider>
          </div>
        `,
};

export default meta;
type Story = StoryObj<DividerArgs>;

export const Default: Story = {};

export const Horizontal: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 480px;">
      <span>Section A</span>
      <cr-divider></cr-divider>
      <span>Section B</span>
      <cr-divider>// OR</cr-divider>
      <span>Section C</span>
    </div>
  `,
};

export const Vertical: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px; height: 24px;">
      <span>React</span>
      <cr-divider orientation="vertical"></cr-divider>
      <span>Vue</span>
      <cr-divider orientation="vertical"></cr-divider>
      <span>Angular</span>
      <cr-divider orientation="vertical"></cr-divider>
      <span>Astro</span>
    </div>
  `,
};
