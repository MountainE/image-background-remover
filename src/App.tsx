import { ArrowRight, CheckCircle2, LockKeyhole, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Faq } from './components/Faq';
import { UploadDropzone } from './components/UploadDropzone';
import { applySeo } from './lib/seo';
import { LegalPage } from './routes/legal';
import { getPageByPath, seoPages } from './routes/pageData';
import type { SeoPage } from './routes/pageData';

function useCurrentPage(): SeoPage {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const page = useMemo(() => getPageByPath(path), [path]);

  useEffect(() => {
    applySeo(page);
  }, [page]);

  return page;
}

function navigateTo(path: string) {
  window.history.pushState(null, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function App() {
  const page = useCurrentPage();

  return (
    <div className="min-h-screen bg-[#f7faf9] text-ink">
      <SiteHeader />
      {page.kind === 'tool' ? <ToolPage page={page} /> : <LegalPage page={page} />}
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigateTo('/')}
          className="flex items-center gap-2 text-left text-base font-semibold text-ink"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-mint text-white">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>Image Background Remover</span>
        </button>
        <div className="hidden items-center gap-5 text-sm font-medium text-slate-600 sm:flex">
          <a href="#upload" className="hover:text-ink">
            Upload
          </a>
          <button
            type="button"
            onClick={() => navigateTo('/privacy')}
            className="hover:text-ink"
          >
            Privacy
          </button>
          <button
            type="button"
            onClick={() => navigateTo('/terms')}
            className="hover:text-ink"
          >
            Terms
          </button>
        </div>
      </nav>
    </header>
  );
}

function ToolPage({ page }: { page: SeoPage }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <main>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:px-8 lg:py-14">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-mint">
            Free online tool
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-normal text-ink sm:text-5xl lg:text-6xl">
            {page.h1}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            {page.subtitle}
          </p>
          <div className="mt-7 grid gap-3 text-sm font-medium text-slate-700 sm:grid-cols-2">
            {[
              'No signup required',
              'No image storage',
              'Transparent PNG download',
              'Works with JPG, PNG and WEBP',
            ].map((point) => (
              <span key={point} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-mint" aria-hidden="true" />
                {point}
              </span>
            ))}
          </div>
        </div>
        <UploadDropzone compact />
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-mint">
              Workflow
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-normal text-ink">
              Upload, preview, download
            </h2>
            <p className="mt-4 leading-7 text-slate-600">{page.intro}</p>
          </div>
          {['Upload an image', 'Remove the background', 'Download PNG'].map(
            (step, index) => (
              <div key={step} className="rounded-lg border border-line p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-teal-50 text-sm font-bold text-mint">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink">{step}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {index === 0 &&
                    'Choose a JPG, PNG, or WEBP file from your device, or drag it into the upload area.'}
                  {index === 1 &&
                    'The image is sent through a secure server function to Remove.bg for processing.'}
                  {index === 2 &&
                    'Preview transparency with a checkerboard background and save the PNG.'}
                </p>
              </div>
            ),
          )}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-wide text-mint">
            Before / After
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="aspect-[4/3] rounded-md bg-[linear-gradient(135deg,#e8eef3,#ffffff)] p-4">
              <div className="flex h-full items-center justify-center rounded-md border border-dashed border-slate-300 bg-white text-center text-sm font-semibold text-slate-500">
                Original image
              </div>
            </div>
            <div className="checkerboard aspect-[4/3] rounded-md p-4">
              <div className="flex h-full items-center justify-center rounded-md border border-dashed border-slate-300 bg-white/75 text-center text-sm font-semibold text-slate-600">
                Transparent result
              </div>
            </div>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-mint">
            Use cases
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-normal text-ink">
            Built for everyday image tasks
          </h2>
          <div className="mt-6 grid gap-3">
            {page.useCases.map((useCase) => (
              <div
                key={useCase}
                className="flex items-start gap-3 rounded-lg border border-line bg-white p-4"
              >
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                <p className="leading-6 text-slate-600">{useCase}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-start gap-3 rounded-lg border border-line bg-white p-4">
            <LockKeyhole className="mt-1 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
            <p className="leading-6 text-slate-600">
              We do not store your images. Uploaded images are sent to Remove.bg
              for background removal and discarded after processing.
            </p>
          </div>
        </div>
      </section>

      <Faq items={page.faqs} />
    </main>
  );
}

function SiteFooter() {
  const toolLinks = seoPages.filter((page) => page.kind === 'tool');

  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_2fr] lg:px-8">
        <div>
          <p className="font-semibold text-ink">Image Background Remover</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
            Remove image backgrounds online and download transparent PNGs in
            seconds.
          </p>
        </div>
        <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {toolLinks.slice(1).map((link) => (
            <button
              key={link.path}
              type="button"
              onClick={() => navigateTo(link.path)}
              className="text-left font-medium text-slate-600 hover:text-ink"
            >
              {link.h1}
            </button>
          ))}
          <button
            type="button"
            onClick={() => navigateTo('/privacy')}
            className="text-left font-medium text-slate-600 hover:text-ink"
          >
            Privacy
          </button>
          <button
            type="button"
            onClick={() => navigateTo('/terms')}
            className="text-left font-medium text-slate-600 hover:text-ink"
          >
            Terms
          </button>
        </div>
      </div>
    </footer>
  );
}
