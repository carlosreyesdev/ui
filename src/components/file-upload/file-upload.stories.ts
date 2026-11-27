import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './file-upload.js';

interface FileUploadArgs {
  label: string;
  hint: string;
  accept: string;
  multiple: boolean;
  disabled: boolean;
}

const meta: Meta<FileUploadArgs> = {
  title: 'Components/File Upload',
  component: 'cr-file-upload',
  tags: ['autodocs'],
  args: {
    label: 'Drop files here or click to browse',
    hint: 'SVG, PNG, or JSON up to 5 MB',
    accept: '.svg,.png,.json',
    multiple: true,
    disabled: false,
  },
  render: (args) => html`
    <div style="max-width: 480px;">
      <cr-file-upload
        label=${args.label}
        hint=${args.hint}
        accept=${args.accept}
        ?multiple=${args.multiple}
        ?disabled=${args.disabled}
      ></cr-file-upload>
    </div>
  `,
};

export default meta;
type Story = StoryObj<FileUploadArgs>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
