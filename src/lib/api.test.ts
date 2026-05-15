import { describe, expect, it, vi } from 'vitest';
import {
  RemoveBackgroundError,
  parseApiError,
  removeBackgroundImage,
} from './api';

describe('API helper', () => {
  it('returns a PNG blob for successful background removal', async () => {
    const png = new Blob(['png'], { type: 'image/png' });
    const fetcher = vi.fn(async () => new Response(png, {
      status: 200,
      headers: { 'Content-Type': 'image/png' },
    })) as unknown as typeof fetch;

    const result = await removeBackgroundImage({
      image: new File(['image'], 'photo.png', { type: 'image/png' }),
      fetcher,
    });

    expect(result.type).toBe('image/png');
    expect(fetcher).toHaveBeenCalledWith('/api/remove-background', {
      method: 'POST',
      body: expect.any(FormData),
    });
  });

  it('throws structured errors from the API response', async () => {
    const fetcher = vi.fn(async () => Response.json(
      {
        error: 'IMAGE_TOO_LARGE',
        message: 'Image must be smaller than 8MB.',
      },
      { status: 413 },
    )) as unknown as typeof fetch;

    await expect(
      removeBackgroundImage({
        image: new File(['image'], 'photo.png', { type: 'image/png' }),
        fetcher,
      }),
    ).rejects.toMatchObject({
      code: 'IMAGE_TOO_LARGE',
      status: 413,
    });
  });

  it('falls back when an error response is not structured JSON', async () => {
    const parsed = await parseApiError(new Response('nope', { status: 500 }));

    expect(parsed).toEqual({
      error: 'INTERNAL_ERROR',
      message: 'Something went wrong. Please try again.',
    });
  });

  it('rejects successful responses that are not PNG images', async () => {
    const fetcher = vi.fn(async () => new Response('ok', {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })) as unknown as typeof fetch;

    await expect(
      removeBackgroundImage({
        image: new File(['image'], 'photo.png', { type: 'image/png' }),
        fetcher,
      }),
    ).rejects.toBeInstanceOf(RemoveBackgroundError);
  });
});
