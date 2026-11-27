import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './textarea.js';

const meta: Meta = {
  title: 'Components/Textarea',
  component: 'cr-textarea',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 420px;">
      <cr-textarea
        label="Project description"
        placeholder="Describe your architecture..."
        hint="Markdown syntax is supported."
        maxlength="240"
        required
      ></cr-textarea>
      <cr-textarea
        label="Error state"
        value="Too short"
        error="Minimum 20 characters required."
      ></cr-textarea>
    </div>
  `,
};
