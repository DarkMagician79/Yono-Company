#!/usr/bin/env node
/**
 * IndexNow submission (Bing, Yandex, Seznam, Naver… share submissions via api.indexnow.org).
 *
 * Submits only URLs whose built HTML changed since the last successful run, so a redeploy
 * does not resubmit all pages. The first run submits every URL in dist/sitemap.xml.
 *
 *   node scripts/indexnow.mjs            # changed URLs only
 *   node scripts/indexnow.mjs --all      # every URL in the sitemap
 *   node scripts/indexnow.mjs --dry-run  # show what would be sent
 *
 * Requires the key file public/<KEY>.txt to be live at https://yonocompany.com/<KEY>.txt first.
 * State (page hashes) is kept in .indexnow-state.json next to package.json (git-ignored).
 */
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KEY = '2c4d64724e3e4c0586f9a7f75a3635d5';
const HOST = 'yonocompany.com';
const ORIGIN = `https://${HOST}`;
const ENDPOINT = 'https://api.indexnow.org/IndexNow';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, process.env.DIST_DIR || 'dist');
const STATE = path.join(ROOT, '.indexnow-state.json');
const all = process.argv.includes('--all');
const dry = process.argv.includes('--dry-run');

const sitemap = await readFile(path.join(DIST, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(ORIGIN));
if (!urls.length) throw new Error('No URLs found in dist/sitemap.xml');

// Hash each page's built HTML (the file a URL is served from).
const fileFor = (u) => {
  const p = new URL(u).pathname;
  return path.join(DIST, p.endsWith('/') ? `${p}index.html` : p);
};
const hashes = {};
for (const u of urls) {
  const f = fileFor(u);
  hashes[u] = existsSync(f) ? createHash('sha256').update(await readFile(f)).digest('hex').slice(0, 16) : 'missing';
}

const previous = existsSync(STATE) ? JSON.parse(await readFile(STATE, 'utf8')) : {};
const changed = all ? urls : urls.filter((u) => previous[u] !== hashes[u]);
console.log(`IndexNow: ${urls.length} URLs in sitemap, ${changed.length} to submit${all ? ' (--all)' : ''}.`);
if (!changed.length) process.exit(0);
if (dry) {
  changed.forEach((u) => console.log(`  ${u}`));
  process.exit(0);
}

// The key file must be reachable before engines accept the submission.
const keyUrl = `${ORIGIN}/${KEY}.txt`;
const keyRes = await fetch(keyUrl, { redirect: 'manual' });
const keyBody = keyRes.ok ? (await keyRes.text()).trim() : '';
if (keyBody !== KEY) {
  console.error(`IndexNow: key file ${keyUrl} is not live (HTTP ${keyRes.status}). Deploy first, then rerun.`);
  process.exit(1);
}

// Up to 10,000 URLs per request.
for (let i = 0; i < changed.length; i += 10000) {
  const urlList = changed.slice(i, i + 10000);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: keyUrl, urlList }),
  });
  // 200 = accepted, 202 = accepted (key validation pending). Anything else is an error.
  const text = await res.text().catch(() => '');
  console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URLs${text ? ` — ${text.slice(0, 200)}` : ''}`);
  if (res.status !== 200 && res.status !== 202) process.exit(1);
}

await writeFile(STATE, JSON.stringify({ ...previous, ...Object.fromEntries(changed.map((u) => [u, hashes[u]])) }, null, 2));
console.log('IndexNow: submitted; state saved.');
