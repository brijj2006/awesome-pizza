import { test, expect } from '@playwright/test';

test('customer can place an order from the menu', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: /Awesome Pizza/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: "Today's Menu" })).toBeVisible();

  const margheritaItem = page.locator('.menu-item').filter({ hasText: 'Margherita Pizza' });
  await expect(margheritaItem).toBeVisible();
  await margheritaItem.locator('.quantity-btn').last().click();

  await page.getByLabel('Your Name:').fill('Ava');
  await page.getByRole('button', { name: 'Place Order' }).click();

  await expect(page.locator('#notification')).toContainText('Order placed successfully');
  await expect(page.locator('#order-details')).toContainText('Ava');
  await expect(page.locator('#order-details')).toContainText('RECEIVED');
});
