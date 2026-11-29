#!/usr/bin/env node
/**
 * Merges the research ledgers into src/content/apps/*.json:
 *   round 1 — scripts/research-data.mjs (own websites found via discovery directories)
 *   round 2 — scripts/research-data-pattern.mjs (brand-name domains, redirects followed)
 * - Researched apps → status "review" with sourced content (claims labelled as claims).
 * - Live but thin sites → research level "website", kept in draft.
 * - Directory-only / failed → draft with notes.
 * Editorial sign-off (scripts/editorial-review.mjs) publishes researched profiles: status, reviewedBy,
 * lastVerified, icon approval, and the owner's "no relationship" statements. Referral fields are never touched.
 * The ledgers are the source of truth, so re-running re-applies them to published records too.
 * Idempotent.
 */
import { existsSync } from 'node:fs';
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DIRECTORY_ONLY, RESEARCH_DATE, RESEARCHED, TEMPLATE_NOTES, TEMPLATES } from './research-data.mjs';
import { PATTERN_FAILED, PATTERN_RESEARCHED, PATTERN_THIN, PATTERN_UPDATES, templateA } from './research-data-pattern.mjs';
import { NO_RELATIONSHIP, REVIEW } from './editorial-review.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'src/content/apps');
const load = async (slug) => JSON.parse(await readFile(path.join(DIR, `${slug}.json`), 'utf8'));
const save = (rec) => writeFile(path.join(DIR, `${rec.slug}.json`), JSON.stringify(rec, null, 2) + '\n');
const addNote = (notes, text) => (notes.includes(text) ? notes : [...notes, text]);
const uniq = (arr) => [...new Set(arr)];

// 1. Renames (spelling confirmed by website + artwork).
const renames = {};
for (const [slug, r] of Object.entries(RESEARCHED)) {
  if (r.renameFrom && existsSync(path.join(DIR, `${r.renameFrom}.json`))) {
    const rec = await load(r.renameFrom);
    rec.slug = slug;
    await save(rec);
    await rm(path.join(DIR, `${r.renameFrom}.json`));
    renames[r.renameFrom] = slug;
  }
}

const slugs = new Set((await readdir(DIR)).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, '')));
const counts = { round1: 0, round2: 0, updated: 0, thin: 0, directory: 0, failed: 0, none: 0 };

function buildResearched(rec, r, round) {
  const tpl = r.tplA ? templateA({ name: r.name, operator: r.operator?.name?.replace(/ \(.*\)$/, ''), ...r.tplA }) : r.tpl ? TEMPLATES[r.tpl](r.name) : null;
  const model = r.businessModel ?? 'real-money';
  const note = r.tplA ? 'The website uses the shared “Launched in 2017 … Tech Co.Ltd. Inc.” template found on many apps in this directory.' : r.tpl ? TEMPLATE_NOTES[r.tpl] : null;
  return {
    ...rec,
    name: r.name,
    aliases: r.aliases,
    categories: r.categories,
    summary: r.summary,
    statedOperator: r.operator ? { ...r.operator, sourceIds: ['website'] } : null,
    operatingSystems: r.platforms ?? ['Android'],
    availability: r.availability ?? 'available',
    availabilitySourceIds: (r.availability ?? 'available') === 'available' ? ['website'] : [],
    businessModel: model,
    businessModelSourceIds: model === 'unknown' ? [] : ['website'],
    websiteDomains: r.domains,
    features: r.features ?? tpl.features,
    risks: [...(r.risks ?? tpl.risks), ...(r.extraRisks ?? [])],
    faq: r.faq,
    relatedAppIds: r.related.filter((id) => slugs.has(id) && id !== rec.slug),
    sources: r.sources,
    sourceConflicts: r.conflicts ?? [],
    research: { level: 'website', date: RESEARCH_DATE, notes: note },
    dateModified: RESEARCH_DATE,
    status: REVIEW.publishResearchedProfiles ? 'published' : 'review',
    reviewedBy: REVIEW.publishResearchedProfiles ? REVIEW.reviewedBy : null,
    lastVerified: REVIEW.publishResearchedProfiles ? REVIEW.date : null,
    iconApproved: rec.iconApproved || Boolean(REVIEW.publishResearchedProfiles && REVIEW.approveIconsOfPublishedProfiles && rec.iconAsset),
    networkRelationship: NO_RELATIONSHIP.includes(rec.slug) ? 'none' : rec.networkRelationship,
    editorNotes: addNote(
      rec.editorNotes,
      `Researched ${RESEARCH_DATE} (round ${round}) from the app's own website.${REVIEW.publishResearchedProfiles ? ` Verified by the site owner on ${REVIEW.date} from the staging copy and published as reviewed by ${REVIEW.reviewedBy}.` : ''}`,
    ),
  };
}

