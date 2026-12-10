/**
 * JSON-LD generators. Every node uses stable @ids derived from canonical URLs.
 * Only verified, visible facts are emitted; unknown values are omitted rather
 * than guessed. No ratings, reviews, offers or prices are ever generated.
 */
import { SITE } from '../config/site';
import { absoluteUrl } from './seo';
import type { App, PostEntry } from './applications';
import { appPath, postPath } from './applications';
import { categoryBySlug } from './categories';

type Node = Record<string, unknown>;

export const ids = {
  organization: `${SITE.url}/#organization`,
  website: `${SITE.url}/#website`,
  webpage: (path: string) => `${absoluteUrl(path)}#webpage`,
  breadcrumb: (path: string) => `${absoluteUrl(path)}#breadcrumb`,
  app: (path: string) => `${absoluteUrl(path)}#app`,
  article: (path: string) => `${absoluteUrl(path)}#article`,
  itemList: (path: string) => `${absoluteUrl(path)}#itemlist`,
};

export function organization(): Node {
  return {
    '@type': 'Organization',
    '@id': ids.organization,
    name: SITE.name,
    alternateName: SITE.alternateName,
    url: `${SITE.url}/`,
    logo: { '@type': 'ImageObject', url: absoluteUrl(SITE.logo), width: 512, height: 512 },
    sameAs: [SITE.telegram],
  };
}

export function website(): Node {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: `${SITE.url}/`,
    name: SITE.name,
    alternateName: SITE.alternateName,
    inLanguage: SITE.locale,
    publisher: { '@id': ids.organization },
  };
}

export interface WebPageInput {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'Blog';
  breadcrumb?: boolean;
  mainEntityId?: string;
  dateModified?: string | null;
  primaryImage?: string;
}

export function webPage(p: WebPageInput): Node {
  return {
    '@type': p.type ?? 'WebPage',
    '@id': ids.webpage(p.path),
    url: absoluteUrl(p.path),
    name: p.name,
    description: p.description,
    inLanguage: SITE.locale,
    isPartOf: { '@id': ids.website },
    publisher: { '@id': ids.organization },
    ...(p.breadcrumb ? { breadcrumb: { '@id': ids.breadcrumb(p.path) } } : {}),
    ...(p.mainEntityId ? { mainEntity: { '@id': p.mainEntityId } } : {}),
    ...(p.dateModified ? { dateModified: p.dateModified } : {}),
    ...(p.primaryImage ? { primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(p.primaryImage) } } : {}),
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbList(pagePath: string, crumbs: Crumb[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': ids.breadcrumb(pagePath),
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
  };
}

export function itemList(pagePath: string, items: { name: string; path: string }[]): Node {
  return {
    '@type': 'ItemList',
    '@id': ids.itemList(pagePath),
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: absoluteUrl(it.path) })),
  };
}

/**
 * Describes the application itself (not this editorial page). The page URL is
 * used only as the node's @id anchor; `url` is omitted because we do not know
 * — and must not imply — the developer's official product URL.
 */
export function application(app: App, description: string, iconSrc: string | null): Node {
  const path = appPath(app);
  const mobile = app.operatingSystems.some((os) => os === 'Android' || os === 'iOS');
  const category = app.categories.map((c) => categoryBySlug(c)?.short).filter(Boolean);
  return {
    '@type': mobile ? 'MobileApplication' : 'SoftwareApplication',
    '@id': ids.app(path),
    name: app.name,
    ...(app.aliases.length ? { alternateName: app.aliases } : {}),
    description,
    applicationCategory: 'GameApplication',
    ...(category.length ? { genre: category } : {}),
    ...(app.operatingSystems.length ? { operatingSystem: app.operatingSystems.join(', ') } : {}),
    ...(app.version ? { softwareVersion: app.version } : {}),
    ...(app.releaseDate ? { datePublished: app.releaseDate } : {}),
    ...(app.publisher ? { publisher: { '@type': 'Organization', name: app.publisher.name, ...(app.publisher.url ? { url: app.publisher.url } : {}) } } : {}),
    ...(iconSrc ? { image: absoluteUrl(iconSrc) } : {}),
    ...(app.screenshots.length ? { screenshot: app.screenshots.map((s) => absoluteUrl(s.src)) } : {}),
    ...(app.packageName ? { identifier: { '@type': 'PropertyValue', propertyID: 'Android application ID', value: app.packageName } } : {}),
    subjectOf: { '@id': ids.webpage(path) },
  };
}

export function blogPosting(post: PostEntry, image: string | string[]): Node {
  const path = postPath(post.id);
  return {
    '@type': 'BlogPosting',
    '@id': ids.article(path),
    headline: post.data.title,
    description: post.data.description,
    image: Array.isArray(image) ? image.map(absoluteUrl) : absoluteUrl(image),
    datePublished: post.data.published,
    dateModified: post.data.modified,
    inLanguage: SITE.locale,
    author: { '@type': 'Organization', name: post.data.author, url: absoluteUrl('/about/'), parentOrganization: { '@id': ids.organization } },
    publisher: { '@id': ids.organization },
    mainEntityOfPage: { '@id': ids.webpage(path) },
    isPartOf: { '@id': ids.website },
    ...(post.data.sources.length ? { citation: post.data.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })) } : {}),
  };
}

export function graph(nodes: Node[]): Node {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

/** Serialises JSON-LD safely for embedding in a <script> element. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}
