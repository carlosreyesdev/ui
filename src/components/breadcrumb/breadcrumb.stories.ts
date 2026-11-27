import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './breadcrumb.js';

interface BreadcrumbArgs {
  separator: string;
  label: string;
}

const meta: Meta<BreadcrumbArgs> = {
  title: 'Components/Breadcrumb',
  component: 'cr-breadcrumb',
  tags: ['autodocs'],
  args: {
    separator: '/',
    label: 'Breadcrumb',
  },
  render: (args) => html`
    <cr-breadcrumb separator=${args.separator} label=${args.label}>
      <cr-breadcrumb-item href="#home">Home</cr-breadcrumb-item>
      <cr-breadcrumb-item href="#docs">Docs</cr-breadcrumb-item>
      <cr-breadcrumb-item href="#components">Components</cr-breadcrumb-item>
      <cr-breadcrumb-item>Breadcrumb</cr-breadcrumb-item>
    </cr-breadcrumb>
  `,
};

export default meta;
type Story = StoryObj<BreadcrumbArgs>;

export const Default: Story = {};

export const CustomSeparator: Story = {
  args: {
    separator: '›',
  },
};
