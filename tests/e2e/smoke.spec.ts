import { expect, test } from '@playwright/test';

test.describe('Smoke', () => {
  test('home page renders with hero, features, and counter', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByText(/what's included/i)).toBeVisible();
    await expect(page.getByText(/zustand store demo/i)).toBeVisible();
  });

  test('skip link is hidden by default and visible on focus', async ({ page }) => {
    await page.goto('/');
    const skip = page.getByRole('link', { name: /skip to main content/i });
    await expect(skip).toBeAttached();
    // SkipLink is sr-only until focused — first Tab from page should focus it.
    await page.keyboard.press('Tab');
    await expect(skip).toBeFocused();
  });

  test('404 page renders for unknown route', async ({ page }) => {
    await page.goto('/does-not-exist');
    await expect(page.getByRole('heading', { name: /page not found/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /back home/i })).toBeVisible();
  });

  test('contact form shows validation errors then submits', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: /send message/i }).click();
    await expect(page.getByText(/name must be at least/i)).toBeVisible();
    await expect(page.getByText(/enter a valid email/i)).toBeVisible();

    await page.getByLabel('Name').fill('Jane Doe');
    await page.getByLabel('Email').fill('jane@example.com');
    await page.getByLabel('Message').fill('This is a sufficiently long message.');
    await page.getByRole('button', { name: /send message/i }).click();
    await expect(page.getByText('Message sent', { exact: true })).toBeVisible({ timeout: 5_000 });
  });
});
