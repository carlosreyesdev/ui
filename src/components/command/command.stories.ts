import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../button/button.js';
import './command.js';
import type { CommandItem, CrCommand } from './command.js';

const sampleItems: CommandItem[] = [
  { id: 'new-file', label: 'New component', group: 'Actions', shortcut: 'N' },
  { id: 'deploy', label: 'Deploy to production', group: 'Actions', shortcut: '⌘D' },
  { id: 'tokens', label: 'View design tokens', group: 'Navigation', description: 'Colors, typography, and spacing' },
  { id: 'theme', label: 'Switch color theme', group: 'Preferences', shortcut: 'T' },
];

const meta: Meta = {
  title: 'Components/Command',
  component: 'cr-command',
  tags: ['autodocs'],
  render: () => html`
    <div>
      <cr-button
        variant="outline"
        @cr-click=${(e: Event) => {
          const host = (e.currentTarget as HTMLElement).parentElement;
          host?.querySelector<CrCommand>('cr-command')?.show();
        }}
      >
        Open command palette (⌘K)
      </cr-button>
      <cr-command .items=${sampleItems}></cr-command>
    </div>
  `,
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};
