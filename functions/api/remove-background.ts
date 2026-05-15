import {
  IMAGE_ERROR_MESSAGES,
  MAX_IMAGE_SIZE_BYTES,
  validateImageFile,
  type ApiErrorCode,
} from '../../src/lib/imageValidation';

interface Env {
  REMOVE_BG_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
}

interface ErrorBody {
  error: ApiErrorCode;
  message: string;
}

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 3;
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  if (request.method !== 'POST') {
    return jsonError('INVALID_CONTENT_TYPE', 405);
  }

  if (!isMultipartFormData(request)) {
    return jsonError('INVALID_CONTENT_TYPE', 415);
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return jsonError('RATE_LIMITED', 429);
  }

  try {
    const formData = await request.formData();
    const image = formData.get('image');

    if (!(image instanceof File)) {
      return jsonError('MISSING_IMAGE', 400);
    }

    if (image.size > MAX_IMAGE_SIZE_BYTES) {
      return jsonError('IMAGE_TOO_LARGE', 413);
    }

    const validation = validateImageFile(image);
    if (!validation.valid) {
      return jsonError(validation.error, 415);
    }

    if (env.TURNSTILE_SECRET_KEY) {
      const turnstileToken = formData.get('turnstileToken');
      const verified = await verifyTurnstile({
        token: typeof turnstileToken === 'string' ? turnstileToken : undefined,
        secret: env.TURNSTILE_SECRET_KEY,
        remoteIp: clientIp,
      });

      if (!verified) {
        return jsonError('TURNSTILE_FAILED', 403);
      }
    }

    if (!env.REMOVE_BG_API_KEY) {
      return jsonError('INTERNAL_ERROR', 500);
    }

    const removeBgResponse = await forwardToRemoveBg(image, env.REMOVE_BG_API_KEY);

    if (!removeBgResponse.ok) {
      return jsonError('REMOVE_BG_FAILED', removeBgResponse.status);
    }

    return new Response(removeBgResponse.body, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return jsonError('INTERNAL_ERROR', 500);
  }
};

function isMultipartFormData(request: Request): boolean {
  const contentType = request.headers.get('content-type') ?? '';
  return contentType.toLowerCase().includes('multipart/form-data');
}

function jsonError(error: ApiErrorCode, status: number): Response {
  const body: ErrorBody = {
    error,
    message: IMAGE_ERROR_MESSAGES[error],
  };

  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}

function getClientIp(request: Request): string {
  return (
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  );
}

function isRateLimited(clientIp: string): boolean {
  const now = Date.now();
  const bucket = rateLimitBuckets.get(clientIp);

  if (!bucket || bucket.resetAt <= now) {
    rateLimitBuckets.set(clientIp, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    cleanupRateLimitBuckets(now);
    return false;
  }

  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX_REQUESTS;
}

function cleanupRateLimitBuckets(now: number): void {
  if (rateLimitBuckets.size < 500) {
    return;
  }

  for (const [key, bucket] of rateLimitBuckets.entries()) {
    if (bucket.resetAt <= now) {
      rateLimitBuckets.delete(key);
    }
  }
}

async function verifyTurnstile({
  token,
  secret,
  remoteIp,
}: {
  token?: string;
  secret: string;
  remoteIp: string;
}): Promise<boolean> {
  if (!token) {
    return false;
  }

  const formData = new FormData();
  formData.append('secret', secret);
  formData.append('response', token);
  if (remoteIp !== 'unknown') {
    formData.append('remoteip', remoteIp);
  }

  const response = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      body: formData,
    },
  );

  if (!response.ok) {
    return false;
  }

  const body = (await response.json()) as { success?: boolean };
  return body.success === true;
}

async function forwardToRemoveBg(image: File, apiKey: string): Promise<Response> {
  const removeBgFormData = new FormData();
  removeBgFormData.append('image_file', image, image.name || 'upload');
  removeBgFormData.append('size', 'auto');
  removeBgFormData.append('format', 'png');

  return fetch('https://api.remove.bg/v1.0/removebg', {
    method: 'POST',
    headers: {
      'X-Api-Key': apiKey,
    },
    body: removeBgFormData,
  });
}
