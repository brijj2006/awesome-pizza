import { test, expect } from '@playwright/test';

test('homepage renders core sections', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: "Today's Menu" })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Your Order' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Order Management' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Toggle dark theme' })).toBeVisible();
});
