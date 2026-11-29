#!/usr/bin/env node
/**
 * Asset audit + optimisation pipeline.
 *
 * - Enumerates every file in icons/ (the owner's originals — never modified).
 * - Records format, dimensions, alpha, byte size, SHA-256 and a 64-bit dHash.
 * - Groups files by normalised slug to expose naming collisions
 *   (e.g. "Rush Gala.png" vs "Rush-Gala.png"), and by perceptual hash to
 *   expose visually near-identical artwork under different names.
 * - Writes optimised WebP copies (64/128/256px, never upscaled, alpha kept)
 *   to public/images/apps/ using lowercase hyphenated slugs.
 * - Emits reports/asset-audit.json, reports/asset-duplicates.md and
 *   src/data/asset-manifest.json (consumed by the site at build time).
 *
 * Slug collisions are never resolved silently: a group gets one "primary"
 * file chosen by a deterministic rule (largest pixel area, then lossless
 * format, then filename), all other members are listed as alternates, and the
 * group is flagged for human review in the duplicate report.
 *
 * Usage: node scripts/audit-assets.mjs [--no-write-images]
 */
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ICON_DIR = path.join(ROOT, 'icons');
const OUT_IMG_DIR = path.join(ROOT, 'public', 'images', 'apps');
const REPORT_DIR = path.join(ROOT, 'reports');
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'asset-manifest.json');
const ALIASES_PATH = path.join(ROOT, 'scripts', 'asset-aliases.json');

const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif', '.svg']);
const VARIANT_SIZES = [64, 128, 256];
const NEAR_DUP_THRESHOLD = 6; // Hamming distance on 64-bit dHash
const writeImages = !process.argv.includes('--no-write-images');

export function slugify(name) {
  return name
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const compactKey = (slug) => slug.replace(/-/g, '');

async function dHash(buffer) {
  // 9x8 greyscale, alpha flattened on white so transparent icons compare fairly.
  const { data } = await sharp(buffer)
    .flatten({ background: '#ffffff' })
    .greyscale()
    .resize(9, 8, { fit: 'fill' })
    .raw()
    .toBuffer({ resolveWithObject: true });
  let bits = '';
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      bits += data[y * 9 + x] > data[y * 9 + x + 1] ? '1' : '0';
    }
  }
  return BigInt('0b' + bits).toString(16).padStart(16, '0');
}

function hamming(a, b) {
  let x = BigInt('0x' + a) ^ BigInt('0x' + b);
  let n = 0;
  while (x) {
    n += Number(x & 1n);
    x >>= 1n;
  }
  return n;
}

const LOSSLESS_RANK = { png: 0, webp: 1, gif: 2, jpeg: 3, jpg: 3 };

/** Primary rule: square, then largest pixel area, then lossless format, then files whose own name matches. */
function pickPrimary(members) {
  return [...members].sort(
    (a, b) =>
      Number(b.square) - Number(a.square) || // square artwork first: no cropping needed
      b.width * b.height - a.width * a.height ||
      (LOSSLESS_RANK[a.format] ?? 9) - (LOSSLESS_RANK[b.format] ?? 9) ||
      Number(Boolean(a.aliasApplied)) - Number(Boolean(b.aliasApplied)) || // prefer files whose own name matches
      a.file.localeCompare(b.file),
  )[0];
}

async function loadAliases() {
  try {
    const raw = JSON.parse(await readFile(ALIASES_PATH, 'utf8'));
    return raw.aliases ?? {};
  } catch (err) {
    if (err.code === 'ENOENT') return {};
    throw err;
  }
}

