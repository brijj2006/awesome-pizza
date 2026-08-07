import { test, expect } from '@playwright/test';

test('place order button stays disabled until the cart and name are filled', async ({ page }) => {
  await page.goto('/');

  const placeOrderButton = page.getByRole('button', { name: 'Place Order' });
  await expect(placeOrderButton).toBeDisabled();

  const margheritaItem = page.locator('.menu-item').filter({ hasText: 'Margherita Pizza' });
  await margheritaItem.locator('.quantity-btn').last().click();
  await expect(placeOrderButton).toBeDisabled();

  await page.getByLabel('Your Name:').fill('Ava');
  await expect(placeOrderButton).toBeEnabled();
  await expect(page.locator('#total-items')).toHaveText('1');
});
