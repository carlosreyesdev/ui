import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './checkbox.js';

const meta: Meta = {
  title: 'Components/Checkbox',
  component: 'cr-checkbox',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <cr-checkbox>Front-end</cr-checkbox>
      <cr-checkbox checked>Back-end</cr-checkbox>
      <cr-checkbox indeterminate>Full-stack (indeterminate)</cr-checkbox>
      <cr-checkbox invalid>Required acceptance</cr-checkbox>
      <cr-checkbox disabled checked>Disabled checked</cr-checkbox>
    </div>
  `,
};