async function main() {
  const aliases = await loadAliases();
  const entries = (await readdir(ICON_DIR, { withFileTypes: true })).filter((e) => e.isFile());
  const files = [];
  const skipped = [];

  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const ext = path.extname(entry.name).toLowerCase();
    if (!IMAGE_EXT.has(ext)) {
      skipped.push({ file: entry.name, reason: 'not an image extension' });
      continue;
    }
    const abs = path.join(ICON_DIR, entry.name);
    const buffer = await readFile(abs);
    let meta;
    try {
      meta = await sharp(buffer).metadata();
    } catch (err) {
      skipped.push({ file: entry.name, reason: `unreadable: ${err.message}` });
      continue;
    }
    const base = path.basename(entry.name, path.extname(entry.name));
    const naturalSlug = slugify(base);
    const alias = aliases[entry.name];
    files.push({
      file: entry.name,
      extension: ext.slice(1),
      format: meta.format,
      extensionMatchesFormat:
        meta.format === ext.slice(1) || (meta.format === 'jpeg' && (ext === '.jpg' || ext === '.jpeg')),
      width: meta.width,
      height: meta.height,
      square: meta.width === meta.height,
      hasAlpha: Boolean(meta.hasAlpha),
      bytes: buffer.length,
      sha256: createHash('sha256').update(buffer).digest('hex'),
      dhash: await dHash(buffer),
      naturalSlug,
      slug: alias?.slug ?? naturalSlug,
      aliasApplied: alias?.slug ? { slug: alias.slug, reason: alias.reason } : null,
      identityNote: alias?.identityNote ?? null,
      blocked: Boolean(alias?.blocked),
    });
  }

  // --- Exact duplicates (byte identical) ---
  const bySha = Map.groupBy(files, (f) => f.sha256);
  const exactDuplicates = [...bySha.values()].filter((g) => g.length > 1).map((g) => g.map((f) => f.file));

  // --- Slug collisions (same normalised name, ignoring hyphens/spaces) ---
  const byKey = Map.groupBy(files, (f) => compactKey(f.slug));
  const groups = [];
  for (const members of byKey.values()) {
    // Blocked artwork can never be the primary; if every member is blocked the group has no usable icon.
    const usable = members.filter((m) => !m.blocked);
    const primary = pickPrimary(usable.length ? usable : members);
    const slug = primary.slug.includes('-') ? primary.slug : members.find((m) => m.slug.includes('-'))?.slug ?? primary.slug;
    groups.push({
      slug,
      primary: primary.file,
      alternates: members.filter((m) => m !== primary).map((m) => m.file),
      collision: members.length > 1,
      blocked: usable.length === 0,
      notes: members.filter((m) => m.identityNote).map((m) => `${m.file}: ${m.identityNote}`),
    });
  }
  groups.sort((a, b) => a.slug.localeCompare(b.slug));

  // --- Perceptual near-duplicates across different groups ---
  const nearDuplicates = [];
  for (let i = 0; i < files.length; i++) {
    for (let j = i + 1; j < files.length; j++) {
      const d = hamming(files[i].dhash, files[j].dhash);
      if (d <= NEAR_DUP_THRESHOLD) {
        nearDuplicates.push({
          a: files[i].file,
          b: files[j].file,
          distance: d,
          sameGroup: compactKey(files[i].slug) === compactKey(files[j].slug),
        });
      }
    }
  }
  nearDuplicates.sort((x, y) => x.distance - y.distance || x.a.localeCompare(y.a));

  // --- Quality flags ---
  const flags = [];
  for (const f of files) {
    if (!f.extensionMatchesFormat) flags.push({ file: f.file, issue: `extension .${f.extension} but content is ${f.format}` });
    if (!f.square) flags.push({ file: f.file, issue: `not square (${f.width}x${f.height})` });
    if (Math.min(f.width, f.height) < 128) flags.push({ file: f.file, issue: `low resolution (${f.width}x${f.height})` });
    if (f.naturalSlug !== f.file.replace(/\.[^.]+$/, '') ) {
      // Informational only: original filenames contain spaces/capitals.
    }
    if (/^[a-z0-9]{16,}$/.test(path.basename(f.file, path.extname(f.file)))) {
      flags.push({ file: f.file, issue: 'random/opaque filename — application identity cannot be derived from the name' });
    }
  }

  // --- Optimised variants ---
  const manifest = {};
  if (writeImages) await mkdir(OUT_IMG_DIR, { recursive: true });
  for (const g of groups) {
    const src = files.find((f) => f.file === g.primary);
    if (g.blocked) {
      manifest[g.slug] = {
        slug: g.slug,
        source: null,
        alternates: [g.primary, ...g.alternates].map((a) => `icons/${a}`),
        blocked: true,
        variants: [],
        identityNote: g.notes.join(' ') || null,
        needsReview: true,
      };
      continue;
    }
    const maxSide = Math.min(src.width, src.height);
    const sizes = VARIANT_SIZES.filter((s) => s <= maxSide);
    if (sizes.length === 0) sizes.push(maxSide); // tiny original: one variant at native size, never upscaled
    const variants = [];
    for (const size of sizes) {
      const rel = `/images/apps/${g.slug}-${size}.webp`;
      if (writeImages) {
        await sharp(path.join(ICON_DIR, src.file))
          .resize(size, size, { fit: 'cover', position: 'centre', withoutEnlargement: true })
          .webp({ quality: 82, alphaQuality: 90, effort: 6 })
          .toFile(path.join(ROOT, 'public', rel));
      }
      variants.push({ size, src: rel });
    }
    manifest[g.slug] = {
      slug: g.slug,
      source: `icons/${src.file}`,
      alternates: g.alternates.map((a) => `icons/${a}`),
      sourceWidth: src.width,
      sourceHeight: src.height,
      hasAlpha: src.hasAlpha,
      blocked: false,
      variants,
      identityNote: g.notes.join(' ') || null,
      // Notes recording an owner verification or a resolved question do not need further review.
      needsReview: g.collision || g.notes.some((n) => !/Owner-verified|Owner confirmed|Resolved/.test(n)),
    };
  }

  const report = {
    generatedAt: new Date().toISOString(),
    sourceDirectory: 'icons/',
    totals: {
      files: entries.length,
      images: files.length,
      skipped: skipped.length,
      uniqueSha256: bySha.size,
      slugGroups: groups.length,
      collisionGroups: groups.filter((g) => g.collision).length,
      blockedGroups: groups.filter((g) => g.blocked).length,
      nearDuplicatePairs: nearDuplicates.length,
      byFormat: Object.fromEntries([...Map.groupBy(files, (f) => f.format)].map(([k, v]) => [k, v.length])),
    },
    files,
    skipped,
    exactDuplicates,
    groups,
    nearDuplicates,
    flags,
  };

  await mkdir(REPORT_DIR, { recursive: true });
  await mkdir(path.dirname(MANIFEST_PATH), { recursive: true });
  await writeFile(path.join(REPORT_DIR, 'asset-audit.json'), JSON.stringify(report, null, 2) + '\n');
  await writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
  await writeFile(path.join(REPORT_DIR, 'asset-duplicates.md'), renderMarkdown(report));

  console.log(
    `Audited ${files.length} images → ${groups.length} slug groups, ` +
      `${report.totals.collisionGroups} collisions, ${exactDuplicates.length} byte-identical sets, ` +
      `${nearDuplicates.length} near-duplicate pairs, ${flags.length} flags.`,
  );
}

