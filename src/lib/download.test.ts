import { describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_DOWNLOAD_NAME,
  downloadBlob,
  getPngDownloadFileName,
} from './download';

describe('download helpers', () => {
  it('uses the default file name when no original name is available', () => {
    expect(getPngDownloadFileName()).toBe(DEFAULT_DOWNLOAD_NAME);
  });

  it('creates a safe removed PNG file name from the original upload', () => {
    expect(getPngDownloadFileName('My Product Photo.webp')).toBe(
      'My-Product-Photo-removed.png',
    );
  });

  it('falls back when the name sanitizes to empty', () => {
    expect(getPngDownloadFileName('$$$.png')).toBe(DEFAULT_DOWNLOAD_NAME);
  });

  it('creates a temporary object URL and triggers a download link', () => {
    const createObjectURL = vi
      .spyOn(URL, 'createObjectURL')
      .mockReturnValue('blob:test');
    const revokeObjectURL = vi
      .spyOn(URL, 'revokeObjectURL')
      .mockImplementation(() => undefined);
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => undefined);
    vi.useFakeTimers();

    downloadBlob(new Blob(['png'], { type: 'image/png' }), 'result.png');
    vi.runAllTimers();

    expect(createObjectURL).toHaveBeenCalledOnce();
    expect(click).toHaveBeenCalledOnce();
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:test');

    vi.useRealTimers();
    createObjectURL.mockRestore();
    revokeObjectURL.mockRestore();
    click.mockRestore();
  });
});
