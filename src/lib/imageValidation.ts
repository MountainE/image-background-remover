export const MAX_IMAGE_SIZE_BYTES = 8 * 1024 * 1024;
export const MAX_IMAGE_SIZE_LABEL = '8MB';

export const SUPPORTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

export type SupportedImageType = (typeof SUPPORTED_IMAGE_TYPES)[number];

export type ApiErrorCode =
  | 'INVALID_CONTENT_TYPE'
  | 'MISSING_IMAGE'
  | 'IMAGE_TOO_LARGE'
  | 'UNSUPPORTED_IMAGE_TYPE'
  | 'TURNSTILE_FAILED'
  | 'RATE_LIMITED'
  | 'REMOVE_BG_FAILED'
  | 'INTERNAL_ERROR';

export type ValidationErrorCode =
  | 'IMAGE_TOO_LARGE'
  | 'UNSUPPORTED_IMAGE_TYPE';

export type ValidationResult =
  | { valid: true }
  | {
      valid: false;
      error: ValidationErrorCode;
      message: string;
    };

export interface ImageFileLike {
  size: number;
  type: string;
  name?: string;
}

export const IMAGE_ERROR_MESSAGES: Record<ApiErrorCode, string> = {
  INVALID_CONTENT_TYPE: 'Please submit the image as multipart/form-data.',
  MISSING_IMAGE: 'Please upload an image file.',
  IMAGE_TOO_LARGE: `Image must be smaller than ${MAX_IMAGE_SIZE_LABEL}.`,
  UNSUPPORTED_IMAGE_TYPE: 'Please upload a JPG, PNG, or WEBP image.',
  TURNSTILE_FAILED: 'Verification failed. Please refresh the page and try again.',
  RATE_LIMITED: 'You have reached the free usage limit. Please try again later.',
  REMOVE_BG_FAILED: 'Background removal failed. Please try another image.',
  INTERNAL_ERROR: 'Something went wrong. Please try again.',
};

export function isSupportedImageType(type: string): type is SupportedImageType {
  return SUPPORTED_IMAGE_TYPES.includes(type as SupportedImageType);
}

export function validateImageFile(file: ImageFileLike): ValidationResult {
  if (!isSupportedImageType(file.type)) {
    return {
      valid: false,
      error: 'UNSUPPORTED_IMAGE_TYPE',
      message: IMAGE_ERROR_MESSAGES.UNSUPPORTED_IMAGE_TYPE,
    };
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return {
      valid: false,
      error: 'IMAGE_TOO_LARGE',
      message: IMAGE_ERROR_MESSAGES.IMAGE_TOO_LARGE,
    };
  }

  return { valid: true };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))}KB`;
  }

  return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
}
