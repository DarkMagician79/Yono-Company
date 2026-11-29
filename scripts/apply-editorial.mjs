#!/usr/bin/env node
/** Applies the editorial sign-off (scripts/editorial-review.mjs) to articles: reviewedBy + status. Idempotent. */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { REVIEW } from './editorial-review.mjs';

const dir = 'src/content/blogs';
let n = 0;
for (const f of (await readdir(dir)).filter((x) => x.endsWith('.md'))) {
  const p = path.join(dir, f);
  let s = await readFile(p, 'utf8');
  if (!REVIEW.publishArticles) continue;
  s = s.replace(/^reviewedBy: .*$/m, `reviewedBy: ${REVIEW.reviewedBy}`).replace(/^status: .*$/m, 'status: published');
  await writeFile(p, s);
  n++;
}
console.log(`Articles signed off: ${n} (reviewed by ${REVIEW.reviewedBy}).`);
