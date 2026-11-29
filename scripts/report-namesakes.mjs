#!/usr/bin/env node
/**
 * Builds reports/app-metadata-research.md from reports/app-metadata-candidates.json
 * (agent-reach / Exa search results gathered 2026-11-29 for the 59 profiled apps).
 * Explains why package names, developers and versions found online are NOT attributed to profiles.
 */
import { readFile, writeFile } from 'node:fs/promises';

const data = JSON.parse(await readFile('reports/app-metadata-candidates.json', 'utf8'));
const esc = (s) => String(s ?? '').replace(/\|/g, '\|');
const rows = [];
let withCandidates = 0;
let linked = 0;
for (const a of data) {
  const rs = (a.results ?? []).filter((r) => r.pkgs.length);
  if (!rs.length) continue;
  withCandidates++;
  const pkgs = [...new Set(rs.flatMap((r) => r.pkgs).filter((p) => !/permission|vending|gms\./i.test(p)))];
  const devs = [...new Set(rs.map((r) => r.dev).filter(Boolean).map((d) => d.replace(/[,.].*$/, '').trim()))];
  const l = rs.filter((r) => r.domainLinked).length;
  if (l) linked++;
  rows.push(`| ${esc(a.name)} | ${pkgs.length} | ${esc(pkgs.slice(0, 3).join(', '))} | ${esc(devs.slice(0, 3).join('; ') || '—')} | ${rs.filter((r) => r.fromPlay).length}/${rs.length} | ${l ? `${l} (see note)` : 0} |`);
}
const md = [
  '# App metadata research — package names, developers, versions',
  '',
  'Gathered 2026-11-29 with **agent-reach** (Exa web search, one query per app) for the 59 profiled apps. Raw extraction: `reports/app-metadata-candidates.json`; rebuild with `node scripts/report-namesakes.mjs`.',
  '',
  '## Result',
  '',
  `- ${withCandidates} of ${data.length} apps have at least one candidate Android package name somewhere online.`,
  `- Only ${linked} have a candidate on a page that also mentions the website examined for that app — and on inspection those are blog posts *comparing* store listings or a promotional aggregator, not evidence that the package belongs to the app we profiled.`,
  '- **No package name, developer, version or release date has been attributed to any profile.** The facts table says “Not stated on its website” for these rows.',
  '',
  '## Why the candidates are not used',
  '',
  '1. **Namesakes.** Each name maps to several packages from unrelated developers — e.g. “Jeet Spin” → `com.game.jeetspin` by DAS ELECTRIC, a Google Play “15 mini-games, earn coins” app launched October 2026, while the Jeet Spin profiled here is the real-money product at jeetspin.com distributed as an APK. Attributing a namesake’s data would misidentify the app.',
  '2. **Source scope.** Most candidate data is Google Play-derived (AppBrain, AppGoblin, APK mirrors of Play listings). The owner excluded Google Play as a research source.',
  '3. **Editorial policy.** Unofficial APK sites and promotional aggregators (several “Yono Games / Yono Vault / YonoPlay” sites list invented-looking packages such as `com.yonogames.<name>`) are not accepted as evidence.',
  '4. **No APK inspection.** The authoritative package name and version are inside each APK file. YonoCompany does not download APKs from these sites.',
  '',
  '## Recurring developers behind same-name store apps (namesakes, not attributed)',
  '',
  'BLG PLASTO PRIVATE LIMITED, DAYALA TECH ENTERPRISES, GIRRAJA FUTURE COACHING CLASSES, V-Tech Studios, JAYHO TECH ENTERPRISES, DAS ELECTRIC, MOHIT SELLER TECHNOLOGY, SUOLULA TECH ENTERPRISES and others publish store apps that reuse these names. This is useful context for readers (see the look-alike apps article) but says nothing about who runs the APK-distributed apps.',
  '',
  '## Per app',
  '',
  '| App | Distinct package candidates | Examples | Developers named | Play-derived results | On pages mentioning our examined domain |',
  '|---|---|---|---|---|---|',
  ...rows,
  '',
  '## How these fields can be filled legitimately',
  '',
  '- The app operator confirms its package name and version in writing (e.g. via the contact form), and the editor records it as a developer source.',
  '- An editor installs the app in an isolated test device from the app’s own website and records the package name, version and date as a `direct-test` source (owner decision; carries device-security risk).',
  '- The app’s own website starts publishing these details.',
  '',
].join('\n');
await writeFile('reports/app-metadata-research.md', md);
console.log(`app-metadata-research.md written (${rows.length} apps with candidates).`);
