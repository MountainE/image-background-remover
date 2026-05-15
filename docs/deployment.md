# Deployment

This MVP is designed for Cloudflare Pages with Pages Functions.

## Build

```sh
npm install
npm run build
```

Cloudflare Pages should build the Vite app into `dist/` and deploy
`functions/api/remove-background.ts` as the server endpoint.

## Environment Variables

Configure these in Cloudflare Pages:

```text
REMOVE_BG_API_KEY
TURNSTILE_SECRET_KEY
VITE_TURNSTILE_SITE_KEY
VITE_SITE_URL
```

`REMOVE_BG_API_KEY` must only be configured in Cloudflare and must not be
committed to the repository. `TURNSTILE_SECRET_KEY` is optional for local MVP
testing; when present, `/api/remove-background` requires a valid
`turnstileToken` field.

## Request Limits

The Function validates:

- `multipart/form-data` requests only
- `image` file field required
- JPG, PNG, and WEBP MIME types
- 8MB maximum upload size
- basic in-memory IP rate limiting for the Function isolate

Images are not written to disk, object storage, or durable storage by this app.
