import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './tag.js';
import type { TagSize, TagVariant } from './tag.js';

interface TagArgs {
  label: string;
  variant: TagVariant;
  size: TagSize;
  removable: boolean;
  selectable: boolean;
  selected: boolean;
  disabled: boolean;
}

const meta: Meta<TagArgs> = {
  title: 'Components/Tag',
  component: 'cr-tag',
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    label: 'TypeScript',
    variant: 'default',
    size: 'md',
    removable: true,
    selectable: false,
    selected: false,
    disabled: false,
  },
  render: (args) => html`
    <cr-tag
      variant=${args.variant}
      size=${args.size}
      ?removable=${args.removable}
      ?selectable=${args.selectable}
      ?selected=${args.selected}
      ?disabled=${args.disabled}
    >
      ${args.label}
    </cr-tag>
  `,
};

export default meta;
type Story = StoryObj<TagArgs>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center;">
      <cr-tag variant="default" removable>Default</cr-tag>
      <cr-tag variant="mint" removable>Mint</cr-tag>
      <cr-tag variant="violet" removable>Violet</cr-tag>
      <cr-tag variant="outline" removable>Outline</cr-tag>
      <cr-tag variant="warning" removable>Warning</cr-tag>
      <cr-tag variant="danger" removable>Danger</cr-tag>
    </div>
  `,
};

export const SelectableFilters: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
      <cr-tag variant="outline" selectable selected>Web Components</cr-tag>
      <cr-tag variant="outline" selectable>Lit 3</cr-tag>
      <cr-tag variant="outline" selectable selected>Design Tokens</cr-tag>
      <cr-tag variant="outline" selectable disabled>Deprecated</cr-tag>
    </div>
  `,
};
