import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

/** Applies the production CSP from netlify.toml to every response and fails on any violation. */
const csp = readFileSync('netlify.toml', 'utf8').match(/Content-Security-Policy = "([^"]+)"/)![1]!.replace(' upgrade-insecure-requests', '');

const ROUTES = ['/', '/yono-games/', '/contact/', '/search/?q=privacy', '/about/'];

for (const route of ROUTES) {
  test(`CSP: ${route} runs without violations`, async ({ page }) => {
    await page.route('**/*', async (r) => {
      // Requests still in flight when the test ends are abandoned; ignore those teardown races.
      try {
        const res = await r.fetch();
        await r.fulfill({ response: res, headers: { ...res.headers(), 'content-security-policy': csp } });
      } catch {
        /* page closed */
      }
    });
    const violations: string[] = [];
    page.on('console', (m) => {
      if (/Content Security Policy|Refused to/i.test(m.text())) violations.push(m.text());
    });
    await page.addInitScript(() => {
      document.addEventListener('securitypolicyviolation', (e) => console.error(`Refused to load: ${e.violatedDirective} ${e.blockedURI}`));
    });
    await page.goto(route);
    if (route.startsWith('/search')) await expect(page.locator('.pagefind-ui__result').first()).toBeVisible({ timeout: 10_000 });
    if (route === '/') {
      await page.setViewportSize({ width: 375, height: 800 });
      await page.getByRole('button', { name: 'Menu' }).click();
      await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'true');
    }
    expect(violations).toEqual([]);
    await page.unrouteAll({ behavior: 'ignoreErrors' });
  });
}
