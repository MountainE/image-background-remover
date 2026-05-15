import type { SeoPage } from '../routes/pageData';

const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'https://image-background-remover.pages.dev';

function upsertMeta(selector: string, create: () => HTMLMetaElement, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = create();
    document.head.append(element);
  }

  element.content = content;
}

function upsertLink(rel: string, href: string): void {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    document.head.append(element);
  }

  element.href = href;
}

export function applySeo(page: SeoPage): void {
  const canonical = new URL(page.path, SITE_URL).toString();

  document.title = page.title;
  upsertMeta('meta[name="description"]', () => {
    const meta = document.createElement('meta');
    meta.name = 'description';
    return meta;
  }, page.description);

  upsertMeta('meta[property="og:title"]', () => {
    const meta = document.createElement('meta');
    meta.setAttribute('property', 'og:title');
    return meta;
  }, page.title);

  upsertMeta('meta[property="og:description"]', () => {
    const meta = document.createElement('meta');
    meta.setAttribute('property', 'og:description');
    return meta;
  }, page.description);

  upsertMeta('meta[property="og:type"]', () => {
    const meta = document.createElement('meta');
    meta.setAttribute('property', 'og:type');
    return meta;
  }, 'website');

  upsertMeta('meta[property="og:url"]', () => {
    const meta = document.createElement('meta');
    meta.setAttribute('property', 'og:url');
    return meta;
  }, canonical);

  upsertLink('canonical', canonical);
}
