import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './select.js';
import type { SelectOption } from './select.js';

const frameworks: SelectOption[] = [
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Angular', value: 'angular' },
  { label: 'Svelte', value: 'svelte' },
  { label: 'Astro', value: 'astro' },
  { label: 'Vanilla JS', value: 'vanilla' },
];

const meta: Meta = {
  title: 'Components/Select',
  component: 'cr-select',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 340px;">
      <cr-select
        label="Target framework"
        placeholder="Choose a framework..."
        hint="Works identically across all web frameworks."
        .options=${frameworks}
      ></cr-select>
      <cr-select
        label="Pre-selected"
        value="astro"
        .options=${frameworks}
      ></cr-select>
      <cr-select
        label="With error"
        error="Please select a target environment."
        .options=${frameworks}
      ></cr-select>
    </div>
  `,
};
