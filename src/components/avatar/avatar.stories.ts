import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';
import './avatar.js';
import type { AvatarShape, AvatarSize, AvatarStatus } from './avatar.js';

interface AvatarArgs {
  name: string;
  src: string;
  initials: string;
  size: AvatarSize;
  shape: AvatarShape;
  status: AvatarStatus | '';
}

const meta: Meta<AvatarArgs> = {
  title: 'Components/Avatar',
  component: 'cr-avatar',
  tags: ['autodocs'],
  args: {
    name: 'Carlos Reyes',
    src: '',
    initials: '',
    size: 'md',
    shape: 'square',
    status: 'online',
  },
  render: (args) => html`
    <cr-avatar
      name=${args.name}
      src=${args.src || nothing}
      initials=${args.initials || nothing}
      size=${args.size}
      shape=${args.shape}
      status=${args.status || nothing}
    ></cr-avatar>
  `,
};

export default meta;
type Story = StoryObj<AvatarArgs>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px;">
      <cr-avatar name="Carlos Reyes" size="sm"></cr-avatar>
      <cr-avatar name="Carlos Reyes" size="md"></cr-avatar>
      <cr-avatar name="Carlos Reyes" size="lg"></cr-avatar>
    </div>
  `,
};

export const Shapes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px;">
      <cr-avatar name="Carlos Reyes" shape="square" size="lg"></cr-avatar>
      <cr-avatar name="Carlos Reyes" shape="circle" size="lg"></cr-avatar>
    </div>
  `,
};

export const PresenceStatus: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px;">
      <cr-avatar name="Ada Lovelace" status="online"></cr-avatar>
      <cr-avatar name="Grace Hopper" status="busy"></cr-avatar>
      <cr-avatar name="Alan Turing" status="offline"></cr-avatar>
      <cr-avatar initials="CR" shape="circle" status="online"></cr-avatar>
    </div>
  `,
};

export const ImageAndFallback: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px;">
      <cr-avatar
        name="Broken image fallback"
        src="https://invalid.example.test/avatar.png"
        size="lg"
      ></cr-avatar>
      <cr-avatar name="Single" size="lg"></cr-avatar>
      <cr-avatar initials="UI" size="lg"></cr-avatar>
    </div>
  `,
};
