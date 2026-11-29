import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';
import './code-block.js';

const sample = `// Contact Info
{
  email: "contact@carlosreyes.me",
  website: "https://carlosreyes.me",
  library: "@carlosreyesdev/ui"
}`;

interface CodeBlockArgs {
  code: string;
  language: string;
  filename: string;
  lineNumbers: boolean;
  copyable: boolean;
}

const meta: Meta<CodeBlockArgs> = {
  title: 'Components/CodeBlock',
  component: 'cr-code-block',
  tags: ['autodocs'],
  args: {
    code: sample,
    language: 'ts',
    filename: 'contact.ts',
    lineNumbers: true,
    copyable: true,
  },
  render: (args) => html`
    <cr-code-block
      style="max-width: 560px;"
      language=${args.language || nothing}
      filename=${args.filename || nothing}
      .code=${args.code}
      .lineNumbers=${args.lineNumbers}
      .copyable=${args.copyable}
    ></cr-code-block>
  `,
};

export default meta;
type Story = StoryObj<CodeBlockArgs>;

export const Default: Story = {};

export const MinimalWithoutLineNumbers: Story = {
  render: () => html`
    <cr-code-block
      style="max-width: 560px;"
      language="bash"
      .lineNumbers=${false}
      .code=${'pnpm add @carlosreyesdev/ui'}
    ></cr-code-block>
  `,
};

export const ReadOnlyNoHeader: Story = {
  render: () => html`
    <cr-code-block
      style="max-width: 560px;"
      .copyable=${false}
      .code=${`import '@carlosreyesdev/ui/tokens.css';\nimport '@carlosreyesdev/ui/button';`}
    ></cr-code-block>
  `,
};
