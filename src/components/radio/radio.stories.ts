import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './radio.js';

const meta: Meta = {
  title: 'Components/RadioGroup',
  component: 'cr-radio-group',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Vertical: Story = {
  render: () => html`
    <cr-radio-group label="Package manager" value="pnpm">
      <cr-radio value="pnpm">pnpm</cr-radio>
      <cr-radio value="npm">npm</cr-radio>
      <cr-radio value="bun">bun</cr-radio>
      <cr-radio value="yarn" disabled>yarn (disabled)</cr-radio>
    </cr-radio-group>
  `,
};

export const Horizontal: Story = {
  render: () => html`
    <cr-radio-group label="Theme" value="dark" orientation="horizontal">
      <cr-radio value="dark">Dark</cr-radio>
      <cr-radio value="light">Light</cr-radio>
      <cr-radio value="system">System</cr-radio>
    </cr-radio-group>
  `,
};
