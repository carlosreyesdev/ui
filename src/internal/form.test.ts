import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup } from '../test/fixture.js';
import { CrButton } from '../components/button/button.js';
import { CrCheckbox } from '../components/checkbox/checkbox.js';
import { CrFileUpload } from '../components/file-upload/file-upload.js';
import { CrIconButton } from '../components/icon-button/icon-button.js';
import { CrInput } from '../components/input/input.js';
import { CrRadioGroup } from '../components/radio/radio.js';
import { CrSelect } from '../components/select/select.js';
import { CrSlider } from '../components/slider/slider.js';
import { CrSwitch } from '../components/switch/switch.js';
import { CrTextarea } from '../components/textarea/textarea.js';

interface MockInternalsRecord {
  value: File | string | FormData | null;
  flags: ValidityStateFlags;
  message: string;
}

function installMockAttachInternals() {
  const records = new WeakMap<HTMLElement, MockInternalsRecord>();
  const original = HTMLElement.prototype.attachInternals;

  HTMLElement.prototype.attachInternals = function attachInternalsMock(this: HTMLElement) {
    const record: MockInternalsRecord = { value: null, flags: {}, message: '' };
    records.set(this, record);
    const host = this;

    return {
      get form() {
        return host.closest('form');
      },
      setFormValue(val: File | string | FormData | null) {
        record.value = val;
      },
      setValidity(flags: ValidityStateFlags = {}, message = '') {
        record.flags = flags;
        record.message = message;
      },
      checkValidity() {
        return !Object.values(record.flags).some(Boolean);
      },
      reportValidity() {
        return !Object.values(record.flags).some(Boolean);
      },
      get validationMessage() {
        return record.message;
      },
    } as unknown as ElementInternals;
  };

  return {
    records,
    restore() {
      HTMLElement.prototype.attachInternals = original;
    },
  };
}

