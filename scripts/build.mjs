#!/usr/bin/env node
/**
 * Cross-platform build pipeline:
 *   content validation → type check → astro build → Pagefind → build validation.
 *   --preview   noindexed staging build including drafts (INCLUDE_DRAFTS=true)
 *   --fixtures  build fictional fixtures from tests/fixtures/ into dist-fixture/ and assert on them
 */
import { spawnSync } from 'node:child_process';

const preview = process.argv.includes('--preview');
const fixtures = process.argv.includes('--fixtures');
const out = fixtures ? 'dist-fixture' : 'dist';
const env = {
  ...process.env,
  INCLUDE_DRAFTS: preview ? 'true' : 'false',
  CONTENT_FIXTURES: fixtures ? 'true' : 'false',
  DIST_DIR: out,
  // Fixture build exercises the optional integrations with obviously fake test values (never deployed).
  ...(fixtures ? { GA4_MEASUREMENT_ID: 'G-FIXTURE00', GOOGLE_SITE_VERIFICATION: 'fixture-google-token', BING_SITE_VERIFICATION: 'fixture-bing-token' } : {}),
};
const steps = [
  ...(fixtures ? [] : [['node', ['scripts/validate-content.mjs']]]),
  ['npx', ['astro', 'check']],
  ['npx', ['astro', 'build', '--outDir', out]],
  ['npx', ['pagefind', '--site', out]],
  ['node', ['scripts/validate-build.mjs']],
  ...(fixtures ? [['node', ['tests/fixture-assert.mjs']]] : []),
];
console.log(`Building ${fixtures ? 'FIXTURE' : preview ? 'STAGING PREVIEW (drafts included, noindex)' : 'production'} site → ${out}/`);
for (const [cmd, args] of steps) {
  const r = spawnSync(cmd, args, { stdio: 'inherit', env, shell: process.platform === 'win32' });
  if (r.status !== 0) {
    console.error(`Step failed: ${cmd} ${args.join(' ')}`);
    process.exit(r.status ?? 1);
  }
}
