import { test, expect } from '@playwright/test';
import { AwesomePizzaPage } from './page-objects/awesomePizzaPage';

test('customer can place an order from the menu', async ({ page }) => {
  const pizzaPage = new AwesomePizzaPage(page);

  await pizzaPage.goto();

  await expect(pizzaPage.appHeading).toBeVisible();
  await expect(pizzaPage.menuHeading).toBeVisible();

  await pizzaPage.addPizzaToCart('Margherita Pizza');
  await pizzaPage.fillCustomerName('Ava');
  await pizzaPage.placeOrder();

  await expect(pizzaPage.notification).toContainText('Order placed successfully');
  await expect(pizzaPage.orderDetails).toContainText('Ava');
  await expect(pizzaPage.orderDetails).toContainText('RECEIVED');
});
