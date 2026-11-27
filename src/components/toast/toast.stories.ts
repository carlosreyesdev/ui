import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './toast.js';
import '../button/button.js';
import type { CrToast } from './toast.js';

const meta: Meta = {
  title: 'Components/Toast',
  component: 'cr-toast',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <cr-toast open duration="0" variant="info">Syncing design tokens...</cr-toast>
      <cr-toast open duration="0" variant="success">Copied to clipboard.</cr-toast>
      <cr-toast open duration="0" variant="warning">Session expires in 5 minutes.</cr-toast>
      <cr-toast open duration="0" variant="danger">Failed to save changes.</cr-toast>
    </div>
  `,
};

export const AutoDismiss: Story = {
  render: () => {
    const trigger = (e: Event) => {
      const toast = (e.currentTarget as HTMLElement).parentElement!.querySelector<CrToast>(
        'cr-toast',
      );
      toast?.show();
    };
    return html`
      <div style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;">
        <cr-button size="sm" @cr-click=${trigger}>Trigger toast (2.5s)</cr-button>
        <cr-toast variant="success" duration="2500">Build succeeded in 54ms.</cr-toast>
      </div>
    `;
  },
};
