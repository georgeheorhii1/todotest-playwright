import { test, expect } from '@playwright/test';

test('user can open login page', async ({ page }) => {
  await page.goto('https://todotest.site/');
  await page.getByRole('button', { name: /login/i }).click();
  await expect(page).toHaveURL(/login/);
});

test('user can open register page', async ({ page }) => {
  await page.goto('https://todotest.site/');
  await page.getByRole('button', { name: /register/i }).click();
  await expect(page).toHaveURL(/register/);
});

test('user can register new account', async ({ page }) => {
  const email = `test_${Date.now()}@test.com`;
  const password = '12345678Yhdh^shsGG';

  await page.goto('https://todotest.site/');
  await page.getByRole('button', { name: /register/i }).click();

  await page.locator('input[type="email"]').fill(email);

  const passwordInputs = page.locator('input[type="password"]');
  await passwordInputs.nth(0).fill(password);
  await passwordInputs.nth(1).fill(password);

  await page.getByRole('button', { name: /create an account/i }).click();

  await expect(page.getByText(/kanban board/i)).toBeVisible();
});