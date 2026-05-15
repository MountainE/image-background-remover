# Image Background Remover

MVP for a free online image background remover. Users can upload a JPG, PNG, or
WEBP image, send it through a Cloudflare Pages Function backed by Remove.bg, and
download a transparent PNG result.

## Stack

- Vite + React + TypeScript
- Tailwind CSS
- Cloudflare Pages
- Cloudflare Pages Functions
- Remove.bg API
- Vitest

## Scripts

```sh
npm install
npm run dev
npm run build
npm run test
npm run lint
npm run typecheck
```

## Environment

Set these in Cloudflare Pages:

```text
REMOVE_BG_API_KEY
TURNSTILE_SECRET_KEY
VITE_TURNSTILE_SITE_KEY
VITE_SITE_URL
```

`REMOVE_BG_API_KEY` is only used by `functions/api/remove-background.ts` and must
not be exposed to the front end or committed.

## Docs

- [MVP PRD](docs/image-background-remover-mvp-prd.md)
- [Deployment notes](docs/deployment.md)
- Cloudflare Turnstile