function renderMarkdown(r) {
  const lines = [
    '# Icon asset audit — duplicates and review items',
    '',
    `Generated ${r.generatedAt} by \`scripts/audit-assets.mjs\`. Source of truth: \`icons/\` (originals untouched).`,
    '',
    `- Image files: **${r.totals.images}** (${Object.entries(r.totals.byFormat).map(([k, v]) => `${k}: ${v}`).join(', ')})`,
    `- Distinct slug groups after name normalisation: **${r.totals.slugGroups}**`,
    `- Groups with naming collisions: **${r.totals.collisionGroups}**`,
    `- Byte-identical sets: **${r.exactDuplicates.length}**`,
    `- Visually near-identical pairs (dHash distance ≤ ${NEAR_DUP_THRESHOLD}): **${r.nearDuplicates.length}**`,
    '',
    'File counts are not application counts. Shared or similar artwork does not establish shared ownership or identity.',
    '',
    '## Slug collisions (same name, different files)',
    '',
    '| Slug | Primary (used for variants) | Alternates kept in icons/ |',
    '|---|---|---|',
    ...r.groups.filter((g) => g.collision).map((g) => `| \`${g.slug}\` | ${g.primary} | ${g.alternates.join(', ')} |`),
    '',
    '## Byte-identical files',
    '',
    ...(r.exactDuplicates.length ? r.exactDuplicates.map((s) => `- ${s.join(' = ')}`) : ['None.']),
    '',
    '## Visually near-identical artwork',
    '',
    'Distance 0–2 often means the same artwork, but dHash cannot read wordmarks: Jaiho Arcade and Jaiho Win score 0 yet show different words. 3–6 usually means a shared template',
    '(same frame and colour scheme, different wordmark). Visual review is required either way.',
    '',
    '| File A | File B | dHash distance | Interpretation | Same name group? |',
    '|---|---|---|---|---|',
    ...r.nearDuplicates.map(
      (n) =>
        `| ${n.a} | ${n.b} | ${n.distance} | ${n.distance <= 2 ? 'same or near-same image — check wordmark' : 'similar template'} | ${n.sameGroup ? 'yes' : n.distance <= 2 ? '**no — review identity**' : 'no'} |`,
    ),
    '',
    '## Human review notes (scripts/asset-aliases.json)',
    '',
    ...r.files
      .filter((f) => f.aliasApplied || f.identityNote || f.blocked)
      .map(
        (f) =>
          `- **${f.file}**` +
          (f.aliasApplied ? ` → filed under \`${f.aliasApplied.slug}\`: ${f.aliasApplied.reason}` : '') +
          (f.identityNote ? ` ${f.identityNote}` : '') +
          (f.blocked ? ' **Blocked from display.**' : ''),
      ),
    '',
    '## Groups with no displayable artwork',
    '',
    ...(r.groups.some((g) => g.blocked) ? r.groups.filter((g) => g.blocked).map((g) => `- \`${g.slug}\` (monogram fallback)`) : ['None.']),
    '',
    '## Quality flags',
    '',
    ...(r.flags.length ? r.flags.map((f) => `- ${f.file}: ${f.issue}`) : ['None.']),
    '',
  ];
  return lines.join('\n');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
