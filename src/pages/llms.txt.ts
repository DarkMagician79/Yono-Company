import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { absoluteUrl } from '../lib/seo';
import { getIndexableRoutes, type IndexableRoute } from '../lib/routes';

/** Experimental llms.txt summary of public pages. Contains only indexable, published URLs. */
export const GET: APIRoute = async () => {
  const routes = await getIndexableRoutes();
  const section = (name: string, kind: IndexableRoute['section']) => {
    const items = routes.filter((r) => r.section === kind);
    return items.length ? [`## ${name}`, '', ...items.map((r) => `- [${r.title}](${absoluteUrl(r.path)})`), ''] : [];
  };
  const body = [
    `# ${SITE.name}`,
    '',
    '> Editorial directory of gaming applications using the Yono name and related names. Not affiliated with YONO SBI, the State Bank of India, or any bank. Contains labelled referral links to some listed apps (YonoCompany may earn a commission); these are not official sites or proof of ownership. No downloads, deposits or gameplay. Every published fact cites a source.',
    '',
    ...section('Main pages', 'core'),
    ...section('Application profiles', 'app'),
    ...section('Categories', 'category'),
    ...section('Guides', 'blog'),
    ...section('Policies', 'policy'),
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