for (const slug of slugs) {
  let rec = await load(slug);
  rec.relatedAppIds = (rec.relatedAppIds ?? []).map((id) => renames[id] ?? id);
  const r2 = PATTERN_RESEARCHED[slug];
  const r1 = RESEARCHED[slug];
  if (r2) {
    rec = buildResearched(rec, r2, 2);
    counts.round2++;
  } else if (r1) {
    rec = buildResearched(rec, r1, 1);
    counts.round1++;
  } else if (PATTERN_THIN[slug]) {
    rec = { ...rec, research: { level: 'website', date: RESEARCH_DATE, notes: `Live site found but too thin for a useful profile: ${PATTERN_THIN[slug]}` } };
    rec.editorNotes = addNote(rec.editorNotes, `Round 2 (${RESEARCH_DATE}): ${PATTERN_THIN[slug]} Kept in draft — not enough substance to publish.`);
    counts.thin++;
  } else if (DIRECTORY_ONLY[slug]) {
    const d = DIRECTORY_ONLY[slug];
    const failed = PATTERN_FAILED[slug] ? ` Brand-domain check: ${PATTERN_FAILED[slug]}` : '';
    rec = { ...rec, sources: [d.source], research: { level: 'directory', date: RESEARCH_DATE, notes: d.note + failed } };
    rec.editorNotes = addNote(rec.editorNotes, `Directory-only evidence (${RESEARCH_DATE}): ${d.note}${failed} Not publishable on directory evidence alone.`);
    counts.directory++;
  } else {
    const failed = PATTERN_FAILED[slug] ? ` Brand-domain check: ${PATTERN_FAILED[slug]}` : '';
    rec = { ...rec, research: { level: 'none', date: RESEARCH_DATE, notes: `No own website or directory listing found in the ${RESEARCH_DATE} research rounds.${failed}` } };
    counts[failed ? 'failed' : 'none']++;
  }

  // Round-2 additions to round-1 profiles.
  const u = PATTERN_UPDATES[slug];
  if (u && rec.research.level === 'website') {
    if (!rec.sources.some((s) => s.id === u.source.id)) rec.sources = [...rec.sources, u.source];
    rec.websiteDomains = uniq([...rec.websiteDomains, ...u.domains]);
    if (u.conflict && !rec.sourceConflicts.some((c) => c.note === u.conflict.note)) rec.sourceConflicts = [...rec.sourceConflicts, u.conflict];
    if (u.operator && !rec.statedOperator) rec.statedOperator = u.operator;
    if (u.businessModel) {
      rec.businessModel = u.businessModel;
      rec.businessModelSourceIds = [u.source.id];
    }
    counts.updated++;
  }
  await save(rec);
}
console.log(`Applied research — round-1 profiles ${counts.round1}, round-2 profiles ${counts.round2}, round-1 profiles extended ${counts.updated}, thin sites ${counts.thin}, directory-only ${counts.directory}, brand domain failed ${counts.failed}, nothing found ${counts.none}. Renamed: ${JSON.stringify(renames)}`);
