import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './link.js';

const meta: Meta = {
  title: 'Components/Link',
  component: 'cr-link',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Variants: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: center;">
      <cr-link href="#accent" variant="accent">Accent link</cr-link>
      <cr-link href="#default" variant="default">Default link</cr-link>
      <cr-link href="#muted" variant="muted">Muted link</cr-link>
      <cr-link href="https://carlosreyes.me" external>External link</cr-link>
      <cr-link href="#always" underline="always">Always underlined</cr-link>
    </div>
  `,
};
