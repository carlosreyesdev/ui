import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './spinner.js';

const meta: Meta = {
  title: 'Components/Spinner',
  component: 'cr-spinner',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px;">
      <cr-spinner size="sm"></cr-spinner>
      <cr-spinner size="md"></cr-spinner>
      <cr-spinner size="lg"></cr-spinner>
    </div>
  `,
};
