import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';
import './skeleton.js';
import type { SkeletonVariant } from './skeleton.js';

interface SkeletonArgs {
  variant: SkeletonVariant;
  width: string;
  height: string;
  animated: boolean;
}

const meta: Meta<SkeletonArgs> = {
  title: 'Components/Skeleton',
  component: 'cr-skeleton',
  tags: ['autodocs'],
  args: {
    variant: 'rect',
    width: '260px',
    height: '48px',
    animated: true,
  },
  render: (args) => html`
    <cr-skeleton
      variant=${args.variant}
      width=${args.width || nothing}
      height=${args.height || nothing}
      .animated=${args.animated}
    ></cr-skeleton>
  `,
};

export default meta;
type Story = StoryObj<SkeletonArgs>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 14px; max-width: 340px;">
      <cr-skeleton variant="text" width="80%"></cr-skeleton>
      <cr-skeleton variant="circle" width="44px" height="44px"></cr-skeleton>
      <cr-skeleton variant="rect" height="72px"></cr-skeleton>
      <cr-skeleton variant="rect" height="32px" .animated=${false}></cr-skeleton>
    </div>
  `,
};

export const CardPlaceholder: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 340px;">
      <div style="display: flex; align-items: center; gap: 12px;">
        <cr-skeleton variant="circle"></cr-skeleton>
        <div style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
          <cr-skeleton variant="text" width="60%"></cr-skeleton>
          <cr-skeleton variant="text" width="40%"></cr-skeleton>
        </div>
      </div>
      <cr-skeleton variant="rect" height="96px"></cr-skeleton>
    </div>
  `,
};
