#!/usr/bin/env node
/**
 * Generates brand and social images from the owner-supplied logo (src/assets/brand/company.png):
 *   public/favicon.svg, public/favicon.ico, public/apple-touch-icon.png,
 *   public/images/brand/{logo.png (512), logo-{44,88,132}.webp, logo-{56,112,168}.webp, mark.svg},
 *   public/images/og/{default,home,directory,blogs}.png and one card per blog post.
 * Re-run after changing the logo or adding articles: node scripts/generate-images.mjs
 */
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const LOGO_SRC = path.join(ROOT, 'src/assets/brand/company.png');
const C = { forest: '#123D32', forest2: '#0C2C24', primary: '#196B55', paper: '#F6F7F4', gold: '#BDA171', mint: '#9FC5B6' };

/** Square logo trimmed of transparent margin, resized to `size` px (transparent corners kept). */
const logoPng = (size) =>
  sharp(LOGO_SRC).trim({ threshold: 1 }).resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png();
const dataUri = async (size) => `data:image/png;base64,${(await logoPng(size).toBuffer()).toString('base64')}`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function wrap(text, maxChars) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > maxChars && line) {
      lines.push(line);
      line = w;
    } else line = (line + ' ' + w).trim();
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

function ogSvg({ kicker, title, logo, footer = 'yonocompany.com', width = 1200, height = 630 }) {
  const lines = wrap(title, 30);
  const fs = lines.length > 2 ? 58 : 66;
  const startY = height / 2 - ((lines.length - 1) * fs * 1.15) / 2 + 10;
  const rules = Array.from({ length: Math.ceil(height / 40) }, (_, i) => `<line x1="0" x2="${width}" y1="${i * 40 + 39.5}" y2="${i * 40 + 39.5}" stroke="#ffffff" stroke-opacity="0.05"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="${C.forest}"/>${rules}
  <rect x="0" y="0" width="14" height="${height}" fill="${C.gold}"/>
  <image x="76" y="56" width="92" height="92" href="${logo}"/>
  <text x="186" y="116" font-family="'Segoe UI', Arial, sans-serif" font-size="34" font-weight="700" fill="${C.paper}">Yono<tspan fill="${C.mint}">Company</tspan></text>
  <text x="80" y="${startY - fs * 1.1}" font-family="'Segoe UI', Arial, sans-serif" font-size="24" font-weight="700" letter-spacing="4" fill="${C.gold}">${esc(kicker.toUpperCase())}</text>
  ${lines.map((l, i) => `<text x="80" y="${startY + i * fs * 1.15}" font-family="'Segoe UI', Arial, sans-serif" font-size="${fs}" font-weight="800" fill="${C.paper}">${esc(l)}</text>`).join('\n  ')}
  <text x="80" y="${height - 60}" font-family="'Segoe UI', Arial, sans-serif" font-size="24" fill="${C.mint}">${esc(footer)}  ·  Independent information directory · Not affiliated with SBI</text>
</svg>`;
}

/**
 * Text layer for cards that sit on owner-supplied artwork (src/assets/og-art/<name>.png):
 * dark scrims on the left and bottom keep the title and footer readable; the art shows on the right.
 */
function artOverlaySvg({ kicker, title, logo, width = 1200, height = 630 }) {
  const lines = wrap(title, 18);
  const fs = lines.length > 2 ? 48 : 52;
  const startY = 318 - ((lines.length - 1) * fs * 1.12) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="l" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#0B2A22" stop-opacity="0.97"/>
      <stop offset="0.42" stop-color="#0B2A22" stop-opacity="0.9"/>
      <stop offset="0.62" stop-color="#0B2A22" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="b" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0.78" stop-color="#071D17" stop-opacity="0"/>
      <stop offset="1" stop-color="#071D17" stop-opacity="0.92"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#l)"/>
  <rect width="100%" height="100%" fill="url(#b)"/>
  <rect x="0" y="0" width="12" height="${height}" fill="${C.gold}"/>
  <image x="64" y="52" width="84" height="84" href="${logo}"/>
  <text x="164" y="106" font-family="'Segoe UI', Arial, sans-serif" font-size="32" font-weight="700" fill="${C.paper}">Yono<tspan fill="${C.mint}">Company</tspan></text>
  <text x="66" y="${startY - fs * 1.05}" font-family="'Segoe UI', Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="4" fill="#E8D09C">${esc(kicker.toUpperCase())}</text>
  ${lines.map((l, i) => `<text x="64" y="${startY + i * fs * 1.12}" font-family="'Segoe UI', Arial, sans-serif" font-size="${fs}" font-weight="800" fill="${C.paper}">${esc(l)}</text>`).join('\n  ')}
  <text x="66" y="${height - 40}" font-family="'Segoe UI', Arial, sans-serif" font-size="21" fill="#C3D4CB">yonocompany.com  ·  Independent directory  ·  Not affiliated with SBI</text>
</svg>`;
}

/** Same initials rule as monogram() in src/lib/applications.ts. */
function monogram(name) {
  const words = name.replace(/[^A-Za-z0-9 ]/g, ' ').trim().split(/\s+/);
  const first = words[0] ?? '';
  if (words.length > 1) return (first[0] + (words[1]?.[0] ?? '')).toUpperCase();
  const caps = first.match(/[A-Z0-9]/g);
  return (caps && caps.length >= 2 ? caps.slice(0, 2).join('') : first.slice(0, 2)).toUpperCase();
}

/**
 * Share card for an app profile: the app's own approved icon (never AI art) on the brand band,
 * with an explicit "independent profile, not official" line.
 */
function appCardSvg({ name, logo, icon, width = 1200, height = 630 }) {
  const lines = wrap(name, 16);
  const fs = lines.length > 1 ? 60 : 68;
  const startY = 322 - ((lines.length - 1) * fs * 1.1) / 2;
  const rules = Array.from({ length: Math.ceil(height / 40) }, (_, i) => `<line x1="0" x2="${width}" y1="${i * 40 + 39.5}" y2="${i * 40 + 39.5}" stroke="#ffffff" stroke-opacity="0.05"/>`).join('');
  const S = 300, X = 820, Y = 150, R = 66;
  const art = icon
    ? `<image x="${X}" y="${Y}" width="${S}" height="${S}" href="${icon}" clip-path="url(#ic)" preserveAspectRatio="xMidYMid slice"/>`
    : `<rect x="${X}" y="${Y}" width="${S}" height="${S}" rx="${R}" fill="#F6F7F4"/><text x="${X + S / 2}" y="${Y + S / 2 + 38}" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="112" font-weight="800" fill="${C.forest}">${esc(monogram(name))}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <clipPath id="ic"><rect x="${X}" y="${Y}" width="${S}" height="${S}" rx="${R}"/></clipPath>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#2EAA7D" stop-opacity="0.28"/><stop offset="1" stop-color="#2EAA7D" stop-opacity="0"/></radialGradient>
    <filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#000" flood-opacity="0.5"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="#0B2A22"/>${rules}
  <circle cx="${X + S / 2}" cy="${Y + S / 2}" r="300" fill="url(#glow)"/>
  <rect x="0" y="0" width="12" height="${height}" fill="${C.gold}"/>
  <image x="64" y="52" width="84" height="84" href="${logo}"/>
  <text x="164" y="106" font-family="'Segoe UI', Arial, sans-serif" font-size="32" font-weight="700" fill="${C.paper}">Yono<tspan fill="${C.mint}">Company</tspan></text>
  <text x="66" y="${startY - fs * 1.05}" font-family="'Segoe UI', Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="4" fill="#E8D09C">APP PROFILE</text>
  ${lines.map((l, i) => `<text x="64" y="${startY + i * fs * 1.1}" font-family="'Segoe UI', Arial, sans-serif" font-size="${fs}" font-weight="800" fill="${C.paper}">${esc(l)}</text>`).join('\n  ')}
  <text x="66" y="${startY + (lines.length - 1) * fs * 1.1 + 58}" font-family="'Segoe UI', Arial, sans-serif" font-size="26" fill="#93E3C1">Independent profile · not the official app or website</text>
  <g filter="url(#sh)">${art}</g>
  <rect x="${X}" y="${Y}" width="${S}" height="${S}" rx="${R}" fill="none" stroke="#E8D09C" stroke-opacity="0.55" stroke-width="3"/>
  <text x="66" y="${height - 40}" font-family="'Segoe UI', Arial, sans-serif" font-size="21" fill="#C3D4CB">yonocompany.com  ·  Independent directory  ·  Not affiliated with SBI</text>
</svg>`;
}

/** Minimal ICO container wrapping PNG images (supported by all modern browsers). */
function pngsToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const dirs = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, buf } of pngs) {
    const d = Buffer.alloc(16);
    d.writeUInt8(size >= 256 ? 0 : size, 0);
    d.writeUInt8(size >= 256 ? 0 : size, 1);
    d.writeUInt8(0, 2);
    d.writeUInt8(0, 3);
    d.writeUInt16LE(1, 4);
    d.writeUInt16LE(32, 6);
    d.writeUInt32LE(buf.length, 8);
    d.writeUInt32LE(offset, 12);
    offset += buf.length;
    dirs.push(d);
  }
  return Buffer.concat([header, ...dirs, ...pngs.map((p) => p.buf)]);
}

async function main() {
  await mkdir(path.join(PUB, 'images/brand'), { recursive: true });
  await mkdir(path.join(PUB, 'images/og'), { recursive: true });

  const logo64 = await dataUri(64);
  const svgWrap = (uri, size) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><image width="${size}" height="${size}" href="${uri}"/></svg>`;
  await writeFile(path.join(PUB, 'favicon.svg'), svgWrap(logo64, 64));
  await writeFile(path.join(PUB, 'images/brand/mark.svg'), svgWrap(logo64, 64));
  await logoPng(512).png({ palette: true, quality: 92, compressionLevel: 9 }).toFile(path.join(PUB, 'images/brand/logo.png'));
  // Header (44 px) and footer (56 px) sizes at 1x/2x/3x.
  for (const size of [44, 88, 132, 56, 112, 168]) {
    await logoPng(size).webp({ quality: 88, alphaQuality: 100 }).toFile(path.join(PUB, `images/brand/logo-${size}.webp`));
  }
  // iOS ignores transparency: place the logo on the brand green with a small margin.
  const touch = await logoPng(164).toBuffer();
  await sharp({ create: { width: 180, height: 180, channels: 4, background: C.forest } })
    .composite([{ input: touch, left: 8, top: 8 }])
    .png({ palette: true, quality: 92, compressionLevel: 9 })
    .toFile(path.join(PUB, 'apple-touch-icon.png'));
  const icoPngs = await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await logoPng(size).toBuffer() })));
  await writeFile(path.join(PUB, 'favicon.ico'), pngsToIco(icoPngs));
  const logo184 = await dataUri(184);

  const cards = [
    ['default', 'Gaming application information', 'Independent information on Yono-named apps'],
    ['home', 'Yono Company', 'Yono Games information & app directory'],
    ['directory', 'Directory', 'Yono Games application directory'],
    ['blogs', 'Guides', 'Yono Games guides and explainers'],
    ['about', 'About', 'An independent editorial directory'],
    ['editorial-policy', 'Editorial policy', 'How we research and verify app information'],
    ['contact', 'Contact', 'Questions, corrections and rights requests'],
  ];
  // One text card per game-type category (names read from src/lib/categories.ts).
  const catSrc = await readFile(path.join(ROOT, 'src/lib/categories.ts'), 'utf8');
  for (const [, slug, name] of catSrc.matchAll(/slug: '([^']+)',\s*name: '([^']+)'/g)) {
    cards.push([`category-${slug}`, 'Game type', name]);
  }
  // Cards with owner-supplied artwork become JPEGs (photographic); the rest stay text-only PNGs.
  let artCards = 0;
  for (const [name, kicker, title] of cards) {
    const art = path.join(ROOT, 'src/assets/og-art', `${name}.png`);
    if (existsSync(art)) {
      await sharp(art)
        .resize(1200, 630, { fit: 'cover', position: 'right' })
        .composite([{ input: Buffer.from(artOverlaySvg({ kicker, title, logo: logo184 })) }])
        .jpeg({ quality: 84, mozjpeg: true })
        .toFile(path.join(PUB, `images/og/${name}.jpg`));
      await rm(path.join(PUB, `images/og/${name}.png`), { force: true });
      artCards++;
    } else {
      await sharp(Buffer.from(ogSvg({ kicker, title, logo: logo184 }))).png({ compressionLevel: 9 }).toFile(path.join(PUB, `images/og/${name}.png`));
      await rm(path.join(PUB, `images/og/${name}.jpg`), { force: true });
    }
  }

  const blogDir = path.join(ROOT, 'src/content/blogs');
  let posts = 0;
  for (const f of (await readdir(blogDir)).filter((f) => f.endsWith('.md'))) {
    const src = await readFile(path.join(blogDir, f), 'utf8');
    const title = src.match(/^title:\s*["']?(.+?)["']?\s*$/m)?.[1];
    if (!title) continue;
    await sharp(Buffer.from(ogSvg({ kicker: 'Guide', title, logo: logo184 })))
      .png({ compressionLevel: 9 })
      .toFile(path.join(PUB, `images/og/blog-${f.replace(/\.md$/, '')}.png`));
    posts++;
  }
  // One card per app profile (all records, so staging previews have one too). Uses the source icon only when approved.
  const manifest = JSON.parse(await readFile(path.join(ROOT, 'src/data/asset-manifest.json'), 'utf8'));
  const appDir = path.join(ROOT, 'src/content/apps');
  let appCards = 0;
  let withIcon = 0;
  for (const f of (await readdir(appDir)).filter((f) => f.endsWith('.json'))) {
    const app = JSON.parse(await readFile(path.join(appDir, f), 'utf8'));
    const rec = app.iconAsset ? manifest[app.iconAsset] : null;
    let icon = null;
    if (app.iconApproved && rec && !rec.blocked && rec.source) {
      const buf = await sharp(path.join(ROOT, rec.source)).resize(600, 600, { fit: 'cover' }).png().toBuffer();
      icon = `data:image/png;base64,${buf.toString('base64')}`;
      withIcon++;
    }
    await sharp(Buffer.from(appCardSvg({ name: app.name, logo: logo184, icon })))
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(path.join(PUB, `images/og/app-${app.slug}.jpg`));
    appCards++;
  }
  console.log(`Brand assets written; ${cards.length} section cards (${artCards} on artwork), ${posts} article cards and ${appCards} app cards (${withIcon} with approved icon) generated.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
