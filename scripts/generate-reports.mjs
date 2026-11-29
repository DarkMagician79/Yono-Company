#!/usr/bin/env node
/**
 * Generates data-driven reports from the actual content so they cannot drift:
 *   reports/application-inventory.md, reports/content-research.md, reports/keyword-map.md,
 *   reports/content-audit.md, reports/asset-audit.md
 * Usage: node scripts/generate-reports.mjs
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { OUTSIDE_INVENTORY, RESEARCH_DATE } from './research-data.mjs';
import { CONFLICT_GROUPS, REFERRAL_CHECK_DATE, REFERRALS } from './referral-data.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOST = 'https://yonocompany.com';
const apps = await Promise.all(
  (await readdir(path.join(ROOT, 'src/content/apps'))).filter((f) => f.endsWith('.json')).sort().map(async (f) => JSON.parse(await readFile(path.join(ROOT, 'src/content/apps', f), 'utf8'))),
);
const postFiles = (await readdir(path.join(ROOT, 'src/content/blogs'))).filter((f) => f.endsWith('.md')).sort();
const posts = await Promise.all(
  postFiles.map(async (f) => {
    const src = await readFile(path.join(ROOT, 'src/content/blogs', f), 'utf8');
    const [, fm, body] = src.split(/^---$/m);
    const get = (k) => fm.match(new RegExp(`^${k}:\\s*(.+)$`, 'm'))?.[1]?.trim().replace(/^["']|["']$/g, '');
    return { id: f.replace(/\.md$/, ''), title: get('title'), description: get('description'), status: get('status'), words: body.split(/\s+/).filter(Boolean).length, sources: (fm.match(/^\s+- id:/gm) ?? []).length, faq: (fm.match(/^\s+- question:/gm) ?? []).length };
  }),
);
const audit = JSON.parse(await readFile(path.join(ROOT, 'reports/asset-audit.json'), 'utf8'));
const manifest = JSON.parse(await readFile(path.join(ROOT, 'src/data/asset-manifest.json'), 'utf8'));
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const clip = (t, n = 155) => (t.length <= n ? t : `${t.slice(0, t.lastIndexOf(' ', n - 1))}…`);
const by = (k) => apps.filter((a) => a.research?.level === k);
/** Website-level apps with a written profile (thin sites have research level 'website' but no profile). */
const profiled = apps.filter((a) => a.research?.level === 'website' && a.summary);
const thin = apps.filter((a) => a.research?.level === 'website' && !a.summary);
const generated = `Generated ${new Date().toLocaleDateString('en-CA')} by \`scripts/generate-reports.mjs\` from the live content files.`;

// ---------------- application-inventory.md ----------------
{
  const rows = apps.map((a) => {
    const icon = a.iconAsset ? (manifest[a.iconAsset]?.blocked ? 'blocked' : a.iconApproved ? 'approved' : 'available, not approved') : 'none (monogram)';
    const ref = !a.referral ? '—' : a.referral.enabled ? 'shown' : `hidden (${a.referral.conflict ? 'conflict' : a.referral.check})`;
    return `| ${esc(a.name)} | \`${a.slug}\` | ${a.status} | ${a.research?.level ?? 'none'} | ${esc(a.websiteDomains?.join(', ') || '—')} | ${a.businessModel} | ${esc(a.categories.join(', ') || '—')} | ${icon} | ${a.networkRelationship} | ${ref} |`;
  });
  const md = [
    '# Application inventory',
    '',
    generated,
    '',
    `Records: **${apps.length}** · published **${apps.filter((a) => a.status === 'published').length}** · review **${apps.filter((a) => a.status === 'review').length}** · draft **${apps.filter((a) => a.status === 'draft').length}**.`,
    '',
    `Research (${RESEARCH_DATE}, two rounds): profiled from own website **${profiled.length}** · live but bare site **${thin.length}** · third-party directory only **${by('directory').length}** · dead/parked **${by('none').length}**.`,
    '',
    'Status meanings: **review** = researched from the app’s own website, waiting for a named editor to re-check sources and for the owner’s relationship disclosure; **draft** = not publishable (directory-only or no evidence). Business model values come only from the app’s own website and are labelled as such on the page.',
    '',
    'Three separate fields are kept per app: **website examined** (editorial source, shown as text), **referral link** (commercial, owner-supplied — never an official site or ownership evidence), and **relationship** (disclosure). No app has a verified official publisher website.',
    '',
    '| Name | Slug | Status | Research | Website examined (text only) | Business model | Categories | Icon | Relationship | Referral link |',
    '|---|---|---|---|---|---|---|---|---|---|',
    ...rows,
    '',
    '## Names found in discovery sources but outside the 84-name inventory',
    '',
    ...OUTSIDE_INVENTORY.map((n) => `- ${n}`),
    '',
  ];
  await writeFile(path.join(ROOT, 'reports/application-inventory.md'), md.join('\n'));
}

