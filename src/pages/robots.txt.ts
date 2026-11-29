import type { APIRoute } from 'astro';
import { INCLUDE_DRAFTS, SITE } from '../config/site';

/**
 * Search crawlers (Googlebot, Bingbot, OAI-SearchBot) are allowed; GPTBot (model training)
 * stays blocked until the site operator changes this preference. /search/ is NOT
 * disallowed so crawlers can see its noindex directive.
 */
export const GET: APIRoute = () => {
  const body = INCLUDE_DRAFTS
    ? '# Staging preview — not for indexing\nUser-agent: *\nDisallow: /\n'
    : [
        'User-agent: *',
        'Allow: /',
        '',
        'User-agent: Googlebot',
        'Allow: /',
        '',
        'User-agent: Bingbot',
        'Allow: /',
        '',
        'User-agent: OAI-SearchBot',
        'Allow: /',
        '',
        'User-agent: GPTBot',
        'Disallow: /',
        '',
        `Sitemap: ${SITE.url}/sitemap.xml`,
        '',
      ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
