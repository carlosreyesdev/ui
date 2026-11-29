/**
 * Helpers for Form-Associated Custom Elements (`ElementInternals`) and
 * Shadow DOM `<form>` integration with graceful fallbacks in minimal DOM environments.
 */

export type FormControlElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export interface SyncValidityOptions {
  anchor?: HTMLElement | null;
  customError?: string;
  required?: boolean;
  valueMissing?: boolean;
  nativeControl?: FormControlElement | null;
}

export function attachFormInternals(host: HTMLElement): ElementInternals | null {
  if (typeof host.attachInternals === 'function') {
    try {
      return host.attachInternals();
    } catch {
      return null;
    }
  }
  return null;
}

export function setFormValue(
  internals: ElementInternals | null,
  value: File | string | FormData | null,
) {
  if (internals && typeof internals.setFormValue === 'function') {
    internals.setFormValue(value);
  }
}

function applyValidity(
  internals: ElementInternals,
  flags: ValidityStateFlags,
  message?: string,
  anchor?: HTMLElement | null,
) {
  if (typeof internals.setValidity !== 'function') return;
  try {
    if (anchor && anchor.isConnected) {
      internals.setValidity(flags, message, anchor);
    } else {
      internals.setValidity(flags, message);
    }
  } catch {
    // Fallback when anchor cannot receive focus (e.g. hidden or unattached).
    try {
      internals.setValidity(flags, message);
    } catch {
      // Ignore in environments with partial ElementInternals support.
    }
  }
}

export function syncFormValidity(
  internals: ElementInternals | null,
  options: SyncValidityOptions,
) {
  if (!internals || typeof internals.setValidity !== 'function') return;

  const { anchor, customError, required, valueMissing, nativeControl } = options;

  if (customError) {
    applyValidity(internals, { customError: true }, customError, anchor);
    return;
  }

  if (nativeControl && nativeControl.validity && !nativeControl.validity.valid) {
    const v = nativeControl.validity;
    applyValidity(
      internals,
      {
        badInput: v.badInput,
        customError: v.customError,
        patternMismatch: v.patternMismatch,
        rangeOverflow: v.rangeOverflow,
        rangeUnderflow: v.rangeUnderflow,
        stepMismatch: v.stepMismatch,
        tooLong: v.tooLong,
        tooShort: v.tooShort,
        typeMismatch: v.typeMismatch,
        valueMissing: v.valueMissing,
      },
      nativeControl.validationMessage || 'Invalid value.',
      anchor ?? nativeControl,
    );
    return;
  }

  if (required && valueMissing) {
    applyValidity(internals, { valueMissing: true }, 'Please fill out this field.', anchor);
    return;
  }

  applyValidity(internals, {});
}

export function checkControlValidity(
  internals: ElementInternals | null,
  options: SyncValidityOptions,
): boolean {
  syncFormValidity(internals, options);
  if (internals && typeof internals.checkValidity === 'function') {
    return internals.checkValidity();
  }
  if (options.customError) return false;
  if (options.nativeControl && typeof options.nativeControl.checkValidity === 'function') {
    return options.nativeControl.checkValidity();
  }
  if (options.required && options.valueMissing) return false;
  return true;
}

export function reportControlValidity(
  internals: ElementInternals | null,
  options: SyncValidityOptions,
): boolean {
  syncFormValidity(internals, options);
  if (internals && typeof internals.reportValidity === 'function') {
    return internals.reportValidity();
  }
  if (options.customError) return false;
  if (options.nativeControl && typeof options.nativeControl.reportValidity === 'function') {
    return options.nativeControl.reportValidity();
  }
  if (options.required && options.valueMissing) return false;
  return true;
}

export function submitOrResetForm(
  host: HTMLElement,
  internals: ElementInternals | null,
  type: 'button' | 'submit' | 'reset',
) {
  if (type === 'button') return;
  const form = internals?.form ?? host.closest('form');
  if (!form) return;

  if (type === 'submit') {
    if (typeof form.requestSubmit === 'function') {
      form.requestSubmit();
    } else {
      form.submit();
    }
  } else if (type === 'reset') {
    form.reset();
  }
}
