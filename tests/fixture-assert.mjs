#!/usr/bin/env node
/** Assertions on dist-fixture/ (built from fictional tests/fixtures content). Exercises published-content paths. */
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const D = 'dist-fixture';
const html = (p) => readFile(`${D}${p}index.html`, 'utf8');
const graphOf = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, j]) => JSON.parse(j)['@graph']);
const H = 'https://yonocompany.com';
let n = 0;
const ok = (msg) => console.log(`  ✓ ${msg} (${++n})`);

const p1 = await html('/yono-games/example-rummy-one/');
assert.match(p1, /<meta name="robots" content="index, follow/);
assert.match(p1, /<title>Example Rummy One – Application Information &amp; Features<\/title>/);
const g1 = graphOf(p1);
const app = g1.find((x) => x['@type'] === 'MobileApplication');
assert.ok(app, 'MobileApplication node');
assert.equal(app['@id'], `${H}/yono-games/example-rummy-one/#app`);
assert.equal(app.url, undefined, 'app must not claim the editorial URL as its product URL');
assert.equal(app.publisher.name, 'Fixture Publisher Ltd (fictional)');
assert.equal(app.identifier.value, 'com.example.fixture1');
assert.ok(!('aggregateRating' in app) && !('offers' in app));
assert.equal(g1.find((x) => x['@type'] === 'WebPage').mainEntity['@id'], app['@id']);
ok('published profile: indexable, MobileApplication schema with verified fields only');
assert.match(p1, /src="\/images\/apps\/rummy-91-/, 'approved icon rendered');
assert.match(p1, /href="#source-fixture-src"/, 'citations link to sources');
assert.match(p1, /Related profiles/);
ok('approved icon, citations and related profiles render');

const p2 = await html('/yono-games/example-rummy-two/');
assert.match(p2, /Does Example Rummy Two involve real money\?/);
assert.match(p2, /may be restricted or prohibited by law/);
assert.match(p2, /Conflicting information/);
const header2 = p2.slice(0, p2.indexOf('<h1'));
assert.doesNotMatch(header2, /src="\/images\/apps\//, 'absent icon: no image in header');
assert.match(header2, /app-icon monogram/, 'absent icon falls back to monogram');
ok('real-money notice, source conflicts and monogram fallback');

const p3 = await html('/yono-games/example-rummy-three/');
assert.equal(graphOf(p3).find((x) => /Application$/.test(x['@type']))['@type'], 'SoftwareApplication');
ok('non-mobile platform yields SoftwareApplication');

const cat = await html('/yono-games/category/rummy/');
assert.match(cat, /<meta name="robots" content="index, follow/, 'category with ≥3 profiles is indexable');
const list = graphOf(cat).find((x) => x['@type'] === 'ItemList');
assert.equal(list.numberOfItems, 3);
assert.deepEqual(list.itemListElement.map((i) => i.position), [1, 2, 3]);
ok('category page indexable at threshold with ordered ItemList');

const dir = await html('/yono-games/');
assert.equal((dir.match(/data-app-card/g) ?? []).length, 3);
assert.match(dir, /href="\/yono-games\/category\/rummy\/"/);
ok('directory lists published cards and links category');

const home = await html('/');
assert.match(home, /Recently checked/);
assert.match(home, /Example Rummy Three<\/a>/);
ok('home shows recently verified updates');

const post = await html('/blogs/what-are-yono-games/');
const bp = graphOf(post).find((x) => x['@type'] === 'BlogPosting');
assert.equal(bp.datePublished, '2026-11-29');
// Featured image (optimised JPEG) first, then the social card.
assert.ok(Array.isArray(bp.image) && bp.image.length === 2, 'BlogPosting.image lists featured image + card');
assert.match(bp.image[0], new RegExp(`^${H}/_astro/blog-what-are-yono-games\\.[\\w-]+\\.jpeg$`));
assert.equal(bp.image[1], `${H}/images/og/blog-what-are-yono-games.png`);
assert.match(post, /<meta property="article:published_time" content="2026-11-29">/);
assert.match(post, /Profiles mentioned/);
ok('published article: BlogPosting schema, article meta, related profiles');

const sitemap = await readFile(`${D}/sitemap.xml`, 'utf8');
for (const u of ['/yono-games/example-rummy-one/', '/yono-games/category/rummy/', '/blogs/what-are-yono-games/']) assert.ok(sitemap.includes(`<loc>${H}${u}</loc>`), u);
assert.match(sitemap, /<loc>https:\/\/yonocompany.com\/yono-games\/example-rummy-three\/<\/loc><lastmod>2026-11-23<\/lastmod>/);
assert.match(sitemap, /<loc>https:\/\/yonocompany.com\/yono-games\/<\/loc><lastmod>2026-11-23<\/lastmod>/);
ok('sitemap includes published URLs with truthful lastmod');

const llms = await readFile(`${D}/llms.txt`, 'utf8');
assert.match(llms, /## Application profiles/);
ok('llms.txt lists published profiles');
assert.match(home, /<meta name="google-site-verification" content="fixture-google-token">/);
assert.match(home, /<meta name="msvalidate.01" content="fixture-bing-token">/);
assert.match(home, /data-analytics data-ga-id="G-FIXTURE00" data-gtm-id="GTM-[A-Z0-9]+" data-host="yonocompany.com" hidden/, 'analytics config element present');
assert.doesNotMatch(home, /<script[^>]+googletagmanager/, 'Google scripts are injected by the bundled loader, not inline tags');
assert.doesNotMatch(home, /data-consent/, 'no consent banner (owner decision)');
const privacy = await html('/privacy-policy/');
assert.match(privacy, /Google Tag Manager and Google Analytics run on every page/);
assert.match(privacy, /data-analytics-optout/, 'privacy policy offers an opt-out');
ok('verification meta tags, analytics config and opt-out');
assert.match(p1, /<a class="btn btn-quiet btn-ref" href="https:\/\/referral\.example\.org\/\?code=FIXTURE01&amp;t=1795000000" rel="sponsored nofollow noopener noreferrer" target="_blank" data-referral/, 'published profile renders enabled referral link with exact URL');
assert.match(p1, /Referral relationship — YonoCompany may earn a commission/);
assert.doesNotMatch(graphOf(p1).map((x) => JSON.stringify(x)).join(''), /referral\.example\.org/, 'referral host not in JSON-LD');
assert.doesNotMatch(p2, /FIXTURE02/, 'disabled/conflicting referral never rendered');
assert.doesNotMatch(sitemap, /referral\.example\.org/);
ok('published referral link: exact URL, sponsored rel, disclosure; disabled link hidden; kept out of schema and sitemap');
console.log(`Fixture assertions passed (${n}).`);
