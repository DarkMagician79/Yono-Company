#!/usr/bin/env node
/**
 * Merges scripts/referral-data.mjs into src/content/apps/*.json and prints the matching summary.
 * - Sets `referral` (URL preserved exactly) and networkRelationship "commercial" (owner-disclosed).
 * - enabled = destination check "match" AND not in an owner-flagged conflict group.
 * Idempotent; never edits editorial fields.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONFLICT_GROUPS, OWNER_VERIFIED, OWNER_VERIFIED_DATE, REFERRAL_CHECK_DATE, REFERRALS } from './referral-data.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'src/content/apps');
const slugs = new Set((await readdir(DIR)).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, '')));

const unmatchedSupplied = REFERRALS.filter((r) => !slugs.has(r.slug));
if (unmatchedSupplied.length) throw new Error(`Unmatched supplied names: ${unmatchedSupplied.map((r) => r.suppliedName).join(', ')}`);
const dupSlug = Object.entries(Object.groupBy(REFERRALS, (r) => r.slug)).filter(([, g]) => g.length > 1);
if (dupSlug.length) throw new Error(`Several referral URLs map to one app: ${dupSlug.map(([s]) => s).join(', ')}`);

for (const r of REFERRALS) {
  const file = path.join(DIR, `${r.slug}.json`);
  const rec = JSON.parse(await readFile(file, 'utf8'));
  const ownerVerified = OWNER_VERIFIED.has(r.slug);
  const conflict = ownerVerified ? null : (CONFLICT_GROUPS[r.slug] ?? null);
  const observed = `Our check (${REFERRAL_CHECK_DATE}): ${r.check}${r.destinationBrand ? `, page branded “${r.destinationBrand}”` : ''}.`;
  rec.referral = {
    url: r.url,
    suppliedName: r.suppliedName,
    destinationBrand: r.destinationBrand,
    check: ownerVerified ? 'owner-verified' : r.check,
    checkedOn: ownerVerified ? OWNER_VERIFIED_DATE : REFERRAL_CHECK_DATE,
    conflict,
    note: ownerVerified
      ? [`Owner-verified ${OWNER_VERIFIED_DATE}.`, observed, CONFLICT_GROUPS[r.slug] ? `Previously flagged: ${CONFLICT_GROUPS[r.slug]}.` : null, r.note].filter(Boolean).join(' ')
      : r.note,
    enabled: (r.check === 'match' || ownerVerified) && !conflict,
  };
  rec.networkRelationship = 'commercial';
  await writeFile(file, JSON.stringify(rec, null, 2) + '\n');
}

const host = (u) => new URL(u).hostname.replace(/^www\./, '');
const byDomain = Object.entries(Object.groupBy(REFERRALS, (r) => host(r.url))).filter(([, g]) => g.length > 1);
const enabled = REFERRALS.filter((r) => OWNER_VERIFIED.has(r.slug) || (r.check === 'match' && !CONFLICT_GROUPS[r.slug]));
const inventoryWithout = [...slugs].filter((s) => !REFERRALS.some((r) => r.slug === s)).sort();
const nameNormalised = REFERRALS.filter((r) => r.suppliedName.toLowerCase().replace(/\s+/g, '') !== r.slug.replace(/-/g, ''));
console.log(
  JSON.stringify(
    {
      supplied: REFERRALS.length,
      matchedToInventory: REFERRALS.length - unmatchedSupplied.length,
      unmatchedSupplied: unmatchedSupplied.length,
      inventoryWithoutReferral: inventoryWithout.length,
      namesNormalised: nameNormalised.map((r) => `${r.suppliedName} → ${r.slug}`),
      duplicateDomains: byDomain.map(([d, g]) => `${d}: ${g.map((r) => r.suppliedName).join(' + ')}`),
      conflictingMappings: Object.keys(CONFLICT_GROUPS).length,
      ownerVerified: OWNER_VERIFIED.size,
      checks: Object.fromEntries(Object.entries(Object.groupBy(REFERRALS, (r) => r.check)).map(([k, v]) => [k, v.length])),
      enabled: enabled.length,
      disabledNeedsReview: REFERRALS.length - enabled.length,
    },
    null,
    2,
  ),
);
