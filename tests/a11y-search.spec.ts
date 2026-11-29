import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { CORE_ROUTES, PREVIEW } from './helpers';

const ROUTES = [...CORE_ROUTES, '/search/', '/contact/thanks/', '/yono-games/yono-rummy/', '/yono-games/category/rummy/', '/blogs/yono-games-vs-yono-sbi/'];

for (const route of ROUTES) {
  test(`axe: ${route} has no WCAG 2.2 A/AA violations`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    const summary = results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length}) → ${v.nodes[0]?.target.join(' ')}`);
    expect(summary).toEqual([]);
  });
}

test('axe: mobile home with menu open', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});

test('site search returns results from the Pagefind index', async ({ page }) => {
  await page.goto('/search/?q=privacy');
  const results = page.locator('.pagefind-ui__result');
  await expect(results.first()).toBeVisible({ timeout: 10_000 });
  await expect(page.locator('.pagefind-ui__result-link').first()).toHaveAttribute('href', /\/privacy-policy\//);
});

test('site search shows an empty state for no matches', async ({ page }) => {
  await page.goto('/search/?q=qwertyzxcv');
  await expect(page.locator('.pagefind-ui__message')).toContainText(/No results/i, { timeout: 10_000 });
});

test('home search form submits to the search page', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Search apps and guides').fill('editorial');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page).toHaveURL(/\/search\/\?q=editorial/);
  await expect(page.locator('.pagefind-ui__result').first()).toBeVisible({ timeout: 10_000 });
});
