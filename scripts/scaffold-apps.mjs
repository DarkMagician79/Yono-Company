#!/usr/bin/env node
/**
 * Creates DRAFT application records in src/content/apps/ from the asset manifest.
 *
 * - One record per icon slug group. Existing records are never overwritten.
 * - Names are filename-derived candidates (spelling normalised against the
 *   artwork wordmark where readable). They are unverified until an editor confirms them.
 * - All factual fields are null/unknown. `candidateCategories` are inferred
 *   from name words only and are never used on public pages.
 *
 * Usage: node scripts/scaffold-apps.mjs
 */
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { slugify } from './audit-assets.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(await readFile(path.join(ROOT, 'src/data/asset-manifest.json'), 'utf8'));
const APPS_DIR = path.join(ROOT, 'src/content/apps');

/** Asset slug → candidate display name, where simple title-casing would be wrong. */
const NAME_HINTS = {
  '101z': '101Z',
  '123rummy': '123 Rummy',
  '777game': '777 Game',
  'abc-rummy': 'ABC Rummy',
  'club-inr': 'Club INR',
  diwa777: 'Diwa777',
  diwaace: 'DiwaAce',
  diwabonus: 'DiwaBonus',
  diwafun: 'DiwaFun',
  diwagame: 'DiwaGame',
  diwaking: 'DiwaKing',
  diwalucky: 'DiwaLucky',
  diwaok: 'DiwaOK',
  diwaplay: 'DiwaPlay',
  diwarummy: 'DiwaRummy',
  diwaslot: 'DiwaSlot',
  diwaspin: 'DiwaSpin',
  diwatop: 'DiwaTop',
  diwavip: 'DiwaVIP',
  diwawin: 'DiwaWin',
  diwawow: 'DiwaWow',
  diwax: 'DiwaX',
  goodslots: 'Good Slots',
  hindi777: 'Hindi777',
  'inr-rummy': 'INR Rummy',
  jaiho91: 'Jaiho91',
  'mbm-bet': 'MBM Bet',
  moneyrummy: 'Money Rummy',
  'neta-vip': 'Neta VIP',
  'ok-rummy': 'OK Rummy',
  rummy77: 'Rummy77',
  rummy888: 'Rummy888',
  'vip-rummy': 'VIP Rummy',
  winrummy: 'Win Rummy',
  'yn-777': 'YN777',
  'yono-vip': 'Yono VIP',
};

const titleCase = (s) => s.split('-').map((w) => (/^\d/.test(w) ? w : w[0].toUpperCase() + w.slice(1))).join(' ');

function candidateCategories(name) {
  const n = name.toLowerCase();
  const out = new Set();
  if (/rummy/.test(n)) out.add('rummy');
  if (/slot|jackpot/.test(n)) out.add('slots');
  if (/spin/.test(n)) out.add('spin');
  if (/777/.test(n)) out.add('777');
  if (/arcade/.test(n)) out.add('arcade');
  if (/bingo/.test(n)) out.add('bingo');
  if (/\b(games?|play|club)\b/.test(n)) out.add('multi-game');
  return [...out];
}

let created = 0;
let kept = 0;
for (const asset of Object.values(manifest)) {
  const name = NAME_HINTS[asset.slug] ?? titleCase(asset.slug);
  const slug = slugify(name);
  const file = path.join(APPS_DIR, `${slug}.json`);
  if (existsSync(file)) {
    kept++;
    continue;
  }
  const notes = [
    `Scaffolded from ${asset.source ?? asset.alternates.join(', ')}. Name is a filename-derived candidate; confirm the exact name from an official source.`,
  ];
  if (asset.identityNote) notes.push(`Asset review: ${asset.identityNote}`);
  if (asset.blocked) notes.push('Icon artwork is blocked (not usable for this app); a monogram is shown.');
  if (asset.alternates.length && !asset.blocked) notes.push(`Alternate artwork files: ${asset.alternates.join(', ')}.`);
  const record = {
    slug,
    name,
    aliases: [],
    categories: [],
    candidateCategories: candidateCategories(name),
    summary: null,
    publisher: null,
    packageName: null,
    operatingSystems: [],
    version: null,
    releaseDate: null,
    availability: 'unknown',
    businessModel: 'unknown',
    networkRelationship: 'unknown',
    iconAsset: asset.blocked ? null : asset.slug,
    iconApproved: false,
    screenshots: [],
    features: [],
    permissions: [],
    versionHistory: [],
    risks: [],
    faq: [],
    relatedAppIds: [],
    sources: [],
    sourceConflicts: [],
    lastVerified: null,
    dateModified: null,
    reviewedBy: null,
    status: 'draft',
    editorNotes: notes,
  };
  await writeFile(file, JSON.stringify(record, null, 2) + '\n');
  created++;
}
console.log(`Draft app records: ${created} created, ${kept} already existed (left untouched).`);
