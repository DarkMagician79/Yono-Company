#!/usr/bin/env node
/**
 * Publication readiness report. Exits 1 while any hard blocker remains.
 * Hard blockers are missing owner facts or an empty public directory;
 * manual items are things only a person with account access can verify.
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blockers = [];
const advisories = [];

const site = await readFile(path.join(ROOT, 'src/config/site.ts'), 'utf8');
const ownerBlock = site.slice(site.indexOf('export const OWNER'));
for (const [field, why] of [
  ['operatorName', 'Operator identity (About, Privacy, Terms, footer)'],
  ['contactEmail', 'Verified public contact e-mail (optional if the form is the only channel)'],
  ['commercialRelationships', 'Commercial relationships / network disclosure (About, profiles)'],
  ['governingJurisdiction', 'Governing law for the Terms'],
]) {
  const isNull = new RegExp(`${field}:\\s*null`).test(ownerBlock);
  if (isNull) (field === 'contactEmail' ? advisories : blockers).push(`OWNER.${field} is null — ${why}. Set in src/config/site.ts.`);
}

const appDir = path.join(ROOT, 'src/content/apps');
const apps = await Promise.all((await readdir(appDir)).filter((f) => f.endsWith('.json')).map(async (f) => JSON.parse(await readFile(path.join(appDir, f), 'utf8'))));
const published = apps.filter((a) => a.status === 'published');
if (published.length === 0) blockers.push(`No published application profiles (0 of ${apps.length}). The public directory will show an empty state.`);
const unapprovedIcons = published.filter((a) => a.iconAsset && !a.iconApproved).length;
if (unapprovedIcons) advisories.push(`${unapprovedIcons} published profile(s) show a monogram because icon rights are not approved.`);
const undisclosed = apps.filter((a) => a.networkRelationship === 'unknown').length;
advisories.push(`${undisclosed} app record(s) have an undisclosed network relationship (required before each is published).`);

const blogDir = path.join(ROOT, 'src/content/blogs');
const posts = await Promise.all((await readdir(blogDir)).filter((f) => f.endsWith('.md')).map(async (f) => ({ f, src: await readFile(path.join(blogDir, f), 'utf8') })));
const unpublished = posts.filter((p) => !/^status:\s*published/m.test(p.src));
if (unpublished.length) advisories.push(`${unpublished.length} of ${posts.length} article(s) await editorial review (set reviewedBy + status: published): ${unpublished.map((p) => p.f).join(', ')}.`);

const audit = JSON.parse(await readFile(path.join(ROOT, 'reports/asset-audit.json'), 'utf8'));
advisories.push(`Asset audit: ${audit.totals.collisionGroups} name collision group(s), ${audit.totals.blockedGroups} group(s) with blocked artwork — see reports/asset-duplicates.md.`);

const manual = [
  'Confirm the GPTBot training opt-out in robots.txt (src/pages/robots.txt.ts).',
  'Deploy to Netlify, enable form detection, and send a real test submission through /contact/; confirm spam filtering and notifications.',
  'Point Cloudflare DNS to Netlify (DNS-only/grey-cloud recommended to avoid double caching); verify https://www.yonocompany.com → https://yonocompany.com 301.',
  'Verify live response codes: 404 page returns 404; /about → /about/ redirect; OG images return 200.',
  'Run Lighthouse (mobile) against the deployed URL and record results.',
  'Validate JSON-LD in the Schema Markup Validator and Rich Results Test on the live site.',
  'Submit https://yonocompany.com/sitemap.xml in Google Search Console and Bing Webmaster Tools.',
  'Decide on analytics. To enable: set GA4_MEASUREMENT_ID in Netlify and add Google hosts to the CSP (see netlify.toml comment). The privacy policy and consent banner switch on automatically.',
  'Set GOOGLE_SITE_VERIFICATION and BING_SITE_VERIFICATION in Netlify (or verify via DNS) before submitting the sitemap.',
  'Decide on HSTS (not enabled; never preload without approval).',
];

console.log('\nYonoCompany launch check\n========================\n');
console.log(`Profiles: ${published.length} published / ${apps.length} records.  Articles: ${posts.length - unpublished.length} published / ${posts.length}.\n`);
console.log(`Hard blockers (${blockers.length}):`);
for (const b of blockers) console.log(`  ✗ ${b}`);
console.log(`\nAdvisories (${advisories.length}):`);
for (const a of advisories) console.log(`  ! ${a}`);
console.log(`\nManual verification after deployment (${manual.length}):`);
for (const m of manual) console.log(`  □ ${m}`);
console.log('');
process.exit(blockers.length ? 1 : 0);
