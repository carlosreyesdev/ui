import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './divider.js';

const meta: Meta = {
  title: 'Components/Divider',
  component: 'cr-divider',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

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
