import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, mount } from '../../test/fixture.js';
import './file-upload.js';
import type { CrFileUpload } from './file-upload.js';

describe('cr-file-upload', () => {
  afterEach(cleanup);

  it('renders selected files and allows removing a file', async () => {
    const el = await mount<CrFileUpload>('<cr-file-upload multiple></cr-file-upload>');
    const file = new File(['hello'], 'readme.md', { type: 'text/markdown' });
    el.files = [file];
    await el.updateComplete;

    const items = el.shadowRoot!.querySelectorAll('[part="item"]');
    expect(items.length).toBe(1);
    expect(items[0].textContent).toContain('readme.md');

    const onChange = vi.fn();
    el.addEventListener('cr-change', onChange);

    el.shadowRoot!.querySelector<HTMLButtonElement>('.remove-btn')!.click();
    await el.updateComplete;

    expect(el.files.length).toBe(0);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].detail).toEqual({ files: [] });
  });

  it('rejects files larger than max-size and emits cr-error', async () => {
    const el = await mount<CrFileUpload>('<cr-file-upload max-size="10"></cr-file-upload>');
    const onError = vi.fn();
    el.addEventListener('cr-error', onError);

    const bigFile = new File(['0123456789abcdef'], 'big.bin');
    const dropzone = el.shadowRoot!.querySelector<HTMLElement>('[part="dropzone"]')!;
    const dropEvent = new Event('drop', { bubbles: true, cancelable: true }) as DragEvent;
    Object.defineProperty(dropEvent, 'dataTransfer', { value: { files: [bigFile] } });

    dropzone.dispatchEvent(dropEvent);
    await el.updateComplete;

    expect(el.files.length).toBe(0);
    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError.mock.calls[0][0].detail.reason).toBe('max-size');
    expect(el.shadowRoot!.querySelector('[part="error"]')).not.toBeNull();
  });
});
