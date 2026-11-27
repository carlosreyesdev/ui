import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';
import './stat.js';
import type { StatTrend } from './stat.js';

interface StatArgs {
  label: string;
  value: string;
  delta: string;
  trend: StatTrend;
  hint: string;
}

const meta: Meta<StatArgs> = {
  title: 'Components/Stat',
  component: 'cr-stat',
  tags: ['autodocs'],
  args: {
    label: 'Components',
    value: '31',
    delta: '+8',
    trend: 'up',
    hint: 'Framework-agnostic Web Components',
  },
  render: (args) => html`
    <cr-stat
      style="max-width: 260px;"
      label=${args.label}
      value=${args.value}
      delta=${args.delta || nothing}
      trend=${args.trend}
      hint=${args.hint || nothing}
    ></cr-stat>
  `,
};

export default meta;
type Story = StoryObj<StatArgs>;

export const Default: Story = {};

export const DashboardRow: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; max-width: 720px;">
      <cr-stat label="Components" value="31" delta="+8" trend="up" hint="Framework-agnostic"></cr-stat>
      <cr-stat label="Bundle (avg)" value="1.5 kB" delta="-12%" trend="up" hint="Gzipped per entry"></cr-stat>
      <cr-stat label="Latency" value="142 ms" delta="+18%" trend="down" hint="p95 build time"></cr-stat>
      <cr-stat label="A11y Issues" value="0" delta="0%" trend="neutral" hint="WCAG AA / AAA"></cr-stat>
    </div>
  `,
};
