import { expect, test } from '@playwright/test';

test.describe('contact form', () => {
  test('is a Netlify form with honeypot and required consent', async ({ page }) => {
    await page.goto('/contact/');
    const form = page.locator('form[name="contact"]');
    await expect(form).toHaveAttribute('data-netlify', 'true');
    await expect(form).toHaveAttribute('netlify-honeypot', 'company');
    await expect(form).toHaveAttribute('method', /post/i);
    await expect(form.locator('input[name="form-name"]')).toHaveValue('contact');
    for (const label of ['Your name', 'E-mail address', 'Type of enquiry', 'Subject', 'Message']) {
      await expect(page.getByLabel(label, { exact: true })).toHaveAttribute('required', '');
    }
  });

  test('shows an error summary and inline errors on empty submit', async ({ page }) => {
    await page.goto('/contact/');
    await page.getByRole('button', { name: 'Send message' }).click();
    const summary = page.locator('[data-error-summary]');
    await expect(summary).toBeVisible();
    await expect(summary).toBeFocused();
    await expect(page.getByLabel('Your name', { exact: true })).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#c-privacy-err')).toContainText('privacy');
    await expect(page).toHaveURL(/\/contact\/$/);
  });

  test('validates e-mail format and message length', async ({ page }) => {
    await page.goto('/contact/');
    await page.getByLabel('E-mail address').fill('not-an-email');
    await page.getByLabel('Message', { exact: true }).fill('too short');
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.locator('#c-email-err')).toContainText('valid e-mail');
    await expect(page.locator('#c-message-err')).toContainText('at least 20');
  });

  test('prefills topic and app from correction links', async ({ page }) => {
    // Real link from a profile, then the older query-string form (still supported).
    await page.goto('/yono-games/yono-rummy/');
    await page.getByRole('link', { name: 'Suggest a correction' }).click();
    await expect(page).toHaveURL(/\/contact\/#topic=correction/);
    await expect(page.getByLabel('Type of enquiry')).toHaveValue('correction');
    await expect(page.getByLabel(/App name/)).toHaveValue('Yono Rummy');
    await page.goto('/contact/?topic=rights&app=Hi%20Rummy');
    await expect(page.getByLabel('Type of enquiry')).toHaveValue('rights');
    await expect(page.getByLabel(/App name/)).toHaveValue('Hi Rummy');
  });

  test('valid form passes client validation and posts to the thank-you page', async ({ page }) => {
    await page.goto('/contact/');
    await page.getByLabel('Your name', { exact: true }).fill('Test Reader');
    await page.getByLabel('E-mail address').fill('reader@example.com');
    await page.getByLabel('Type of enquiry').selectOption('general');
    await page.getByLabel('Subject').fill('Automated test');
    await page.getByLabel('Message', { exact: true }).fill('This is an automated validation test message.');
    await page.getByRole('checkbox').check();
    const [req] = await Promise.all([page.waitForRequest((r) => r.method() === 'POST'), page.getByRole('button', { name: 'Send message' }).click()]);
    expect(new URL(req.url()).pathname).toBe('/contact/thanks/');
    expect(req.postData()).toContain('form-name=contact');
  });
});
