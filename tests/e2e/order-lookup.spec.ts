import { test, expect } from '@playwright/test';

test('customer can look up an existing order', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel('Order ID:').fill('order-001');
  await page.getByRole('button', { name: 'Look Up Order' }).click();

  await expect(page.locator('#order-details')).toContainText('John Doe');
  await expect(page.locator('#order-details')).toContainText('RECEIVED');
});

test('lookup shows an error for a missing order', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel('Order ID:').fill('missing-order');
  await page.getByRole('button', { name: 'Look Up Order' }).click();

  await expect(page.locator('#notification')).toContainText('Order not found');
});
