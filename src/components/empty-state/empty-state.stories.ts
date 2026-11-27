import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../button/button.js';
import './empty-state.js';

interface EmptyStateArgs {
  heading: string;
  description: string;
  compact: boolean;
}

const meta: Meta<EmptyStateArgs> = {
  title: 'Components/Empty State',
  component: 'cr-empty-state',
  tags: ['autodocs'],
  args: {
    heading: 'No deployments yet',
    description: 'Connect a repository or trigger your first build to see deployment activity here.',
    compact: false,
  },
  render: (args) => html`
    <cr-empty-state
      heading=${args.heading}
      description=${args.description}
      ?compact=${args.compact}
    >
      <svg
        slot="icon"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <rect x="3" y="3" width="18" height="18" rx="2"></rect>
        <path d="M9 12h6"></path>
      </svg>
      <cr-button slot="actions" variant="primary" size="sm">New deployment</cr-button>
      <cr-button slot="actions" variant="ghost" size="sm">Read docs</cr-button>
    </cr-empty-state>
  `,
};

export default meta;
type Story = StoryObj<EmptyStateArgs>;

export const Default: Story = {};

export const Compact: Story = {
  args: {
    heading: 'No matching items',
    description: 'Clear the active search query to view all records.',
    compact: true,
  },
};