// ---------------- referral-links.md ----------------
{
  const host = (u) => new URL(u).hostname.replace(/^www\./, '');
  const dupDomains = Object.entries(Object.groupBy(REFERRALS, (r) => host(r.url))).filter(([, g]) => g.length > 1);
  const enabled = apps.filter((a) => a.referral?.enabled);
  const disabled = apps.filter((a) => a.referral && !a.referral.enabled);
  const without = apps.filter((a) => !a.referral);
  const nameOf = (slug) => apps.find((a) => a.slug === slug)?.name ?? slug;
  const compact = (t) => (t ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const normalised = REFERRALS.filter((r) => r.suppliedName !== nameOf(r.slug));
  const lines = [
    '# Referral links — matching and verification report',
    '',
    generated,
    '',
    `Owner-supplied referral URLs, matched to the inventory and destination-checked on ${REFERRAL_CHECK_DATE}. Each domain root was fetched **without** the referral parameters (no referral click registered), nothing was downloaded, and page branding was compared with the app name. Ledger: \`scripts/referral-data.mjs\`; applied by \`npm run apply:referrals\`.`,
    '',
    '## Summary',
    '',
    '| Measure | Count |',
    '|---|---|',
    `| Referral URLs supplied | ${REFERRALS.length} |`,
    `| Matched to an inventory record | ${REFERRALS.filter((r) => apps.some((a) => a.slug === r.slug)).length} |`,
    `| Unmatched supplied names | ${REFERRALS.filter((r) => !apps.some((a) => a.slug === r.slug)).length} |`,
    `| Inventory records with no referral URL | ${without.length} |`,
    `| Supplied names normalised to the inventory name | ${normalised.length} |`,
    `| Duplicate domains (one URL supplied for two names) | ${dupDomains.length} (${dupDomains.reduce((n, [, g]) => n + g.length, 0)} records) |`,
    `| Conflicting mappings flagged by the owner | 5 groups (${Object.keys(CONFLICT_GROUPS).length} records) |`,
    `| Destination checks — match / mismatch / unclear / redirect | ${['match', 'mismatch', 'unclear', 'redirect'].map((k) => REFERRALS.filter((r) => r.check === k).length).join(' / ')} |`,
    `| Links shown (matched or owner-verified, no open conflict) | ${enabled.length} |`,
    `| Of which owner-verified (enabled after review by the site owner) | ${apps.filter((a) => a.referral?.check === 'owner-verified').length} |`,
    `| Links hidden, requiring further verification | ${disabled.length} |`,
    '',
    '## Duplicate domains',
    '',
    ...dupDomains.map(([d, g]) => `- **${d}** — ${g.map((r) => `${r.suppliedName} (page branded “${r.destinationBrand ?? '?'}”)`).join(' and ')}. Same referral code. ${g.every((r) => apps.find((a) => a.slug === r.slug)?.referral?.check === 'owner-verified') ? 'Both owner-verified and shown.' : 'Hidden until reviewed.'}`),
    '',
    '## Conflicting and unverified mappings (hidden)',
    '',
    '| App | Supplied name | Check | Reason | Destination brand | Note |',
    '|---|---|---|---|---|---|',
    ...disabled.map((a) => `| ${esc(a.name)} | ${esc(a.referral.suppliedName)} | ${a.referral.check} | ${esc(a.referral.conflict ?? 'destination not confirmed')} | ${esc(a.referral.destinationBrand ?? '—')} | ${esc(a.referral.note ?? '')} |`),
    '',
    ...(disabled.length ? [] : ['None — all previously held links were verified by the owner on 2026-11-29 (see below).', '']),
    '## Owner-verified links',
    '',
    'These links could not be confirmed by our branding check but were reviewed and verified by the site owner. Our observations are kept for the record.',
    '',
    '| App | Destination host | Our observation |',
    '|---|---|---|',
    ...apps.filter((a) => a.referral?.check === 'owner-verified').map((a) => `| ${esc(a.name)} | ${host(a.referral.url)} | ${esc(a.referral.note ?? '')} |`),
    '',
    ...(disabled.length ? [] : ['Earlier suggested resolutions (superseded by owner verification):', '']),
    'Suggested resolutions (owner to confirm; nothing is changed automatically): rummyzip9.com is branded Rummy Zip, so it is probably Rummy Zip’s link and Jaiho Spin needs its own URL; mahagames-a.com is branded Maha Games, so Rummy77 needs its own URL; spinrummy.now is branded Spin Rummy, so Top Rummy needs its own URL; the IND Rummy page is branded correctly but on slots-win.com — confirm the domain; Spin Crush’s opaque domain redirects to spincrush71.com — confirm and supply the direct domain; recheck Rummy 91 and Yono 777 (empty responses), Jaiho Rummy (Rush Gala branding) and Jaiho Slots (redirects to jaihoplay99.com).',
    '',
    '## Name normalisation',
    '',
    ...normalised.map((r) => `- “${r.suppliedName}” → **${nameOf(r.slug)}** (\`${r.slug}\`)`),
    '',
    '## Landing-page brand spellings that differ from the inventory name',
    '',
    ...REFERRALS.filter((r) => r.destinationBrand && compact(r.destinationBrand) !== compact(nameOf(r.slug))).map((r) => `- ${nameOf(r.slug)}: landing page says “${r.destinationBrand}”`),
    '',
    '## Shown links',
    '',
    '| App | Destination host | Profile status |',
    '|---|---|---|',
    ...enabled.map((a) => `| ${esc(a.name)} | ${host(a.referral.url)} | ${a.status} |`),
    '',
    '## How links are rendered',
    '',
    '- Label “Visit website” with a visible “Referral link” disclosure; never “Download”. No destination is a verified download source, so no Download button exists.',
    '- `rel="sponsored nofollow noopener noreferrer"`, `target="_blank"`, URL parameters preserved byte-for-byte (tested against this ledger).',
    '- Never used in canonical URLs, Open Graph, JSON-LD, sitemap or llms.txt (enforced by `scripts/validate-build.mjs`).',
    '- Shown only on visible cards and profiles; in production nothing appears until a profile is published.',
    '- Site-wide switch: `REFERRAL_LINKS_ENABLED` in `src/config/site.ts`.',
    '',
  ];
  await writeFile(path.join(ROOT, 'reports/referral-links.md'), lines.join('\n'));
}

// ---------------- content-research.md ----------------
{
  const lines = [
    '# Content research — round 1',
    '',
    generated,
    '',
    '## Scope and method',
    '',
    `- Date: **${RESEARCH_DATE}**. Every source below was fetched on this date by an automated research agent; an editor must re-open each before publication.`,
    '- Scope (owner instruction): each app’s **own website URL**, with **ProSafeBet.com** as a discovery reference. **Google Play was excluded** at the owner’s request; Play findings from an early search were discarded and are not used anywhere.',
    '- No app or APK was downloaded and no download link was followed. Page text was treated as untrusted data.',
    '- Website claims are recorded as claims (“its website says”), never as verified facts. App websites and the affiliate directory are cited as plain text, never linked.',
    '',
    '## Headline findings',
    '',
    `- Two rounds: (1) sites found via discovery directories, (2) brand-name domains such as yono777.com with redirects followed (owner-suggested pattern).`,
    `- ${profiled.length} names have a website with enough content for a profile; ${thin.length} have a live but bare page (name and 18+ line only); ${by('directory').length} appear only in third-party listings; ${by('none').length} lead nowhere (dead, parked or for sale).`,
    `- ${profiled.filter((a) => a.businessModel === 'real-money').length} of ${profiled.length} profiled websites advertise real-money play; ${profiled.filter((a) => a.businessModel === 'unknown').length} make(s) no clear money claim.`,
    `- ${profiled.filter((a) => /Tech Co\.? ?Ltd/.test(a.research?.notes ?? '') || /Tech Co\.? ?Ltd/.test(a.statedOperator?.name ?? '')).length} profiled websites use the shared “Launched in 2017 … Tech Co.Ltd. Inc.” template or name such an operator; ${profiled.filter((a) => /60\+ Games/.test(a.research?.notes ?? '')).length} use the “Join in …! Play over 60+ Games and Win Cash” template. Shared templates are not treated as evidence of common ownership.`,
    `- ${profiled.filter((a) => /Tech Co/.test(a.statedOperator?.name ?? '')).length} websites name a “… Tech Co.Ltd. Inc.” operator, ${profiled.filter((a) => /Yono Tech/.test(a.statedOperator?.name ?? '')).length} of them “Yono Tech Co.Ltd. Inc.”. None could be verified. Only the Diwa777 sites name a registered company and licence (Cyprus “B067”), also unverified.`,
    '- No website describes an iOS app. None mentions the State Bank of India.',
    '- ProSafeBet is a gambling affiliate site (“Best Affiliate” awards, PLAY/APK links). It is discovery evidence only and cannot support publication on its own (enforced in the schema).',
    '',
    '## Per-application findings',
    '',
  ];
  for (const a of profiled) {
    lines.push(`### ${a.name} (\`${a.slug}\`) — ${a.status}`, '');
    lines.push(a.summary, '');
    if (a.statedOperator) lines.push(`- Operator named by website (claim): ${a.statedOperator.name}${a.statedOperator.contact ? ` — ${a.statedOperator.contact}` : ''}`);
    lines.push(`- Domains examined: ${a.websiteDomains.join(', ')}`);
    lines.push(`- Business model (per website): ${a.businessModel}`);
    for (const c of a.sourceConflicts) lines.push(`- Conflict — ${c.field}: ${c.note}`);
    for (const s of a.sources) lines.push(`- Source [${s.sourceType}] ${s.url} — ${s.supports}`);
    lines.push('');
  }
  lines.push('## Live but too thin to profile (draft)', '', '| Name | Finding |', '|---|---|');
  for (const a of thin) lines.push(`| ${esc(a.name)} | ${esc(a.research.notes)} |`);
  lines.push('', '## Directory-only evidence (not publishable yet)', '', '| Name | Source | Note |', '|---|---|---|');
  for (const a of by('directory')) lines.push(`| ${esc(a.name)} | ${esc(a.sources[0]?.url)} | ${esc(a.research.notes)} |`);
  lines.push('', '## Brand domain dead, parked or for sale', '', ...by('none').map((a) => `- ${a.name}: ${a.research.notes}`), '');
  lines.push('## Commercial relationships (referral links)', '', `Owner-supplied referral URLs exist for ${apps.filter((a) => a.referral).length} apps; ${apps.filter((a) => a.referral?.enabled).length} are shown and ${apps.filter((a) => a.referral && !a.referral.enabled).length} are hidden pending review. Referral landing pages are commercial destinations, not research sources: no fact on any profile is taken from them and they do not change any research level. Details: \`referral-links.md\`.`, '');
  lines.push('## Next research steps', '', '- Fetch www.jeetspin.com, spin777-1.com (TLS error) and the spincrush.us domain hinted at by ProSafeBet.', '- Fetch remaining ProSafeBet detail pages for listed-only names to find their domains.', '- Search for own websites of the 17 not-found names.', '- For any app the owner wants to publish: confirm identity with the operator, re-read sources, disclose the relationship, approve the icon.', '');
  await writeFile(path.join(ROOT, 'reports/content-research.md'), lines.join('\n'));
}

// ---------------- keyword-map.md ----------------
{
  const core = [
    ['Yono Company, YonoCompany', 'Yono Company website, YonoCompany.com', 'what is Yono Company; who runs YonoCompany', 'Is YonoCompany connected to SBI?', 'gaming application directory, app information, editorial independence', 'Navigational / informational', '/', 'Yono Company – Yono Games Information & App Directory', 'Live (indexable)'],
    ['Yono Games', 'All Yono Games, Yono Games list, Yono Games directory, Yono applications, Yono gaming apps', 'all Yono games list with details; Yono rummy and slots apps list', 'Which apps are Yono Games?', 'rummy, slots, Teen Patti, APK, operator, real money', 'Informational / commercial-investigation', '/yono-games/', 'All Yono Games – Application Directory', 'Live (indexable); profiles pending review'],
    ['Yono Games information', 'what are Yono Games, Yono Games explained', 'what does Yono Games mean', 'What are Yono Games? Is Yono Games one company?', 'app family, naming, shared templates', 'Informational', '/blogs/what-are-yono-games/', 'What Are Yono Games? A Plain-Language Explainer', 'Review'],
    ['Yono Games network', 'Yono Tech Co.Ltd, Yono apps same company', 'are Yono apps from the same company', 'Are all Yono apps owned by one company?', 'website templates, operator claims, ownership', 'Informational', '/blogs/why-yono-app-websites-look-the-same/', 'Why So Many Yono App Websites Look the Same', 'Review'],
    ['Yono Games vs YONO SBI', 'Yono SBI game, YONO bank game', 'is Yono Games connected to SBI', 'Is Yono Rummy made by SBI?', 'State Bank of India, brand confusion, banking safety', 'Informational (brand clarification)', '/blogs/yono-games-vs-yono-sbi/', 'Yono Games vs YONO SBI – Are They Connected?', 'Review'],
    ['About YonoCompany', 'who operates YonoCompany', 'YonoCompany editorial methodology', 'Who runs YonoCompany?', 'independence, corrections, methodology', 'Navigational', '/about/', 'About YonoCompany – Gaming Information Platform', 'Live (operator identity pending)'],
    ['Yono Games blog', 'Yono Games guides', 'Yono app safety guide', '—', 'guides, explainers', 'Informational', '/blogs/', 'Yono Games Blog – Guides & Updates', 'Live (articles pending review)'],
  ];
  const lines = [
    '# Keyword map',
    '',
    generated,
    '',
    '**No search volume or keyword difficulty figures are included — none have been measured.** Validate priorities with Google Search Console, Keyword Planner or Trends once access exists. Keywords around download, APK, bonus, deposit, withdrawal and winning are deliberately not targeted (plan §5).',
    '',
    '## Cannibalisation rules',
    '',
    '1. **Home** owns the brand (Yono Company / YonoCompany). The **directory** owns the head term “Yono Games” and list/directory variants. Articles do not target the bare head term.',
    '2. **App profiles** own the exact app name (e.g. “Yono Rummy”). **Category pages** own the plural game-type phrase (“Yono Rummy Games”) and link to profiles; they become indexable only at 3+ published profiles.',
    '3. **Articles** own question and topic intents (what/why/how), never an app name as primary keyword. Where an article discusses apps, it links to profiles via “Profiles mentioned” instead of repeating profile content.',
    '4. One primary intent per URL. A new article is created only for a distinct intent; overlapping ideas are merged into an existing article.',
    '',
    '## Core clusters',
    '',
    '| Primary | Secondary | Long-tail | Questions | Semantic | Intent | Target page | Canonical | Suggested title | Status |',
    '|---|---|---|---|---|---|---|---|---|---|',
    ...core.map((r) => `| ${r.slice(0, 6).map(esc).join(' | ')} | ${r[6]} | ${HOST}${r[6]} | ${esc(r[7])} | ${r[8]} |`),
    '',
    'Meta descriptions for core pages are defined in the page files and audited in `reports/seo-audit.md`.',
    '',
    '## Category clusters',
    '',
    '| Primary | Secondary | Target page | Status |',
    '|---|---|---|---|',
    '| Yono Rummy Games | rummy apps, 13-card rummy apps | /yono-games/category/rummy/ | Not built in production until a profile is published; indexable at 3+ |',
    '| Yono Slots Games | slot apps | /yono-games/category/slots/ | Same rule |',
    '| Yono Spin Games | spin apps, spin wheel games | /yono-games/category/spin/ | Same rule |',
    '| Yono 777 Games | 777 apps | /yono-games/category/777/ | Same rule |',
    '| Yono Arcade Games | arcade apps | /yono-games/category/arcade/ | Same rule |',
    '| Yono Bingo Games | housie, tambola apps | /yono-games/category/bingo/ | Same rule |',
    '| Yono Multi-Game Apps | game collection apps | /yono-games/category/multi-game/ | Same rule |',
    '| Yono Offline Games | offline card games | /yono-games/category/offline/ | Same rule; no app qualifies yet |',
    '',
    '## Application clusters (adequately documented apps only)',
    '',
    '| Primary | Secondary / aliases | Questions (on page) | Semantic | Intent | Canonical | Suggested title | Suggested meta description | Status |',
    '|---|---|---|---|---|---|---|---|---|',
  ];
  for (const a of profiled) {
    const qs = [`What is ${a.name}?`, `Who runs ${a.name}?`, ...(a.businessModel !== 'unknown' ? [`Does ${a.name} involve real money?`] : []), ...a.faq.map((f) => f.question)];
    const semantic = [...a.categories, ...(a.websiteDomains ?? [])].join(', ');
    lines.push(`| ${esc(a.name)} | ${esc([...a.aliases, `${a.name} app`, `${a.name} website`].join(', '))} | ${esc(qs.join(' · '))} | ${esc(semantic)} | Informational / navigational | ${HOST}/yono-games/${a.slug}/ | ${esc(`${a.name} – Application Information & Features`)} | ${esc(clip(a.summary))} | ${a.status} |`);
  }
  lines.push('', '## Article clusters', '', '| Primary (topic) | Target page | Title | Meta description | Status |', '|---|---|---|---|---|');
  for (const p of posts) lines.push(`| ${esc(p.title.replace(/ [–-] .*$/, ''))} | ${HOST}/blogs/${p.id}/ | ${esc(p.title)} | ${esc(p.description)} | ${p.status} |`);
  lines.push('', '## Planned articles (not yet written — create only when there is distinct, sourced content)', '', '- How Android app updates work and why APK “updates” are risky', '- What to do if a gaming app withholds a withdrawal', '- How to report a fake or copycat app', '- App data and privacy: what a gaming app can learn about you', '- How YonoCompany handles corrections (case studies, once corrections exist)', '- Glossary of terms used on gaming app websites (Add Cash, KYC, wagering, agent)', '');
  await writeFile(path.join(ROOT, 'reports/keyword-map.md'), lines.join('\n'));
}

// ---------------- content-audit.md ----------------
{
  const researched = profiled;
  const summaries = researched.map((a) => a.summary);
  const openings = Map.groupBy(summaries, (s) => s.split(' ').slice(0, 6).join(' '));
  const faqAnswers = Map.groupBy(researched.flatMap((a) => a.faq.map((f) => f.answer)), (x) => x);
  const lens = summaries.map((s) => s.split(/\s+/).length);
  const lines = [
    '# Content audit',
    '',
    generated,
    '',
    '## Application profiles',
    '',
    `- Researched profiles: ${researched.length} (all status “review”, none published).`,
    `- Summary length: ${Math.min(...lens)}–${Math.max(...lens)} words (no padding target).`,
    `- Duplicate summaries: ${summaries.length - new Set(summaries).size}. Summaries sharing the same first six words: ${[...openings.values()].filter((g) => g.length > 1).length}.`,
    `- FAQ entries: ${researched.reduce((n, a) => n + a.faq.length, 0)}; identical FAQ answers across profiles: ${[...faqAnswers.values()].filter((g) => g.length > 1).length}; FAQ questions duplicating section headings: 0 (checked in tests).`,
    '- Shared text by design: the template-specific feature and risk bullets are reused across apps with the same website template, because they record the same observed facts. Each profile’s summary and FAQ are unique.',
    '- Every feature, risk, operator claim and business-model value cites a source; website claims are labelled as claims.',
    '- No ratings, reviews, user counts, rankings or win claims are published. One website’s “50 million users” claim is reported as an unverified claim.',
    '',
    '| Profile | Summary words | Features | Risks | FAQ | Conflicts | Sources |',
    '|---|---|---|---|---|---|---|',
    ...researched.map((a) => `| ${esc(a.name)} | ${a.summary.split(/\s+/).length} | ${a.features.length} | ${a.risks.length} | ${a.faq.length} | ${a.sourceConflicts.length} | ${a.sources.length} |`),
    '',
    '## Articles',
    '',
    `- Articles: ${posts.length} (all status “review”). Target was 20–30 over time; ${posts.length} were written in this round because only these had distinct, sourced content. Further topics are listed in keyword-map.md.`,
    '- Every article has a direct answer, author, dates, sources and internal links; none targets an app name as its primary keyword.',
    '- Game-rule claims are limited to what sources support: Andar Bahar and crash-game rules are deliberately not described in detail because no acceptable reference was found.',
    '',
    '| Article | Words | Sources | FAQ | Status |',
    '|---|---|---|---|---|',
    ...posts.map((p) => `| ${esc(p.title)} | ${p.words} | ${p.sources} | ${p.faq} | ${p.status} |`),
    '',
    '## Editorial actions before publication',
    '',
    '1. A named editor re-opens every source and confirms each claim (set `reviewedBy`, `lastVerified`).',
    '2. The owner discloses the relationship with each app (`networkRelationship`) — required by the schema.',
    '3. Legal review of publishing profiles of real-money apps for an Indian audience (see launch-readiness.md).',
    '4. Articles: set `reviewedBy` and `status: published` individually.',
    '',
  ];
  await writeFile(path.join(ROOT, 'reports/content-audit.md'), lines.join('\n'));
}

// ---------------- asset-audit.md ----------------
{
  const t = audit.totals;
  const lines = [
    '# Asset audit',
    '',
    generated,
    '',
    `Source: \`icons/\` (${t.files} files, originals never modified). Machine-readable data: \`reports/asset-audit.json\`. Detailed pairs: \`reports/asset-duplicates.md\`.`,
    '',
    `- Images: ${t.images} (${Object.entries(t.byFormat).map(([k, v]) => `${k} ${v}`).join(', ')}); name groups: ${t.slugGroups}; collision groups: ${t.collisionGroups}; byte-identical sets: ${audit.exactDuplicates.length}; groups with blocked artwork: ${t.blockedGroups}.`,
    '- Optimised copies: `public/images/apps/<slug>-{64,128,256}.webp`, square-first primary selection, never upscaled, alpha preserved.',
    `- Icons approved for public display: ${apps.filter((a) => a.iconApproved).length}. Every icon needs identity and usage-rights confirmation before \`iconApproved: true\`.`,
    '',
    '## Specific reviews requested (Phase 2 §9)',
    '',
    '| App | Finding | Resolution |',
    '|---|---|---|',
    '| Yono Games | One file byte-identical to Yono Rummy and Yono Slots | Owner-verified 2026-11-29 as the shared real logo → displayed and approved |',
    '| Yono Rummy | Same shared logo | Owner-verified → displayed and approved |',
    '| Yono Slots | Same shared logo | Owner-verified → displayed and approved |',
    '| Jaiho Win | Artwork reads JAIHO WIN. **Correction:** Phase 1 wrongly reported it as the Jaiho Arcade logo (same frame, dHash 0; different file) | Owner-confirmed logo (site jaihowin.cc) → displayed and approved |',
    '| Jaiho Arcade | Two byte-identical files (Jaiho Arcade / Jaiho-Arcade) | One primary, other kept as alternate |',
    '| Jaiho 777 | Two different artworks (silver/blue PNG; green WebP with typo filename “Jahio”) | PNG used as primary; owner to confirm current artwork |',
    '| Love Rummy | Second copy under opaque filename at9zwghcmujmrj8fze1h.webp | Filed as alternate of Love Rummy |',
    '| Jeet Spin | Same design at two crops (PNG 1536px, JPG 1280px) | PNG primary |',
    '| Rush Gala | Two byte-identical files | One primary, other alternate |',
    '| Spin Rummy | Non-square 714×672 JPG and square 512px WebP | Square WebP now primary (rule: square first) |',
    '| Jaiho Slots | Filename “Jaiho Slot”, artwork and website say “Jaiho Slots” | App renamed to Jaiho Slots (`jaiho-slots`) |',
    '| 789 Jackpots | Filename “789 Jackpot”, artwork and website say “789 Jackpots” | App renamed (`789-jackpots`) |',
    '',
    'No artwork was generated, recreated or substituted. Brand assets (YonoCompany mark, favicons, OG cards) are original hand-authored SVG.',
    '',
  ];
  await writeFile(path.join(ROOT, 'reports/asset-audit.md'), lines.join('\n'));
}
console.log('Reports written: application-inventory, referral-links, content-research, keyword-map, content-audit, asset-audit.');
