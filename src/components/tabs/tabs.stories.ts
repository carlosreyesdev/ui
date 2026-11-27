import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './tabs.js';

const meta: Meta = {
  title: 'Components/Tabs',
  component: 'cr-tabs',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <cr-tabs active="react" style="max-width: 560px;">
      <cr-tab slot="tab" panel="react">React</cr-tab>
      <cr-tab slot="tab" panel="vue">Vue</cr-tab>
      <cr-tab slot="tab" panel="astro">Astro</cr-tab>
      <cr-tab slot="tab" panel="legacy" disabled>Legacy</cr-tab>

      <cr-tab-panel name="react">
        Import <code>carlosreyesdev-ui/button</code> directly in React 19+ with native Custom Elements support.
      </cr-tab-panel>
      <cr-tab-panel name="vue">
        Configure <code>isCustomElement: (tag) =&gt; tag.startsWith('cr-')</code> in Vue.
      </cr-tab-panel>
      <cr-tab-panel name="astro">
        Use directly inside <code>.astro</code> templates with zero framework runtime overhead.
      </cr-tab-panel>
      <cr-tab-panel name="legacy">Legacy content.</cr-tab-panel>
    </cr-tabs>
  `,
};
