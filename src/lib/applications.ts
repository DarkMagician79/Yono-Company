import { getCollection, type CollectionEntry } from 'astro:content';
import manifestJson from '../data/asset-manifest.json';
import { CATEGORY_INDEX_MIN, INCLUDE_DRAFTS, REFERRAL_LINKS_ENABLED } from '../config/site';
import { CATEGORIES, type Category, type CategorySlug } from './categories';

export type AppEntry = CollectionEntry<'apps'>;
export type App = AppEntry['data'];
export type PostEntry = CollectionEntry<'blogs'>;

interface AssetVariant {
  size: number;
  src: string;
}
interface AssetRecord {
  slug: string;
  blocked: boolean;
  variants: AssetVariant[];
}
const manifest = manifestJson as Record<string, AssetRecord>;

/** Published content is always public. Draft/review content only in noindexed preview builds. */
export const isVisible = (status: 'draft' | 'review' | 'published'): boolean => status === 'published' || INCLUDE_DRAFTS;

const byName = (a: App, b: App) => a.name.localeCompare(b.name, 'en-IN', { numeric: true, sensitivity: 'base' });

let cache: App[] | undefined;

/** All records (any status), validated for cross-record integrity. */
async function allApps(): Promise<App[]> {
  if (cache) return cache;
  const entries = await getCollection('apps');
  const slugs = new Set<string>();
  for (const e of entries) {
    if (e.data.slug !== e.id) throw new Error(`apps/${e.id}.json: slug "${e.data.slug}" must equal filename`);
    if (slugs.has(e.data.slug)) throw new Error(`Duplicate app slug "${e.data.slug}"`);
    slugs.add(e.data.slug);
  }
  for (const e of entries) {
    for (const rel of e.data.relatedAppIds) {
      if (!slugs.has(rel)) throw new Error(`apps/${e.id}.json: relatedAppIds references unknown "${rel}"`);
    }
    if (e.data.iconAsset && !manifest[e.data.iconAsset]) throw new Error(`apps/${e.id}.json: unknown iconAsset "${e.data.iconAsset}"`);
    if (e.data.iconAsset && manifest[e.data.iconAsset]?.blocked) throw new Error(`apps/${e.id}.json: iconAsset "${e.data.iconAsset}" is blocked`);
  }
  cache = entries.map((e) => e.data).sort(byName);
  return cache;
}

export async function getVisibleApps(): Promise<App[]> {
  return (await allApps()).filter((a) => isVisible(a.status));
}

export async function getAppStatusCounts() {
  const all = await allApps();
  return {
    total: all.length,
    published: all.filter((a) => a.status === 'published').length,
    review: all.filter((a) => a.status === 'review').length,
    draft: all.filter((a) => a.status === 'draft').length,
  };
}

/** Verified categories; name-derived candidates are used only in preview builds. */
export function appCategories(app: App): CategorySlug[] {
  if (app.categories.length) return app.categories;
  return INCLUDE_DRAFTS ? app.candidateCategories : [];
}

export function appIcon(app: App): AssetVariant[] | null {
  if (!app.iconAsset) return null;
  if (!app.iconApproved && !INCLUDE_DRAFTS) return null;
  const rec = manifest[app.iconAsset];
  return rec && !rec.blocked && rec.variants.length ? rec.variants : null;
}

export const appPath = (app: Pick<App, 'slug'>) => `/yono-games/${app.slug}/`;
export const categoryPath = (c: Pick<Category, 'slug'>) => `/yono-games/category/${c.slug}/`;

export interface CategoryRoute {
  category: Category;
  apps: App[];
  indexable: boolean;
}

/** Categories that have at least one visible app. Thin categories are rendered but noindexed. */
export async function getCategoryRoutes(): Promise<CategoryRoute[]> {
  const apps = await getVisibleApps();
  return CATEGORIES.map((category) => {
    const members = apps.filter((a) => appCategories(a).includes(category.slug));
    return { category, apps: members, indexable: !INCLUDE_DRAFTS && members.length >= CATEGORY_INDEX_MIN };
  }).filter((r) => r.apps.length > 0);
}

export async function getRelatedApps(app: App): Promise<App[]> {
  const visible = await getVisibleApps();
  return app.relatedAppIds.map((id) => visible.find((a) => a.slug === id)).filter((a): a is App => Boolean(a));
}

export async function getVisiblePosts(): Promise<PostEntry[]> {
  const posts = await getCollection('blogs', (p) => isVisible(p.data.status));
  return posts.sort((a, b) => b.data.published.localeCompare(a.data.published) || a.data.title.localeCompare(b.data.title));
}

/** Guides shown first on the blog index and home page: the two that answer the site's core trust questions. */
export const PINNED_POSTS = ['yono-games-vs-yono-sbi', 'how-we-researched-84-yono-app-names'];
export function pinnedFirst(posts: PostEntry[]): PostEntry[] {
  const rank = (id: string) => (PINNED_POSTS.includes(id) ? PINNED_POSTS.indexOf(id) : PINNED_POSTS.length);
  return [...posts].sort((a, b) => rank(a.id) - rank(b.id));
}

export const postPath = (id: string) => `/blogs/${id}/`;

export const LABELS = {
  availability: { available: 'Available', unavailable: 'Not available', unknown: 'Not verified' },
  businessModel: {
    offline: 'Offline, no money involved',
    'free-to-play': 'Free-to-play',
    'real-money': 'Real-money gaming',
    mixed: 'Mixed (free and real-money)',
    unknown: 'Not verified',
  },
  networkRelationship: {
    none: 'No relationship with YonoCompany',
    commercial: 'Referral relationship — YonoCompany may earn a commission',
    'common-ownership': 'Shares ownership with YonoCompany’s operator',
    unknown: 'Not yet disclosed',
  },
} as const;

export function formatDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function formatDateShort(iso: string | null | undefined): string | null {
  if (!iso) return null;
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export function monogram(name: string): string {
  const words = name.replace(/[^A-Za-z0-9 ]/g, ' ').trim().split(/\s+/);
  const first = words[0] ?? '';
  if (words.length > 1) return (first[0]! + (words[1]?.[0] ?? '')).toUpperCase();
  const caps = first.match(/[A-Z0-9]/g);
  return (caps && caps.length >= 2 ? caps.slice(0, 2).join('') : first.slice(0, 2)).toUpperCase();
}

/** The referral link to render, or null. Only checked, conflict-free links pass. */
export function activeReferral(app: App): { url: string } | null {
  const r = app.referral;
  if (!REFERRAL_LINKS_ENABLED || !r || !r.enabled || !['match', 'owner-verified'].includes(r.check) || r.conflict) return null;
  return { url: r.url };
}


/**
 * Directory order: apps with an active (labelled) referral link first, then apps without one; A–Z within each group.
 * This ordering is commercial and is disclosed on the directory and in the editorial policy.
 */
export function referralFirst(apps: App[]): App[] {
  return [...apps].sort((a, b) => Number(!activeReferral(a)) - Number(!activeReferral(b)) || byName(a, b));
}
