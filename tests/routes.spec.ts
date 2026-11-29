import { expect, test } from '@playwright/test';
import { CORE_ROUTES, HOST, PREVIEW } from './helpers';

test.describe('routes and navigation', () => {
  for (const route of CORE_ROUTES) {
    test(`${route} returns 200 with one h1`, async ({ page }) => {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en-IN');
    });
  }

  test('primary navigation order and links', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Primary' });
    const labels = await nav.getByRole('link').allInnerTexts();
    expect(labels.map((l) => l.trim()).filter(Boolean)).toEqual(['Home', 'Yono Games', 'About', 'Contact Us', 'Blogs']);
    await nav.getByRole('link', { name: 'Yono Games' }).click();
    await expect(page).toHaveURL(/\/yono-games\/$/);
    await expect(nav.getByRole('link', { name: 'Yono Games' })).toHaveAttribute('aria-current', 'page');
  });

  test('footer legal links', async ({ page }) => {
    await page.goto('/');
    const legal = page.getByRole('navigation', { name: 'Legal' });
    for (const name of ['Privacy Policy', 'Disclaimer', 'Terms and Conditions']) {
      await expect(legal.getByRole('link', { name })).toBeVisible();
    }
  });

  test('unknown URL serves the custom 404 page with status 404', async ({ page }) => {
    const res = await page.goto('/this-page-does-not-exist/');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page does not exist');
  });

  test('every internal link on core pages resolves', async ({ page, request }) => {
    const seen = new Set<string>();
    for (const route of CORE_ROUTES) {
      await page.goto(route);
      const hrefs = await page.locator('a[href^="/"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')!));
      for (const h of hrefs) seen.add(h.split('#')[0]!.split('?')[0]!);
    }
    for (const href of seen) {
      if (!href) continue;
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });

  test('robots.txt and sitemap', async ({ request }) => {
    const robots = await (await request.get('/robots.txt')).text();
    const sitemap = await (await request.get('/sitemap.xml')).text();
    if (PREVIEW) {
      expect(robots).toMatch(/Disallow: \/\s*$/m);
      expect(sitemap).not.toContain('<loc>');
    } else {
      expect(robots).toContain(`Sitemap: ${HOST}/sitemap.xml`);
      expect(robots).toMatch(/User-agent: GPTBot\s+Disallow: \//);
      expect(robots).not.toMatch(/Disallow: \/search/);
      expect(sitemap).toContain(`<loc>${HOST}/</loc>`);
      expect(sitemap).not.toContain('/search/');
      expect(sitemap).not.toContain('/contact/thanks/');
      expect(sitemap).not.toContain('404');
    }
  });
});
