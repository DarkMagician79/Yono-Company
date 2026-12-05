import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { PREVIEW } from './helpers';

interface Rec {
  slug: string;
  name: string;
  status: string;
  referral: { url: string; enabled: boolean; check: string; conflict: string | null } | null;
}
const recs: Rec[] = readdirSync('src/content/apps')
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(readFileSync(`src/content/apps/${f}`, 'utf8')));
const withRef = recs.filter((r) => r.referral);
const shown = withRef.filter((r) => r.referral!.enabled);
const hidden = withRef.filter((r) => !r.referral!.enabled);
/** Records rendered in this build: everything in preview, published records in production. */
const visibleRecs = recs.filter((r) => PREVIEW || r.status === 'published');
const shownVisible = shown.filter((r) => visibleRecs.includes(r));

/** Entries in the owner-supplied referral ledger (scripts/referral-data.mjs): every one must reach a record. */
const LEDGER_COUNT = (readFileSync('scripts/referral-data.mjs', 'utf8').match(/^\s+R\('/gm) ?? []).length;

const OWNER_VERIFIED = ['jaiho-rummy', 'jaiho-spin', 'jaiho-slots', 'ind-rummy', 'maha-games', 'rummy-91', 'rummy-zip', 'rummy77', 'spin-crush', 'spin-rummy', 'top-rummy', 'yono-777'];

test('ledger integrity: every ledger referral link is on a record; only matched or owner-verified links are enabled', () => {
  expect(LEDGER_COUNT).toBeGreaterThanOrEqual(58);
  expect(withRef).toHaveLength(LEDGER_COUNT);
  for (const r of hidden) expect(!['match', 'owner-verified'].includes(r.referral!.check) || r.referral!.conflict !== null, r.slug).toBe(true);
  for (const r of shown) {
    expect(['match', 'owner-verified'], r.slug).toContain(r.referral!.check);
    expect(r.referral!.conflict, r.slug).toBeNull();
  }
  for (const slug of OWNER_VERIFIED) expect(recs.find((r) => r.slug === slug)!.referral!.check, slug).toBe('owner-verified');
  expect(recs.find((r) => r.slug === 'spin-crush')!.referral!.url).toBe('https://spincrush71.com/?code=UVGLZTD4YFN&t=1795059885');
});

test.describe('referral buttons', () => {
  test('directory shows exactly the enabled links, with URL parameters preserved', async ({ page }) => {
    await page.goto('/yono-games/');
    const links = page.locator('[data-app-card] a[data-referral]');
    const hrefs = await links.evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    expect(hrefs.sort()).toEqual(shownVisible.map((r) => r.referral!.url).sort());
    for (const r of hidden) expect(hrefs).not.toContain(r.referral!.url);
  });

  test('cards are clean: no description text, View details on every card', async ({ page }) => {
    await page.goto('/yono-games/');
    await expect(page.locator('[data-app-card] .app-card-desc')).toHaveCount(0);
    // A card holds only name, categories, status line and buttons — no summary sentences.
    const spinGold = recs.find((r) => r.slug === 'spin-gold')!;
    await expect(page.locator('[data-app-card][data-name="spin gold"]')).not.toContainText('multi-game Android app');
    expect(spinGold).toBeTruthy();
  });

  test('every card has View details; referral buttons are sponsored, labelled and not downloads', async ({ page }) => {
    await page.goto('/yono-games/');
    const cards = page.locator('[data-app-card]');
    expect(await cards.count()).toBe(visibleRecs.length);
    expect(await page.locator('[data-app-card] a', { hasText: 'View details' }).count()).toBe(visibleRecs.length);
    const refs = page.locator('a[data-referral]');
    for (let i = 0; i < (await refs.count()); i++) {
      const a = refs.nth(i);
      await expect(a).toHaveAttribute('rel', 'sponsored nofollow noopener noreferrer');
      await expect(a).toHaveAttribute('target', '_blank');
      await expect(a).toHaveText(/^\s*Visit website\s*$/);
      await expect(a).toHaveAttribute('aria-label', /referral link/);
    }
    await expect(page.getByText(/download/i).and(page.locator('a, button'))).toHaveCount(0);
    await expect(page.locator('.ref-note').first()).toContainText('Referral link');
  });

  test('View details is the last (lowest) button on every card', async ({ page }) => {
    await page.goto('/yono-games/');
    const lastLabels = await page.locator('.app-card-actions').evaluateAll((els) => els.map((e) => e.querySelectorAll('a')[e.querySelectorAll('a').length - 1]?.textContent?.trim()));
    expect(lastLabels.length).toBe(visibleRecs.length);
    for (const l of lastLabels) expect(l).toBe('View details');
  });

  test('cards with only View details are listed after all cards with Visit website (also after re-sorting)', async ({ page }) => {
    await page.goto('/yono-games/');
    const order = async () => page.locator('[data-app-card]:visible').evaluateAll((els) => els.map((e) => Boolean(e.querySelector('a[data-referral]'))));
    const check = (flags: boolean[]) => expect(flags.indexOf(false) === -1 || !flags.slice(flags.indexOf(false)).includes(true)).toBe(true);
    check(await order());
    await page.getByLabel('Sort').selectOption('za');
    check(await order());
    await expect(page.locator('main')).toContainText('Apps with a labelled referral link are listed first');
  });

  test('buttons meet 44px touch targets at 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/yono-games/');
    const heights = await page.locator('.app-card-actions .btn').evaluateAll((els) => els.slice(0, 20).map((e) => e.getBoundingClientRect().height));
    for (const h of heights) expect(h).toBeGreaterThanOrEqual(44);
  });

  test('profiles: website box only for enabled links; no referral host in canonical or JSON-LD', async ({ page }) => {
    const enabled = shown.find((r) => r.slug === 'spin-gold')!;
    await page.goto(`/yono-games/${enabled.slug}/`);
    // The button sits in the profile header, directly below the app name; no separate sidebar box.
    const headerLink = page.locator('[data-profile-header] a[data-referral]');
    await expect(headerLink).toHaveAttribute('href', enabled.referral!.url);
    const detail = page.locator('[data-profile-header] .ref-detail');
    await expect(detail).toContainText('Not an official or verified download source');
    await expect(detail).toContainText('18+ only');
    await expect(detail).toContainText(new URL(enabled.referral!.url).hostname.replace(/^www\./, ''));
    expect(await page.locator('[data-profile-header] h1').evaluate((h1) => h1.compareDocumentPosition(document.querySelector('[data-profile-referral]')!) & Node.DOCUMENT_POSITION_FOLLOWING)).toBeTruthy();
    await expect(page.locator('aside a[data-referral]')).toHaveCount(0);
    const host = new URL(enabled.referral!.url).hostname;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://yonocompany.com/yono-games/spin-gold/');
    for (const json of await page.locator('script[type="application/ld+json"]').allTextContents()) expect(json).not.toContain(host);
    await expect(page.getByText('Referral relationship — YonoCompany may earn a commission')).toBeVisible();

    // Owner-verified links (previously held for review) now render in the profile header with their exact URL.
    // Only profiles built in this mode (Rummy 91 is still a draft in production).
    for (const slug of OWNER_VERIFIED.filter((s) => visibleRecs.some((r) => r.slug === s))) {
      await page.goto(`/yono-games/${slug}/`);
      await expect(page.locator('[data-profile-header] a[data-referral]'), slug).toHaveAttribute('href', recs.find((r) => r.slug === slug)!.referral!.url);
    }
  });
});

test('disclosure pages state the referral relationship and SBI non-affiliation', async ({ page }) => {
  for (const [route, text] of [
    ['/about/', 'Referral relationships with listed apps'],
    ['/disclaimer/', 'not commercially independent'],
    ['/terms-and-conditions/', 'Referral links'],
    ['/editorial-policy/', 'referral relationships'],
  ] as const) {
    await page.goto(route);
    await expect(page.locator('main'), route).toContainText(text);
    await expect(page.locator('footer')).toContainText('not affiliated with YONO SBI');
    await expect(page.locator('footer')).toContainText('labelled referral links');
  }
});
