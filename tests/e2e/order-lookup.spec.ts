import { test, expect } from '@playwright/test';
import { AwesomePizzaPage } from './page-objects/awesomePizzaPage';

test('customer can look up an existing order', async ({ page }) => {
  const pizzaPage = new AwesomePizzaPage(page);

  await pizzaPage.goto();
  await pizzaPage.lookupOrder('order-001');

  await expect(pizzaPage.orderDetails).toContainText('John Doe');
  await expect(pizzaPage.orderDetails).toContainText('RECEIVED');
});

test('lookup shows an error for a missing order', async ({ page }) => {
  const pizzaPage = new AwesomePizzaPage(page);

  await pizzaPage.goto();
  await pizzaPage.lookupOrder('missing-order');

  await expect(pizzaPage.notification).toContainText('Order not found');
});
