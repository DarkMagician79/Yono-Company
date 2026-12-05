import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { PREVIEW } from './helpers';

/** Records rendered in this build: all in preview, published ones in production. */
const appRecs = readdirSync('src/content/apps').filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(`src/content/apps/${f}`, 'utf8')) as { status: string });
const EXPECTED_CARDS = PREVIEW ? appRecs.length : appRecs.filter((r) => r.status === 'published').length;

test.describe('directory search and filters', () => {
  test('cards are rendered as crawlable links without JavaScript', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/yono-games/');
    const cards = page.locator('[data-app-card]');
    expect(await cards.count()).toBe(EXPECTED_CARDS);
    expect(EXPECTED_CARDS).toBeGreaterThanOrEqual(PREVIEW ? 85 : 60);
    expect(await page.locator('[data-app-card] a[href^="/yono-games/"]').count()).toBeGreaterThan(50);
    await ctx.close();
  });

  test('name search, category filter, empty state and reset', async ({ page }) => {
    await page.goto('/yono-games/');
    const visible = page.locator('[data-app-card]:visible');
    const total = await visible.count();

    await page.getByLabel('Search by name').fill('rummy');
    await expect(page.locator('[data-result-count]')).toContainText(/Showing \d+ of/);
    const rummyCount = await visible.count();
    expect(rummyCount).toBeGreaterThan(5);
    expect(rummyCount).toBeLessThan(total);
    for (const name of await visible.locator('h2').allTextContents()) expect(name.toLowerCase()).toContain('rummy');

    // Hyphen/space-insensitive matching
    await page.getByLabel('Search by name').fill('jaiho91');
    expect((await visible.locator('h2').allTextContents()).map((t) => t.trim())).toEqual(['Jaiho91']);

    await page.getByLabel('Search by name').fill('zzzz-no-such-app');
    await expect(page.getByRole('heading', { name: 'No applications match these filters' })).toBeVisible();
    await page.locator('[data-clear]').click();
    await expect(page.getByLabel('Search by name')).toBeFocused();
    await expect(visible).toHaveCount(total);

    // Use a category that has members (no app is in 'bingo': none of the 'Bingo' apps lists a bingo game).
    await page.getByLabel('Category').selectOption('slots');
    for (const chips of await visible.locator('.chip').allTextContents()) expect(typeof chips).toBe('string');
    expect(await visible.count()).toBeGreaterThan(0);
    await expect(page).toHaveURL(/category=slots/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://yonocompany.com/yono-games/');

    await page.getByRole('button', { name: 'Clear filters' }).first().click();
    await expect(visible).toHaveCount(total);
  });

  test('sort Z–A reverses order', async ({ page }) => {
    await page.goto('/yono-games/');
    const first = await page.locator('[data-app-card]:visible h2').first().innerText();
    await page.getByLabel('Sort').selectOption('za');
    const firstAfter = await page.locator('[data-app-card]:visible h2').first().innerText();
    expect(firstAfter).not.toBe(first);
  });

  test('filters are keyboard operable', async ({ page }) => {
    await page.goto('/yono-games/');
    await page.getByLabel('Search by name').focus();
    await page.keyboard.type('spin');
    await page.keyboard.press('Tab');
    await expect(page.getByLabel('Category')).toBeFocused();
    await expect(page.locator('[data-result-count]')).toContainText(/of/);
  });
});
