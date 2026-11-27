import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './accordion.js';

const meta: Meta = {
  title: 'Components/Accordion',
  component: 'cr-accordion',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const SingleOpen: Story = {
  render: () => html`
    <cr-accordion style="max-width: 560px;">
      <cr-accordion-item heading="01 // Framework compatibility" open>
        Works natively in React, Vue, Angular, Svelte, Astro, and plain HTML via standard Web Components.
      </cr-accordion-item>
      <cr-accordion-item heading="02 // Design tokens">
        All colors, typography, spacing, and themes are driven by CSS Custom Properties that pierce Shadow DOM.
      </cr-accordion-item>
      <cr-accordion-item heading="03 // Accessibility">
        Every interactive primitive implements semantic ARIA roles, keyboard navigation, and WCAG AA/AAA contrast.
      </cr-accordion-item>
    </cr-accordion>
  `,
};

export const MultipleOpen: Story = {
  render: () => html`
    <cr-accordion multiple style="max-width: 560px;">
      <cr-accordion-item heading="Tokens" open>Import <code>carlosreyesdev-ui/tokens.css</code>.</cr-accordion-item>
      <cr-accordion-item heading="Components" open>Import individual entry points for tree-shaking.</cr-accordion-item>
    </cr-accordion>
  `,
};
