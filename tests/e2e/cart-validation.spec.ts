import { test, expect } from '@playwright/test';
import { AwesomePizzaPage } from './page-objects/awesomePizzaPage';

test('place order button stays disabled until the cart and name are filled', async ({ page }) => {
  const pizzaPage = new AwesomePizzaPage(page);

  await pizzaPage.goto();

  await expect(pizzaPage.placeOrderButton).toBeDisabled();

  await pizzaPage.addPizzaToCart('Margherita Pizza');
  await expect(pizzaPage.placeOrderButton).toBeDisabled();

  await pizzaPage.fillCustomerName('Ava');
  await expect(pizzaPage.placeOrderButton).toBeEnabled();
  await expect(pizzaPage.cartTotal).toHaveText('1');
});
