#!/usr/bin/env node
/** Captures full-page screenshots of key routes at mobile and desktop widths into reports/screenshots/. */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const base = process.env.BASE_URL ?? 'http://127.0.0.1:4321';
const routes = (process.argv[2] ?? '/,/yono-games/').split(',');
const widths = (process.argv[3] ?? '375,1440').split(',').map(Number);
await mkdir('reports/screenshots', { recursive: true });
const browser = await chromium.launch();
for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  for (const r of routes) {
    await page.goto(base + r, { waitUntil: 'networkidle' });
    const name = (r.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home') + `-${w}.png`;
    await page.screenshot({ path: `reports/screenshots/${name}`, fullPage: true });
    console.log(`reports/screenshots/${name}`);
  }
  await page.close();
}
await browser.close();
