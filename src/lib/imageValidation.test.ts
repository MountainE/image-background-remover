import { describe, expect, it } from 'vitest';
import {
  MAX_IMAGE_SIZE_BYTES,
  formatFileSize,
  isSupportedImageType,
  validateImageFile,
} from './imageValidation';

describe('image validation', () => {
  it('accepts supported image types within the size limit', () => {
    expect(
      validateImageFile({
        name: 'photo.jpg',
        size: MAX_IMAGE_SIZE_BYTES,
        type: 'image/jpeg',
      }),
    ).toEqual({ valid: true });
  });

  it('rejects unsupported types', () => {
    expect(
      validateImageFile({
        name: 'notes.txt',
        size: 100,
        type: 'text/plain',
      }),
    ).toMatchObject({
      valid: false,
      error: 'UNSUPPORTED_IMAGE_TYPE',
    });
  });

  it('rejects images larger than 8MB', () => {
    expect(
      validateImageFile({
        name: 'large.png',
        size: MAX_IMAGE_SIZE_BYTES + 1,
        type: 'image/png',
      }),
    ).toMatchObject({
      valid: false,
      error: 'IMAGE_TOO_LARGE',
    });
  });

  it('recognizes the allowed MIME types', () => {
    expect(isSupportedImageType('image/jpeg')).toBe(true);
    expect(isSupportedImageType('image/png')).toBe(true);
    expect(isSupportedImageType('image/webp')).toBe(true);
    expect(isSupportedImageType('image/gif')).toBe(false);
  });

  it('formats common file sizes', () => {
    expect(formatFileSize(1000)).toBe('1KB');
    expect(formatFileSize(1024 * 1024 * 1.5)).toBe('1.5MB');
  });
});
