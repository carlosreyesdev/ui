import { LitElement, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import {
  attachFormInternals,
  checkControlValidity,
  reportControlValidity,
  setFormValue,
  syncFormValidity,
} from '../../internal/form.js';
import { focusRingStyles, resetStyles } from '../../styles/shared.js';
import { fileUploadStyles } from './file-upload.styles.js';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Accessible drag-and-drop file upload dropzone with file list management and size validation.
 *
 * @tagname cr-file-upload
 * @slot - Optional custom dropzone content.
 * @csspart base - Outer wrapper.
 * @csspart dropzone - Interactive drag-and-drop target.
 * @csspart list - Selected files list.
 * @csspart item - Individual file row.
 * @csspart error - Validation error message.
 * @fires cr-change - Fired when selected files change with `{ files: File[] }`.
 * @fires cr-error - Fired when a file fails validation with `{ reason: 'max-size', file: File }`.
 */
@customElement('cr-file-upload')
export class CrFileUpload extends LitElement {
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [resetStyles, focusRingStyles, fileUploadStyles];

  private readonly internals = attachFormInternals(this);

  /** Primary prompt displayed inside the dropzone. */
  @property({ type: String })
  label = 'Drop files here or click to browse';

  /** Native form field name. */
  @property({ type: String })
  name?: string;

  /** Secondary helper text (e.g., accepted formats or max file size). */
  @property({ type: String })
  hint?: string;

  /** Native `accept` attribute passed to `<input type="file">`. */
  @property({ type: String })
  accept = '';

  /** Allows selecting multiple files. */
  @property({ type: Boolean, reflect: true })
  multiple = false;

  /** Marks at least one file as required for form validation. */
  @property({ type: Boolean, reflect: true })
  required = false;

  /** Disables file selection and drag-and-drop. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Maximum allowed file size in bytes. */
  @property({ type: Number, attribute: 'max-size' })
  maxSize?: number;

  /** Currently selected files. */
  @property({ attribute: false })
  files: File[] = [];

  @state()
  private dragging = false;

  @state()
  private errorMessage = '';

  @query('input[type="file"]')
  private inputEl!: HTMLInputElement;

  @query('[part="dropzone"]')
  private dropzoneEl?: HTMLElement;

  /** Focuses the interactive dropzone element. */
  override focus(options?: FocusOptions) {
    this.dropzoneEl?.focus(options);
  }

  /** Validates the file upload against form constraints. */
  checkValidity(): boolean {
    return checkControlValidity(this.internals, {
      anchor: this.dropzoneEl,
      required: this.required,
      valueMissing: this.files.length === 0,
    });
  }

  /** Reports constraint validation status to the user. */
  reportValidity(): boolean {
    return reportControlValidity(this.internals, {
      anchor: this.dropzoneEl,
      required: this.required,
      valueMissing: this.files.length === 0,
    });
  }

  protected override firstUpdated() {
    this.syncFormState();
  }

  protected override updated(changed: Map<string, unknown>) {
    if (
      changed.has('files') ||
      changed.has('disabled') ||
      changed.has('required') ||
      changed.has('name')
    ) {
      this.syncFormState();
    }
  }

  protected formResetCallback() {
    this.files = [];
    this.errorMessage = '';
    if (this.inputEl) this.inputEl.value = '';
    this.syncFormState();
  }

  protected formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  private syncFormState() {
    if (this.disabled || this.files.length === 0) {
      setFormValue(this.internals, null);
    } else if (this.files.length === 1) {
      setFormValue(this.internals, this.files[0]);
    } else {
      const data = new FormData();
      const fieldName = this.name || 'files';
      for (const file of this.files) {
        data.append(fieldName, file);
      }
      setFormValue(this.internals, data);
    }

    syncFormValidity(this.internals, {
      anchor: this.dropzoneEl,
      required: this.required,
      valueMissing: this.files.length === 0,
    });
  }

  /** Clears all selected files and error state. */
  clear() {
    this.files = [];
    this.errorMessage = '';
    if (this.inputEl) this.inputEl.value = '';
    this.emitChange();
  }

  private emitChange() {
    this.dispatchEvent(
      new CustomEvent('cr-change', {
        detail: { files: this.files },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private addFiles(incoming: FileList | File[]) {
    if (this.disabled) return;
    const list = Array.from(incoming);
    if (list.length === 0) return;

    const accepted: File[] = [];
    this.errorMessage = '';

    for (const file of list) {
      if (this.maxSize !== undefined && file.size > this.maxSize) {
        this.errorMessage = `${file.name} exceeds the ${formatBytes(this.maxSize)} limit. Choose a smaller file.`;
        this.dispatchEvent(
          new CustomEvent('cr-error', {
            detail: { reason: 'max-size', file },
            bubbles: true,
            composed: true,
          }),
        );
        continue;
      }
      accepted.push(file);
    }

    if (accepted.length === 0) return;

    this.files = this.multiple ? [...this.files, ...accepted] : [accepted[0]];
    this.emitChange();
  }

  private removeFile(index: number) {
    this.files = this.files.filter((_, i) => i !== index);
    this.emitChange();
  }

  private openPicker() {
    if (this.disabled) return;
    this.inputEl?.click();
  }

  private handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.openPicker();
    }
  }

  private handleInputChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.addFiles(input.files);
      input.value = '';
    }
  }

  private handleDragOver(event: DragEvent) {
    if (this.disabled) return;
    event.preventDefault();
    this.dragging = true;
  }

  private handleDragLeave() {
    this.dragging = false;
  }

  private handleDrop(event: DragEvent) {
    event.preventDefault();
    this.dragging = false;
    if (this.disabled) return;
    if (event.dataTransfer?.files) {
      this.addFiles(event.dataTransfer.files);
    }
  }

  override render() {
    const classes = [
      'dropzone',
      this.dragging ? 'dropzone--dragging' : '',
      this.disabled ? 'dropzone--disabled' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <div part="base" class="wrapper">
        <div
          part="dropzone"
          class=${classes}
          role="button"
          tabindex=${this.disabled ? -1 : 0}
          aria-disabled=${this.disabled ? 'true' : 'false'}
          aria-label=${this.label}
          @click=${this.openPicker}
          @keydown=${this.handleKeydown}
          @dragover=${this.handleDragOver}
          @dragleave=${this.handleDragLeave}
          @drop=${this.handleDrop}
        >
          <slot>
            <svg
              class="icon"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              aria-hidden="true"
            >
              <path d="M12 16V4m0 0l-4 4m4-4l4 4" stroke-linecap="square" />
              <path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" />
            </svg>
            <span class="label">${this.label}</span>
            ${this.hint ? html`<span class="hint">${this.hint}</span>` : nothing}
          </slot>
        </div>

        <input
          class="input"
          type="file"
          accept=${this.accept || nothing}
          ?multiple=${this.multiple}
          ?disabled=${this.disabled}
          @change=${this.handleInputChange}
        />

        ${this.errorMessage
          ? html`<div part="error" class="error" role="alert">${this.errorMessage}</div>`
          : nothing}

        ${this.files.length > 0
          ? html`
              <ul part="list" class="list">
                ${this.files.map(
                  (file, index) => html`
                    <li part="item" class="item">
                      <span class="item-meta">
                        <span class="item-name">${file.name}</span>
                        <span class="item-size">${formatBytes(file.size)}</span>
                      </span>
                      <button
                        type="button"
                        class="remove-btn"
                        aria-label="Remove ${file.name}"
                        @click=${() => this.removeFile(index)}
                      >
                        ×
                      </button>
                    </li>
                  `,
                )}
              </ul>
            `
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'cr-file-upload': CrFileUpload;
  }
}
