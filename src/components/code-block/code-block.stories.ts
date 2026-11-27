import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './code-block.js';

const sample = `// Contact Info
{
  email: "contact@carlosreyes.me",
  website: "https://carlosreyes.me",
  library: "carlosreyesdev-ui"
}`;

const meta: Meta = {
  title: 'Components/CodeBlock',
  component: 'cr-code-block',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <cr-code-block
      style="max-width: 560px;"
      language="ts"
      filename="contact.ts"
      .code=${sample}
    ></cr-code-block>
  `,
};
