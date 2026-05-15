import {
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  Loader2,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { removeBackgroundImage } from '../lib/api';
import { downloadBlob, getPngDownloadFileName } from '../lib/download';
import {
  IMAGE_ERROR_MESSAGES,
  MAX_IMAGE_SIZE_LABEL,
  SUPPORTED_IMAGE_TYPES,
  formatFileSize,
  validateImageFile,
} from '../lib/imageValidation';
import { ResultPreview } from './ResultPreview';

type Status = 'idle' | 'ready' | 'processing' | 'done' | 'error';

interface UploadDropzoneProps {
  compact?: boolean;
}

export function UploadDropzone({ compact = false }: UploadDropzoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string>();
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultUrl, setResultUrl] = useState<string>();
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string>();
  const [isDragging, setIsDragging] = useState(false);

  const accepts = useMemo(() => SUPPORTED_IMAGE_TYPES.join(','), []);

  useEffect(() => {
    return () => {
      if (originalUrl) {
        URL.revokeObjectURL(originalUrl);
      }
      if (resultUrl) {
        URL.revokeObjectURL(resultUrl);
      }
    };
  }, [originalUrl, resultUrl]);

  function clearResult() {
    if (resultUrl) {
      URL.revokeObjectURL(resultUrl);
    }

    setResultBlob(null);
    setResultUrl(undefined);
  }

  function setSelectedFile(nextFile: File) {
    const validation = validateImageFile(nextFile);

    if (!validation.valid) {
      setError(validation.message);
      setStatus('error');
      return;
    }

    if (originalUrl) {
      URL.revokeObjectURL(originalUrl);
    }

    clearResult();
    setFile(nextFile);
    setOriginalUrl(URL.createObjectURL(nextFile));
    setError(undefined);
    setStatus('ready');
  }

  async function handleSubmit() {
    if (!file || status === 'processing') {
      return;
    }

    setStatus('processing');
    setError(undefined);

    try {
      const blob = await removeBackgroundImage({ image: file });
      clearResult();
      setResultBlob(blob);
      setResultUrl(URL.createObjectURL(blob));
      setStatus('done');
    } catch (caught) {
      setStatus('error');
      setError(
        caught instanceof Error
          ? caught.message
          : IMAGE_ERROR_MESSAGES.REMOVE_BG_FAILED,
      );
    }
  }

  function handleReset() {
    if (originalUrl) {
      URL.revokeObjectURL(originalUrl);
    }
    clearResult();
    setFile(null);
    setOriginalUrl(undefined);
    setError(undefined);
    setStatus('idle');

    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }

  function handleDownload() {
    if (resultBlob) {
      downloadBlob(resultBlob, getPngDownloadFileName(file?.name));
    }
  }

  function handleFiles(files: FileList | null) {
    const nextFile = files?.item(0);
    if (nextFile) {
      setSelectedFile(nextFile);
    }
  }

  return (
    <div className="w-full" id="upload">
      {resultUrl && status === 'done' ? (
        <ResultPreview
          originalUrl={originalUrl}
          resultUrl={resultUrl}
          onDownload={handleDownload}
          onReset={handleReset}
        />
      ) : (
        <section className="rounded-lg border border-line bg-white p-4 shadow-soft sm:p-6">
          <div
            onDragEnter={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={(event) => {
              event.preventDefault();
              setIsDragging(false);
            }}
            onDrop={(event) => {
              event.preventDefault();
              setIsDragging(false);
              handleFiles(event.dataTransfer.files);
            }}
            className={`flex min-h-[18rem] flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-8 text-center transition ${
              isDragging
                ? 'border-mint bg-teal-50'
                : 'border-slate-300 bg-slate-50'
            }`}
          >
            <input
              ref={inputRef}
              id={inputId}
              className="sr-only"
              type="file"
              accept={accepts}
              onChange={(event) => handleFiles(event.target.files)}
            />
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-mint shadow-sm">
              <ImagePlus className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2
              className={`mt-5 font-semibold text-ink ${
                compact ? 'text-2xl' : 'text-3xl'
              }`}
            >
              Upload an image
            </h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
              Drop a JPG, PNG, or WEBP image here, or choose one from your
              device. Maximum file size is {MAX_IMAGE_SIZE_LABEL}.
            </p>
            <label
              htmlFor={inputId}
              className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-mint px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              Upload Image
            </label>
          </div>

          {file && originalUrl && (
            <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
              <div className="flex gap-4 rounded-lg border border-line bg-slate-50 p-3">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
                  <img
                    src={originalUrl}
                    alt="Selected upload preview"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-ink">{file.name}</p>
                  <p className="mt-1 text-sm text-slate-600">
                    {formatFileSize(file.size)}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-mint">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Ready to process
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={status === 'processing'}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'processing' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Upload className="h-4 w-4" aria-hidden="true" />
                  )}
                  {status === 'processing'
                    ? 'Removing background'
                    : 'Remove Background'}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-4 py-3 text-sm font-semibold text-ink transition hover:bg-slate-50"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  Clear
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p>{error}</p>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-mint" aria-hidden="true" />
              No signup required
            </span>
            <span>No image storage</span>
            <span>Transparent PNG download</span>
          </div>
        </section>
      )}
    </div>
  );
}
