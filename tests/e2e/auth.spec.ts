import { expect, test } from '@playwright/test';

test.describe('Auth flow', () => {
  test('login → dashboard, posts visible, logout returns to home', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('demo@example.com');
    await page.getByLabel('Password').fill('password');
    await page.getByRole('button', { name: /sign in/i }).click();

    await page.waitForURL('**/dashboard');
    await expect(page.getByRole('heading', { name: /demo user/i })).toBeVisible();

    await page.getByRole('link', { name: /open posts/i }).click();
    await page.waitForURL('**/posts');
    await expect(page.getByText(/welcome to react-ecc-starter/i)).toBeVisible();

    await page.goto('/dashboard');
    await page.getByRole('button', { name: /sign out/i }).click();
    await page.waitForURL('**/login');
    await expect(page.getByRole('heading', { name: /sign in/i })).toBeVisible();
  });

  test('unauthenticated request to /dashboard redirects to /login', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForURL('**/login');
    await expect(page.getByRole('heading', { name: /sign in/i })).toBeVisible();
  });
});
