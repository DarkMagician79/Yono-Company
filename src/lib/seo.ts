import { INCLUDE_DRAFTS, SITE } from '../config/site';

export interface PageSeo {
  title: string;
  description: string;
  /** Root-relative path with trailing slash, e.g. "/about/". */
  path: string;
  noindex?: boolean;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogImageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

export interface ResolvedSeo extends Required<Omit<PageSeo, 'publishedTime' | 'modifiedTime'>> {
  canonical: string;
  ogImageUrl: string;
  robots: string;
  publishedTime?: string;
  modifiedTime?: string;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE.url).href;
}

/** Normalises a root-relative page path to the site's trailing-slash convention. */
export function normalisePath(path: string): string {
  if (!path.startsWith('/')) throw new Error(`SEO path must be root-relative: ${path}`);
  if (/\.[a-z0-9]+$/i.test(path)) return path; // files like /404.html
  return path.endsWith('/') ? path : `${path}/`;
}

export function resolveSeo(input: PageSeo): ResolvedSeo {
  const path = normalisePath(input.path);
  const noindex = INCLUDE_DRAFTS || Boolean(input.noindex);
  const ogImage = input.ogImage ?? SITE.defaultOgImage;
  if (!input.title.trim() || !input.description.trim()) throw new Error(`Missing title/description for ${path}`);
  return {
    title: input.title.trim(),
    description: input.description.trim(),
    path,
    noindex,
    ogType: input.ogType ?? 'website',
    ogImage,
    ogImageAlt: input.ogImageAlt ?? 'YonoCompany — Yono Games information and application directory',
    canonical: absoluteUrl(path),
    ogImageUrl: absoluteUrl(ogImage),
    robots: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    publishedTime: input.publishedTime,
    modifiedTime: input.modifiedTime,
  };
}

/** Truncates at a word boundary for derived descriptions (guideline, not a hard rule). */
export function clip(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}
