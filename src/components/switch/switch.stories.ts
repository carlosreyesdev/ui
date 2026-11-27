import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './switch.js';

const meta: Meta = {
  title: 'Components/Switch',
  component: 'cr-switch',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <cr-switch>Dark mode</cr-switch>
      <cr-switch checked>Enable telemetry</cr-switch>
      <cr-switch size="sm" checked>Compact switch</cr-switch>
      <cr-switch disabled checked>Locked setting</cr-switch>
    </div>
  `,
};
