import type { ApiErrorCode } from './imageValidation';
import { IMAGE_ERROR_MESSAGES } from './imageValidation';

export interface ApiErrorBody {
  error: ApiErrorCode;
  message: string;
}

export class RemoveBackgroundError extends Error {
  readonly code: ApiErrorCode;
  readonly status: number;

  constructor(body: ApiErrorBody, status: number) {
    super(body.message);
    this.name = 'RemoveBackgroundError';
    this.code = body.error;
    this.status = status;
  }
}

export interface RemoveBackgroundOptions {
  image: File;
  turnstileToken?: string;
  fetcher?: typeof fetch;
}

export async function removeBackgroundImage({
  image,
  turnstileToken,
  fetcher = fetch,
}: RemoveBackgroundOptions): Promise<Blob> {
  const formData = new FormData();
  formData.append('image', image, image.name);

  if (turnstileToken) {
    formData.append('turnstileToken', turnstileToken);
  }

  const response = await fetcher('/api/remove-background', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new RemoveBackgroundError(
      await parseApiError(response),
      response.status,
    );
  }

  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('image/png')) {
    throw new RemoveBackgroundError(
      {
        error: 'REMOVE_BG_FAILED',
        message: IMAGE_ERROR_MESSAGES.REMOVE_BG_FAILED,
      },
      response.status,
    );
  }

  return response.blob();
}

export async function parseApiError(response: Response): Promise<ApiErrorBody> {
  try {
    const body = (await response.json()) as Partial<ApiErrorBody>;
    if (body.error && body.message) {
      return {
        error: body.error,
        message: body.message,
      };
    }
  } catch {
    // Fall through to the generic structured error below.
  }

  return {
    error: 'INTERNAL_ERROR',
    message: IMAGE_ERROR_MESSAGES.INTERNAL_ERROR,
  };
}
