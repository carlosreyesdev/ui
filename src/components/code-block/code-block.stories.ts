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
  snippet: string;
  language: string;
  filename: string;
  lineNumbers: boolean;
  copyable: boolean;
}

const meta: Meta<CodeBlockArgs> = {
  title: 'Components/CodeBlock',
  component: 'cr-code-block',
  tags: ['autodocs'],
  argTypes: {
    snippet: { control: 'text', table: { category: 'slots' } },
  },
  args: {
    snippet: sample,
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
      .lineNumbers=${args.lineNumbers}
      .copyable=${args.copyable}
    >
      <pre><code>${args.snippet}</code></pre>
    </cr-code-block>
  `,
};

export default meta;
type Story = StoryObj<CodeBlockArgs>;

export const Default: Story = {};

export const SyntaxHighlighted: Story = {
  render: () => html`
    <cr-code-block style="max-width: 560px;" language="ts" filename="theme.ts">
      <pre
        class="shiki"
        style="background-color: #24292e; color: #dbe1e6;"
      ><code><span class="line"><span style="color: #8c98a4;">// Pre-highlighted HTML (e.g. Shiki / Prism at build time)</span></span>
<span class="line"><span style="color: #a491f5;">import</span> <span style="color: #33dfbd;">'@carlosreyesdev/ui/tokens.css'</span>;</span>
<span class="line"><span style="color: #a491f5;">import</span> <span style="color: #33dfbd;">'@carlosreyesdev/ui/code-block'</span>;</span>
<span class="line"></span>
<span class="line"><span style="color: #a491f5;">export const</span> theme = <span style="color: #33dfbd;">'dark'</span>;</span></code></pre>
    </cr-code-block>
  `,
};

export const MinimalWithoutLineNumbers: Story = {
  render: () => html`
    <cr-code-block style="max-width: 560px;" language="bash" .lineNumbers=${false}>
      <pre><code>pnpm add @carlosreyesdev/ui</code></pre>
    </cr-code-block>
  `,
};

export const ReadOnlyNoHeader: Story = {
  render: () => html`
    <cr-code-block style="max-width: 560px;" .copyable=${false}>
      <pre><code>import '@carlosreyesdev/ui/tokens.css';
import '@carlosreyesdev/ui/button';</code></pre>
    </cr-code-block>
  `,
};
