import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './logo.js';

const meta: Meta = {
  title: 'Brand/Logo',
  component: 'cr-logo',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const OfficialLockups: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; max-width: 780px;">
      <div style="background: #0a0a0a; padding: 32px; display: grid; place-items: center; border: 1px solid #2b2b2b;">
        <cr-logo variant="horizontal" tone="brand" size="md"></cr-logo>
      </div>
      <div style="background: #33dfbd; padding: 32px; display: grid; place-items: center;">
        <cr-logo variant="horizontal" tone="positive" size="md"></cr-logo>
      </div>
      <div style="background: #ffffff; padding: 32px; display: grid; place-items: center; border: 1px solid #dbe1e6;">
        <cr-logo variant="vertical" tone="positive" size="md"></cr-logo>
      </div>
      <div style="background: #0a0a0a; padding: 32px; display: grid; place-items: center; border: 1px solid #2b2b2b;">
        <cr-logo variant="mark" tone="brand" size="lg"></cr-logo>
      </div>
      <div style="background: #0a0a0a; padding: 32px; display: grid; place-items: center; border: 1px solid #2b2b2b;">
        <cr-logo variant="mark-outline" tone="brand" size="lg"></cr-logo>
      </div>
      <div style="background: #0a0a0a; padding: 16px; display: grid; place-items: center; border: 1px dashed #33dfbd;">
        <cr-logo variant="horizontal" tone="brand" size="sm" safe-area></cr-logo>
      </div>
    </div>
  `,
};
