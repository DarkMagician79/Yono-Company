#!/usr/bin/env node
/**
 * Post-build validation of dist/. Run after `astro build && pagefind`.
 * Checks every HTML page for: one <h1>, lang, title/description, absolute
 * canonical on the production host, robots meta, parseable JSON-LD with
 * @context, internal links and image sources that resolve, no inline
 * executable scripts (CSP), and no placeholder text on indexable pages.
 * Cross-checks sitemap.xml against noindex directives and canonicals.
 */
import { existsSync, statSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, process.env.DIST_DIR ?? 'dist');
const HOST = 'https://yonocompany.com';
const PREVIEW = process.env.INCLUDE_DRAFTS === 'true';
const errors = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const resolveTarget = (urlPath) => {
  const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  if (!clean) return true;
  const p = path.join(DIST, clean);
  if (existsSync(p) && statSync(p).isFile()) return true;
  return existsSync(path.join(p, 'index.html'));
};

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))?.slice(2).find((v) => v !== undefined);
const meta = (html, key, val) => {
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) if (attr(tag, key) === val) return attr(tag, 'content');
  return undefined;
};
const decode = (s) => s?.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

// Referral ledger from content (commercial links): used to enforce labelling and keep them out of identity signals.
const appDir = path.join(ROOT, process.env.CONTENT_FIXTURES === 'true' ? 'tests/fixtures/apps' : 'src/content/apps');
const referrals = [];
for (const f of (await readdir(appDir)).filter((x) => x.endsWith('.json'))) {
  const rec = JSON.parse(await readFile(path.join(appDir, f), 'utf8'));
  if (rec.referral) referrals.push({ slug: rec.slug, url: rec.referral.url, host: new URL(rec.referral.url).hostname, enabled: rec.referral.enabled && ['match', 'owner-verified'].includes(rec.referral.check) && !rec.referral.conflict });
}
const enabledUrls = new Set(referrals.filter((r) => r.enabled).map((r) => r.url));
const disabledUrls = referrals.filter((r) => !r.enabled).map((r) => r.url);
const referralHosts = [...new Set(referrals.map((r) => r.host))];
const amp = (u) => u.replace(/&/g, '&amp;');

