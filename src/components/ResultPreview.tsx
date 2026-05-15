import { Download, RotateCcw } from 'lucide-react';

interface ResultPreviewProps {
  originalUrl?: string;
  resultUrl: string;
  onDownload: () => void;
  onReset: () => void;
}

export function ResultPreview({
  originalUrl,
  resultUrl,
  onDownload,
  onReset,
}: ResultPreviewProps) {
  return (
    <section className="rounded-lg border border-line bg-white p-4 shadow-soft sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-ink">Result ready</h2>
          <p className="mt-1 text-sm text-slate-600">
            Transparent areas are shown with a checkerboard pattern.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            New image
          </button>
          <button
            type="button"
            onClick={onDownload}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-mint px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download PNG
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {originalUrl && (
          <figure className="rounded-lg border border-line bg-slate-50 p-3">
            <figcaption className="mb-3 text-sm font-semibold text-slate-700">
              Original
            </figcaption>
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md bg-white">
              <img
                src={originalUrl}
                alt="Original upload preview"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </figure>
        )}
        <figure className="rounded-lg border border-line bg-white p-3">
          <figcaption className="mb-3 text-sm font-semibold text-slate-700">
            Transparent PNG
          </figcaption>
          <div className="checkerboard flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md">
            <img
              src={resultUrl}
              alt="Background removed transparent result"
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
