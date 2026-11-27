import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './progress.js';

const meta: Meta = {
  title: 'Components/Progress',
  component: 'cr-progress',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 20px; max-width: 420px;">
      <cr-progress label="Bundle optimization" value="68" show-value></cr-progress>
      <cr-progress label="Complete" value="100" show-value></cr-progress>
      <cr-progress label="Syncing registry..." indeterminate></cr-progress>
    </div>
  `,
};
