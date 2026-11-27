import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';
import './textarea.js';
import type { TextareaResize } from './textarea.js';

interface TextareaArgs {
  label: string;
  placeholder: string;
  value: string;
  rows: number;
  maxlength: number;
  resize: TextareaResize;
  hint: string;
  error: string;
  required: boolean;
  disabled: boolean;
  readonly: boolean;
}

const meta: Meta<TextareaArgs> = {
  title: 'Components/Textarea',
  component: 'cr-textarea',
  tags: ['autodocs'],
  args: {
    label: 'Project description',
    placeholder: 'Describe your architecture...',
    value: '',
    rows: 4,
    maxlength: 240,
    resize: 'vertical',
    hint: 'Markdown syntax is supported.',
    error: '',
    required: true,
    disabled: false,
    readonly: false,
  },
  render: (args) => html`
    <cr-textarea
      style="max-width: 420px;"
      label=${args.label || nothing}
      placeholder=${args.placeholder}
      .value=${args.value}
      .rows=${args.rows}
      .maxlength=${args.maxlength > 0 ? args.maxlength : undefined}
      resize=${args.resize}
      hint=${args.hint || nothing}
      error=${args.error || nothing}
      ?required=${args.required}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
    ></cr-textarea>
  `,
};

export default meta;
type Story = StoryObj<TextareaArgs>;

export const Default: Story = {};

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 420px;">
      <cr-textarea
        label="With live counter"
        value="Framework-agnostic Lit Web Components."
        maxlength="120"
        hint="Keep it concise."
      ></cr-textarea>
      <cr-textarea
        label="Validation error"
        value="Too short"
        error="Minimum 20 characters required."
      ></cr-textarea>
      <cr-textarea
        label="Read-only"
        value="This content can be selected and copied, but not edited."
        readonly
      ></cr-textarea>
      <cr-textarea
        label="Disabled"
        value="Locked field"
        disabled
      ></cr-textarea>
    </div>
  `,
};
