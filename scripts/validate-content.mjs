#!/usr/bin/env node
/**
 * Pre-build cross-record validation (field-level validation is done by the Zod
 * schemas in src/content.config.ts during `astro build`).
 * Fails the build on: slug/filename mismatch, duplicate or reserved slugs,
 * dangling related IDs, unknown or blocked icon assets, approved icons without
 * an asset, missing article cover images and internal links to unknown routes.
 */
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const warnings = [];

const manifest = JSON.parse(await readFile(path.join(ROOT, 'src/data/asset-manifest.json'), 'utf8'));
const appDir = path.join(ROOT, 'src/content/apps');
const apps = [];
for (const f of (await readdir(appDir)).filter((f) => f.endsWith('.json')).sort()) {
  try {
    apps.push({ file: f, data: JSON.parse(await readFile(path.join(appDir, f), 'utf8')) });
  } catch (e) {
    errors.push(`apps/${f}: invalid JSON (${e.message})`);
  }
}
const slugs = new Map();
for (const { file, data } of apps) {
  const expected = file.replace(/\.json$/, '');
  if (data.slug !== expected) errors.push(`apps/${file}: slug "${data.slug}" must match filename`);
  if (data.slug === 'category') errors.push(`apps/${file}: "category" is reserved`);
  if (slugs.has(data.slug)) errors.push(`apps/${file}: duplicate slug "${data.slug}" (also ${slugs.get(data.slug)})`);
  slugs.set(data.slug, file);
  if (data.iconAsset) {
    const a = manifest[data.iconAsset];
    if (!a) errors.push(`apps/${file}: iconAsset "${data.iconAsset}" not in asset manifest`);
    else if (a.blocked) errors.push(`apps/${file}: iconAsset "${data.iconAsset}" is blocked`);
    else if (data.iconApproved && a.needsReview) warnings.push(`apps/${file}: icon approved but asset group still flagged for review`);
  } else if (data.iconApproved) errors.push(`apps/${file}: iconApproved without iconAsset`);
}
for (const { file, data } of apps) {
  for (const rel of data.relatedAppIds ?? []) if (!slugs.has(rel)) errors.push(`apps/${file}: relatedAppIds "${rel}" does not exist`);
  if (data.status === 'published') {
    for (const rel of data.relatedAppIds ?? []) {
      const target = apps.find((a) => a.data.slug === rel);
      if (target && target.data.status !== 'published') warnings.push(`apps/${file}: related "${rel}" is not published and will be hidden`);
    }
  }
}
const nameCount = Map.groupBy(apps, (a) => a.data.name?.toLowerCase());
for (const [name, group] of nameCount) if (group.length > 1) errors.push(`Duplicate app name "${name}": ${group.map((g) => g.file).join(', ')}`);

// Blogs
const blogDir = path.join(ROOT, 'src/content/blogs');
const posts = (await readdir(blogDir)).filter((f) => f.endsWith('.md'));
const postIds = new Set(posts.map((f) => f.replace(/\.md$/, '')));
const knownStatic = new Set(['/', '/yono-games/', '/about/', '/contact/', '/blogs/', '/privacy-policy/', '/disclaimer/', '/terms-and-conditions/', '/editorial-policy/', '/search/']);
for (const f of posts) {
  const id = f.replace(/\.md$/, '');
  const src = await readFile(path.join(blogDir, f), 'utf8');
  const fm = src.split(/^---$/m)[1] ?? '';
  const list = (key) => (fm.match(new RegExp(`^${key}:\\s*\\[(.*)\\]`, 'm'))?.[1] ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  for (const r of list('relatedPosts')) if (!postIds.has(r)) errors.push(`blogs/${f}: relatedPosts "${r}" does not exist`);
  for (const r of list('relatedApps')) if (!slugs.has(r)) errors.push(`blogs/${f}: relatedApps "${r}" does not exist`);
  const isPublished = /^status:\s*published/m.test(fm);
  if (isPublished) {
    for (const [, slug] of src.matchAll(/\]\(\/yono-games\/([a-z0-9-]+)\/\)/g)) {
      const target = apps.find((x) => x.data.slug === slug);
      if (target && target.data.status !== 'published') errors.push(`blogs/${f}: published article links to unpublished profile /yono-games/${slug}/`);
    }
  }
  if (!existsSync(path.join(ROOT, `public/images/og/blog-${id}.png`))) errors.push(`blogs/${f}: missing cover public/images/og/blog-${id}.png (run node scripts/generate-images.mjs)`);
  if (!existsSync(path.join(ROOT, `src/assets/featured/blog-${id}.png`))) errors.push(`blogs/${f}: missing featured image src/assets/featured/blog-${id}.png`);
  for (const [, href] of src.matchAll(/\]\((\/[^)\s#?]*)[^)]*\)/g)) {
    const ok =
      knownStatic.has(href) ||
      (href.startsWith('/blogs/') && postIds.has(href.slice(7).replace(/\/$/, ''))) ||
      (href.startsWith('/yono-games/') && slugs.has(href.slice(12).replace(/\/$/, '')));
    if (!ok) errors.push(`blogs/${f}: internal link ${href} does not match a known route`);
    if (!href.endsWith('/')) errors.push(`blogs/${f}: internal link ${href} must end with "/"`);
  }
}

const by = (s) => apps.filter((a) => a.data.status === s).length;
console.log(`Content: ${apps.length} app records (published ${by('published')}, review ${by('review')}, draft ${by('draft')}); ${posts.length} articles.`);
for (const w of warnings) console.warn(`warn: ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`error: ${e}`);
  console.error(`Content validation failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log('Content validation passed.');
