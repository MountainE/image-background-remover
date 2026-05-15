export const DEFAULT_DOWNLOAD_NAME = 'background-removed.png';

export function getPngDownloadFileName(originalName?: string): string {
  if (!originalName) {
    return DEFAULT_DOWNLOAD_NAME;
  }

  const withoutExtension = originalName
    .replace(/\.[^/.]+$/, '')
    .trim()
    .replace(/[^a-zA-Z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

  return withoutExtension
    ? `${withoutExtension}-removed.png`
    : DEFAULT_DOWNLOAD_NAME;
}

export function downloadBlob(blob: Blob, fileName: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = objectUrl;
  link.download = fileName;
  link.rel = 'noopener';
  document.body.append(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
}
