import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './stat.js';

const meta: Meta = {
  title: 'Components/Stat',
  component: 'cr-stat',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const DashboardRow: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; max-width: 720px;">
      <cr-stat label="Components" value="25" delta="+8" trend="up" hint="Framework-agnostic"></cr-stat>
      <cr-stat label="Bundle (avg)" value="1.5 kB" delta="-12%" trend="up" hint="Gzipped per entry"></cr-stat>
      <cr-stat label="A11y Issues" value="0" delta="0%" trend="neutral" hint="WCAG AA / AAA"></cr-stat>
    </div>
  `,
};