describe('native form integration (FACE)', () => {
  afterEach(cleanup);

  it('declares static formAssociated = true on all form controls and buttons', () => {
    expect(CrButton.formAssociated).toBe(true);
    expect(CrIconButton.formAssociated).toBe(true);
    expect(CrInput.formAssociated).toBe(true);
    expect(CrTextarea.formAssociated).toBe(true);
    expect(CrSelect.formAssociated).toBe(true);
    expect(CrCheckbox.formAssociated).toBe(true);
    expect(CrSwitch.formAssociated).toBe(true);
    expect(CrRadioGroup.formAssociated).toBe(true);
    expect(CrSlider.formAssociated).toBe(true);
    expect(CrFileUpload.formAssociated).toBe(true);
  });

  it('syncs ElementInternals form values, validity, reset, and disabled callbacks across all controls', async () => {
    const mock = installMockAttachInternals();
    try {
      const form = document.createElement('form');
      form.innerHTML = `
        <cr-input name="username" value="carlos" required></cr-input>
        <cr-textarea name="bio" value="Engineer"></cr-textarea>
        <cr-select name="role" value="admin"></cr-select>
        <cr-checkbox name="terms" value="accepted" checked required></cr-checkbox>
        <cr-switch name="alerts" value="yes" checked required></cr-switch>
        <cr-radio-group name="plan" value="pro" required>
          <cr-radio value="free">Free</cr-radio>
          <cr-radio value="pro">Pro</cr-radio>
        </cr-radio-group>
        <cr-slider name="volume" value="75"></cr-slider>
        <cr-file-upload name="avatar" required></cr-file-upload>
      `;
      document.body.appendChild(form);

      const input = form.querySelector<CrInput>('cr-input')!;
      const textarea = form.querySelector<CrTextarea>('cr-textarea')!;
      const select = form.querySelector<CrSelect>('cr-select')!;
      const checkbox = form.querySelector<CrCheckbox>('cr-checkbox')!;
      const sw = form.querySelector<CrSwitch>('cr-switch')!;
      const radioGroup = form.querySelector<CrRadioGroup>('cr-radio-group')!;
      const slider = form.querySelector<CrSlider>('cr-slider')!;
      const fileUpload = form.querySelector<CrFileUpload>('cr-file-upload')!;

      select.options = [
        { label: 'Admin', value: 'admin' },
        { label: 'Member', value: 'member' },
      ];

      await Promise.all([
        input.updateComplete,
        textarea.updateComplete,
        select.updateComplete,
        checkbox.updateComplete,
        sw.updateComplete,
        radioGroup.updateComplete,
        slider.updateComplete,
        fileUpload.updateComplete,
      ]);

      const file = new File(['hello'], 'avatar.png', { type: 'image/png' });
      fileUpload.files = [file];
      await fileUpload.updateComplete;

      expect(mock.records.get(input)?.value).toBe('carlos');
      expect(mock.records.get(textarea)?.value).toBe('Engineer');
      expect(mock.records.get(select)?.value).toBe('admin');
      expect(mock.records.get(checkbox)?.value).toBe('accepted');
      expect(mock.records.get(sw)?.value).toBe('yes');
      expect(mock.records.get(radioGroup)?.value).toBe('pro');
      expect(mock.records.get(slider)?.value).toBe('75');
      expect(mock.records.get(fileUpload)?.value).toBe(file);

      // Mutate values and test validity + disabled form value omission
      input.value = '';
      checkbox.checked = false;
      sw.checked = false;
      radioGroup.value = '';
      slider.value = 20;
      fileUpload.files = [];
      textarea.disabled = true;
      await Promise.all([
        input.updateComplete,
        checkbox.updateComplete,
        sw.updateComplete,
        radioGroup.updateComplete,
        slider.updateComplete,
        fileUpload.updateComplete,
        textarea.updateComplete,
      ]);

      expect(input.checkValidity()).toBe(false);
      expect(checkbox.checkValidity()).toBe(false);
      expect(sw.checkValidity()).toBe(false);
      expect(radioGroup.checkValidity()).toBe(false);
      expect(fileUpload.checkValidity()).toBe(false);
      expect(mock.records.get(textarea)?.value).toBeNull();
      expect(mock.records.get(checkbox)?.value).toBeNull();
      expect(mock.records.get(sw)?.value).toBeNull();
      expect(mock.records.get(radioGroup)?.value).toBeNull();
      expect(mock.records.get(fileUpload)?.value).toBeNull();

      // Custom error marks input invalid even when value is present
      input.value = 'carlos';
      input.error = 'Username taken';
      await input.updateComplete;
      expect(input.checkValidity()).toBe(false);
      expect(mock.records.get(input)?.flags.customError).toBe(true);

      // formResetCallback restores initial defaults
      (input as unknown as { formResetCallback(): void }).formResetCallback();
      (checkbox as unknown as { formResetCallback(): void }).formResetCallback();
      (sw as unknown as { formResetCallback(): void }).formResetCallback();
      (radioGroup as unknown as { formResetCallback(): void }).formResetCallback();
      (slider as unknown as { formResetCallback(): void }).formResetCallback();
      (textarea as unknown as { formDisabledCallback(d: boolean): void }).formDisabledCallback(
        false,
      );

      expect(input.value).toBe('carlos');
      expect(checkbox.checked).toBe(true);
      expect(sw.checked).toBe(true);
      expect(radioGroup.value).toBe('pro');
      expect(slider.value).toBe(75);
      expect(textarea.disabled).toBe(false);
    } finally {
      mock.restore();
    }
  });

  it('validates gracefully without ElementInternals and submits forms via cr-icon-button', async () => {
    const form = document.createElement('form');
    form.innerHTML = `
      <cr-input name="email" required></cr-input>
      <cr-checkbox name="optIn" required></cr-checkbox>
      <cr-switch name="consent" required></cr-switch>
      <cr-radio-group name="tier" required>
        <cr-radio value="basic">Basic</cr-radio>
      </cr-radio-group>
      <cr-file-upload name="doc" required></cr-file-upload>
      <cr-icon-button type="submit" label="Save">✓</cr-icon-button>
    `;
    document.body.appendChild(form);

    const input = form.querySelector<CrInput>('cr-input')!;
    const checkbox = form.querySelector<CrCheckbox>('cr-checkbox')!;
    const sw = form.querySelector<CrSwitch>('cr-switch')!;
    const radioGroup = form.querySelector<CrRadioGroup>('cr-radio-group')!;
    const fileUpload = form.querySelector<CrFileUpload>('cr-file-upload')!;
    const iconSubmit = form.querySelector<CrIconButton>('cr-icon-button')!;

    await Promise.all([
      input.updateComplete,
      checkbox.updateComplete,
      sw.updateComplete,
      radioGroup.updateComplete,
      fileUpload.updateComplete,
      iconSubmit.updateComplete,
    ]);

    expect(input.checkValidity()).toBe(false);
    expect(checkbox.checkValidity()).toBe(false);
    expect(sw.checkValidity()).toBe(false);
    expect(radioGroup.checkValidity()).toBe(false);
    expect(fileUpload.checkValidity()).toBe(false);

    const onSubmit = vi.fn((e: Event) => e.preventDefault());
    form.addEventListener('submit', onSubmit);
    iconSubmit.shadowRoot!.querySelector('button')!.click();
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
