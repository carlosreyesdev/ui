import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './accordion.js';

interface AccordionArgs {
  multiple: boolean;
  firstOpen: boolean;
  disableThird: boolean;
}

const meta: Meta<AccordionArgs> = {
  title: 'Components/Accordion',
  component: 'cr-accordion',
  tags: ['autodocs'],
  argTypes: {
    firstOpen: {
      control: 'boolean',
      description: 'Expands the first item by default.',
      table: { category: 'story' },
    },
    disableThird: {
      control: 'boolean',
      description: 'Disables toggling the third item.',
      table: { category: 'story' },
    },
  },
  args: {
    multiple: false,
    firstOpen: true,
    disableThird: false,
  },
  render: (args) => html`
    <cr-accordion ?multiple=${args.multiple} style="max-width: 560px;">
      <cr-accordion-item heading="01 // Framework compatibility" ?open=${args.firstOpen}>
        Works natively in React, Vue, Angular, Svelte, Astro, and plain HTML via standard Web Components.
      </cr-accordion-item>
      <cr-accordion-item heading="02 // Design tokens">
        All colors, typography, spacing, and themes are driven by CSS Custom Properties that pierce Shadow DOM.
      </cr-accordion-item>
      <cr-accordion-item heading="03 // Accessibility" ?disabled=${args.disableThird}>
        Every interactive primitive implements semantic ARIA roles, keyboard navigation, and WCAG AA/AAA contrast.
      </cr-accordion-item>
    </cr-accordion>
  `,
};

export default meta;
type Story = StoryObj<AccordionArgs>;

export const Default: Story = {};

export const MultipleOpen: Story = {
  args: {
    multiple: true,
  },
  render: () => html`
    <cr-accordion multiple style="max-width: 560px;">
      <cr-accordion-item heading="Tokens" open>
        Import <code>@carlosreyesdev/ui/tokens.css</code> once at your application root.
      </cr-accordion-item>
      <cr-accordion-item heading="Components" open>
        Import individual entry points (e.g. <code>@carlosreyesdev/ui/button</code>) for optimal tree-shaking.
      </cr-accordion-item>
      <cr-accordion-item heading="Base styles">
        Optionally import <code>@carlosreyesdev/ui/base.css</code> wrapped in <code>@layer cr-base</code>.
      </cr-accordion-item>
    </cr-accordion>
  `,
};

export const WithDisabledItem: Story = {
  render: () => html`
    <cr-accordion style="max-width: 560px;">
      <cr-accordion-item heading="Available section" open>
        This section can be toggled normally.
      </cr-accordion-item>
      <cr-accordion-item heading="Locked section" disabled>
        This content cannot be expanded while disabled.
      </cr-accordion-item>
    </cr-accordion>
  `,
};