const files = (await walk(DIST)).filter((f) => f.endsWith('.html') && !f.includes(`${path.sep}pagefind${path.sep}`));
const pages = [];
for (const file of files) {
  const rel = '/' + path.relative(DIST, file).split(path.sep).join('/');
  const route = rel.replace(/index\.html$/, '');
  const html = await readFile(file, 'utf8');
  const title = decode(html.match(/<title>([^<]*)<\/title>/i)?.[1]);
  const description = decode(meta(html, 'name', 'description'));
  const robots = meta(html, 'name', 'robots') ?? '';
  const canonical = [...html.matchAll(/<link\b[^>]*>/gi)].map(([t]) => t).find((t) => attr(t, 'rel') === 'canonical');
  const canonicalHref = canonical ? attr(canonical, 'href') : undefined;
  const noindex = /noindex/.test(robots);
  const h1s = (html.match(/<h1[\s>]/gi) ?? []).length;
  pages.push({ route, title, description, noindex, canonicalHref });

  if (!/<html[^>]*\slang="en-IN"/.test(html)) err(route, 'missing lang="en-IN"');
  if (!/<meta name="viewport"/.test(html)) err(route, 'missing viewport');
  if (h1s !== 1) err(route, `expected exactly one <h1>, found ${h1s}`);
  if (!title) err(route, 'missing <title>');
  if (!description) err(route, 'missing meta description');
  if (!robots) err(route, 'missing robots meta');
  if (PREVIEW && !noindex) err(route, 'preview build page is indexable');
  if (!canonicalHref?.startsWith(`${HOST}/`)) err(route, `canonical not absolute on ${HOST}: ${canonicalHref}`);
  if (!noindex && canonicalHref !== `${HOST}${route}`) err(route, `canonical ${canonicalHref} does not match URL ${HOST}${route}`);
  for (const key of ['og:title', 'og:description', 'og:url', 'og:image']) if (!meta(html, 'property', key)) err(route, `missing ${key}`);
  const ogImage = meta(html, 'property', 'og:image');
  if (ogImage && !resolveTarget(ogImage.replace(HOST, ''))) err(route, `og:image does not exist: ${ogImage}`);
  if (/<meta name="keywords"/i.test(html)) err(route, 'meta keywords must not be used');

  // JSON-LD
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!blocks.length) err(route, 'no JSON-LD');
  for (const [, json] of blocks) {
    try {
      const data = JSON.parse(json);
      if (data['@context'] !== 'https://schema.org') err(route, 'JSON-LD missing @context');
      const graph = data['@graph'] ?? [data];
      const ids = graph.map((n) => n['@id']).filter(Boolean);
      if (new Set(ids).size !== ids.length) err(route, 'duplicate @id in JSON-LD graph');
      for (const n of graph) {
        if (/^(AggregateRating|Review|Offer)$/.test(n['@type']) || n.aggregateRating || n.review || n.offers) err(route, 'JSON-LD contains rating/review/offer data');
        if (n['@type'] === 'BreadcrumbList') for (const it of n.itemListElement) if (!resolveTarget(new URL(it.item).pathname)) err(route, `breadcrumb target missing: ${it.item}`);
        if (n['@type'] === 'ItemList') for (const it of n.itemListElement) if (!resolveTarget(new URL(it.url).pathname)) err(route, `ItemList target missing: ${it.url}`);
      }
    } catch (e) {
      err(route, `invalid JSON-LD: ${e.message}`);
    }
  }

  // Inline executable scripts would violate the CSP in netlify.toml.
  for (const [tag, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const type = attr(tag, 'type');
    if (type === 'application/ld+json') continue;
    if (!attr(`<script ${tag}>`, 'src') && body.trim()) err(route, 'inline executable <script> (blocked by CSP)');
  }
  if (/\son[a-z]+="/i.test(html.replace(/<script[\s\S]*?<\/script>/gi, ''))) err(route, 'inline event handler attribute (blocked by CSP)');

  // Referral links: labelled, sponsored, never "Download", never disabled/conflicting, never identity signals.
  for (const [, tag, inner] of html.matchAll(/<a\s([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href = decode(attr(`<a ${tag}>`, 'href') ?? '');
    const isReferral = enabledUrls.has(href) || /[?&]code=/.test(href) || /\sdata-referral/.test(tag);
    if (!isReferral || !/^https?:/.test(href)) continue;
    if (!enabledUrls.has(href)) err(route, `unknown or disabled referral link ${href}`);
    const rel = new Set((attr(`<a ${tag}>`, 'rel') ?? '').split(/\s+/));
    for (const t of ['sponsored', 'nofollow', 'noopener', 'noreferrer']) if (!rel.has(t)) err(route, `referral link missing rel="${t}": ${href}`);
    if (!/\sdata-referral/.test(tag)) err(route, `referral link without data-referral marker: ${href}`);
    if (/download/i.test(inner.replace(/<[^>]+>/g, '')) || /download/i.test(attr(`<a ${tag}>`, 'aria-label') ?? '')) err(route, `referral link labelled as a download: ${href}`);
  }
  for (const u of disabledUrls) if (html.includes(amp(u)) || html.includes(u)) err(route, `disabled/conflicting referral URL rendered: ${u}`);
  const identity = [canonicalHref ?? '', meta(html, 'property', 'og:url') ?? '', ...blocks.map(([, j]) => j)].join(' ');
  for (const h of referralHosts) if (identity.includes(h)) err(route, `referral host ${h} appears in canonical/og:url/JSON-LD`);

  // Links and images
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)) {
    if (href.startsWith('/') && !href.startsWith('//')) {
      if (!resolveTarget(href)) err(route, `broken internal link ${href}`);
      if (href.startsWith('/contact/?')) err(route, `contact link uses a query string (creates duplicate URLs for crawlers; use #): ${href}`);
      const p = href.split(/[?#]/)[0];
      if (p && !p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) err(route, `internal link without trailing slash ${href}`);
    } else if (href.startsWith(HOST)) err(route, `internal link should be root-relative: ${href}`);
  }
  for (const [, src] of html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/gi)) if (src.startsWith('/') && !resolveTarget(src)) err(route, `missing image ${src}`);
  for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!attr(tag, 'width') || !attr(tag, 'height')) err(route, 'img without width/height');
    if (!/\salt(\s|=|\/?>)/i.test(tag)) err(route, 'img without alt'); // bare alt is equivalent to alt=""
  }
  if (!noindex && /lorem ipsum|\bTODO\b|placeholder text|\bTBD\b/i.test(html.replace(/placeholder="[^"]*"/g, ''))) err(route, 'placeholder text on indexable page');
}

// Uniqueness of titles/descriptions among indexable pages
const indexable = pages.filter((p) => !p.noindex);
for (const key of ['title', 'description']) {
  for (const [v, group] of Map.groupBy(indexable, (p) => p[key])) if (group.length > 1) errors.push(`duplicate ${key} "${v}" on ${group.map((g) => g.route).join(', ')}`);
}

// Sitemap
const sitemapPath = path.join(DIST, 'sitemap.xml');
if (!existsSync(sitemapPath)) errors.push('dist/sitemap.xml missing');
else {
  const locs = [...(await readFile(sitemapPath, 'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (new Set(locs).size !== locs.length) errors.push('sitemap has duplicate URLs');
  for (const loc of locs) {
    const page = pages.find((p) => `${HOST}${p.route}` === loc);
    if (!page) errors.push(`sitemap URL has no page: ${loc}`);
    else if (page.noindex) errors.push(`sitemap contains noindex page: ${loc}`);
  }
  for (const p of indexable) if (!locs.includes(`${HOST}${p.route}`)) errors.push(`indexable page missing from sitemap: ${p.route}`);
  if (PREVIEW && locs.length) errors.push('preview sitemap must be empty');
}

for (const f of ['sitemap.xml', 'llms.txt', 'robots.txt']) {
  const fp = path.join(DIST, f);
  if (!existsSync(fp)) continue;
  const txt = await readFile(fp, 'utf8');
  for (const h of referralHosts) if (txt.includes(h)) errors.push(`referral host ${h} appears in ${f}`);
}
console.log(`Referral links: ${enabledUrls.size} enabled, ${disabledUrls.length} disabled (checked on every page).`);

for (const f of ['robots.txt', '404.html', 'favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'images/brand/logo.png', 'llms.txt']) {
  if (!existsSync(path.join(DIST, f))) errors.push(`dist/${f} missing`);
}
if (!existsSync(path.join(DIST, 'pagefind', 'pagefind-ui.js'))) errors.push('Pagefind index missing (run pagefind --site dist)');
const robots = existsSync(path.join(DIST, 'robots.txt')) ? await readFile(path.join(DIST, 'robots.txt'), 'utf8') : '';
if (!PREVIEW && !robots.includes(`Sitemap: ${HOST}/sitemap.xml`)) errors.push('robots.txt does not reference sitemap.xml');
if (PREVIEW && !/Disallow: \/\s*$/m.test(robots)) errors.push('preview robots.txt must disallow all');

console.log(`Build validation: ${pages.length} HTML pages (${indexable.length} indexable), mode=${PREVIEW ? 'preview' : 'production'}.`);
if (errors.length) {
  for (const e of errors) console.error(`error: ${e}`);
  console.error(`Build validation failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log('Build validation passed.');
