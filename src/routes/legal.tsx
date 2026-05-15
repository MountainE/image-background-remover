import type { SeoPage } from './pageData';

interface LegalPageProps {
  page: SeoPage;
}

export function LegalPage({ page }: LegalPageProps) {
  if (page.kind === 'privacy') {
    return (
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <header className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-mint">
            Privacy
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-ink sm:text-5xl">
            {page.h1}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            {page.intro}
          </p>
        </header>

        <section className="space-y-6 rounded-lg border border-line bg-white p-6 shadow-soft">
          <div>
            <h2 className="text-xl font-semibold text-ink">Image handling</h2>
            <p className="mt-2 text-slate-600">
              Uploaded images are sent to Remove.bg only to perform background
              removal. This app does not write original images, processed
              images, or image history to application storage.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink">Third-party processing</h2>
            <p className="mt-2 text-slate-600">
              Background removal is provided by Remove.bg. Their processing may
              be subject to their own terms and privacy practices.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink">Abuse prevention</h2>
            <p className="mt-2 text-slate-600">
              The service may verify browser requests with Cloudflare Turnstile
              and reject excessive or invalid uploads to protect API costs.
            </p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
      <header className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-mint">
          Terms
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-ink sm:text-5xl">
          {page.h1}
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-600">
          {page.intro}
        </p>
      </header>

      <section className="space-y-6 rounded-lg border border-line bg-white p-6 shadow-soft">
        <div>
          <h2 className="text-xl font-semibold text-ink">Acceptable use</h2>
          <p className="mt-2 text-slate-600">
            You are responsible for uploading only images you have permission to
            process. Do not use the service for unlawful, abusive, or automated
            high-volume activity.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-ink">Availability</h2>
          <p className="mt-2 text-slate-600">
            This MVP is provided as-is. Processing may fail or be rate limited
            when upstream services are unavailable or usage limits are reached.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-ink">Uploads and downloads</h2>
          <p className="mt-2 text-slate-600">
            The tool accepts JPG, PNG, and WEBP files up to 8MB and returns
            transparent PNG results when background removal succeeds.
          </p>
        </div>
      </section>
    </main>
  );
}
