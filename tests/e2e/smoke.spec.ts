import { test, expect } from '@playwright/test';
import { AwesomePizzaPage } from './page-objects/awesomePizzaPage';

test('homepage renders core sections', async ({ page }) => {
  const pizzaPage = new AwesomePizzaPage(page);

  await pizzaPage.goto();

  await expect(pizzaPage.menuHeading).toBeVisible();
  await expect(pizzaPage.orderHeading).toBeVisible();
  await expect(pizzaPage.orderManagementHeading).toBeVisible();
  await expect(pizzaPage.themeToggle).toBeVisible();
});
