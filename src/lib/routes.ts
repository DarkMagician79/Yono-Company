/**
 * Registry of public, indexable canonical URLs. Single source for sitemap.xml and llms.txt.
 * Excludes noindex routes (search, thanks, 404, drafts, thin categories) by construction.
 */
import { INCLUDE_DRAFTS, SITE } from '../config/site';
import { appPath, categoryPath, getCategoryRoutes, getVisibleApps, getVisiblePosts, postPath } from './applications';

export interface IndexableRoute {
  path: string;
  title: string;
  lastmod?: string;
  section: 'core' | 'policy' | 'app' | 'category' | 'blog';
}

export async function getIndexableRoutes(): Promise<IndexableRoute[]> {
  if (INCLUDE_DRAFTS) return [];
  const apps = (await getVisibleApps()).filter((a) => a.status === 'published');
  const posts = (await getVisiblePosts()).filter((p) => p.data.status === 'published');
  const cats = (await getCategoryRoutes()).filter((c) => c.indexable);
  const latest = (dates: (string | null | undefined)[]) => dates.filter((d): d is string => Boolean(d)).sort().at(-1);

  return [
    { path: '/', title: 'Home', section: 'core', lastmod: latest([...apps.map((a) => a.dateModified), ...posts.map((p) => p.data.modified)]) },
    { path: '/yono-games/', title: 'Yono Games Directory', section: 'core', lastmod: latest(apps.map((a) => a.dateModified)) },
    { path: '/about/', title: 'About YonoCompany', section: 'core', lastmod: SITE.pagesRevised },
    { path: '/contact/', title: 'Contact YonoCompany', section: 'core' },
    { path: '/blogs/', title: 'Yono Games guides', section: 'core', lastmod: latest(posts.map((p) => p.data.modified)) },
    { path: '/editorial-policy/', title: 'Editorial Policy', section: 'policy', lastmod: SITE.pagesRevised },
    { path: '/privacy-policy/', title: 'Privacy Policy', section: 'policy', lastmod: SITE.pagesRevised },
    { path: '/disclaimer/', title: 'Disclaimer', section: 'policy', lastmod: SITE.pagesRevised },
    { path: '/terms-and-conditions/', title: 'Terms and Conditions', section: 'policy', lastmod: SITE.pagesRevised },
    ...cats.map((c) => ({ path: categoryPath(c.category), title: c.category.name, section: 'category' as const, lastmod: latest(c.apps.map((a) => a.dateModified)) })),
    ...apps.map((a) => ({ path: appPath(a), title: a.name, section: 'app' as const, lastmod: a.dateModified ?? undefined })),
    ...posts.map((p) => ({ path: postPath(p.id), title: p.data.title, section: 'blog' as const, lastmod: p.data.modified })),
  ];
}
