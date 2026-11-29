import { expect, test } from '@playwright/test';
import { CORE_ROUTES, HOST, PREVIEW } from './helpers';

test.describe('metadata and structured data', () => {
  const titles = new Map<string, string>();

  for (const route of CORE_ROUTES) {
    test(`${route} metadata`, async ({ page, request }) => {
      await page.goto(route);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      titles.set(route, title);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${HOST}${route}`);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', PREVIEW ? /noindex/ : /^index, follow/);
      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(desc?.length).toBeGreaterThan(60);
      const og = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(og).toMatch(new RegExp(`^${HOST}/images/og/`));
      const ogRes = await request.get(og!.replace(HOST, ''));
      expect(ogRes.status()).toBe(200);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${HOST}${route}`);

      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(blocks.length).toBeGreaterThan(0);
      const graph = blocks.flatMap((b) => JSON.parse(b)['@graph']);
      const types = graph.map((n: { '@type': string }) => n['@type']);
      expect(types).toContain('Organization');
      expect(types).toContain('WebSite');
      const pageNode = graph.find((n: { '@id': string }) => n['@id'] === `${HOST}${route}#webpage`);
      expect(pageNode, 'WebPage node with canonical @id').toBeTruthy();
    });
  }

  test('page-type schema', async ({ page }) => {
    const expectType = async (route: string, type: string) => {
      await page.goto(route);
      const graph = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((b) => JSON.parse(b)['@graph']);
      expect(graph.map((n: { '@type': string }) => n['@type']), route).toContain(type);
    };
    await expectType('/yono-games/', 'CollectionPage');
    await expectType('/yono-games/', 'ItemList');
    await expectType('/yono-games/', 'BreadcrumbList');
    await expectType('/about/', 'AboutPage');
    await expectType('/contact/', 'ContactPage');
    await expectType('/blogs/', 'Blog');
  });

  test('utility pages are noindex', async ({ page }) => {
    for (const route of ['/search/', '/contact/thanks/']) {
      await page.goto(route);
      await expect(page.locator('meta[name="robots"]'), route).toHaveAttribute('content', /noindex/);
    }
  });

  test('no SBI affiliation is implied and disclaimer is present', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('footer')).toContainText('not affiliated with YONO SBI');
  });

  test('draft profiles are never indexable; published profiles are', async ({ page, request }) => {
    // diwaking is a draft (live site too thin to profile).
    const res = await request.get('/yono-games/diwaking/');
    if (!PREVIEW) expect(res.status(), 'draft profile must not be built in production').toBe(404);
    else {
      await page.goto('/yono-games/diwaking/');
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      const graph = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((b) => JSON.parse(b)['@graph']);
      expect(graph.some((n: { '@type': string }) => /Application/.test(n['@type'])), 'no app schema for drafts').toBe(false);
    }
    // yono-rummy is published.
    await page.goto('/yono-games/yono-rummy/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', PREVIEW ? /noindex/ : /^index, follow/);
    const graph = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((b) => JSON.parse(b)['@graph']);
    const app = graph.find((n: { '@type': string }) => /Application/.test(n['@type']));
    expect(app, 'published profile has an application node').toBeTruthy();
    expect(app.url, 'application node must not claim our page as its URL').toBeUndefined();
    // The referral host must never appear in structured data (the editorial domain gameyonorummy.com may, in the description).
    expect(JSON.stringify(app)).not.toMatch(/yonorummy065/);
  });
});

test.describe('researched profiles', () => {
  test('app websites and gambling directories are cited as text, never linked', async ({ page }) => {
    for (const slug of ['spin-gold', 'yono-rummy', 'diwa777', 'rush-gala']) {
      await page.goto(`/yono-games/${slug}/`);
      await expect(page.locator('#sources')).toBeVisible();
      // Editorial sources (app websites, directories) are never linked. Labelled referral links
      // (data-referral, rel=sponsored) are the only permitted links to app promotional pages.
      const sourceLinks = await page.locator('#sources a').count();
      expect(sourceLinks, `${slug}: app-website/directory sources must be text only`).toBe(0);
      const external = await page.locator('main a[href^="http"]:not([data-referral])').evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).href));
      for (const href of external) expect(href, `${slug} links to ${href}`).not.toMatch(/spingold|yonorummy|diwa|diva-777|rushgala|prosafebet|\.apk/i);
    }
  });

  test('researched profile answers key questions and marks claims', async ({ page }) => {
    await page.goto('/yono-games/spin-gold/');
    await expect(page.getByRole('heading', { name: 'Who runs Spin Gold?' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Does Spin Gold involve real money?' })).toBeVisible();
    await expect(page.getByText('Claim only — not independently verified')).toBeVisible();
    await expect(page.locator('[data-profile-header]')).toContainText('Reviewed by YonoCompany Editorial Team');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', PREVIEW ? /noindex/ : /^index, follow/);
  });
});

test.describe('key facts wording', () => {  test('researched profile: sourced availability and platforms; no borrowed store metadata', async ({ page }) => {
    await page.goto('/yono-games/jeet-spin/');
    const row = (label: string) => page.locator('.facts tr', { has: page.locator('th', { hasText: label }) }).locator('td');
    await expect(row('Android package name')).toHaveText(/Not stated on its website/);
    await expect(row('Latest known version')).toHaveText(/Not stated on its website/);
    await expect(row('Availability')).toHaveText(/Download offered on its website \(checked 29 November 2026\)/);
    await expect(row('Platforms')).toHaveText('Android, Web');
    await expect(row('Operator named by its website')).toHaveText(/None named on its website/);
    // The Google Play namesake (com.game.jeetspin by DAS ELECTRIC) must never be attributed.
    await expect(page.locator('main')).not.toContainText('com.game.jeetspin');
    await expect(page.locator('main')).not.toContainText('DAS ELECTRIC');
  });
});
